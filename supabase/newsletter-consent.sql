-- =============================================================================
-- Newsletter consent and unsubscribe. Run ONCE in Supabase, AFTER subscribers.sql:
--   Dashboard → SQL Editor → New query → paste this whole file → Run.
-- Safe to re-run.
--
-- Why (India DPDP Act s.6, EU/German GDPR Art. 7, US CAN-SPAM):
--   • Proof of consent: when and where each person subscribed, and the exact
--     wording they agreed to.
--   • Withdrawal as easy as giving consent: a one-click unsubscribe link for
--     every email (by secret token), plus an "unsubscribe by email address" form.
--   • Unsubscribed addresses are kept as "do not email" (unsubscribed_at set),
--     so they are never emailed again by mistake. A person who also wants the
--     address erased writes to the Editor, who deletes the row.
--
-- The public website still cannot READ the list. It can only call
-- subscribe(), unsubscribe() and unsubscribe_email() below.
-- =============================================================================

alter table public.subscribers
  add column if not exists consent_at        timestamptz,
  add column if not exists consent_source    text,          -- e.g. 'home', 'footer', 'article_footer'
  add column if not exists consent_text      text,          -- the wording shown next to the form
  add column if not exists unsubscribed_at   timestamptz,   -- set = never email this address
  add column if not exists unsubscribe_token uuid not null default gen_random_uuid();

create unique index if not exists subscribers_unsubscribe_token_idx
  on public.subscribers (unsubscribe_token);

-- Addresses that signed up before this script: consent = their sign-up time.
update public.subscribers
   set consent_at = coalesce(consent_at, created_at),
       consent_source = coalesce(consent_source, 'website (before consent records)')
 where consent_at is null;

-- Subscribe (or re-subscribe after unsubscribing). Records the consent.
create or replace function public.subscribe(p_email text, p_source text, p_consent_text text)
returns void language plpgsql security definer set search_path = public as $$
declare e text := lower(trim(p_email));
begin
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

-- One-click unsubscribe from the link in an email: /unsubscribe?t=<token>.
-- Returns true if the token matched.
create or replace function public.unsubscribe(p_token uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  update public.subscribers
     set unsubscribed_at = coalesce(unsubscribed_at, now())
   where unsubscribe_token = p_token;
  return found;
end $$;

-- Unsubscribe by typing an email address on /unsubscribe. Always "succeeds", so
-- the form never reveals whether an address is on the list.
create or replace function public.unsubscribe_email(p_email text)
returns void language sql security definer set search_path = public as $$
  update public.subscribers
     set unsubscribed_at = coalesce(unsubscribed_at, now())
   where lower(email) = lower(trim(p_email));
$$;

revoke all on function public.subscribe(text, text, text) from public;
revoke all on function public.unsubscribe(uuid) from public;
revoke all on function public.unsubscribe_email(text) from public;
grant execute on function public.subscribe(text, text, text) to anon, authenticated;
grant execute on function public.unsubscribe(uuid) to anon, authenticated;
grant execute on function public.unsubscribe_email(text) to anon, authenticated;

-- The list to send to: only people who have not unsubscribed, each with their
-- personal unsubscribe link. Read it in the dashboard (Table editor → this view)
-- or export it as CSV for your email tool. Not visible to the public.
create or replace view public.newsletter_send_list
with (security_invoker = true) as
  select email,
         'https://thereviewer.co.in/unsubscribe?t=' || unsubscribe_token as unsubscribe_url,
         consent_at,
         consent_source
    from public.subscribers
   where unsubscribed_at is null
   order by consent_at;
revoke all on public.newsletter_send_list from anon, authenticated;
