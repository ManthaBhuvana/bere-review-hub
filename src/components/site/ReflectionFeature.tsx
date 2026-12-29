import { Link } from "@tanstack/react-router";
import { Orbit } from "./Orbit";
import {
  formatReflectionDate,
  reflectionParagraphs,
  type Reflection,
  type ReflectionSummary,
} from "@/lib/reflections-db";
import { SITE_NAME } from "@/lib/site";

/**
 * The Friday Reflection panel (Oxford Blue, gold accents). Used on the homepage
 * and at the top of /friday-reflection.
 */
export function ReflectionFeature({
  reflection,
  headingId = "friday-reflection",
  showLinks = true,
  label = "Friday Reflection",
}: {
  reflection: Reflection;
  headingId?: string;
  showLinks?: boolean;
  /** Label shown with the date under the title. */
  label?: string;
}) {
  const lines = reflectionParagraphs(reflection.body_md);

  return (
    <div className="on-ink relative overflow-hidden rounded-xl bg-ink p-6 sm:p-8 md:p-14">
      <Orbit className="absolute -bottom-56 -right-56 h-[36rem] w-[36rem] text-primary" />
      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        {/* Left: reflection */}
        <div>
          <h2
            id={headingId}
            className="font-serif text-3xl leading-[1.08] text-foreground md:text-5xl"
          >
            {reflection.title}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {label},{" "}
            <time dateTime={reflection.publish_at}>
              {formatReflectionDate(reflection.publish_at, false)}
            </time>
          </p>

          <div className="mt-6 space-y-3 text-base leading-relaxed text-foreground/85">
            {lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {reflection.key_insight && (
            <p className="mt-6 font-serif text-lg font-semibold leading-snug text-primary md:text-xl">
              {reflection.key_insight}
            </p>
          )}
        </div>

        {/* Right: question + closing thought */}
        <div className="flex flex-col justify-between gap-10">
          {(reflection.weekend_prompt || reflection.question) && (
            <div className="border-t border-border pt-5">
              {reflection.weekend_prompt && (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {reflection.weekend_prompt}
                </p>
              )}
              {reflection.question && (
                <p className="mt-3 font-serif text-2xl leading-snug text-foreground md:text-3xl">
                  {reflection.question}
                </p>
              )}
            </div>
          )}

          {reflection.closing_quote && (
            <figure className="border-t border-border pt-5">
              <blockquote className="font-serif text-lg italic leading-relaxed text-foreground/90">
                &ldquo;{reflection.closing_quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{reflection.author}</span>,{" "}
                {SITE_NAME}
              </figcaption>
            </figure>
          )}
        </div>
      </div>

      <div className="relative mt-10 flex flex-col gap-5 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
        {reflection.hashtags.length > 0 ? (
          <p className="text-xs text-muted-foreground" aria-label="Hashtags">
            {reflection.hashtags.map((tag) => `#${tag}`).join(" ")}
          </p>
        ) : (
          <span />
        )}
        {showLinks && (
          <div className="flex shrink-0 flex-wrap items-center gap-5">
            <Link
              to="/friday-reflection/$slug"
              params={{ slug: reflection.slug }}
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-crimson-glow"
            >
              Read and share
            </Link>
            <Link
              to="/friday-reflection"
              className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              All reflections
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/** One earlier reflection in the archive list. */
export function ReflectionCard({ reflection }: { reflection: ReflectionSummary }) {
  return (
    <article className="group flex h-full flex-col border-t border-border pt-5">
      <h3 className="font-serif text-xl leading-snug text-foreground">
        <Link
          to="/friday-reflection/$slug"
          params={{ slug: reflection.slug }}
          className="group-hover:text-primary"
        >
          {reflection.title}
        </Link>
      </h3>
      <p className="mt-1 text-xs text-muted-foreground">
        <time dateTime={reflection.publish_at}>{formatReflectionDate(reflection.publish_at)}</time>
      </p>
      {reflection.key_insight && (
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">{reflection.key_insight}</p>
      )}
      {reflection.question && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reflection.question}</p>
      )}
    </article>
  );
}
