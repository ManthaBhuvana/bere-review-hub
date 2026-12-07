import { FrameLoader } from "@/components/site/Loaders";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  Mic,
  MapPin,
  Youtube,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_FORM_URL,
  LINKEDIN_URL,
  SITE_SHORT_NAME,
  SITE_NAME,
  YOUTUBE_URL,
  mailtoLink,
  BUSINESS_PHONE,
  BUSINESS_PHONE_LINK,
  BUSINESS_PROFILE_URL,
} from "@/lib/site";
import { seo } from "@/lib/seo";

// Google Maps — the Review's own Google Business Profile
// ("The Venugopal Bere Educational Review"), so the map and the profile match.
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.303318178179!2d78.404574!3d17.493028400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb912a736611cd%3A0xdb8d3f6ef03088f8!2sThe%20Venugopal%20Bere%20Educational%20Review!5e0!3m2!1sen!2sin!4v1792434873172!5m2!1sen!2sin";

const MAP_LINK_URL = BUSINESS_PROFILE_URL;

// The four enquiry categories, in the order agreed for the site.
// Each card offers a pre-addressed email (subject line already filled in) so the
// message reaches the right conversation, plus a link to the relevant page.
const ENQUIRY_CATEGORIES = [
  {
    id: "editorial-enquiries",
    icon: BookOpen,
    title: "Editorial Enquiries",
    desc: "Questions about the Review, its editorial policy, permissions, citations, or corrections.",
    subject: "Editorial Enquiry",
    link: { to: "/for-contributors", label: "Editorial policy" },
  },
  {
    id: "article-submissions",
    icon: FileText,
    title: "Article Submissions",
    desc: "Submit an essay, case study, framework, or toolkit for Editorial Review.",
    subject: "Article Submission",
    link: { to: "/current-issue", hash: "submit-article", label: "Submission form" },
  },
  {
    id: "speaking-training",
    icon: Mic,
    title: "Speaking & Training",
    desc: "Keynotes, capacity building programmes, school workshops, and teacher training.",
    subject: "Speaking & Training Enquiry",
    link: { to: "/speaking", label: "Speaking & Training" },
  },
  {
    id: "research-academic-collaboration",
    icon: GraduationCap,
    title: "Research/Academic Collaboration",
    desc: "Research partnerships, academic collaboration, and joint educational projects.",
    subject: "Research/Academic Collaboration",
    link: { to: "/about", label: "Research interests" },
  },
] as const;

export const Route = createFileRoute("/contact")({
  component: Contact,

  head: () =>
    seo({
      title: `Contact Venugopal Bere | ${SITE_SHORT_NAME}`,
      ogTitle: "Contact the Review",
      description:
        "Contact The Venugopal Bere Educational Review for editorial enquiries, article submissions, speaking and training, and research or academic collaboration.",
      keywords:
        "contact, editorial enquiries, article submissions, speaking and training, research collaboration, academic collaboration, Venugopal Bere",
      path: "/contact",
    }),
});

function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact"
        lead="Editorial enquiries, article submissions, speaking and training requests, and research or academic collaboration are all welcome."
      />

      {/* Enquiry categories */}
      <section className="container-editorial mt-10" aria-labelledby="enquiry-heading">
        <h2 id="enquiry-heading" className="font-serif text-2xl">
          How can we help?
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Choose the category that fits your enquiry. The email opens with the subject line already
          filled in.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ENQUIRY_CATEGORIES.map(({ id, icon: Icon, title, desc, subject, link }) => (
            <article
              key={id}
              id={id}
              className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-5 red-glow"
            >
              <h3 className="mt-4 font-serif text-lg leading-tight text-foreground">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a
                  href={mailtoLink(subject)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
                <Link
                  to={link.to}
                  hash={"hash" in link ? link.hash : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="container-editorial mt-10 mb-20 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Contact Form */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <h2 className="font-serif text-2xl">Send a message</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Prefer a form? Fill it out below, mention which category your enquiry falls under, and
            the editorial team will follow up.
          </p>

          <div className="mt-6 overflow-hidden rounded-lg border border-border/60 bg-background">
            <FrameLoader label="Loading the form…">
              {(onLoad) => (
                <iframe
                  id="jotform-contact"
                  title="Contact the Review"
                  src={CONTACT_FORM_URL}
                  onLoad={onLoad}
                  className="h-[70vh] min-h-100 w-full border-0 md:min-h-130"
                />
              )}
            </FrameLoader>
          </div>
        </div>

        {/* Contact Sidebar */}
        <aside className="space-y-6">
          {/* Reach us */}
          <div className="on-ink rounded-2xl border border-border bg-ink p-6">
            <h3 className="font-serif text-primary text-lg">Reach us</h3>

            <ul className="mt-4 space-y-4 text-sm">
              {/* Email */}
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="break-all text-foreground/85 hover:text-primary"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {/* LinkedIn */}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/80 red-glow hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              {/* YouTube */}
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/80 red-glow hover:text-primary"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Find us — Google Map */}
          <div className="on-ink rounded-2xl border border-border bg-ink p-6">
            <h3 className="font-serif text-primary text-lg">Find us</h3>

            <div className="mt-4 flex items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                <MapPin className="h-4 w-4" />
              </div>

              <address className="not-italic text-sm leading-relaxed">
                <p className="font-semibold text-foreground">Venugopal Bere</p>
                <p className="text-foreground/70">Educational Consultant & Teacher Trainer</p>
                <p className="text-foreground/70">
                  Plot No: 59 &amp; 60, behind South India Shopping Mall,
                  <br />
                  A.S.Raju Nagar, Vivekananda Nagar,
                  <br />
                  Kukatpally, Hyderabad, Telangana 500072
                </p>
                <p className="mt-2">
                  <a
                    href={BUSINESS_PHONE_LINK}
                    className="font-semibold text-primary hover:underline"
                  >
                    {BUSINESS_PHONE}
                  </a>
                </p>
              </address>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-border/60">
              <MapEmbed />
            </div>

            <a
              href={MAP_LINK_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}

/** Google Maps sets cookies, so the map only loads when the visitor asks for it. */
function MapEmbed() {
  const [show, setShow] = useState(false);
  if (show) {
    return (
      <FrameLoader label="Loading the map…">
        {(onLoad) => (
          <iframe
            title="Map showing The Venugopal Bere Educational Review"
            onLoad={onLoad}
            src={MAP_EMBED_URL}
            className="h-64 w-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </FrameLoader>
    );
  }
  return (
    <div className="flex h-64 w-full flex-col items-center justify-center gap-3 bg-accent/40 p-6 text-center">
      <p className="text-sm text-foreground">
        The map is provided by Google, which may set cookies.
      </p>
      <button
        type="button"
        onClick={() => setShow(true)}
        className="rounded-md border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:border-primary"
      >
        Show map
      </button>
    </div>
  );
}
