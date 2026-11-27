-- =============================================================================
-- Security hardening for The Venugopal Bere Educational Review
-- Fixes the Supabase Security Advisor warnings.
--
-- HOW TO RUN: Supabase dashboard > SQL Editor > New query > paste ALL of this
--             file > click Run. Safe to run more than once.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 0. Remove leftovers of the old schema (supabase/articles.sql), if any exist.
-- -----------------------------------------------------------------------------
drop policy if exists "Public reads live articles"  on public.articles;
drop policy if exists "Public reads live resources" on public.resources;

-- -----------------------------------------------------------------------------
-- 1. Move the internal helper functions out of the public API.
--    Fixes: "Public Can Execute SECURITY DEFINER Function" and
--           "Signed-In Users Can Execute SECURITY DEFINER Function"
--    for current_editor_role() and articles_protocol().
--    Functions in the "private" schema cannot be called through /rest/v1/rpc.
-- -----------------------------------------------------------------------------
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.current_editor_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.editors where user_id = auth.uid();
$$;
revoke all on function private.current_editor_role() from public, anon;
grant execute on function private.current_editor_role() to authenticated;

-- Point every policy at the private helper.
drop policy if exists "editors read all articles" on public.articles;
create policy "editors read all articles" on public.articles
  for select to authenticated using (private.current_editor_role() is not null);

drop policy if exists "editors write articles" on public.articles;
create policy "editors write articles" on public.articles
  for all to authenticated
  using (private.current_editor_role() is not null)
  with check (private.current_editor_role() is not null);

drop policy if exists "editors manage resources" on public.resources;
create policy "editors manage resources" on public.resources
  for all to authenticated
  using (private.current_editor_role() is not null)
  with check (private.current_editor_role() is not null);

drop policy if exists "editors upload site files" on storage.objects;
create policy "editors upload site files" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('article-images', 'resources')
              and private.current_editor_role() is not null);

drop policy if exists "editors update site files" on storage.objects;
create policy "editors update site files" on storage.objects
  for update to authenticated
  using (bucket_id in ('article-images', 'resources')
         and private.current_editor_role() is not null);

drop policy if exists "editors delete site files" on storage.objects;
create policy "editors delete site files" on storage.objects
  for delete to authenticated
  using (bucket_id in ('article-images', 'resources')
         and private.current_editor_role() is not null);

-- Review protocol trigger (also stricter than before: a developer can no longer
-- change SEO text, excerpt, author or attached PDF of an approved article
-- without it going back to review, and cannot touch the approval stamps).
create or replace function private.articles_protocol()
returns trigger language plpgsql security definer set search_path = public as $$
declare r text := private.current_editor_role();
begin
  new.updated_at := now();

  if tg_op = 'UPDATE' then
    new.approved_at   := old.approved_at;
    new.approved_by   := old.approved_by;
    new.preview_token := old.preview_token;
  end if;

  if r = 'developer' and tg_op = 'UPDATE' and old.status = 'approved'
     and (to_jsonb(new) - array['status','updated_at','approved_at','approved_by','preview_token','reading_time_minutes'])
         is distinct from
         (to_jsonb(old) - array['status','updated_at','approved_at','approved_by','preview_token','reading_time_minutes'])
  then
    new.status := 'in_review';
    new.approved_at := null;
    new.approved_by := null;
  end if;

  if new.status = 'approved'
     and (tg_op = 'INSERT' or old.status is distinct from 'approved') then
    if r is distinct from 'editor' then
      raise exception 'Only the Founder & Editor can approve an article for publication.';
    end if;
    new.approved_at := now();
    new.approved_by := auth.uid();
  end if;

  -- New secret preview link whenever an article goes back to review.
  if tg_op = 'UPDATE' and old.status = 'approved' and new.status <> 'approved' then
    new.preview_token := gen_random_uuid();
  end if;

  return new;
end $$;
revoke all on function private.articles_protocol() from public, anon, authenticated;

