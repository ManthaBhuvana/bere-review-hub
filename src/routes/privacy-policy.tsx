import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHeader } from "../components/site/PageHeader";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE,
  CONTACT_EMAIL,
  FOUNDER_NAME,
  SITE_NAME,
  SITE_SHORT_NAME,
} from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicy,
  head: () =>
    seo({
      title: `Privacy Policy | ${SITE_SHORT_NAME}`,
      ogTitle: "Privacy Policy",
      description:
        "How The Venugopal Bere Educational Review collects, uses and protects your personal information, and how to access, correct or delete it.",
      path: "/privacy-policy",
    }),
});

const ADDRESS_LINE = `${BUSINESS_ADDRESS.streetAddress}, ${BUSINESS_ADDRESS.addressLocality}, ${BUSINESS_ADDRESS.addressRegion} ${BUSINESS_ADDRESS.postalCode}, India`;

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="font-serif text-xl text-foreground">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  );
}

const Email = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline underline-offset-2">
    {CONTACT_EMAIL}
  </a>
);

function PrivacyPolicy() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        lead="How this website collects, uses and protects your information. Last updated: 21 December 2026."
      />

      <section className="container-editorial mb-20 mt-10 max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
        <Section title="Who we are">
          <p>
            {SITE_NAME} is published by {FOUNDER_NAME}, {ADDRESS_LINE}. He decides how personal data
            is used on this website (the &ldquo;Data Fiduciary&rdquo; under Indian law and the
            &ldquo;controller&rdquo; under the GDPR). Contact: <Email />, {BUSINESS_PHONE}.
          </p>
          <p>
            This policy is written to meet India&rsquo;s Digital Personal Data Protection Act, 2023
            and Rules, 2025; the EU General Data Protection Regulation (GDPR) and German law for
            readers in Germany and the EU; and US law, including the CAN-SPAM Act and California
            privacy law, for readers in the United States.
          </p>
        </Section>

        <Section title="What we collect, why, and on what basis">
          <ul className="list-disc space-y-3 pl-5">
            <li>
              <strong className="text-foreground">Visiting the website.</strong> Our hosting
              provider receives your IP address, browser type and the page requested, as every
              website host does, in order to deliver pages and protect the site from attacks. These
              server logs are kept for a short period set by the provider. GDPR basis: our
              legitimate interest in running a secure website (Art. 6(1)(f)). Fonts are served from
              our own site, not from Google.
            </li>
            <li>
              <strong className="text-foreground">Newsletter.</strong> Your email address, the date
              and time you subscribed, which form you used and the wording you agreed to, so that we
              can send you new issues, articles, reflections and resources, and show that you
              agreed. Basis: your consent (DPDP Act s.6; GDPR Art. 6(1)(a)). You must be 18 or older
              to subscribe.
            </li>
            <li>
              <strong className="text-foreground">Contact and article submission forms.</strong>{" "}
              Your name, email and the message or manuscript you send, to reply to you and review
              your submission. These forms are run by Jotform and load only when you click
              &ldquo;Load the form&rdquo;. Basis: you give the data to us for this purpose (DPDP Act
              s.7(a)); GDPR: steps you ask us to take and our legitimate interest in answering (Art.
              6(1)(b) and (f)).
            </li>
            <li id="chat" className="scroll-mt-24">
              <strong className="text-foreground">&ldquo;Ask the Review&rdquo; chat.</strong> The
              questions you type are sent to Google Gemini (Google LLC), which generates the answer.
              We use Gemini&rsquo;s paid service, under which Google does not use your questions to
              improve its products. Nothing is sent until you press &ldquo;Agree and start&rdquo;.
              Please do not type personal information into the chat. Basis: your consent (DPDP Act
              s.6; GDPR Art. 6(1)(a)).
            </li>
            <li>
              <strong className="text-foreground">Visit statistics.</strong> Pages viewed, device
              type and approximate location, through Google Analytics, only if you click
              &ldquo;Accept&rdquo; in the cookie notice. Basis: your consent (DPDP Act s.6; GDPR
              Art. 6(1)(a); German TDDDG s.25).
            </li>
            <li>
              <strong className="text-foreground">Error reports.</strong> If a page fails to work, a
              technical report (the error, the page address and your browser type) may be sent to
              Sentry, so that we can fix it. It contains no cookies and nothing you typed into a
              form. Basis: our legitimate interest in a working, secure website (GDPR Art. 6(1)(f)).
            </li>
          </ul>
          <p>
            We collect only what each purpose needs. We do not sell or rent your personal data, we
            do not share it for advertising, and we make no automated decisions about you.
          </p>
        </Section>

        <Section title="Your consent and how to withdraw it">
          <p>
            Where we rely on your consent, you can withdraw it at any time, as easily as you gave
            it:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Newsletter: use the unsubscribe link at the bottom of any email, or the{" "}
              <Link to="/unsubscribe" className="text-foreground underline underline-offset-2">
                Unsubscribe
              </Link>{" "}
              page.
            </li>
            <li>Analytics: &ldquo;Cookie settings&rdquo; at the bottom of every page.</li>
            <li>
              Anything else: write to <Email />.
            </li>
          </ul>
          <p>Withdrawing consent does not affect processing that happened before.</p>
        </Section>

        <Section title="How long we keep it">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Newsletter: until you unsubscribe. After that we keep your address only on a &ldquo;do
              not email&rdquo; list, so that you are never emailed again by mistake. Ask us and we
              will erase it completely.
            </li>
            <li>
              Form messages and submissions: up to two years after our last contact with you, unless
              your article is published, in which case the published record is kept.
            </li>
            <li>Google Analytics data: 14 months, then deleted automatically.</li>
          </ul>
        </Section>

        <Section title="Who we share it with, and where">
          <p>
            We use these service providers, who process data on our behalf and only for the purposes
            above: our website host, Supabase (newsletter list and website database), Jotform
            (forms), Sentry (error reports) and Google (Google Analytics, YouTube videos, Google
            Maps, and Google Gemini for the chat). We share data with authorities only when the law
            requires it.
          </p>
          <p>
            Some of these providers store data outside India and outside the European Union,
            including in the United States. For readers in the EU, such transfers rely on the
            EU&ndash;US Data Privacy Framework where the provider is certified under it, and
            otherwise on the European Commission&rsquo;s Standard Contractual Clauses (GDPR Art. 45
            and 46).
          </p>
        </Section>

        <Section id="cookies" title="Cookies and embedded content">
          <p>
            Google Analytics is not loaded at all until you click &ldquo;Accept&rdquo;. If you click
            &ldquo;Decline&rdquo;, no analytics cookies are set. Your choice is stored in your
            browser so the notice does not reappear on every visit.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border text-foreground">
                  <th className="py-2 pr-4 font-semibold">Name</th>
                  <th className="py-2 pr-4 font-semibold">Set by</th>
                  <th className="py-2 pr-4 font-semibold">Purpose</th>
                  <th className="py-2 font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-2 pr-4">cookie-consent</td>
                  <td className="py-2 pr-4">This site (browser storage)</td>
                  <td className="py-2 pr-4">Remembers your cookie choice</td>
                  <td className="py-2">Until you clear it</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2 pr-4">chat-consent</td>
                  <td className="py-2 pr-4">This site (browser storage)</td>
                  <td className="py-2 pr-4">Remembers that you agreed to the chat notice</td>
                  <td className="py-2">Until you close the tab</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2 pr-4">_ga, _ga_*</td>
                  <td className="py-2 pr-4">Google Analytics</td>
                  <td className="py-2 pr-4">Counts visits; only after &ldquo;Accept&rdquo;</td>
                  <td className="py-2">Up to 2 years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Videos use YouTube&rsquo;s privacy-enhanced mode and load only when you press play. The
            map on the Contact page loads only when you click &ldquo;Show map&rdquo;, and the
            Jotform forms only when you click &ldquo;Load the form&rdquo;. Once loaded, YouTube,
            Google or Jotform may set their own cookies.
          </p>
        </Section>

        <Section title="Do Not Track and Global Privacy Control">
          <p>
            If your browser sends a Global Privacy Control signal and you have not made a choice in
            the cookie notice, we treat it as &ldquo;Decline&rdquo;: Google Analytics is not loaded
            and the notice is not shown. We do not track you across other websites, so the older
            &ldquo;Do Not Track&rdquo; setting changes nothing further here.
          </p>
        </Section>

        <Section title="Your rights">
          <p>You can ask us to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              tell you what personal data we hold about you and how it is used, and give you a copy;
            </li>
            <li>correct, complete or update it;</li>
            <li>delete it;</li>
            <li>
              restrict how we use it, or object to our using it on the basis of legitimate interest;
            </li>
            <li>send the data you gave us to you or another organisation in a common format;</li>
            <li>
              nominate another person to exercise these rights on your behalf if you die or become
              unable to.
            </li>
          </ul>
          <p>
            Write to <Email /> with the subject line &ldquo;Data request&rdquo;. We will reply
            within 30 days. There is no charge.
          </p>
        </Section>

        <Section title="Complaints">
          <p>
            For any concern about your personal data, contact {FOUNDER_NAME} at <Email />, who
            handles grievances. If you are not satisfied with our response, you may complain to the
            Data Protection Board of India. If you live in the EU, you may also complain to the data
            protection authority of your country (in Germany, the authority of your federal state).
          </p>
        </Section>

        <Section title="Emails we send">
          <p>
            Every newsletter email names {SITE_NAME} as the sender, has a subject line that
            describes its content, gives our postal address and includes an unsubscribe link that
            works without logging in. Unsubscribing on the website takes effect immediately;
            requests made by replying to an email are always honoured within 10 business days. We
            never sell or pass on email addresses.
          </p>
        </Section>

        <Section title="Children">
          <p>
            This website is written for educators and is not directed at children. We do not
            knowingly collect personal data from anyone under 18, and the newsletter is for adults
            only. If you believe a child has sent us their details, write to <Email /> and we will
            delete them.
          </p>
        </Section>

        <Section title="Security">
          <p>
            Data is sent over encrypted connections (HTTPS). Access to stored data is limited to the
            editorial team and protected by passwords and database access rules. If a breach affects
            your data, we will inform you, and the authorities, as the law requires.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            We may update this policy. The date at the top shows the latest version. Significant
            changes will also be announced on the website.
          </p>
        </Section>
      </section>
    </>
  );
}
