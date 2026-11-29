import { createFileRoute } from "@tanstack/react-router";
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
        eyebrow="Legal"
        title="Privacy Policy"
        lead="How this website collects, uses and protects your information. Last updated: 29 November 2026."
      />

      <section className="container-editorial mb-20 mt-10 max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
        <Section title="Who we are">
          <p>
            {SITE_NAME} is published by {FOUNDER_NAME}, {ADDRESS_LINE}. We decide how your
            personal data is used on this website. Contact: <Email />, {BUSINESS_PHONE}.
          </p>
          <p>
            This policy is written to meet India's Digital Personal Data Protection Act, 2023 and
            the Digital Personal Data Protection Rules, 2025.
          </p>
        </Section>

        <Section title="What we collect, and why">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-foreground">Newsletter:</strong> your email address only, to
              send you new issues and frameworks. Nothing else is asked for.
            </li>
            <li>
              <strong className="text-foreground">Contact and article submission forms:</strong>{" "}
              your name, email and the message or manuscript you send, to reply to you and review
              your submission. These forms are run by Jotform.
            </li>
            <li>
              <strong className="text-foreground">"Ask the Review" chat:</strong> the questions you
              type, to generate an answer. Please do not type personal information into the chat.
            </li>
            <li>
              <strong className="text-foreground">Visit statistics:</strong> pages viewed, device
              type and approximate location, through Google Analytics, and only if you click
              "Accept" in the cookie notice.
            </li>
          </ul>
          <p>
            We collect only what each purpose needs. We do not sell or rent your personal data, and
            we do not use it for advertising.
          </p>
        </Section>

        <Section title="Your consent">
          <p>
            We process your data on the basis of your consent, which you give by subscribing,
            sending a form, or accepting analytics cookies. You can withdraw consent at any time:
            unsubscribe using the link in any email, change your choice with "Cookie settings" at
            the bottom of every page, or write to <Email />. Withdrawing consent does not affect
            processing that happened before.
          </p>
        </Section>

        <Section title="How long we keep it">
          <ul className="list-disc space-y-2 pl-5">
            <li>Newsletter email: until you unsubscribe or ask us to delete it.</li>
            <li>
              Form messages and submissions: up to two years after our last contact with you, unless
              your article is published, in which case the published record is kept.
            </li>
            <li>Google Analytics data: 14 months, then deleted automatically.</li>
          </ul>
        </Section>

        <Section title="Who we share it with">
          <p>
            We use these service providers, who process data on our behalf and only for the purposes
            above: Supabase (newsletter list and website database), Jotform (forms), Google (Google
            Analytics, YouTube videos and Google Maps), and an AI service that answers chat
            questions. Some of these providers store data outside India. Each has its own privacy
            policy. We share data with authorities only when the law requires it.
          </p>
        </Section>

        <Section id="cookies" title="Cookies and embedded content">
          <p>
            Google Analytics is not loaded at all until you click "Accept". If you click "Decline",
            no analytics cookies are set. Your choice is stored in your browser so the notice does
            not reappear on every visit.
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
                  <td className="py-2 pr-4">_ga, _ga_*</td>
                  <td className="py-2 pr-4">Google Analytics</td>
                  <td className="py-2 pr-4">Counts visits; only after "Accept"</td>
                  <td className="py-2">Up to 2 years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Videos use YouTube's privacy-enhanced mode, and the map on the Contact page loads only
            when you click "Show map". Once you play a video or open the map, YouTube or Google may
            set their own cookies.
          </p>
        </Section>

        <Section title="Your rights">
          <p>You can ask us to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>tell you what personal data we hold about you and how it is used;</li>
            <li>correct, complete or update it;</li>
            <li>delete it;</li>
            <li>
              nominate another person to exercise these rights on your behalf if you die or become
              unable to.
            </li>
          </ul>
          <p>
            Write to <Email /> with the subject line "Data request". We will reply within 30 days.
          </p>
        </Section>

        <Section title="Complaints">
          <p>
            For any concern about your personal data, contact {FOUNDER_NAME} at <Email />. If you
            are not satisfied with our response, you may complain to the Data Protection Board of
            India.
          </p>
        </Section>

        <Section title="Children">
          <p>
            This website is written for educators and is not directed at children. We do not
            knowingly collect personal data from anyone under 18. If you believe a child has sent us
            their details, write to <Email /> and we will delete them.
          </p>
        </Section>

        <Section title="Security">
          <p>
            Data is sent over encrypted connections (HTTPS). Access to stored data is limited to
            the editorial team and protected by passwords and database access rules. If a breach
            affects your data, we will inform you as the law requires.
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
