import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import {
  formatReflectionDate,
  reflectionParagraphs,
  type Reflection,
  type ReflectionSummary,
} from "@/lib/reflections-db";
import { FOOTER_TEXT, SITE_NAME } from "@/lib/site";

/**
 * The Friday Reflection panel (Oxford Blue, gold accents). Used on the homepage
 * and at the top of /friday-reflection. `headingLevel` keeps one <h1> per page.
 */
export function ReflectionFeature({
  reflection,
  headingId = "friday-reflection",
  showLinks = true,
  eyebrow = "Friday Reflection",
}: {
  reflection: Reflection;
  headingId?: string;
  showLinks?: boolean;
  eyebrow?: string;
}) {
  const lines = reflectionParagraphs(reflection.body_md);

  return (
    <div className="on-ink relative overflow-hidden rounded-2xl border border-primary/30 bg-ink p-6 sm:p-8 md:p-12">
      <span
        className="pointer-events-none absolute -right-2 -top-6 select-none font-serif text-[9rem] leading-none text-primary/10 md:text-[12rem]"
        aria-hidden="true"
      >
        &rdquo;
      </span>

      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        {/* Left: reflection */}
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            <span>{eyebrow}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <time
              dateTime={reflection.publish_at}
              className="tracking-[0.18em] text-muted-foreground"
            >
              {formatReflectionDate(reflection.publish_at, false)}
            </time>
          </div>
          <h2
            id={headingId}
            className="mt-3 font-serif text-3xl leading-tight text-foreground md:text-4xl"
          >
            {reflection.title}
          </h2>

          <div className="mt-6 space-y-3 text-base leading-relaxed text-foreground/85">
            {lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {reflection.key_insight && (
            <p className="mt-6 border-l-2 border-primary pl-4 font-serif text-lg italic text-foreground md:text-xl">
              {reflection.key_insight}
            </p>
          )}
        </div>

        {/* Right: weekend prompt + quote */}
        <div className="flex flex-col justify-between gap-8">
          {(reflection.weekend_prompt || reflection.question) && (
            <div className="rounded-xl border border-border bg-card/60 p-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Pause &amp; Reflect
              </div>
              {reflection.weekend_prompt && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {reflection.weekend_prompt}
                </p>
              )}
              {reflection.question && (
                <p className="mt-3 font-serif text-lg leading-snug text-foreground">
                  {reflection.question}
                </p>
              )}
            </div>
          )}

          {reflection.closing_quote && (
            <figure>
              <blockquote className="font-serif text-lg italic leading-relaxed text-foreground/90">
                &ldquo;{reflection.closing_quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4">
                <span className="block h-px w-12 bg-primary" aria-hidden="true" />
                <span className="mt-3 block font-serif text-base text-foreground">
                  {reflection.author}
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  {SITE_NAME}
                </span>
                <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {FOOTER_TEXT.motto}
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>

      <div className="relative mt-8 flex flex-col gap-5 border-t border-border/60 pt-6 md:flex-row md:items-center md:justify-between">
        {reflection.hashtags.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Hashtags">
            {reflection.hashtags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                #{tag}
              </li>
            ))}
          </ul>
        ) : (
          <span />
        )}
        {showLinks && (
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/friday-reflection/$slug"
              params={{ slug: reflection.slug }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground hover:opacity-90"
            >
              Read &amp; share <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/friday-reflection"
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary hover:bg-primary/10"
            >
              All reflections
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/** Compact card for the archive of earlier reflections. */
export function ReflectionCard({ reflection }: { reflection: ReflectionSummary }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 red-glow">
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
        <CalendarDays className="h-3.5 w-3.5" />
        <time dateTime={reflection.publish_at}>{formatReflectionDate(reflection.publish_at)}</time>
      </div>
      <h3 className="mt-3 font-serif text-xl leading-snug text-foreground">
        <Link
          to="/friday-reflection/$slug"
          params={{ slug: reflection.slug }}
          className="hover:text-primary"
        >
          {reflection.title}
        </Link>
      </h3>
      {reflection.key_insight && (
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">{reflection.key_insight}</p>
      )}
      {reflection.question && (
        <p className="mt-4 flex-1 border-l-2 border-primary pl-3 font-serif text-base italic leading-snug text-muted-foreground">
          {reflection.question}
        </p>
      )}
      <div className="mt-5 border-t border-border/60 pt-4">
        <Link
          to="/friday-reflection/$slug"
          params={{ slug: reflection.slug }}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
        >
          Read reflection <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
