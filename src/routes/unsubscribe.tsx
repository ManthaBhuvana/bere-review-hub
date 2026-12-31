import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "../components/site/PageHeader";
import { Spinner } from "@/components/site/Loaders";
import { unsubscribeByEmail, unsubscribeByToken } from "@/lib/newsletter";
import { CONTACT_EMAIL, SITE_SHORT_NAME } from "@/lib/site";
import { seo } from "@/lib/seo";

type Search = { t?: string };

export const Route = createFileRoute("/unsubscribe")({
  validateSearch: (s: Record<string, unknown>): Search =>
    typeof s.t === "string" && /^[0-9a-f-]{36}$/i.test(s.t) ? { t: s.t } : {},
  component: Unsubscribe,
  head: () =>
    seo({
      title: `Unsubscribe | ${SITE_SHORT_NAME}`,
      description: "Stop receiving emails from The Venugopal Bere Educational Review.",
      path: "/unsubscribe",
      noindex: true,
    }),
});

type Status = "idle" | "working" | "done" | "invalid" | "error";

/**
 * Unsubscribe page. The link in every email ends in ?t=<token> and unsubscribes
 * in one step, with no login and nothing else to fill in (CAN-SPAM, DPDP, GDPR).
 * Without a token, the visitor can type their address instead.
 */
function Unsubscribe() {
  const { t } = Route.useSearch();
  const [status, setStatus] = useState<Status>(t ? "working" : "idle");
  // Same as SubscribeForm: wait for the page's code, and read the box itself.
  const hydrated = useHydrated();

  useEffect(() => {
    if (!t) return;
    unsubscribeByToken(t)
      .then((ok) => setStatus(ok ? "done" : "invalid"))
      .catch(() => setStatus("error"));
  }, [t]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!email) return;
    setStatus("working");
    try {
      await unsubscribeByEmail(email);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHeader
        title="Unsubscribe"
        lead="Stop receiving the Review's newsletter. You can subscribe again at any time."
      />
      <section className="container-editorial mb-20 mt-10">
        <div className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          {status === "working" && (
            <p className="inline-flex items-center gap-2" role="status">
              <Spinner /> Unsubscribing
            </p>
          )}

          {status === "done" && (
            <div role="status">
              <h2 className="font-serif text-2xl text-foreground">You have been unsubscribed</h2>
              <p className="mt-3">
                You will not receive any more newsletter emails from us. If you also want your
                address erased from our records, write to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
              <Link
                to="/"
                className="mt-6 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Back to the homepage
              </Link>
            </div>
          )}

          {(status === "idle" || status === "invalid" || status === "error") && (
            <>
              {status === "invalid" && (
                <p className="mb-4 text-foreground" role="alert">
                  This unsubscribe link is not valid or has expired. Enter your email address below
                  instead.
                </p>
              )}
              {status === "error" && (
                <p className="mb-4 text-destructive" role="alert">
                  Something went wrong. Please try again, or write to {CONTACT_EMAIL} and we will
                  remove you by hand.
                </p>
              )}
              <form onSubmit={submit} className="flex max-w-lg flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  name="email"
                  maxLength={254}
                  required
                  aria-label="Email address"
                  autoComplete="email"
                  placeholder="you@school.edu"
                  className="w-full rounded-md border border-border bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
                <button
                  type="submit"
                  disabled={!hydrated}
                  className="shrink-0 rounded-md btn-gold px-5 py-2.5 text-sm font-semibold"
                >
                  Unsubscribe
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
