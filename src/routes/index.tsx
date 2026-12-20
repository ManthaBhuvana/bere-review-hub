import { blurStyle } from "@/lib/blur-placeholders";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { SubscribeForm } from "../components/site/SubscribeForm";
import { ARTICLES, getFeaturedArticle } from "../data/articles";
import { ArticleCard } from "../components/site/ArticleCard";
import { listLatestArticlesSafe } from "@/lib/articles-db";
import { getLatestReflection } from "@/lib/reflections-db";
import { ReflectionFeature } from "../components/site/ReflectionFeature";
import { SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: Home,
  // Three most recent live articles — updates by itself each Monday.
  // …and the newest Friday Reflection (updates itself each Friday, 06:00 IST).
  loader: async () => {
    const [latestArticles, reflection] = await Promise.all([
      listLatestArticlesSafe(3),
      getLatestReflection(),
    ]);
    return { latestArticles, reflection };
  },

  head: () =>
    seo({
      title: `Venugopal Bere | Educational Consultant & Teacher Trainer, Hyderabad | ${SITE_SHORT_NAME}`,
      ogTitle: SITE_NAME,
      description:
        "An independent educational review connecting research, policy, leadership and classroom practice, with frameworks and tools for school leaders and teachers. Read Volume 1, Issue 1.",
      keywords:
        "Venugopal Bere, Teacher Professional Development, Educational Leadership, Teacher Education, Professional Learning, Instructional Leadership, NEP 2020, NCF-SE 2023, Competency-Based Education, School Improvement",
      path: "/",
    }),
});

