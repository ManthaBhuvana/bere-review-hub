import { Orbit } from "@/components/site/Orbit";
import { safeJsonLd } from "@/lib/json-ld";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { Eye } from "lucide-react";
import { SafeImage } from "../components/site/SafeImage";
import { ShareButtons } from "../components/site/ShareButtons";
import { SubscribeForm } from "../components/site/SubscribeForm";
import {
  formatReflectionDate,
  getReflection,
  getReflectionNeighbours,
  getReflectionPreview,
  reflectionParagraphs,
  reflectionSummary,
  type Reflection,
} from "@/lib/reflections-db";
import { track } from "@/lib/analytics";
import { COPYRIGHT_NOTICE, SITE_NAME, SITE_SHORT_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import { seo } from "@/lib/seo";

type Neighbour = { slug: string; title: string; publish_at: string } | null;

export const Route = createFileRoute("/friday-reflection/$slug")({
  validateSearch: (search: Record<string, unknown>): { preview?: string } =>
    typeof search.preview === "string" ? { preview: search.preview } : {},
  loaderDeps: ({ search }) => ({ preview: search.preview }),

  loader: async ({ params, deps }) => {
    const reflection = deps.preview
      ? await getReflectionPreview(params.slug, deps.preview)
      : await getReflection(params.slug);
    if (!reflection) throw notFound();
    const { previous, next } = deps.preview
      ? { previous: null, next: null }
      : await getReflectionNeighbours(reflection.publish_at);
    return { reflection, preview: !!deps.preview, previous, next };
  },

  head: ({ loaderData }) =>
    loaderData ? reflectionHead(loaderData.reflection, loaderData.preview) : {},
  component: ReflectionPage,
});

function reflectionHead(r: Reflection, preview: boolean) {
  const path = `/friday-reflection/${r.slug}`;
  const url = absoluteUrl(path);
  const description = r.seo_description ?? reflectionSummary(r, 160);
  const image = r.image_url
    ? r.image_url.startsWith("http")
      ? r.image_url
      : absoluteUrl(r.image_url)
    : undefined;
  const base = seo({
    title: `${r.title} | Friday Reflection | ${SITE_SHORT_NAME}`,
    ogTitle: `Friday Reflection: ${r.title}`,
    description,
    keywords: `Friday Reflection, ${r.hashtags.join(", ")}, ${r.author}`,
    path,
    type: "article",
    image,
    imageAlt: r.image_alt ?? undefined,
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: r.title,
        description,
        inLanguage: "en-IN",
        articleSection: "Friday Reflection",
        keywords: r.hashtags.join(", "),
        datePublished: r.publish_at,
        dateModified: r.updated_at > r.publish_at ? r.updated_at : r.publish_at,
        image: image ?? `${SITE_URL}/og-image-v2.jpg`,
        mainEntityOfPage: url,
        isPartOf: { "@type": "CreativeWorkSeries", name: "Friday Reflection" },
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: r.author },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Friday Reflection",
            item: `${SITE_URL}/friday-reflection`,
          },
          { "@type": "ListItem", position: 3, name: r.title, item: url },
        ],
      },
    ],
  };
  return {
    meta: [
      ...base.meta,
      ...(preview ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { property: "article:author", content: r.author },
      { property: "article:published_time", content: r.publish_at },
      { property: "article:section", content: "Friday Reflection" },
    ],
    links: base.links,
    scripts: preview ? [] : [{ type: "application/ld+json", children: safeJsonLd(jsonLd) }],
  };
}

