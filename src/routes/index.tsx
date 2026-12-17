import { blurStyle } from "@/lib/blur-placeholders";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Download,
  FileText,
  Search,
  Target,
  Users,
} from "lucide-react";
import { SubscribeForm } from "../components/site/SubscribeForm";
import { ARTICLES, getFeaturedArticle } from "../data/articles";
import { ArticleCard } from "../components/site/ArticleCard";
import { listLatestArticlesSafe } from "@/lib/articles-db";
import { SITE_DESCRIPTION, SITE_NAME, SITE_STRAPLINE, SITE_SHORT_NAME } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: Home,
  // Three most recent live articles — updates by itself each Monday.
  loader: async () => ({ latestArticles: await listLatestArticlesSafe(3) }),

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

// Update this block every Friday.
const FRIDAY_REFLECTION = {
  title: "Feedback or Professional Growth?",
  lead: [
    "Telling a teacher what went wrong is relatively easy.",
    "Helping a teacher understand why it happened requires professional insight.",
    "Supporting the teacher in developing a better approach requires instructional leadership.",
    "Returning to examine whether the change improved learning requires commitment.",
  ],
  highlight:
    "That is the difference between delivering feedback and developing teachers.",
  prompt: "This weekend, reflect on your most recent professional feedback conversation.",
  question:
    "Did it provide a judgement, a suggestion, or a meaningful pathway towards improvement?",
  quote:
    "Great educational leaders do not merely identify the distance between current practice and professional excellence. They help teachers bridge that distance.",
  hashtags: [
    "FridayReflection",
    "InstructionalLeadership",
    "TeacherGrowth",
    "ProfessionalLearning",
  ],
};

