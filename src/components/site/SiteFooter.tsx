import { Spinner } from "@/components/site/Loaders";
import { useState } from "react";
import { Link, useHydrated } from "@tanstack/react-router";
import { Linkedin, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { Crest } from "./Crest";
import {
  NEWSLETTER_CONSENT_TEXT,
  subscribeErrorText,
  subscribeToNewsletter,
} from "@/lib/newsletter";
import {
  CONTACT_EMAIL,
  COPYRIGHT_NOTICE,
  DEVELOPER_CREDIT,
  FOOTER_TEXT,
  LINKEDIN_URL,
  YOUTUBE_URL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_LINK,
} from "@/lib/site";

export function SiteFooter() {
  // Same as SubscribeForm: wait for the page's code, and read the box itself.
  const hydrated = useHydrated();
  const [errorText, setErrorText] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!email || status === "loading") return;

    setStatus("loading");

    try {
      await subscribeToNewsletter(email, "footer");
    } catch (err) {
      setErrorText(subscribeErrorText(err));
      setStatus("error");
      return;
    }

    setStatus("success");
    form.reset();
  };

  return (
    <footer className="on-ink mt-20 border-t border-border/60 bg-ink text-foreground">
      {/* ================= MAIN FOOTER ================= */}
      <div className="container-editorial py-12 md:py-16">
        {/* Motto */}
        <p className="mb-8 border-b border-border pb-6 font-serif text-[clamp(1.125rem,2.2vw,1.75rem)] italic leading-tight text-primary md:mb-10 md:pb-8">
          {FOOTER_TEXT.motto}
        </p>
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* ================= BRAND ================= */}
          <div className="md:col-span-7">
            <div className="flex items-start gap-3">
              <Crest className="mt-0.5 h-10 w-10 shrink-0" />

              <div>
                <div className="font-serif text-lg font-bold leading-snug text-foreground">
                  {FOOTER_TEXT.name}
                </div>
                <p className="mt-3 flex items-start gap-2 max-w-xl text-xs leading-relaxed text-foreground/65">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Venugopal Bere – Educational Consultant &amp; Teacher Trainer, Plot No: 59 &amp;
                    60, behind South India Shopping Mall, A.S.Raju Nagar, Vivekananda Nagar,
                    Kukatpally, Hyderabad, Telangana 500072
                  </span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs text-foreground/65">
                  <Phone className="h-4 w-4 shrink-0" />
                  <a href={BUSINESS_PHONE_LINK} className="hover:text-primary">
                    {BUSINESS_PHONE}
                  </a>
                </p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6 max-w-xl">
              <p className="mb-2 text-xs leading-relaxed text-foreground/55">
                Stay informed about new issues, essays, and frameworks.
              </p>

              <form onSubmit={handleSubscribe} className="flex max-w-lg flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  name="email"
                  maxLength={254}
                  required
                  aria-label="Email address"
                  autoComplete="email"
                  placeholder="Your email address"
                  disabled={status === "loading"}
                  className="w-full rounded-md border border-border/70 bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                />

                <button
                  type="submit"
                  disabled={!hydrated || status === "loading"}
                  className={`shrink-0 rounded-md btn-gold px-5 py-2.5 text-sm font-semibold ${status === "loading" ? "opacity-60" : ""}`}
                >
                  {status === "loading" ? (
                    <span className="inline-flex items-center gap-2">
                      <Spinner /> Subscribing
                    </span>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </form>

              {status === "success" && (
                <p className="mt-2 text-xs text-primary">
                  Thanks for subscribing. New issues will arrive in your inbox.
                </p>
              )}

              {status === "error" && (
                <p className="mt-2 text-xs text-destructive" role="alert">
                  {errorText}
                </p>
              )}

              <p className="mt-2 text-[11px] leading-relaxed text-foreground/50">
                By subscribing: {NEWSLETTER_CONSENT_TEXT}{" "}
                <Link to="/privacy-policy" className="underline hover:text-primary">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {/* ================= EXPLORE ================= */}
          <div className="md:col-span-3">
            <h4 className="mb-4 font-serif text-base text-foreground">Explore</h4>

            <ul className="space-y-2.5 text-sm text-foreground/75">
              {[
                ["/about", "About"],
                ["/articles", "Articles & Insights"],
                ["/friday-reflection", "Friday Reflection"],
                ["/current-issue", "Current Issue"],
                ["/publications", "Publications"],
                ["/frameworks", "Frameworks"],
                ["/resources", "Resources"],
                ["/speaking", "Speaking & Training"],
                ["/for-contributors", "Contributor Guidelines"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li key={label}>
                  <Link to={to} className="transition-colors hover:text-primary">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= CONNECT ================= */}
          <div className="md:col-span-2">
            <h4 className="mb-4 font-serif text-base text-foreground">Connect</h4>

            <div className="flex gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hit-slop grid h-10 w-10 place-items-center rounded-full hover-mix border border-border/70 text-foreground/70 hover:border-primary hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="hit-slop grid h-10 w-10 place-items-center rounded-full hover-mix border border-border/70 text-foreground/70 hover:border-primary hover:text-primary"
              >
                <Youtube className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email"
                className="hit-slop grid h-10 w-10 place-items-center rounded-full hover-mix border border-border/70 text-foreground/70 hover:border-primary hover:text-primary"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
              Follow the review for new issues, essays, and frameworks.
            </p>
          </div>
        </div>
      </div>

      {/* ================= COPYRIGHT BAR ================= */}
      <div className="border-t border-border/40">
        <div className="container-editorial flex flex-col items-center justify-center gap-3 py-6 text-center sm:py-7">
          {/* Copyright */}
          <p className="text-sm leading-relaxed text-muted-foreground">{COPYRIGHT_NOTICE}</p>

          {/* Legal Links */}
          <nav
            aria-label="Legal information"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground"
          >
            <Link
              to="/privacy-policy"
              className="transition-colors duration-200 hover:text-primary"
            >
              Privacy Policy
            </Link>

            <span aria-hidden="true" className="h-3 w-px bg-border" />

            <Link to="/terms" className="transition-colors duration-200 hover:text-primary">
              Terms of Use
            </Link>

            <span aria-hidden="true" className="h-3 w-px bg-border" />

            <Link to="/legal-notice" className="transition-colors duration-200 hover:text-primary">
              Legal Notice
            </Link>

            <span aria-hidden="true" className="h-3 w-px bg-border" />

            <Link to="/unsubscribe" className="transition-colors duration-200 hover:text-primary">
              Unsubscribe
            </Link>

            <span aria-hidden="true" className="h-3 w-px bg-border" />

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
              className="transition-colors duration-200 hover:text-primary"
            >
              Cookie settings
            </button>
          </nav>

          {/* Subtle Divider */}
          <span aria-hidden="true" className="mt-1 h-px w-10 bg-primary/60" />

          {/* Developer Credit */}
          <p className="text-xs leading-relaxed text-muted-foreground/80">{DEVELOPER_CREDIT}</p>
        </div>
      </div>
    </footer>
  );
}
