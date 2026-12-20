import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE,
  BUSINESS_PHONE_LINK,
  CONTACT_EMAIL,
  FOUNDER_NAME,
  SITE_NAME,
  SITE_SHORT_NAME,
} from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/legal-notice")({
  component: LegalNotice,
  head: () =>
    seo({
      title: `Legal Notice | ${SITE_SHORT_NAME}`,
      ogTitle: "Legal Notice",
      description: `Publisher, address and contact details for ${SITE_NAME}.`,
      path: "/legal-notice",
    }),
});

/** Legal notice (Impressum) with the publisher's identity and contact details. */
function LegalNotice() {
  return (
    <>
      <PageHeader title="Legal Notice" lead="Who publishes this website and how to reach us." />
      <section className="container-editorial mb-20 mt-10">
        <div className="max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-serif text-xl text-foreground">Publisher</h2>
            <address className="mt-3 not-italic">
              {FOUNDER_NAME}
              <br />
              {SITE_NAME}
              <br />
              {BUSINESS_ADDRESS.streetAddress}
              <br />
              {BUSINESS_ADDRESS.addressLocality}, {BUSINESS_ADDRESS.addressRegion}{" "}
              {BUSINESS_ADDRESS.postalCode}
              <br />
              India
            </address>
          </div>

          <div>
            <h2 className="font-serif text-xl text-foreground">Contact</h2>
            <p className="mt-3">
              Email:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline">
                {CONTACT_EMAIL}
              </a>
              <br />
              Phone:{" "}
              <a href={BUSINESS_PHONE_LINK} className="text-foreground underline">
                {BUSINESS_PHONE}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-foreground">Responsible for content</h2>
            <p className="mt-3">{FOUNDER_NAME}, Founder and Editor, at the address above.</p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-foreground">Privacy</h2>
            <p className="mt-3">
              How we handle personal data is set out in the{" "}
              <Link to="/privacy-policy" className="text-foreground underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
