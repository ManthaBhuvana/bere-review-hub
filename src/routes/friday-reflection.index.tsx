import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PageHeader } from "../components/site/PageHeader";
import { ReflectionCard, ReflectionFeature } from "../components/site/ReflectionFeature";
import { SubscribeForm } from "../components/site/SubscribeForm";
import { getLatestReflection, listReflections } from "@/lib/reflections-db";
import { SITE_SHORT_NAME } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/friday-reflection/")({
  loader: async () => {
    const [latest, list] = await Promise.all([getLatestReflection(), listReflections()]);
    return { latest, earlier: list.reflections.filter((r) => r.slug !== latest?.slug) };
  },
  head: () =>
    seo({
      title: `Friday Reflection | ${SITE_SHORT_NAME}`,
      ogTitle: "Friday Reflection | The Venugopal Bere Educational Review",
      description:
        "A short reflection for school leaders and teachers every Friday from Venugopal Bere, with one idea and one question to think about over the weekend.",
      keywords:
        "Friday Reflection, Instructional Leadership, Teacher Growth, Professional Learning, Reflective Practice, School Leadership, Venugopal Bere",
      path: "/friday-reflection",
    }),
  component: FridayReflectionArchive,
});

function FridayReflectionArchive() {
  const { latest, earlier } = Route.useLoaderData();

  return (
    <>
      <PageHeader
        eyebrow="Friday Reflection"
        title="A Thought for the Weekend"
        lead="Every Friday, a short reflection for school leaders and teachers: one idea about professional practice, and one question to carry into the weekend."
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" /> New every Friday
          </span>
          <Link
            to="/articles"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            Monday: Articles &amp; Insights <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </PageHeader>

      <section className="container-editorial py-12 md:py-16" aria-labelledby="this-week">
        {latest ? (
          <ReflectionFeature
            reflection={latest}
            headingId="this-week"
            eyebrow="This Week's Reflection"
          />
        ) : (
          <div className="rounded-2xl border border-border bg-card p-10 text-center">
            <h2 id="this-week" className="font-serif text-2xl text-foreground">
              The first Friday Reflection is coming soon
            </h2>
          </div>
        )}
      </section>

      {earlier.length > 0 && (
        <section className="container-editorial pb-4" aria-labelledby="earlier">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Archive
              </div>
              <h2 id="earlier" className="mt-2 font-serif text-3xl text-foreground">
                Earlier Reflections
              </h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {earlier.map((r) => (
              <ReflectionCard key={r.slug} reflection={r} />
            ))}
          </div>
        </section>
      )}

      <section className="container-editorial my-16">
        <div className="rounded-2xl border border-primary/30 bg-card p-6 text-center md:p-10">
          <h2 className="font-serif text-2xl text-foreground">Get each Friday Reflection</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Subscribe to receive every reflection, along with Monday's article and the monthly
            resource.
          </p>
          <SubscribeForm className="mx-auto mt-5 max-w-md" location="friday_reflection_archive" />
        </div>
      </section>
    </>
  );
}