function Home() {
  const featured = getFeaturedArticle();
  const latest = ARTICLES.filter((a) => a.slug !== featured.slug).slice(0, 3);
  const { latestArticles, reflection } = Route.useLoaderData();
  return (
    <>
      {/* Affiliation bar */}
      <div className="on-ink border-b border-white/10 bg-ink">
        <div className="container-editorial flex flex-col items-center gap-2 py-2.5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white p-0.5 ring-1 ring-primary/30">
              <img
                src="/mnr.webp"
                alt="MNR Scottsdale Group of Institutions"
                className="h-full w-full object-contain"
              />
            </span>
            <div className="text-left leading-tight">
              <p className="text-sm font-semibold text-foreground">Venugopal Bere</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Director, MNR Indo-English High Schools
              </p>
            </div>
          </div>

          <div className="leading-tight sm:text-right">
            <p className="text-xs font-semibold text-muted-foreground">
              MNR Scottsdale Group of Institutions
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Kukatpally, Miyapur and Santosh Nagar
            </p>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="on-ink border-b border-border/50 bg-ink">
        <div className="container-editorial grid gap-10 pt-10 sm:pt-16 md:pt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-6">
          <div className="pb-4 text-center lg:self-center lg:pb-24 lg:text-left">
            <h1 className="mx-auto max-w-4xl font-serif text-4xl leading-[1.05] text-foreground sm:text-6xl md:text-7xl lg:mx-0 lg:text-6xl xl:text-7xl">
              The Venugopal Bere Educational Review
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-foreground/90 sm:mt-8 md:text-lg lg:mx-0">
              {SITE_DESCRIPTION}
            </p>
            <p className="mx-auto mt-3 hidden max-w-2xl text-sm leading-relaxed text-muted-foreground sm:block md:text-base lg:mx-0">
              For principals, teachers, teacher educators, and policy leaders who take student
              learning seriously.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-9 lg:justify-start">
              <Link
                to="/current-issue"
                className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-crimson-glow"
              >
                Read Volume 1, Issue 1
              </Link>

              {featured.pdfUrl && (
                <a
                  href={featured.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-foreground/90 red-glow"
                >
                  <Download className="h-4 w-4" />
                  Download the full issue
                </a>
              )}
            </div>

            {/* Credentials */}
            <ul className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-border/60 pt-8 text-sm text-muted-foreground lg:mx-0 lg:justify-start">
              <li>More than 30 years in education</li>
              <li>CBSE Resource Person</li>
              <li>Aligned with NEP 2020 and NCF-SE 2023</li>
            </ul>
          </div>

          {/* Founder portrait, fading into the banner */}
          <figure className="relative mx-auto w-full max-w-85 self-end sm:max-w-100 lg:mr-0 lg:max-w-125">
            <img
              src="/hero-venugopal-bere.webp"
              alt="Portrait of Venugopal Bere, Founder and Editor of The Venugopal Bere Educational Review"
              width={960}
              height={1200}
              fetchPriority="high"
              className="block aspect-4/5 h-auto w-full object-cover object-top"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
              }}
            />
            <figcaption className="absolute bottom-8 right-2 text-right sm:right-6 lg:bottom-12 lg:right-4">
              <span className="block font-serif text-xl text-foreground">Venugopal Bere</span>
              <span className="mt-1 block text-sm text-muted-foreground">Founder and Editor</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Latest Articles (Articles & Insights), hidden until the first article is live */}
      {latestArticles.length > 0 && (
        <section className="container-editorial mt-16" aria-labelledby="latest-articles">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="latest-articles" className="font-serif text-3xl text-foreground md:text-4xl">
                Latest articles
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                A new article is published every Monday.
              </p>
            </div>
            <Link
              to="/articles"
              className="shrink-0 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              View all articles
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Friday Reflection, managed at /admin; the newest live one is shown here */}
      {reflection && (
        <section className="container-editorial mt-20" aria-labelledby="friday-reflection">
          <ReflectionFeature reflection={reflection} />
        </section>
      )}

      {/* Principal Feature, Volume 1, Issue 1 */}
      <section className="container-editorial mt-20" aria-labelledby="principal-feature">
        <article className="grid gap-8 border-t border-border pt-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2
              id="principal-feature"
              className="font-serif text-3xl leading-tight text-foreground md:text-5xl"
            >
              {featured.shortTitle ?? featured.title}
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">By {featured.author}</p>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-base leading-relaxed text-foreground/90">{featured.excerpt}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/articles/$slug"
                params={{ slug: featured.slug }}
                className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-crimson-glow"
              >
                Read in full
              </Link>

              {featured.pdfUrl && (
                <a
                  href={featured.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              )}
            </div>
          </div>
        </article>
      </section>

      {/* What the Review stands for */}
      <section className="container-editorial mt-16">
        <p className="max-w-3xl font-serif text-xl leading-relaxed text-foreground md:text-2xl">
          The Review rests on three commitments: research should shape practice, people should be
          developed before they are deployed, and student learning is the measure of success.
        </p>
      </section>

      {/* Explore the Review */}
      <section className="container-editorial mt-20" aria-labelledby="explore">
        <h2 id="explore" className="font-serif text-3xl text-foreground md:text-4xl">
          Explore the Review
        </h2>

        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {[
            {
              title: "About the author",
              desc: "Educational leader, teacher educator, CBSE Resource Person, and practitioner-scholar.",
              to: "/about",
            },
            {
              title: "Publications",
              desc: "Issues, guides, and working papers, organised by volume, issue, year, and theme.",
              to: "/publications",
            },
            {
              title: "Frameworks",
              desc: "Practice-Informed Conceptual Frameworks and tools for school leadership.",
              to: "/frameworks",
            },
            {
              title: "Resources",
              desc: "A growing professional library for school leaders, teachers, and teacher educators.",
              to: "/resources",
            },
          ].map(({ title, desc, to }) => (
            <li key={title} className="border-t border-border py-5">
              <Link to={to} className="group block">
                <h3 className="font-serif text-xl text-foreground group-hover:text-primary">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* More from the current issue */}
      {latest.length > 0 && (
        <section className="container-editorial mt-20" aria-labelledby="more-from-issue">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-from-issue" className="font-serif text-3xl text-foreground md:text-4xl">
              More from the current issue
            </h2>
            <Link
              to="/current-issue"
              className="shrink-0 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              View the full issue
            </Link>
          </div>

          <ul className="divide-y divide-border border-y border-border">
            {latest.map((article) => (
              <li key={article.slug} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                <div>
                  <h3 className="font-serif text-lg leading-snug text-foreground">
                    <Link
                      to="/articles/$slug"
                      params={{ slug: article.slug }}
                      className="hover:text-primary"
                    >
                      {article.shortTitle ?? article.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{article.tag}</p>
                </div>
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* About teaser */}
      <section className="container-editorial mt-20" aria-labelledby="about-founder">
        <div className="grid gap-8 md:grid-cols-[220px_1fr] md:items-center md:gap-12">
          <div className="mx-auto aspect-3/4 w-48 overflow-hidden rounded-lg bg-ink md:w-full">
            <img
              src="/about-venugopal-bere.webp"
              style={blurStyle("/about-venugopal-bere.webp")}
              alt="Venugopal Bere"
              width={900}
              height={1200}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div>
            <h2 id="about-founder" className="font-serif text-2xl text-foreground md:text-3xl">
              About Venugopal Bere
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Educational leader, teacher educator, CBSE Resource Person and practitioner-scholar.
              For more than 30 years he has connected educational research with school leadership
              and classroom practice as an Academic Director and teacher educator.
            </p>
            <Link
              to="/about"
              className="mt-5 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Read the full profile
            </Link>
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="container-editorial mb-20 mt-20">
        <div className="grid gap-6 border-t border-border pt-10 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <h2 className="font-serif text-2xl text-foreground md:text-3xl">
              Get new issues, essays, and frameworks in your inbox
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              No spam, only new publications and frameworks as they are released.
            </p>
          </div>
          <SubscribeForm className="w-full max-w-md" location="home" />
        </div>
      </section>
    </>
  );
}