drop trigger if exists articles_protocol on public.articles;
create trigger articles_protocol before insert or update on public.articles
  for each row execute function private.articles_protocol();

-- The old public copies are no longer used by anything.
drop function if exists public.articles_protocol();
drop function if exists public.current_editor_role();

-- -----------------------------------------------------------------------------
-- 2. Hide secret columns from the public API (anon).
--    Without this, anyone can read the preview_token of live articles.
--    If you add a new PUBLIC column to articles later, run this block again.
-- -----------------------------------------------------------------------------
do $$
declare cols text;
begin
  select string_agg(quote_ident(column_name), ', ')
    into cols
    from information_schema.columns
   where table_schema = 'public' and table_name = 'articles'
     and column_name not in ('preview_token', 'approved_by', 'approved_at');
  execute 'revoke select on public.articles from anon';
  execute format('grant select (%s) on public.articles to anon', cols);
end $$;

revoke insert, update, delete, truncate on public.articles  from anon;
revoke insert, update, delete, truncate on public.resources from anon;
revoke all on public.editors from anon;
revoke update, delete, truncate on public.subscribers from anon;
revoke select on public.subscribers from anon, authenticated;

-- -----------------------------------------------------------------------------
-- 3. Newsletter sign-ups.
--    Fixes: "RLS Policy Always True" on subscribers (WITH CHECK (true)).
--    Adds rate limiting: max 5 sign-ups per visitor per hour, 60 per hour overall.
-- -----------------------------------------------------------------------------
alter table public.subscribers add column if not exists ip_hash text;
create index if not exists subscribers_rate_idx on public.subscribers (created_at desc, ip_hash);

drop policy if exists "Anyone can subscribe" on public.subscribers;
drop policy if exists "Visitors can subscribe with a valid email" on public.subscribers;
create policy "Visitors can subscribe with a valid email" on public.subscribers
  for insert to anon, authenticated
  with check (
    char_length(email) between 6 and 254
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );

create or replace function private.subscribers_rate_limit()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  hdrs jsonb := coalesce(nullif(current_setting('request.headers', true), '')::jsonb, '{}'::jsonb);
  ip   text  := split_part(coalesce(hdrs->>'cf-connecting-ip', hdrs->>'x-forwarded-for', 'unknown'), ',', 1);
begin
  new.email   := lower(trim(new.email));
  new.ip_hash := md5('bere-review:' || ip);   -- store a hash, never the IP itself

  if (select count(*) from public.subscribers
       where ip_hash = new.ip_hash and created_at > now() - interval '1 hour') >= 5
  or (select count(*) from public.subscribers
       where created_at > now() - interval '1 hour') >= 60
  then
    raise exception 'Too many sign-ups, please try again later.';
  end if;
  return new;
end $$;
revoke all on function private.subscribers_rate_limit() from public, anon, authenticated;

drop trigger if exists subscribers_rate_limit on public.subscribers;
create trigger subscribers_rate_limit before insert on public.subscribers
  for each row execute function private.subscribers_rate_limit();

-- The website may only send the e-mail address; everything else is set by the database.
revoke insert on public.subscribers from anon, authenticated;
grant insert (email) on public.subscribers to anon, authenticated;

-- -----------------------------------------------------------------------------
-- 4. Storage: images only in article-images, PDFs only in resources, size caps.
-- -----------------------------------------------------------------------------
update storage.buckets
   set allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif','image/gif'],
       file_size_limit    = 5 * 1024 * 1024
 where id = 'article-images';

update storage.buckets
   set allowed_mime_types = array['application/pdf'],
       file_size_limit    = 25 * 1024 * 1024
 where id = 'resources';

-- -----------------------------------------------------------------------------
-- 5. get_article_preview() stays public ON PURPOSE.
--    It powers the secret preview links (/articles/<slug>?preview=<token>) that
--    the Editor opens without logging in. It only returns an article when the
--    exact random token matches, so the two advisor warnings for this function
--    are expected and safe to leave.
-- -----------------------------------------------------------------------------
