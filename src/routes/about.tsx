import { blurStyle } from "@/lib/blur-placeholders";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BookOpen, Building2, GraduationCap, Users } from "lucide-react";
import {
  FOUNDER_NAME,
  FOUNDER_TITLE,
  LINKEDIN_URL,
  BUSINESS_PROFILE_URL,
  SITE_SHORT_NAME,
} from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  component: About,
  head: () =>
    seo({
      title: `About Venugopal Bere | ${SITE_SHORT_NAME}`,
      ogTitle: "About Venugopal Bere, Founder & Editor",
      description:
        "Venugopal Bere, Founder & Editor: Academic Director, Teacher Educator, and CBSE Resource Person with 30+ years bridging educational research, leadership, and classroom practice.",
      keywords:
        "Venugopal Bere, Educational Leadership, Teacher Education, CBSE Resource Person, Instructional Leadership, Teacher Professional Development, NEP 2020, NCF-SE 2023",
      path: "/about",
    }),
});

const TRAINING_PHOTOS = [
  {
    src: "/images/training/photo-1.webp",
    alt: "National Curriculum Framework for School Education 2023",
  },
  {
    src: "/images/training/photo-2.webp",
    alt: "In-service Teacher Trainings",
  },
  {
    src: "/images/training/photo-3.webp",
    alt: "Workshop on NEP 2020",
  },
  {
    src: "/images/training/photo-4.webp",
    alt: "In-service Teacher Trainings",
  },
];

const CREDENTIALS = [
  {
    icon: Award,
    label: "30+ Years",
    sub: "in Education",
  },
  {
    icon: Building2,
    label: "Academic Director",
    sub: "Multiple Campuses",
  },
  {
    icon: Users,
    label: "CBSE Resource Person",
    sub: "Capacity Building",
  },
  {
    icon: BookOpen,
    label: "Teacher Educator",
    sub: "Professional Learning",
  },
  {
    icon: GraduationCap,
    label: "Leadership Practitioner",
    sub: "School Improvement",
  },
];

const INTERESTS = [
  "Teacher Professional Development",
  "Instructional Leadership",
  "Competency-Based Education",
  "Assessment for Learning",
  "School Improvement & Organisational Learning",
  "Professional Learning Communities",
  "Artificial Intelligence in Education",
  "Future-Ready School Transformation",
  "Educational Policy Implementation",
  "Leadership Mentoring & Capacity Building",
];

const PROGRAMMES = [
  "CBSE Capacity Building Programmes for principals & teachers",
  "School-wide instructional leadership workshops",
  "Professional learning community (PLC) design sessions",
  "Competency-based assessment & rubric-writing clinics",
  "Digital citizenship & cyber-safety sessions for parents and students",
  "Academic coordinator coaching-skills programmes",
];

const ENGAGEMENTS = [
  "CBSE Resource Person, Capacity Building Programmes",
  "Academic Director across multiple school campuses",
  "Keynote speaker at educator conferences and convocations",
  "Contributor of practitioner frameworks and toolkits for school leaders",
];

const TESTIMONIALS: {
  quote: string;
  name: string;
  role: string;
}[] = [];

