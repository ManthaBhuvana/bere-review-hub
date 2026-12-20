import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { FrameLoader } from "@/components/site/Loaders";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * A Jotform form that loads only when the visitor asks for it. Until then no
 * request goes to Jotform, so their IP address and browser details are not
 * shared with a third party just by opening the page (GDPR / German TDDDG).
 */
export function JotformEmbed({
  id,
  title,
  src,
  className,
}: {
  id: string;
  title: string;
  src: string;
  className: string;
}) {
  const [show, setShow] = useState(false);

  if (show) {
    return (
      <FrameLoader label="Loading the form…">
        {(onLoad) => (
          <iframe id={id} title={title} src={src} onLoad={onLoad} className={className} />
        )}
      </FrameLoader>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3 bg-accent/40 p-6 text-sm leading-relaxed text-foreground">
      <p className="max-w-xl">
        This form is provided by Jotform. Loading it shares your IP address and browser details with
        Jotform, and what you submit is stored by Jotform for us. See the{" "}
        <Link to="/privacy-policy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        . You can also write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
          {CONTACT_EMAIL}
        </a>{" "}
        instead.
      </p>
      <button
        type="button"
        onClick={() => setShow(true)}
        className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-crimson-glow"
      >
        Load the form
      </button>
    </div>
  );
}
