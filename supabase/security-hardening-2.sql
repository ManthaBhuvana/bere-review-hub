-- =============================================================================
-- Second round of security fixes. Run ONCE in Supabase, AFTER all other scripts:
--   Dashboard → SQL Editor → New query → paste this whole file → Run.
-- Safe to re-run. Changes no articles, reflections, resources or subscribers.
-- =============================================================================

begin;

-- 1. A signed-in person who is NOT on the editors list could read the preview
--    token and approver of live articles. They now see nothing. Visitors
--    (signed out) and editors see exactly what they saw before.
drop policy if exists "public reads live articles" on public.articles;
create policy "public reads live articles" on public.articles
  for select to anon using (status = 'approved' and publish_at <= now());

drop policy if exists "public reads live reflections" on public.reflections;
create policy "public reads live reflections" on public.reflections
  for select to anon using (status = 'approved' and publish_at <= now());

-- 2. The preview link no longer returns its own token or the approver's id.
create or replace function public.get_article_preview(p_slug text, p_token uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select (to_jsonb(a) - 'preview_token' - 'approved_by')
         || jsonb_build_object('resource', to_jsonb(r))
  from public.articles a
  left join public.resources r on r.id = a.resource_id
  where a.slug = p_slug and a.preview_token = p_token;
$$;

-- 3. The approval record cannot be invented while creating an article.
--    (Changing it later was already blocked.) Triggers run in name order, so
--    this one runs before articles_protocol / reflections_protocol.
create or replace function private.clear_approval_on_insert()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null then
    new.approved_at   := null;
    new.approved_by   := null;
    new.preview_token := gen_random_uuid();
  end if;
  return new;
end $$;
revoke all on function private.clear_approval_on_insert() from public, anon, authenticated;

drop trigger if exists a_clear_approval on public.articles;
create trigger a_clear_approval before insert on public.articles
  for each row execute function private.clear_approval_on_insert();
drop trigger if exists a_clear_approval on public.reflections;
create trigger a_clear_approval before insert on public.reflections
  for each row execute function private.clear_approval_on_insert();

-- 4. Only the Editor can delete content or replace/delete uploaded files.
--    Developers can still create, edit and upload.
drop policy if exists "only the editor deletes articles" on public.articles;
create policy "only the editor deletes articles" on public.articles
  as restrictive for delete to authenticated
  using (private.current_editor_role() = 'editor');

drop policy if exists "only the editor deletes reflections" on public.reflections;
create policy "only the editor deletes reflections" on public.reflections
  as restrictive for delete to authenticated
  using (private.current_editor_role() = 'editor');

drop policy if exists "only the editor deletes resources" on public.resources;
create policy "only the editor deletes resources" on public.resources
  as restrictive for delete to authenticated
  using (private.current_editor_role() = 'editor');

drop policy if exists "editors update site files" on storage.objects;
create policy "editors update site files" on storage.objects
  for update to authenticated
  using (bucket_id in ('article-images', 'resources')
         and private.current_editor_role() = 'editor');

drop policy if exists "editors delete site files" on storage.objects;
create policy "editors delete site files" on storage.objects
  for delete to authenticated
  using (bucket_id in ('article-images', 'resources')
         and private.current_editor_role() = 'editor');

-- 5. Input checks in the database. "not valid" = existing rows are left alone;
--    the check applies from the next save. The names appear in the error message.
create or replace function private.links_ok(links jsonb)
returns boolean language sql immutable set search_path = pg_catalog as $$
  select case when jsonb_typeof(links) <> 'array' then false else not exists (
    select 1 from jsonb_array_elements(links) l
     where coalesce(l->>'url', '') !~* '^(https?://|/|#|mailto:)') end;
$$;
revoke all on function private.links_ok(jsonb) from public, anon;
grant execute on function private.links_ok(jsonb) to authenticated, service_role;
grant usage on schema private to service_role;

alter table public.articles
  drop constraint if exists links_must_start_with_https_or_slash,
  drop constraint if exists reading_time_must_be_1_to_600,
  drop constraint if exists image_url_must_start_with_https_or_slash;
alter table public.articles
  add constraint links_must_start_with_https_or_slash
    check (private.links_ok(related_links)) not valid,
  add constraint reading_time_must_be_1_to_600
    check (reading_time_minutes between 1 and 600) not valid,
  add constraint image_url_must_start_with_https_or_slash
    check (coalesce(featured_image_url, '/') ~* '^(https://|/)'
       and coalesce(framework_image_url, '/') ~* '^(https://|/)') not valid;

alter table public.reflections
  drop constraint if exists linkedin_url_must_start_with_https,
  drop constraint if exists reflection_image_must_start_with_https_or_slash;
alter table public.reflections
  add constraint linkedin_url_must_start_with_https
    check (linkedin_url ~* '^https://') not valid,
  add constraint reflection_image_must_start_with_https_or_slash
    check (image_url ~* '^(https://|/)') not valid;

-- PDFs offered for download must be on this website or in its own storage.
alter table public.resources
  drop constraint if exists pdf_must_be_on_this_site;
alter table public.resources
  add constraint pdf_must_be_on_this_site
    check (file_url ~* '^(/[^/\\]|https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/resources/)') not valid;

-- 6. Newsletter: every sign-up goes through subscribe(), so it always has a
--    consent record.
revoke insert on public.subscribers from anon, authenticated;
revoke insert (email) on public.subscribers from anon, authenticated;

-- 7. Rate limit: 20 newsletter requests per visitor per hour. Before, only NEW
--    addresses were limited. Only a hash of the visitor's address is kept, for
--    one day at most after the next request.
create table if not exists private.request_log (
  ip_hash text not null,
  at      timestamptz not null default now()
);
create index if not exists request_log_idx on private.request_log (ip_hash, at);
alter table private.request_log enable row level security;
revoke all on private.request_log from public, anon, authenticated;

create or replace function private.throttle()
returns void language plpgsql security definer set search_path = pg_catalog as $$
declare
  hdrs jsonb := coalesce(nullif(current_setting('request.headers', true), '')::jsonb, '{}'::jsonb);
  h    text  := md5('bere-review:' || split_part(
                  coalesce(hdrs->>'cf-connecting-ip', hdrs->>'x-forwarded-for', 'unknown'), ',', 1));
begin
  -- One at a time per visitor, so parallel requests cannot slip past the count.
  perform pg_advisory_xact_lock(hashtext(h));
  delete from private.request_log where at < now() - interval '1 day';
  if (select count(*) from private.request_log
       where ip_hash = h and at > now() - interval '1 hour') >= 20 then
    raise exception 'Too many requests, please try again later.';
  end if;
  insert into private.request_log (ip_hash) values (h);
end $$;
revoke all on function private.throttle() from public, anon, authenticated;

create or replace function public.subscribe(p_email text, p_source text, p_consent_text text)
returns void language plpgsql security definer set search_path = public as $$
declare e text := lower(trim(p_email));
begin
  perform private.throttle();
  if e is null or char_length(e) > 254 or e !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Please enter a valid email address.';
  end if;
  insert into public.subscribers (email, consent_at, consent_source, consent_text)
  values (e, now(), left(p_source, 60), left(p_consent_text, 500))
  on conflict (email) do update
     set consent_at      = now(),
         consent_source  = excluded.consent_source,
         consent_text    = excluded.consent_text,
         unsubscribed_at = null;
end $$;

create or replace function public.unsubscribe_email(p_email text)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform private.throttle();
  update public.subscribers
     set unsubscribed_at = coalesce(unsubscribed_at, now())
   where lower(email) = lower(trim(p_email));
end $$;
-- unsubscribe(token), the one-click link, stays unlimited: the token cannot be
-- guessed, and leaving the list must always work.

commit;
