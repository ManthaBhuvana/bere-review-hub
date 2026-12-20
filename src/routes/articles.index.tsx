import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "../components/site/PageHeader";
import { ArticleCard } from "../components/site/ArticleCard";
import { SubscribeForm } from "../components/site/SubscribeForm";
import { listPublishedArticles } from "@/lib/articles-db";
import { ARTICLES } from "../data/articles";
import { SITE_SHORT_NAME } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/articles/")({
  loader: async () => {
    try {
      return { articles: await listPublishedArticles(), failed: false };
    } catch (e) {
      console.error(e);
      return { articles: [], failed: true };
    }
  },
  head: () =>
    seo({
      title: `Articles & Insights | ${SITE_SHORT_NAME}`,
      ogTitle: "Articles & Insights | The Venugopal Bere Educational Review",
      description:
        "Research-informed articles on teacher professional development, instructional leadership, assessment and school improvement, published every Monday by Venugopal Bere.",
      keywords:
        "Teacher Professional Development, Instructional Leadership, Professional Learning, School Improvement, NEP 2020, NCF-SE 2023, Venugopal Bere",
      path: "/articles",
    }),
  component: ArticlesArchive,
});

function ArticlesArchive() {
  const { articles, failed } = Route.useLoaderData();
  const categories = useMemo(
    () => [...new Set(articles.map((a) => a.category))].sort(),
    [articles],
  );
  const [category, setCategory] = useState<string | null>(null);
  const shown = category ? articles.filter((a) => a.category === category) : articles;

  return (
    <>
      <PageHeader
        title="Research to Classroom Practice"
        lead="A new research-informed article every Monday on teacher professional development, instructional leadership, assessment and school improvement, with practical tools to take each idea into the classroom."
      />

      <section className="container-editorial py-12 md:py-16">
        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                  category === c
                    ? "border-ink bg-ink text-white"
                    : "border-border text-foreground/80 hover:border-primary hover:text-primary"
                }`}
              >
                {c ?? "All articles"}
              </button>
            ))}
          </div>
        )}

        {shown.length > 0 ? (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <div className="border-y border-border py-10 text-center">
            <h2 className="font-serif text-2xl text-foreground">
              {failed
                ? "Articles are temporarily unavailable"
                : "New articles are published every Monday"}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
              Subscribe to receive each new article as it is published.
            </p>
            <SubscribeForm className="mx-auto mt-6 max-w-md" location="articles_archive" />
          </div>
        )}
      </section>

      {/* The four pieces of Volume 1, Issue 1 */}
      <section className="container-editorial mb-20">
        <div className="border-t border-border pt-6">
          <h2 className="font-serif text-2xl text-foreground">Volume 1, Issue 1 (2026)</h2>
          <ul className="mt-4 grid gap-x-10 gap-y-2 sm:grid-cols-2">
            {ARTICLES.map((a) => (
              <li key={a.slug}>
                <Link
                  to="/articles/$slug"
                  params={{ slug: a.slug }}
                  className="text-base text-foreground/90 underline-offset-4 hover:text-primary hover:underline"
                >
                  <span>{a.shortTitle ?? a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
