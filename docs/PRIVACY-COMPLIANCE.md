# Privacy and email rules: India (DPDP), Germany/EU (GDPR), California (CIPA), USA (CAN-SPAM)

What the website now does, the one-time setup, and the rules to follow when sending email.
This is practical guidance, not legal advice.

## What the website does

| Requirement | Where it is handled |
|---|---|
| No analytics until the visitor agrees; "Decline" as easy as "Accept" | Cookie notice (`CookieBanner.tsx`, `__root.tsx`) |
| Browser privacy signal (Global Privacy Control) counts as "Decline" | `__root.tsx`, `CookieBanner.tsx` |
| No visitor data sent to Google just by opening a page | Fonts are served from the site (`styles.css`), not Google Fonts |
| No data to Jotform until the visitor clicks "Load the form" | `JotformEmbed.tsx` (Contact, Current Issue) |
| Map and YouTube load only on click | Already in place |
| Chat: notice and "Agree and start" before anything is sent to the AI service | `Chatbot.tsx` |
| Newsletter: clear consent wording, saved with the date, form and wording agreed to | `lib/newsletter.ts`, `supabase/newsletter-consent.sql` |
| One-click unsubscribe, with no login | `/unsubscribe` page, `unsubscribe()` database function |
| Privacy Policy covering all four laws | `/privacy-policy` |
| Publisher identity and address (German "Impressum") | `/legal-notice` |

## One-time setup

1. Deploy this change.
2. Supabase → **SQL Editor** → New query → paste all of **`supabase/newsletter-consent.sql`** → **Run**.
   Until this is done, sign-ups still work (the site falls back to the old way), but consent details
   are not saved and the unsubscribe page cannot remove anyone.
3. Check these and correct the Privacy Policy if needed:
   - **Chat:** which AI provider the `ask-review` function uses, and whether it stores questions.
     If questions are stored, for how long.
   - **Hosting:** if Cloudflare Web Analytics is switched on in the Cloudflare dashboard, either switch
     it off or add it to the Privacy Policy and the cookie notice. It loads without asking.
   - **Contracts with providers:** accept the data processing terms (DPA) offered by Supabase, Jotform,
     Google Analytics and the AI provider. Each offers one in its account settings.

## Sending the newsletter (CAN-SPAM, DPDP, GDPR)

Send only to the list in **Supabase → Table editor → `newsletter_send_list`**. It leaves out everyone
who has unsubscribed and gives each person's own unsubscribe link. Export it as CSV for your email tool.

Every email must:

- [ ] Come from a real "From" name and address (for example *The Venugopal Bere Educational Review
      &lt;venugopalbere@gmail.com&gt;*), with a subject line that matches the content.
- [ ] Include the postal address at the bottom:
      *Plot No: 59 &amp; 60, behind South India Shopping Mall, A.S.Raju Nagar, Vivekananda Nagar,
      Kukatpally, Hyderabad, Telangana 500072, India*.
- [ ] Include that person's **unsubscribe link** (the `unsubscribe_url` column), clearly visible.
- [ ] Never be sent by putting everyone in To/CC. Use an email tool, or BCC at the very least.

Suggested footer:

> You are receiving this because you subscribed at thereviewer.co.in.
> [Unsubscribe]({unsubscribe_url}) · The Venugopal Bere Educational Review, Plot No: 59 & 60, behind
> South India Shopping Mall, A.S.Raju Nagar, Vivekananda Nagar, Kukatpally, Hyderabad, Telangana 500072, India

If someone asks to unsubscribe by replying to an email, open `/unsubscribe` and enter their address
the same day. The legal limit is 10 business days.

If your email tool keeps its own list (Brevo, Mailchimp and so on), turn on its **double opt-in**
(a confirmation email before the first send). It is the accepted standard in Germany. Use its
unsubscribe link, and copy its unsubscribes back to `/unsubscribe` before each send.

## Requests from readers

"Data request" emails (see a copy, correct, delete, restrict, object): reply within 30 days. To delete a
subscriber completely, open the `subscribers` table in Supabase and delete the row.