function Home() {
  const featured = getFeaturedArticle();
  const latest = ARTICLES.filter((a) => a.slug !== featured.slug).slice(0, 3);
  const { latestArticles } = Route.useLoaderData();
    return (
  <>
    {/* Affiliation bar */}
    <div className="on-ink border-b border-white/10 bg-ink">
      <div className="container-editorial flex flex-col items-center gap-2 py-2.5 text-center sm:flex-row sm:justify-between sm:text-left">
        {/* Left: logo + name + designation */}
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white p-0.5 ring-1 ring-primary/30">
            <img
  src="/mnr.webp"
  alt="MNR Scottsdale Group of Institutions"
  className="h-full w-full object-contain"
/>
          </span>
          <span className="hidden h-7 w-px bg-primary/40 sm:block" aria-hidden="true" />
          <div className="text-left leading-tight">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground">
                            Venugopal Bere
            </p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-primary">
              Director, MNR Indo-English High Schools
            </p>
          </div>
        </div>

        {/* Right: group + campuses */}
        {/* Right: group + campuses */}
<div className="leading-tight sm:text-right">
  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
    MNR Scottsdale Group of Institutions
  </p>
  <p className="mt-1 text-xs font-medium text-muted-foreground">
    Kukatpally <span className="mx-2 text-primary/60">|</span>
    Miyapur <span className="mx-2 text-primary/60">|</span>
    Santosh Nagar
  </p>
</div>
      </div>
    </div>

      {/* Hero */}
      <section className="on-ink relative overflow-hidden border-b border-border/50 bg-ink">

        <div className="container-editorial relative grid gap-10 pt-8 sm:pt-16 md:pt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-6">
          <div className="pb-4 text-center lg:self-center lg:pb-24 lg:text-left">
          <div className="mx-auto mb-5 inline-flex sm:mb-7 items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            Volume 1, Issue 1 · Inaugural Issue
          </div>

          <h1 className="mx-auto max-w-4xl font-serif text-4xl leading-[1.05] text-foreground sm:text-6xl md:text-7xl lg:mx-0 lg:text-6xl xl:text-7xl">
            The Venugopal Bere{" "}
            <span className="italic text-primary">Educational Review</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl font-serif text-lg italic sm:mt-6 sm:text-xl lg:mx-0 text-muted-foreground md:text-2xl">
            Research. Policy. Leadership. Practice.
          </p>

          {/* Ornamental divider */}
          <div className="mx-auto mt-6 hidden max-w-45 items-center gap-3 sm:flex lg:mx-0" aria-hidden="true">
            <span className="h-px flex-1 bg-primary/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
            <span className="h-px flex-1 bg-primary/40" />
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-base font-medium sm:mt-6 lg:mx-0 leading-relaxed text-foreground/90 md:text-lg">
            {SITE_DESCRIPTION}
          </p>
          <p className="mx-auto mt-3 hidden max-w-2xl text-sm leading-relaxed sm:block lg:mx-0 text-muted-foreground md:text-base">
            For principals, teachers, teacher educators, and policy leaders who take student
            learning seriously.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-9 lg:justify-start">
            <Link
              to="/current-issue"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-crimson-glow"
            >
              Read Online
              <ArrowRight className="h-4 w-4" />
            </Link>

            {featured.pdfUrl && (
              <a
                href={featured.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-foreground/90 red-glow"
              >
                <Download className="h-4 w-4" />
                Download Full Issue
              </a>
            )}
          </div>

          {/* Credibility strip */}
          <div className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:mx-0 lg:justify-start lg:gap-x-4 lg:text-[11px] lg:tracking-wider xl:gap-x-6 border-t border-border/60 pt-8 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <span>30+ Years in Education</span>
            <span className="hidden text-primary/50 sm:inline">•</span>
            <span>CBSE Resource Person</span>
            <span className="hidden text-primary/50 sm:inline">•</span>
            <span>NEP 2020 &amp; NCF-SE 2023 Aligned</span>
          </div>
          </div>

          {/* Founder portrait — toned in the site's Oxford blue and gold, fading into the banner */}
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
              <span className="ml-auto mb-3 block h-px w-12 bg-primary" aria-hidden="true" />
              <span className="block font-serif text-xl text-foreground">Venugopal Bere</span>
              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Founder &amp; Editor
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Latest Articles (Articles & Insights) — hidden until the first article is live */}
      {latestArticles.length > 0 && (
        <section className="container-editorial mt-16" aria-labelledby="latest-articles">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Articles &amp; Insights · Every Monday
              </div>
              <h2 id="latest-articles" className="mt-2 font-serif text-3xl text-foreground md:text-4xl">
                Latest Articles
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              View all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

          {/* Friday Reflection */}
      <section className="container-editorial mt-16" aria-labelledby="friday-reflection">
        <div className="on-ink relative overflow-hidden rounded-2xl border border-primary/30 bg-ink p-8 md:p-12">
          <span
            className="pointer-events-none absolute -right-2 -top-6 select-none font-serif text-[9rem] leading-none text-primary/10 md:text-[12rem]"
            aria-hidden="true"
          >
            &rdquo;
          </span>

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
            {/* Left: reflection */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Friday Reflection
              </div>
              <h2
                id="friday-reflection"
                className="mt-3 font-serif text-3xl leading-tight text-foreground md:text-4xl"
              >
                {FRIDAY_REFLECTION.title}
              </h2>

              <div className="mt-6 space-y-3 text-base leading-relaxed text-foreground/85">
                {FRIDAY_REFLECTION.lead.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <p className="mt-6 border-l-2 border-primary pl-4 font-serif text-lg italic text-foreground md:text-xl">
                {FRIDAY_REFLECTION.highlight}
              </p>
            </div>

            {/* Right: weekend prompt + quote */}
            <div className="flex flex-col justify-between gap-8">
              <div className="rounded-xl border border-border bg-card/60 p-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Pause &amp; Reflect
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {FRIDAY_REFLECTION.prompt}
                </p>
                <p className="mt-3 font-serif text-lg leading-snug text-foreground">
                  {FRIDAY_REFLECTION.question}
                </p>
              </div>

              <figure>
                <blockquote className="font-serif text-lg italic leading-relaxed text-foreground/90">
                  &ldquo;{FRIDAY_REFLECTION.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4">
                  <span className="block h-px w-12 bg-primary" aria-hidden="true" />
                  <span className="mt-3 block font-serif text-base text-foreground">
                    Venugopal Bere
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                    The Venugopal Bere Educational Review
                  </span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    Research • Reflect • Lead • Transform
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <ul className="relative mt-8 flex flex-wrap gap-2 border-t border-border/60 pt-6">
            {FRIDAY_REFLECTION.hashtags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                #{tag}
              </li>
            ))}
          </ul>
        </div>
      </section>
      
      {/* Principal Feature — Volume 1, Issue 1 */}
      <section className="container-editorial mt-16">
        <div className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Principal Feature
        </div>

        <article className="grid gap-0 overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
          <div className="bg-linear-to-br from-primary/40 via-primary/15 to-transparent p-10 md:p-14">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              {featured.volume}
            </div>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-foreground md:text-5xl">
              {featured.shortTitle ?? featured.title}
            </h2>

            <p className="mt-4 text-sm text-muted-foreground">By {featured.author}</p>
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="text-base leading-relaxed text-foreground/90">{featured.excerpt}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/articles/$slug"
                params={{ slug: featured.slug }}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Read in full
                <ArrowRight className="h-4 w-4" />
              </Link>

              {featured.pdfUrl && (
                <a
                  href={featured.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              )}
            </div>
          </div>
        </article>
      </section>

      {/* Three Pillars */}
      <section className="container-editorial mt-16">
        <dl className="grid gap-6 border-y border-border py-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
          {[
            { title: "Evidence-Informed", description: "Research shapes practice" },
            { title: "People First", description: "Develop before deploy" },
            { title: "Student Learning", description: "The measure of success" },
          ].map(({ title, description }) => (
            <div key={title} className="sm:px-6 sm:first:pl-0">
              <dt className="font-serif text-lg text-foreground">{title}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Explore the Review */}
      <section className="container-editorial mt-16">
        <div className="mb-6">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Explore
          </div>
          <h2 className="mt-2 font-serif text-3xl text-foreground md:text-4xl">
            Explore the Review
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BookOpen,
              title: "About the Author",
              desc: "Educational leader, teacher educator, CBSE Resource Person, and practitioner-scholar.",
              to: "/about",
            },
            {
              icon: FileText,
              title: "Publications",
              desc: "Issues, guides, and working papers, organised by volume, issue, year, and theme.",
              to: "/publications",
            },
            {
              icon: Compass,
              title: "Frameworks",
              desc: "Practice-Informed Conceptual Frameworks and tools for school leadership.",
              to: "/frameworks",
            },
            {
              icon: Users,
              title: "Resources",
              desc: "A growing professional library for school leaders, teachers, and teacher educators.",
              to: "/resources",
            },
          ].map(({ icon: Icon, title, desc, to }) => (
            <Link
              key={title}
              to={to}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 red-glow transition-colors hover:border-primary/50"
            >
              <h3 className="mt-4 font-serif text-lg text-foreground">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Explore
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest from the Review */}
      {latest.length > 0 && (
        <section className="container-editorial mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Volume 1, Issue 1
              </div>
              <h2 className="mt-2 font-serif text-3xl text-foreground md:text-4xl">
                More from the Current Issue
              </h2>
            </div>

            <Link
              to="/current-issue"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              View full issue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {latest.map((article) => (
              <article
                key={article.slug}
                className="flex h-full flex-col rounded-xl border border-border bg-card p-6 red-glow"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  {article.tag}
                </span>
                <h3 className="mt-3 line-clamp-2 font-serif text-lg leading-snug text-foreground">
                  <Link to="/articles/$slug" params={{ slug: article.slug }} className="hover:text-primary">
                    {article.shortTitle ?? article.title}
                  </Link>
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
                <Link
                  to="/articles/$slug"
                  params={{ slug: article.slug }}
                  className="mt-4 text-xs font-semibold text-primary hover:underline"
                >
                  Read more →
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* About teaser */}
      <section className="container-editorial mt-16">
        <div className="on-ink grid gap-8 rounded-2xl border border-border bg-ink p-8 md:grid-cols-[220px_1fr] md:items-center md:p-12">
          <div className="mx-auto aspect-3/4 w-48 overflow-hidden rounded-xl bg-ink ring-1 ring-primary/30 md:w-full">
            <img src="/about-venugopal-bere.webp" style={blurStyle("/about-venugopal-bere.webp")} alt="Venugopal Bere" width={900} height={1200} loading="lazy" className="h-full w-full object-cover object-top" />
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              About the Founder &amp; Editor
            </div>
            <h2 className="mt-3 font-serif text-2xl text-foreground md:text-3xl">
              Venugopal Bere: Educational Leader | Teacher Educator | CBSE Resource Person |
              Practitioner-Scholar
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              30+ years bridging educational research with school leadership and classroom
              practice as Academic Director, CBSE Resource Person, and teacher educator.
            </p>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Read the full profile
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="container-editorial mb-20 mt-16">
        <div className="rounded-2xl border border-primary/30 bg-card p-8 text-center md:p-12">
          <h2 className="font-serif text-2xl text-foreground md:text-3xl">
            Get new issues, essays, and frameworks in your inbox
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            No spam, just new publications and frameworks as they are released.
          </p>
          <SubscribeForm className="mx-auto mt-6 max-w-md" location="home" />
        </div>
      </section>
    </>
  );
}