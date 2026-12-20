# Privacy and email rules: India (DPDP), Germany/EU (GDPR), California (CIPA), USA (CAN-SPAM)

What the website now does, the one-time setup, and the rules to follow when sending email.
This is practical guidance, not legal advice.

## What the website does

| Requirement                                                                        | Where it is handled                                             |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| No analytics until the visitor agrees; "Decline" as easy as "Accept"               | Cookie notice (`CookieBanner.tsx`, `__root.tsx`)                |
| Browser privacy signal (Global Privacy Control) counts as "Decline"                | `__root.tsx`, `CookieBanner.tsx`                                |
| No visitor data sent to Google just by opening a page                              | Fonts are served from the site (`styles.css`), not Google Fonts |
| No data to Jotform until the visitor clicks "Load the form"                        | `JotformEmbed.tsx` (Contact, Current Issue)                     |
| Map and YouTube load only on click                                                 | Already in place                                                |
| Chat: notice and "Agree and start" before anything is sent to the AI service       | `Chatbot.tsx`                                                   |
| Newsletter: clear consent wording, saved with the date, form and wording agreed to | `lib/newsletter.ts`, `supabase/newsletter-consent.sql`          |
| One-click unsubscribe, with no login                                               | `/unsubscribe` page, `unsubscribe()` database function          |
| Privacy Policy covering all four laws                                              | `/privacy-policy`                                               |
| Publisher identity and address (German "Impressum")                                | `/legal-notice`                                                 |

## One-time setup

1. Deploy this change.
2. Supabase → **SQL Editor** → New query → paste all of **`supabase/newsletter-consent.sql`** → **Run**.
   Until this is done, sign-ups still work (the site falls back to the old way), but consent details
   are not saved and the unsubscribe page cannot remove anyone.
3. **Cloudflare Web Analytics: switch it off.** It is injected into every page by Cloudflare and runs
   before the cookie notice can ask. Cloudflare dashboard → **Web Analytics** → on the
   _thereviewer.co.in_ card select **Manage site** → change the automatic setup to **Disable** → save.
   Google Analytics (after consent) already covers visit statistics. The site's security policy no
   longer lists Cloudflare's analytics script.
4. **Chat (Google Gemini): make sure it runs on the paid tier.** On Gemini's free tier, Google uses
   prompts to improve its products and staff may read them, and the free tier must not serve visitors
   in the EU or UK. The Privacy Policy says the chat uses the paid service, so this must be true:
   - Supabase → **Edge Functions** → `ask-review` → **Secrets**: see which key it uses.
   - If it is `GEMINI_API_KEY` (or similar): open aistudio.google.com → **API keys** → the project for
     that key must show a billing account (not "Free tier"). If not, select **Set up billing**.
     Turning on billing makes all use of that project count as paid for data purposes.
   - If it is `LOVABLE_API_KEY`: the chat goes through Lovable's AI gateway to Gemini. Check Lovable's
     terms for how it handles prompts, and tell the developer so the policy can name Lovable too.
5. **Contracts with providers:** accept the data processing terms (DPA) offered by Supabase, Jotform,
   Google (Analytics and Gemini) in their account settings.

## Sending the newsletter (CAN-SPAM, DPDP, GDPR)

Send only to the list in **Supabase → Table editor → `newsletter_send_list`**. It leaves out everyone
who has unsubscribed and gives each person's own unsubscribe link. Export it as CSV for your email tool.

### Sending by hand from Gmail

1. Supabase → Table editor → `newsletter_send_list` → **Export** → CSV. Do this fresh before every
   send, so anyone who unsubscribed since the last send is left out.
2. Put every address in **BCC**, never To or CC (otherwise everyone sees everyone's address).
   Put your own address in To. A personal Gmail account can send to about 500 people a day.
3. End every email with this footer. With BCC everyone gets the same email, so use the general
   unsubscribe page:

> You are receiving this because you subscribed at thereviewer.co.in.
> To stop receiving these emails, unsubscribe here: https://thereviewer.co.in/unsubscribe
> The Venugopal Bere Educational Review, Plot No: 59 & 60, behind South India Shopping Mall,
> A.S.Raju Nagar, Vivekananda Nagar, Kukatpally, Hyderabad, Telangana 500072, India

4. Use a real From name (_The Venugopal Bere Educational Review_) and a subject line that matches the
   content.
5. If someone replies "unsubscribe", open https://thereviewer.co.in/unsubscribe and enter their
   address the same day. The legal limit is 10 business days.

The `unsubscribe_url` column (a one-click link for each person) is for later, if you move to an email
tool that sends one email per person.

### Double opt-in

Double opt-in means a confirmation email ("click to confirm your subscription") before someone is
added. Gmail has no such setting, and the website does not send emails, so it is **not** in place now.
To check at any time: subscribe on the site with a spare address. If no confirmation email arrives and
the address appears in `subscribers` straight away, there is no double opt-in.

It is not required by Indian or US law. For readers in Germany it is the accepted way to prove consent,
because a single sign-up form can be filled in with someone else's address. The consent record the
site now keeps (time, form, wording) helps, but is weaker proof. To add double opt-in later, either
move to an email tool that has it (Brevo, MailerLite and Mailchimp all have free plans with it built
in), or have the site send a confirmation email through an email service such as Resend.

## Requests from readers

"Data request" emails (see a copy, correct, delete, restrict, object): reply within 30 days. To delete a
subscriber completely, open the `subscribers` table in Supabase and delete the row.
