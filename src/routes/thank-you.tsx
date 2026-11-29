import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { SITE_SHORT_NAME } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/thank-you")({
  component: ThankYou,
  head: () =>
    seo({
      title: `Thank You | ${SITE_SHORT_NAME}`,
      description: "Thank you for getting in touch with The Venugopal Bere Educational Review.",
      path: "/thank-you",
      noindex: true,
    }),
});

function ThankYou() {
  return (
    <>
      <PageHeader
        eyebrow="Message received"
        title="Thank you for writing"
        lead="Your message has reached us. We usually reply within two working days."
      />
      <section className="container-editorial mb-20 mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        <p>While you wait, you may like to read the current issue or browse the resource library.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/current-issue"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Read the current issue
          </Link>
          <Link
            to="/resources"
            className="rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
          >
            Browse resources
          </Link>
        </div>
      </section>
    </>
  );
}
