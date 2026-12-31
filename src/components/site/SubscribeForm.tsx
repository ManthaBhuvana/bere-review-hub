import { Spinner } from "@/components/site/Loaders";
import { useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import {
  NEWSLETTER_CONSENT_TEXT,
  subscribeErrorText,
  subscribeToNewsletter,
} from "@/lib/newsletter";
import { trackNewsletterSignup } from "@/lib/analytics";

export function SubscribeForm({
  className = "",
  location = "page",
}: {
  className?: string;
  location?: string;
}) {
  // Until the page's code has loaded, a tap on the button would reload the page
  // and lose the address, so the button waits. The address is read from the box
  // itself, so text typed before then still counts.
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
      await subscribeToNewsletter(email, location);
    } catch (err) {
      setErrorText(subscribeErrorText(err));
      setStatus("error");
      return;
    }
    trackNewsletterSignup(location);
    setStatus("success");
    form.reset();
  };

  return (
    <div className={className}>
      <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          name="email"
          maxLength={254}
          required
          aria-label="Email address"
          autoComplete="email"
          placeholder="you@school.edu"
          disabled={status === "loading"}
          className="w-full rounded-md border border-border bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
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
        <p className="mt-2 text-xs text-destructive" role="alert">
          {errorText}
        </p>
      )}
    </div>
  );
}
