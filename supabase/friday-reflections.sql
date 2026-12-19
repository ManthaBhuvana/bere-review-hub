-- =============================================================================
-- Friday Reflection — run ONCE in Supabase, AFTER articles-programme.sql:
--   Dashboard → SQL Editor → New query → paste this whole file → Run.
-- Safe to re-run (uses "if not exists" / "or replace" / "on conflict").
--
-- What it creates
--   • reflections   — one row per Friday Reflection (scheduled, previewable,
--                     approvable — same workflow as Articles & Insights)
--   • get_reflection_preview(slug, token) — the Editor's secret preview link
--   • the first reflection, "Feedback or Professional Growth?" (Fri 18 Dec 2026)
--
-- Visibility rule (enforced in the database, not just the website):
--   the public can read a reflection only when
--     status = 'approved'  AND  publish_at <= now()
--   so a reflection approved on Wednesday and dated Friday 06:00 IST appears by
--   itself on Friday: on /friday-reflection, on the homepage and in sitemap.xml.
--
-- Uses public.editors from articles-programme.sql (run that first).
-- =============================================================================

create table if not exists public.reflections (
  id                 uuid primary key default gen_random_uuid(),
  slug               text not null unique
                       check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title              text not null,                      -- e.g. "Feedback or Professional Growth?"
  body_md            text not null default '',           -- the opening lines; one paragraph per blank line
  key_insight        text,                               -- the line that sums it up (shown highlighted)
  weekend_prompt     text,                               -- "This weekend, reflect on …"
  question           text,                               -- the question readers take away
  closing_quote      text,                               -- the closing thought, attributed to the author
  author             text not null default 'Venugopal Bere',
  hashtags           text[] not null default '{}',       -- without the "#"
  image_url          text,                               -- optional share image (1200 × 630)
  image_alt          text,
  related_article_id uuid references public.articles (id) on delete set null,
  linkedin_url       text,                               -- optional link to the LinkedIn post
  seo_description    text,
  status             text not null default 'draft'
                       check (status in ('draft', 'in_review', 'approved')),
  publish_at         timestamptz not null,
  preview_token      uuid not null default gen_random_uuid(),
  approved_at        timestamptz,
  approved_by        uuid references auth.users (id),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index if not exists reflections_live_idx on public.reflections (status, publish_at desc);

alter table public.reflections enable row level security;

-- Editor-role helper (identical to the one in security-hardening.sql; recreated
-- here so this file works whichever order the scripts are run in).
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;
create or replace function private.current_editor_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.editors where user_id = auth.uid();
$$;
revoke all on function private.current_editor_role() from public, anon;
grant execute on function private.current_editor_role() to authenticated;

drop policy if exists "public reads live reflections" on public.reflections;
create policy "public reads live reflections" on public.reflections
  for select to anon, authenticated
  using (status = 'approved' and publish_at <= now());

drop policy if exists "editors read all reflections" on public.reflections;
create policy "editors read all reflections" on public.reflections
  for select to authenticated using (private.current_editor_role() is not null);

drop policy if exists "editors write reflections" on public.reflections;
create policy "editors write reflections" on public.reflections
  for all to authenticated
  using (private.current_editor_role() is not null)
  with check (private.current_editor_role() is not null);

-- The public may read only the public columns (never the preview token) and
-- may not write anything.
do $$
declare cols text;
begin
  select string_agg(quote_ident(column_name), ', ')
    into cols
    from information_schema.columns
   where table_schema = 'public' and table_name = 'reflections'
     and column_name not in ('preview_token', 'approved_by', 'approved_at');
  execute 'revoke select on public.reflections from anon';
  execute format('grant select (%s) on public.reflections to anon', cols);
end $$;
revoke insert, update, delete, truncate on public.reflections from anon;

-- Publishing protocol, enforced by the database (same rules as articles):
--   • only the 'editor' role (the Founder & Editor) can approve
--   • if a 'developer' changes anything in an approved reflection, it goes
--     back to 'in_review' and needs approval again
--   • approval stamps and the preview token cannot be edited by hand
--   • a new secret preview link is made whenever a reflection leaves 'approved'
create or replace function private.reflections_protocol()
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
     and (to_jsonb(new) - array['status','updated_at','approved_at','approved_by','preview_token'])
         is distinct from
         (to_jsonb(old) - array['status','updated_at','approved_at','approved_by','preview_token'])
  then
    new.status := 'in_review';
    new.approved_at := null;
    new.approved_by := null;
  end if;

  if new.status = 'approved'
     and (tg_op = 'INSERT' or old.status is distinct from 'approved') then
    if r is distinct from 'editor' then
      raise exception 'Only the Founder & Editor can approve a reflection for publication.';
    end if;
    new.approved_at := now();
    new.approved_by := auth.uid();
  end if;

  if tg_op = 'UPDATE' and old.status = 'approved' and new.status <> 'approved' then
    new.preview_token := gen_random_uuid();
  end if;

  return new;
end $$;
revoke all on function private.reflections_protocol() from public, anon, authenticated;

drop trigger if exists reflections_protocol on public.reflections;
create trigger reflections_protocol before insert or update on public.reflections
  for each row execute function private.reflections_protocol();

-- Secret preview link: /friday-reflection/<slug>?preview=<token>
-- Public ON PURPOSE (like get_article_preview): it returns a reflection only
-- when the exact random token matches.
create or replace function public.get_reflection_preview(p_slug text, p_token uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select to_jsonb(x) - 'preview_token' - 'approved_by'
  from public.reflections x
  where x.slug = p_slug and x.preview_token = p_token;
$$;
revoke all on function public.get_reflection_preview(text, uuid) from public;
grant execute on function public.get_reflection_preview(text, uuid) to anon, authenticated;

-- ------------------------------------------------------- first reflection ----
-- Posted on LinkedIn on Friday 18 December 2026. Inserted already approved
-- (it has been published), bypassing the approval trigger for this one row.
alter table public.reflections disable trigger reflections_protocol;
insert into public.reflections
  (slug, title, body_md, key_insight, weekend_prompt, question, closing_quote, hashtags,
   seo_description, status, publish_at, approved_at)
values (
  'feedback-or-professional-growth',
  'Feedback or Professional Growth?',
  E'Telling a teacher what went wrong is relatively easy.\n\n'
  'Helping a teacher understand why it happened requires professional insight.\n\n'
  'Supporting the teacher in developing a better approach requires instructional leadership.\n\n'
  'Returning to examine whether the change improved learning requires commitment.',
  'That is the difference between delivering feedback and developing teachers.',
  'This weekend, reflect on your most recent professional feedback conversation.',
  'Did it provide a judgement, a suggestion, or a meaningful pathway towards improvement?',
  'Great educational leaders do not merely identify the distance between current practice and professional excellence. They help teachers bridge that distance.',
  array['FridayReflection', 'InstructionalLeadership', 'TeacherGrowth', 'ProfessionalLearning'],
  'Telling a teacher what went wrong is easy. Developing teachers means insight, leadership and commitment. A Friday Reflection by Venugopal Bere.',
  'approved',
  '2026-12-18 06:00+05:30',
  now()
)
on conflict (slug) do nothing;
alter table public.reflections enable trigger reflections_protocol;