function About() {
  return (
    <>
      <div className="container-editorial grid gap-10 py-12 md:py-16 lg:grid-cols-[320px_1fr] lg:gap-16">
        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {/* Author Image */}
          <div className="overflow-hidden rounded-lg">
            <div className="relative aspect-3/4 w-full overflow-hidden bg-ink">
              <img
                src="/about-venugopal-bere.webp"
                style={blurStyle("/about-venugopal-bere.webp")}
                alt="Venugopal Bere"
                width={900}
                height={1200}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/70 to-transparent p-5 pt-10">
                <div className="font-serif text-lg font-semibold text-white">{FOUNDER_NAME}</div>

                <div className="text-sm text-white/80">{FOUNDER_TITLE}</div>
              </div>
            </div>
          </div>

          {/* Credentials */}
          <ul className="divide-y divide-border border-y border-border">
            {CREDENTIALS.map(({ label, sub }) => (
              <li key={label} className="py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-foreground">{label}</div>

                  <div className="truncate text-xs text-muted-foreground">{sub}</div>
                </div>
              </li>
            ))}
          </ul>

          {/* LinkedIn */}
          <div>
            <h2 className="text-sm font-semibold text-foreground">LinkedIn</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Professional profile, publications and educational initiatives.
            </p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block break-all text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              linkedin.com/in/bere-venu-gopal-lordven111
            </a>
          </div>

          {/* Full Profile */}
          <div className="border-t border-border pt-6">
            <h2 className="text-sm font-semibold text-foreground">Full profile</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Download a printable profile summarising credentials, philosophy, and contact details.
            </p>

            <a
              href="/images/pdfs/about-the-author.pdf"
              download
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-crimson-glow"
            >
              Download PDF Profile
            </a>
          </div>
        </aside>

        {/* Main Content */}
        <article className="min-w-0">
          {/* Header */}
          <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground md:text-6xl">
            Venugopal Bere
          </h1>

          <p className="mt-2 text-lg text-muted-foreground">
            Educational leader, teacher educator, CBSE Resource Person and practitioner-scholar
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Venugopal Bere is the Founder &amp; Editor of The Venugopal Bere Educational Review,
            based in Kukatpally, Hyderabad.{" "}
            <a
              href={BUSINESS_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline"
            >
              Find us on Google
            </a>
          </p>
          {/* Introduction */}
          <h2 className="mt-10 font-serif text-2xl text-primary md:text-3xl">
            Bridging Educational Research with School Leadership and Classroom Practice
          </h2>

          {/* Introduction */}
          <div className="prose-lg mt-6 space-y-5 text-base leading-relaxed text-left text-foreground/90 md:text-justify">
            <p>
              <strong className="font-semibold text-foreground">Venugopal Bere</strong> is an
              educational leader with more than three decades of experience in school education,
              teacher development, academic leadership, and instructional improvement. Throughout
              his professional journey as a teacher, principal, academic administrator, and teacher
              educator, he has remained committed to strengthening the quality of teaching and
              learning through evidence-informed educational practice.
            </p>

            <p>
              He currently serves as Academic Director, providing academic leadership across
              multiple school campuses. In this role, he works closely with principals,
              coordinators, and teachers to enhance instructional quality, promote competency-based
              education, strengthen assessment practices, and cultivate professional learning
              cultures aligned with the vision of the National Education Policy (NEP) 2020 and the
              National Curriculum Framework for School Education (NCF-SE 2023).
            </p>

            <p>
              As a CBSE Resource Person, he has facilitated Capacity Building Programmes for school
              leaders and teachers on themes including instructional leadership, learning outcomes,
              competency-based education, assessment reform, cyber safety, digital citizenship, and
              teacher professional development. His workshops emphasise the practical application of
              educational research within authentic classroom and school contexts.
            </p>

            <p>
              A strong advocate of lifelong learning, Venugopal Bere believes that sustainable
              school improvement begins with the continuous professional growth of educators. His
              leadership philosophy is grounded in three interconnected principles:
            </p>
          </div>

          {/* Principles */}
          <ul className="mt-6 list-disc space-y-2 pl-5 font-serif text-lg leading-relaxed text-foreground marker:text-primary">
            <li>Evidence should inform educational practice.</li>
            <li>Leadership should develop people before programmes.</li>
            <li>Professional learning should ultimately improve student learning.</li>
          </ul>

          {/* Framework */}
          <div className="prose-lg mt-8 space-y-5 text-base leading-relaxed text-left text-foreground/90 md:text-justify">
            <p>
              These principles have shaped both his leadership practice and the development of the{" "}
              <strong className="font-semibold text-primary">
                Bere Professional Learning Framework
              </strong>
              , a Practice-Informed Conceptual Framework presented in this inaugural issue. The
              framework integrates insights from educational research, national policy,
              instructional leadership, and classroom practice into a coherent model for continuous
              school improvement.
            </p>

            <p>
              Beyond institutional leadership, Venugopal Bere actively contributes to teacher
              education through professional learning programmes, leadership mentoring, educational
              writing, and the development of practical tools that support teachers and school
              leaders in translating research into action.
            </p>
          </div>

          {/* Research & Professional Interests */}
          <div className="mt-12">
            <h3 className="font-serif text-xl text-primary">
              Research &amp; Professional Interests
            </h3>

            <div className="mt-5 h-px w-16 bg-primary" />

            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {INTERESTS.map((interest) => (
                <li key={interest} className="flex items-start gap-3 text-sm text-foreground/90">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          {/* Scholarly Work */}
          <div className="prose-lg mt-10 space-y-5 text-base leading-relaxed text-left text-foreground/90 md:text-justify">
            <p>
              His current scholarly interests focus on educational leadership, teacher professional
              development, competency-based education, and evidence-informed school improvement.
            </p>

            <p>
              Through <em>The Venugopal Bere Educational Review</em>, he seeks to create a platform
              where educational research, policy, leadership, and classroom practice converge to
              support meaningful dialogue and continuous improvement within schools.
            </p>
          </div>

          {/* Professional Impact */}
          <div className="mt-14">
            <h3 className="font-serif text-xl text-primary">Professional Impact</h3>

            <div className="mt-5 h-px w-16 bg-primary" />

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {/* Programmes */}
              <div>
                <h4 className="text-sm font-semibold text-foreground/80">Programmes Conducted</h4>

                <ul className="mt-4 space-y-2.5">
                  {PROGRAMMES.map((programme) => (
                    <li
                      key={programme}
                      className="flex items-start gap-3 text-sm text-foreground/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {programme}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engagements */}
              <div>
                <h4 className="text-sm font-semibold text-foreground/80">
                  Professional Engagements
                </h4>

                <ul className="mt-4 space-y-2.5">
                  {ENGAGEMENTS.map((engagement) => (
                    <li
                      key={engagement}
                      className="flex items-start gap-3 text-sm text-foreground/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {engagement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Training Photographs */}
            <div className="mt-10">
              <h4 className="text-sm font-semibold text-foreground/80">From Recent Sessions</h4>

              {TRAINING_PHOTOS.length > 0 ? (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {TRAINING_PHOTOS.map((photo) => (
                    <div
                      key={photo.src}
                      className="aspect-4/3 overflow-hidden rounded-xl border border-border bg-card"
                    >
                      <img
                        src={photo.src}
                        style={blurStyle(photo.src)}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Professional Philosophy */}
          <figure className="mt-14 border-y border-border py-10">
            <h3 className="font-serif text-xl text-primary">Educational philosophy</h3>
            <blockquote className="mt-5 font-serif text-2xl italic leading-relaxed text-foreground md:text-3xl">
              &ldquo;Educational excellence is not achieved through isolated initiatives. It is
              built when schools create cultures where teachers continue to learn, leaders continue
              to support, and students continue to thrive.&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Venugopal Bere</span>, educational
              leader, teacher educator, CBSE Resource Person and practitioner-scholar
            </figcaption>
          </figure>

          {/* CTA Row */}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/speaking"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Invite for a Workshop
            </Link>

            <Link
              to="/resources"
              className="inline-flex items-center gap-2 rounded-md border border-primary/40 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Explore Resources
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground/85 hover:border-primary hover:text-primary"
            >
              Collaborate
            </Link>
          </div>

          {/* Frameworks & Tools */}
          <section className="mt-16 border-t border-border pt-8">
            <h2 className="font-serif text-2xl text-foreground">Frameworks and tools</h2>
            <p className="mt-3 text-base text-muted-foreground">
              See{" "}
              <Link
                to="/frameworks"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                all frameworks
              </Link>{" "}
              or browse the{" "}
              <Link
                to="/publications"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                publications
              </Link>
              .
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
