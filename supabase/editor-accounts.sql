-- =============================================================================
-- Deleting an editor's account and adding it again. Run ONCE in Supabase, AFTER
-- articles-programme.sql and friday-reflections.sql:
--   Dashboard → SQL Editor → New query → paste this whole file → Run.
-- Safe to re-run. Changes no articles, reflections or accounts.
--
-- Why: approved_by was tied to the account, so an account that had ever approved
-- something could not be deleted. The id stays on the article as the approval
-- record; only the tie to the live account is removed.
-- =============================================================================
alter table public.articles    drop constraint if exists articles_approved_by_fkey;
alter table public.reflections drop constraint if exists reflections_approved_by_fkey;
