import { createFileRoute, Link } from "@tanstack/react-router";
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
        title="A Thought for the Weekend"
        lead="Every Friday, a short reflection for school leaders and teachers: one idea about professional practice, and one question to carry into the weekend."
      >
        <p className="text-sm text-muted-foreground">
          A new reflection is published every Friday. On Mondays, read{" "}
          <Link
            to="/articles"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Articles &amp; Insights
          </Link>
          .
        </p>
      </PageHeader>

      <section className="container-editorial py-12 md:py-16" aria-labelledby="this-week">
        {latest ? (
          <ReflectionFeature
            reflection={latest}
            headingId="this-week"
            label="This week's reflection"
          />
        ) : (
          <div className="border-y border-border py-10 text-center">
            <h2 id="this-week" className="font-serif text-2xl text-foreground">
              The first Friday Reflection is coming soon
            </h2>
          </div>
        )}
      </section>

      {earlier.length > 0 && (
        <section className="container-editorial pb-4" aria-labelledby="earlier">
          <h2 id="earlier" className="mb-6 font-serif text-3xl text-foreground">
            Earlier reflections
          </h2>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {earlier.map((r) => (
              <ReflectionCard key={r.slug} reflection={r} />
            ))}
          </div>
        </section>
      )}

      <section className="container-editorial my-16">
        <div className="grid gap-6 border-t border-border pt-10 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <h2 className="font-serif text-2xl text-foreground">Get each Friday Reflection</h2>
            <p className="mt-2 max-w-lg text-sm text-muted-foreground">
              Subscribe to receive every reflection, along with Monday's article and the monthly
              resource.
            </p>
          </div>
          <SubscribeForm className="w-full max-w-md" location="friday_reflection_archive" />
        </div>
      </section>
    </>
  );
}
