import { Spinner } from "@/components/site/Loaders";
import { useState } from "react";
import { NEWSLETTER_CONSENT_TEXT, subscribeToNewsletter } from "@/lib/newsletter";
import { trackNewsletterSignup } from "@/lib/analytics";

export function SubscribeForm({
  className = "",
  location = "page",
}: {
  className?: string;
  location?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");

    try {
      await subscribeToNewsletter(email, location);
    } catch {
      setStatus("error");
      return;
    }
    trackNewsletterSignup(location);
    setStatus("success");
    setEmail("");
  };

  return (
    <div className={className}>
      <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          aria-label="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@school.edu"
          disabled={status === "loading"}
          className="w-full rounded-md border border-border bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-crimson-glow disabled:opacity-60"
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
      <p className="mt-2 text-xs text-muted-foreground">
        By subscribing: {NEWSLETTER_CONSENT_TEXT}{" "}
        <a href="/privacy-policy" className="underline underline-offset-2 hover:text-primary">
          Privacy Policy
        </a>
      </p>
      {status === "success" && (
        <p className="mt-2 text-xs text-primary">
          Thanks for subscribing. New issues will arrive in your inbox.
        </p>
      )}
      {status === "error" && (
        <p className="mt-2 text-xs text-destructive">Something went wrong. Please try again.</p>
      )}
    </div>
  );
}
