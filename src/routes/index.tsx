import { blurStyle } from "@/lib/blur-placeholders";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { IssueBook } from "../components/site/IssueBook";
import { Orbit } from "../components/site/Orbit";
import { PillarsDiagram } from "../components/site/PillarsDiagram";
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

const COMMITMENTS = [
  "Research should shape practice.",
  "People should be developed before they are deployed.",
  "Student learning is the measure of success.",
];

const EXPLORE = [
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
] as const;

function Home() {
  const featured = getFeaturedArticle();
  const contents = ARTICLES.filter((a) => a.slug !== featured.slug).slice(0, 3);
  const { latestArticles, reflection } = Route.useLoaderData();
  const [leadArticle, ...otherArticles] = latestArticles;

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
                className="h-full w-full rounded-[calc(var(--radius-md)-0.125rem)] object-contain"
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

      {/* Masthead */}
      <section className="on-ink relative overflow-hidden bg-ink">
        <div className="container-editorial relative grid pt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-6 lg:pt-0">
          <div className="lg:self-center lg:py-12">
            <h1 className="enter font-serif text-foreground">
              <span className="block text-[clamp(1.25rem,2vw,1.75rem)] leading-tight tracking-[-0.016em]">
                The Venugopal Bere{" "}
              </span>
              <span className="mt-1 block text-[clamp(2.75rem,5.6vw,4.75rem)] italic leading-[0.98] tracking-[-0.032em] text-primary">
                Educational <br />
                Review
              </span>
            </h1>

            <p className="enter enter-2 mt-6 max-w-lg text-base leading-relaxed text-foreground/90 md:text-lg">
              {SITE_DESCRIPTION}
            </p>

            <div className="enter enter-3 mt-7 flex flex-wrap items-center gap-3 md:mt-9">
              <Link
                to="/current-issue"
                className="inline-flex items-center rounded-md btn-gold px-5 py-2.5 text-sm font-semibold"
              >
                Read Volume 1, Issue 1
              </Link>

              {featured.pdfUrl && (
                <a
                  href={featured.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md hover-mix border border-foreground/30 px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
                >
                  <Download className="h-4 w-4" />
                  Download the full issue
                </a>
              )}
            </div>
          </div>

          {/* Founder portrait, fading into the banner */}
          <figure className="relative mx-auto mt-8 w-full max-w-80 self-end sm:max-w-96 lg:mr-0 lg:mt-10 lg:w-96 lg:max-w-none xl:w-104">
            <Orbit
              open
              className="orbit-fade absolute left-1/2 top-[52%] aspect-square w-[155%] -translate-x-1/2 -translate-y-1/2 text-primary"
            />
            <img
              src="/hero-venugopal-bere-720.webp"
              srcSet="/hero-venugopal-bere-480.webp 480w, /hero-venugopal-bere-720.webp 720w, /hero-venugopal-bere.webp 960w"
              sizes="(min-width: 1280px) 416px, (min-width: 1024px) 384px, (min-width: 640px) 384px, 320px"
              alt="Portrait of Venugopal Bere, Founder and Editor of The Venugopal Bere Educational Review"
              width={960}
              height={1200}
              fetchPriority="high"
              className="portrait-fade relative block aspect-4/5 h-auto w-full object-cover object-top"
            />
            <figcaption className="absolute bottom-6 right-0 text-right lg:bottom-20">
              <span className="block font-serif text-xl text-foreground">Venugopal Bere</span>
              <span className="mt-1 block text-sm text-foreground/75">Founder and Editor</span>
            </figcaption>
          </figure>
        </div>

        {/* Credentials */}
        <div className="relative border-t border-border">
          <ul className="container-editorial grid divide-y divide-border text-sm text-foreground/85 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <li className="py-4 sm:py-5 sm:pr-6">More than 30 years in education</li>
            <li className="py-4 sm:px-6 sm:py-5">CBSE Resource Person</li>
            <li className="py-4 sm:py-5 sm:pl-6">Aligned with NEP 2020 and NCF-SE 2023</li>
          </ul>
        </div>
      </section>

      {/* Latest Articles (Articles & Insights), hidden until the first article is live */}
      {leadArticle && (
        <section className="container-editorial mt-16 md:mt-24" aria-labelledby="latest-articles">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
            <div>
              <h2
                id="latest-articles"
                className="trim-cap font-serif text-4xl text-foreground md:text-5xl"
              >
                Latest articles
              </h2>
              <p className="mt-5 text-base text-muted-foreground">
                A new article is published every Monday.
              </p>
            </div>
            <Link
              to="/articles"
              className="shrink-0 text-base font-semibold text-primary underline-offset-4 hover:underline"
            >
              View all articles
            </Link>
          </div>

          <div
            className={
              otherArticles.length > 0
                ? "grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]"
                : "max-w-4xl"
            }
          >
            <div className="reveal">
              <ArticleCard article={leadArticle} lead />
            </div>
            {otherArticles.length > 0 && (
              <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-1">
                {otherArticles.map((a) => (
                  <div key={a.slug} className="reveal">
                    <ArticleCard article={a} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Principal Feature, Volume 1, Issue 1, with its contents */}
      <section className="mt-20 bg-ash md:mt-24" aria-labelledby="principal-feature">
        <div className="container-editorial grid gap-12 py-16 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-20 md:py-20">
          <IssueBook className="mx-auto w-56 md:w-60 lg:w-72" />

          <div>
            <h2
              id="principal-feature"
              className="trim-cap font-serif text-4xl leading-[1.05] text-foreground md:text-5xl"
            >
              {featured.shortTitle ?? featured.title}
            </h2>
            <p className="mt-6 text-sm text-muted-foreground">By {featured.author}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/90">
              {featured.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/articles/$slug"
                params={{ slug: featured.slug }}
                className="inline-flex items-center rounded-md btn-gold px-5 py-2.5 text-sm font-semibold"
              >
                Read in full
              </Link>

              {featured.pdfUrl && (
                <a
                  href={featured.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md hover-mix border border-foreground/25 px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              )}
            </div>

            {contents.length > 0 && (
              <div className="mt-12">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-foreground/20 pb-3">
                  <h3 className="font-serif text-xl text-foreground">
                    More from the current issue
                  </h3>
                  <Link
                    to="/current-issue"
                    className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    View the full issue
                  </Link>
                </div>
                <ul className="divide-y divide-border">
                  {contents.map((article) => (
                    <li key={article.slug}>
                      <Link
                        to="/articles/$slug"
                        params={{ slug: article.slug }}
                        className="group grid gap-1 py-4 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-6"
                      >
                        <span className="font-serif text-lg leading-snug text-foreground group-hover:text-primary">
                          {article.shortTitle ?? article.title}
                        </span>
                        <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {article.excerpt}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Friday Reflection, managed at /admin; the newest live one is shown here */}
      {reflection && (
        <section className="container-editorial mt-20 md:mt-24" aria-labelledby="friday-reflection">
          <ReflectionFeature reflection={reflection} />
        </section>
      )}

      {/* What the Review stands for */}
      <section
        className="container-editorial mt-20 grid items-center gap-12 md:mt-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20"
        aria-labelledby="commitments"
      >
        <div>
          <h2 id="commitments" className="text-lg font-normal text-muted-foreground">
            The Review rests on three commitments
          </h2>
          <ul className="mt-6">
            {COMMITMENTS.map((c) => (
              <li
                key={c}
                className="reveal border-t border-border py-5 font-serif text-[clamp(1.25rem,2vw,1.625rem)] leading-snug text-foreground last:border-b"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
        <PillarsDiagram className="mx-auto w-full max-w-sm" />
      </section>

      {/* Explore the Review */}
      <section className="container-editorial mt-20 md:mt-24" aria-labelledby="explore">
        <h2 id="explore" className="trim-cap font-serif text-4xl text-foreground md:text-5xl">
          Explore the Review
        </h2>

        <ul className="mt-8 border-b border-border md:mt-10">
          {EXPLORE.map(({ title, desc, to }) => (
            <li key={title} className="border-t border-border">
              <Link
                to={to}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] md:py-5"
              >
                <h3 className="font-serif text-xl text-foreground group-hover:text-primary md:text-2xl">
                  {title}
                </h3>
                <p className="col-start-1 text-base leading-relaxed text-muted-foreground md:col-start-2">
                  {desc}
                </p>
                <ArrowRight
                  aria-hidden="true"
                  className="col-start-2 row-span-2 row-start-1 h-5 w-5 text-primary transition-transform duration-300 group-hover:translate-x-1.5 md:col-start-3 md:row-span-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* About teaser */}
      <section className="container-editorial mt-20 md:mt-24" aria-labelledby="about-founder">
        <div className="grid gap-8 md:grid-cols-[260px_1fr] md:items-center md:gap-16">
          <div className="mx-auto aspect-3/4 w-56 overflow-hidden rounded-lg bg-ink md:w-full">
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
            <h2
              id="about-founder"
              className="trim-cap font-serif text-4xl text-foreground md:text-5xl"
            >
              About Venugopal Bere
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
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
      <section className="container-editorial mb-20 mt-20 md:mt-24">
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
