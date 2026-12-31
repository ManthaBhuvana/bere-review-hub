import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const KEY = "cookie-consent";
type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    loadAnalytics?: () => void;
  }
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function applyChoice(choice: Choice) {
  window.gtag?.("consent", "update", { analytics_storage: choice });
  if (choice === "granted") window.loadAnalytics?.();
}

/**
 * Cookie notice. Google Analytics starts with analytics cookies switched off
 * (Consent Mode, set in __root.tsx) and only stores them after "Accept".
 * The footer's "Cookie settings" link reopens this notice.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Visitors whose browser sends Global Privacy Control have already said no,
    // so they are not asked; "Cookie settings" still lets them change it.
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
    if (readChoice() === null && gpc !== true) setOpen(true);
    const reopen = () => setOpen(true);
    // The site is open in two tabs: a choice made in one applies in the other.
    const onStorage = (e: StorageEvent) => {
      const choice = e.key === KEY ? readChoice() : null;
      if (!choice) return;
      applyChoice(choice);
      setOpen(false);
    };
    window.addEventListener("open-cookie-settings", reopen);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("open-cookie-settings", reopen);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function choose(choice: Choice) {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      /* private browsing: the choice applies to this visit only */
    }
    applyChoice(choice);
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6"
    >
      <div className="container-editorial flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-foreground/80">
          With your permission, we use Google Analytics cookies to count visits and see which pages
          are read. Nothing is loaded until you choose. No advertising cookies.{" "}
          <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-primary">
            Privacy Policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="rounded-md hover-mix border border-border px-4 py-2 text-sm font-semibold text-foreground hover:border-primary"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="rounded-md btn-gold px-4 py-2 text-sm font-semibold"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