function ReflectionPage() {
  const { reflection: r, preview, previous, next } = Route.useLoaderData();
  const url = absoluteUrl(`/friday-reflection/${r.slug}`);
  const lines = reflectionParagraphs(r.body_md);
  const isLive = r.status === "approved" && new Date(r.publish_at) <= new Date();

  useEffect(() => {
    if (!preview) track("reflection_view", { reflection_slug: r.slug, reflection_title: r.title });
  }, [r.slug, r.title, preview]);

  return (
    <>
      {preview && (
        <div className="sticky top-16 z-30 border-b border-amber-300 bg-amber-50 text-amber-950 lg:top-20">
          <div className="container-editorial flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-xs">
            <Eye className="h-4 w-4" />
            <strong>Editorial preview, not public.</strong>
            <span>
              Status: <b>{r.status.replace("_", " ")}</b>. Scheduled for{" "}
              {formatReflectionDate(r.publish_at)}, 6:00 am IST{isLive ? " (already live)" : ""}
            </span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="on-ink relative overflow-hidden bg-ink">
        <Orbit className="absolute -right-40 -top-44 h-136 w-136 text-primary md:-right-24" />
        <div className="container-editorial relative py-12 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link
              to="/friday-reflection"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Friday Reflection
            </Link>
          </nav>
          <h1 className="mt-6 max-w-4xl font-serif text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
            {r.title}
          </h1>
          <p className="mt-5 text-sm text-muted-foreground">
            By <span className="font-semibold text-foreground">{r.author}</span>,{" "}
            <time dateTime={r.publish_at}>{formatReflectionDate(r.publish_at)}</time>
          </p>
        </div>
      </header>

      <SafeImage
        src={r.image_url ?? undefined}
        alt={r.image_alt ?? ""}
        className="aspect-1200/630 w-full object-cover"
        fetchPriority="high"
      >
        {(image) => (
          <div className="container-editorial -mb-4 mt-8 md:mt-10">
            <figure className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border">
              {image}
            </figure>
          </div>
        )}
      </SafeImage>

      <div className="container-editorial py-12 md:py-16">
        <article className="mx-auto max-w-3xl">
          {/* Opening lines */}
          <div className="space-y-5 font-serif text-xl leading-relaxed text-foreground/90 md:text-2xl">
            {lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {r.key_insight && (
            <p className="mt-10 font-serif text-2xl font-semibold leading-snug text-foreground md:text-3xl">
              {r.key_insight}
            </p>
          )}

          {/* Pause & Reflect */}
          {(r.weekend_prompt || r.question) && (
            <section
              className="mt-12 border-y border-border py-8"
              aria-label="Question to reflect on"
            >
              {r.weekend_prompt && (
                <p className="text-base leading-relaxed text-muted-foreground">
                  {r.weekend_prompt}
                </p>
              )}
              {r.question && (
                <p className="mt-2 font-serif text-xl leading-relaxed text-foreground md:text-2xl">
                  {r.question}
                </p>
              )}
            </section>
          )}

          {/* Closing thought */}
          {r.closing_quote && (
            <figure className="mt-12 text-center">
              <blockquote className="mx-auto max-w-2xl font-serif text-xl italic leading-relaxed text-foreground md:text-2xl">
                &ldquo;{r.closing_quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{r.author}</span>, {SITE_NAME}
              </figcaption>
            </figure>
          )}

          {r.hashtags.length > 0 && (
            <p className="mt-8 text-center text-xs text-muted-foreground" aria-label="Hashtags">
              {r.hashtags.map((tag) => `#${tag}`).join(" ")}
            </p>
          )}

          {/* Related article / LinkedIn */}
          {(r.related_article || r.linkedin_url) && (
            <ul className="mt-12 space-y-2 text-base">
              {r.related_article && (
                <li>
                  This reflection follows the article{" "}
                  <Link
                    to="/articles/$slug"
                    params={{ slug: r.related_article.slug }}
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {r.related_article.title}
                  </Link>
                  .
                </li>
              )}
              {r.linkedin_url && (
                <li>
                  <a
                    href={r.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Discuss this reflection on LinkedIn
                  </a>
                </li>
              )}
            </ul>
          )}

          {/* Share */}
          <section className="mt-12 flex flex-wrap items-center gap-4 border-t border-border pt-6">
            <h2 className="text-sm font-semibold text-foreground">Share this reflection</h2>
            <div>
              <ShareButtons url={url} title={`Friday Reflection: ${r.title}`} slug={r.slug} />
            </div>
          </section>

          {/* Previous / Next */}
          {(previous || next) && (
            <nav
              aria-label="More reflections"
              className="mt-12 grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <NeighbourLink n={previous} dir="prev" />
              ) : (
                <span className="hidden sm:block" />
              )}
              {next && <NeighbourLink n={next} dir="next" />}
            </nav>
          )}

          <div className="mt-8">
            <Link
              to="/friday-reflection"
              className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              All Friday Reflections
            </Link>
          </div>

          <section className="mt-12 border-t border-border pt-8">
            <h2 className="font-serif text-xl text-foreground">A new reflection every Friday</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Subscribe to receive each reflection and Monday's article as they are published.
            </p>
            <SubscribeForm className="mt-4 max-w-md" location="friday_reflection" />
          </section>

          <p className="mt-10 border-t border-border/60 pt-5 text-xs text-muted-foreground">
            {COPYRIGHT_NOTICE}
          </p>
        </article>
      </div>
    </>
  );
}

function NeighbourLink({ n, dir }: { n: NonNullable<Neighbour>; dir: "prev" | "next" }) {
  return (
    <Link
      to="/friday-reflection/$slug"
      params={{ slug: n.slug }}
      className={`group block ${dir === "next" ? "sm:text-right" : ""}`}
    >
      <span className="block text-xs text-muted-foreground">
        {dir === "prev" ? "Previous" : "Next"}, {formatReflectionDate(n.publish_at, false)}
      </span>
      <span className="mt-1 block font-serif text-lg text-foreground group-hover:text-primary">
        {n.title}
      </span>
    </Link>
  );
}
