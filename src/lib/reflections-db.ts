// -----------------------------------------------------------------------------
// Friday Reflection — read from Supabase (table defined in
// supabase/friday-reflections.sql). The database decides what is public:
// status = 'approved' AND publish_at <= now(). The same filter is repeated here
// so that an Editor who is logged in to /admin never sees drafts on public pages.
//
// If the database can't be reached (or the table hasn't been created yet), the
// public pages fall back to FALLBACK_REFLECTIONS below, so the section is never
// empty and the homepage never breaks.
// -----------------------------------------------------------------------------
import { supabase } from "@/integrations/supabase/client";

export interface Reflection {
  id: string;
  slug: string;
  title: string;
  body_md: string;
  key_insight: string | null;
  weekend_prompt: string | null;
  question: string | null;
  closing_quote: string | null;
  author: string;
  hashtags: string[];
  image_url: string | null;
  image_alt: string | null;
  related_article_id: string | null;
  linkedin_url: string | null;
  seo_description: string | null;
  status: "draft" | "in_review" | "approved";
  publish_at: string;
  updated_at: string;
  preview_token?: string;
  /** Joined: the article this reflection follows on from (only when live). */
  related_article?: { slug: string; title: string } | null;
}

export type ReflectionSummary = Pick<
  Reflection,
  "slug" | "title" | "body_md" | "key_insight" | "question" | "hashtags" | "publish_at"
>;

// Never select preview_token / approval stamps for public pages (the public
// database role is not allowed to read them, so "*" would fail).
const PUBLIC_COLUMNS =
  "id,slug,title,body_md,key_insight,weekend_prompt,question,closing_quote,author,hashtags,image_url,image_alt,related_article_id,linkedin_url,seo_description,status,publish_at,updated_at";
const SUMMARY_COLUMNS = "slug,title,body_md,key_insight,question,hashtags,publish_at";

/**
 * Shown only if the database is unreachable or has no live reflection yet.
 * Newest first: the first entry is the one the homepage shows.
 */
export const FALLBACK_REFLECTIONS: Reflection[] = [
  {
    id: "fallback-feedback-or-professional-growth",
    slug: "feedback-or-professional-growth",
    title: "Feedback or Professional Growth?",
    body_md: [
      "Telling a teacher what went wrong is relatively easy.",
      "Helping a teacher understand why it happened requires professional insight.",
      "Supporting the teacher in developing a better approach requires instructional leadership.",
      "Returning to examine whether the change improved learning requires commitment.",
    ].join("\n\n"),
    key_insight: "That is the difference between delivering feedback and developing teachers.",
    weekend_prompt: "This weekend, reflect on your most recent professional feedback conversation.",
    question:
      "Did it provide a judgement, a suggestion, or a meaningful pathway towards improvement?",
    closing_quote:
      "Great educational leaders do not merely identify the distance between current practice and professional excellence. They help teachers bridge that distance.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "InstructionalLeadership",
      "TeacherGrowth",
      "ProfessionalLearning",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "Telling a teacher what went wrong is easy. Developing teachers means insight, leadership and commitment. A Friday Reflection by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-12-18T00:30:00.000Z", // Friday 18 December 2026, 06:00 IST
    updated_at: "2026-12-18T00:30:00.000Z",
  },
  {
    id: "fallback-from-policy-to-practice",
    slug: "from-policy-to-practice",
    title: "From Policy to Practice",
    body_md: [
      "NEP 2020 has articulated an educational vision.",
      "NCF-SE 2023 has provided a curricular direction.",
      "Schools have conducted orientation programmes.",
      "Teachers have attended workshops.",
      "Institutional documents increasingly reflect the language of educational reform.",
      "But the most important evidence of transformation is found in classrooms.",
      "Are students asking meaningful questions?",
      "Are they explaining their reasoning?",
      "Are they applying their knowledge?",
      "Are teachers responding to evidence of learning?",
      "Are school leaders developing instructional capacity?",
    ].join("\n\n"),
    key_insight:
      "Educational reform cannot be sustained through policy awareness, documentation and compliance alone. It requires professional understanding, purposeful implementation, continuous reflection and institutional commitment.",
    weekend_prompt: "A question for school leaders",
    question:
      "If an educational observer visited your school without examining its policy documents, what classroom evidence would demonstrate that NEP 2020 and NCF-SE 2023 are influencing student learning?",
    closing_quote:
      "Educational transformation begins to acquire meaning when the everyday experience of learning begins to change.",
    author: "Venugopal Bere",
    hashtags: ["FridayReflection", "NEP2020", "NCFSE2023", "SchoolLeadership"],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "Evidence that NEP 2020 and NCF-SE 2023 are working shows in classrooms, not documents. A Friday Reflection for school leaders by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-12-11T00:30:00.000Z",
    updated_at: "2026-12-11T00:30:00.000Z",
  },
  {
    id: "fallback-when-teachers-learn-together",
    slug: "when-teachers-learn-together",
    title: "When Teachers Learn Together",
    body_md: [
      "A teacher discovers an effective instructional strategy.",
      "Another teacher identifies a recurring student misconception.",
      "A third develops an innovative assessment task.",
      "A fourth finds a better way to support struggling learners.",
      "If these discoveries remain within individual classrooms, their influence remains limited.",
      "When teachers share, examine, question and refine their practices collaboratively, individual professional insights can become collective instructional capacity.",
      "However, meaningful collaboration requires more than attending staff meetings or exchanging teaching materials.",
      "It requires a shared commitment to understanding and improving student learning.",
    ].join("\n\n"),
    key_insight:
      "Professional learning communities become powerful when teachers move from discussing what they teach to investigating how students learn.",
    weekend_prompt: "A question for educators",
    question:
      "When was the last time you and your colleagues examined students' work together, identified a shared learning challenge and collaboratively developed an instructional response?",
    closing_quote:
      "An effective teacher can transform a classroom. A community of continuously learning teachers can help transform a school.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "ProfessionalLearningCommunities",
      "TeacherCollaboration",
      "CollectiveLearning",
      "SchoolImprovement",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "When teachers examine student work together, individual insights become collective capacity. A Friday Reflection by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-12-04T00:30:00.000Z",
    updated_at: "2026-12-04T00:30:00.000Z",
  },
  {
    id: "fallback-what-do-marks-really-tell-us",
    slug: "what-do-marks-really-tell-us",
    title: "What Do Marks Really Tell Us?",
    body_md: [
      "Two students score 70 marks in the same examination.",
      "One understands the concepts but makes procedural errors.",
      "The other remembers the answers but struggles to apply the concepts independently.",
      "Their marks are identical.",
      "Their learning needs are different.",
      "An examination score provides useful information about performance, but it does not necessarily reveal the complete story of learning.",
      "Effective assessment helps teachers identify misconceptions, recognise strengths, understand learning difficulties and determine appropriate instructional responses.",
    ].join("\n\n"),
    key_insight:
      "The most valuable question after an examination is not simply, “How many marks did the student score?” It is, “What does this performance reveal about the student's learning, and what should happen next?”",
    weekend_prompt: "A question for educators",
    question:
      "When you last evaluated an examination, did the students' responses influence the way you planned your subsequent lessons?",
    closing_quote:
      "Marks record performance. Thoughtful assessment reveals possibilities for improvement.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "AssessmentForLearning",
      "FormativeAssessment",
      "StudentLearning",
      "EvidenceInformedTeaching",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "Two students, the same 70 marks, very different learning needs. A Friday Reflection on assessment for learning by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-11-27T00:30:00.000Z",
    updated_at: "2026-11-27T00:30:00.000Z",
  },
  {
    id: "fallback-syllabus-completed-learning-achieved",
    slug: "syllabus-completed-learning-achieved",
    title: "Syllabus Completed. Learning Achieved?",
    body_md: [
      "The chapter has been taught.",
      "The exercises have been completed.",
      "The notebooks have been corrected.",
      "The syllabus is progressing according to schedule.",
      "But can students explain what they have learned?",
      "Can they apply their knowledge in unfamiliar situations?",
      "Can they solve problems, justify their reasoning and make meaningful connections?",
      "Completing the syllabus is an important professional responsibility. Ensuring that students develop meaningful understanding is a deeper educational responsibility.",
      "The two must not be confused.",
    ].join("\n\n"),
    key_insight:
      "Competency-based education invites teachers to look beyond the content they have delivered and examine what students are increasingly capable of doing with their learning.",
    weekend_prompt: "A question for teachers",
    question:
      "If your students were given an unfamiliar problem based on the chapter you completed this week, how confidently could they apply their understanding?",
    closing_quote:
      "The success of a lesson is measured not merely by what the teacher has covered, but by what the learner can demonstrate.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "CompetencyBasedEducation",
      "LearningOutcomes",
      "MeaningfulLearning",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "Completing the syllabus is not the same as students learning it. A Friday Reflection on competency-based education by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-11-20T00:30:00.000Z",
    updated_at: "2026-11-20T00:30:00.000Z",
  },
  {
    id: "fallback-experience-or-expertise",
    slug: "experience-or-expertise",
    title: "Experience or Expertise?",
    body_md: [
      "Twenty years of teaching experience can represent twenty years of professional growth.",
      "It can also represent the repetition of familiar practices for twenty years.",
      "The difference lies in reflection.",
      "Every lesson offers an opportunity to learn.",
      "Every student misconception offers an opportunity to reconsider an explanation.",
      "Every unsuccessful strategy offers an opportunity to explore a better approach.",
      "But these opportunities become professionally valuable only when teachers consciously examine their experiences.",
      "Experience provides the raw material for professional growth. Reflection helps transform it into expertise.",
    ].join("\n\n"),
    key_insight:
      "Effective teachers do not merely accumulate years of service. They continually refine their professional judgement.",
    weekend_prompt: "A question for teachers",
    question:
      "What is one teaching practice that you have changed during the past year because you recognised that there was a more effective way to help students learn?",
    closing_quote:
      "Experience tells us what we have done. Reflection helps us understand what we should do differently.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "ReflectivePractice",
      "TeacherExpertise",
      "ContinuousProfessionalLearning",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "Twenty years of teaching can mean twenty years of growth, or one year repeated. Reflection makes the difference. A Friday Reflection by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-11-13T00:30:00.000Z",
    updated_at: "2026-11-13T00:30:00.000Z",
  },
  {
    id: "fallback-observation-or-inspection",
    slug: "observation-or-inspection",
    title: "Observation or Inspection?",
    body_md: [
      "When a school leader enters a classroom, what does the teacher experience?",
      "Anxiety or opportunity?",
      "Judgement or professional support?",
      "Inspection or an invitation to improve?",
      "The answer reveals something important about the school's professional culture.",
      "Classroom observations should help educators understand instructional practices, recognise strengths, identify learning challenges and explore opportunities for improvement.",
      "An observation that merely produces a score may fulfil an administrative requirement.",
      "An observation that initiates reflection, coaching and meaningful instructional action can contribute to professional growth.",
    ].join("\n\n"),
    key_insight:
      "The difference lies not simply in the observation rubric but in the purpose behind its use.",
    weekend_prompt: "A question for school leaders",
    question:
      "After your most recent classroom observation, did the teacher leave the feedback conversation with greater clarity, confidence and a specific direction for improvement?",
    closing_quote:
      "Enter a classroom not merely to evaluate the teacher who is teaching today, but to help develop the teacher who will teach tomorrow.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "ClassroomObservation",
      "InstructionalCoaching",
      "TeacherDevelopment",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "Does a classroom observation feel like inspection or an invitation to improve? A Friday Reflection for school leaders by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-11-06T00:30:00.000Z",
    updated_at: "2026-11-06T00:30:00.000Z",
  },
  {
    id: "fallback-administering-or-leading",
    slug: "administering-or-leading",
    title: "Administering or Leading?",
    body_md: [
      "A school administrator ensures that the timetable functions, records are maintained, examinations are conducted and institutional procedures are followed.",
      "An instructional leader goes further.",
      "An instructional leader asks:",
      "What are students learning?",
      "How effectively are teachers teaching?",
      "Where are learners struggling?",
      "What professional support do teachers need?",
      "Administrative efficiency keeps a school functioning. Instructional leadership helps it improve.",
      "Both are necessary, but one cannot substitute for the other.",
    ].join("\n\n"),
    key_insight:
      "The most meaningful contribution of a school leader is not merely maintaining institutional order but developing the professional capacity of those who influence student learning every day.",
    weekend_prompt: "A question for school leaders",
    question:
      "How much of your working week is devoted to managing the school, and how much is devoted to improving teaching and learning?",
    closing_quote:
      "Administration keeps a school running. Instructional leadership determines how far it can progress.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "InstructionalLeadership",
      "SchoolLeadership",
      "AcademicExcellence",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "Administration keeps a school running; instructional leadership helps it improve. A Friday Reflection for school leaders by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-10-30T00:30:00.000Z",
    updated_at: "2026-10-30T00:30:00.000Z",
  },
  {
    id: "fallback-from-training-to-transformation",
    slug: "from-training-to-transformation",
    title: "From Training to Transformation",
    body_md: [
      "A teacher attends a workshop.",
      "Learns a new strategy.",
      "Returns to school with enthusiasm.",
      "But gradually, familiar classroom routines take over.",
      "What went wrong?",
      "Perhaps the problem was not the quality of the training but the absence of opportunities to implement, reflect, receive feedback and refine.",
      "Professional development should not end when the training programme concludes. That is precisely where its most important phase begins.",
    ].join("\n\n"),
    key_insight:
      "The true value of a workshop is not measured by the number of participants, certificates distributed or hours completed. It is reflected in the changes that subsequently occur in classrooms.",
    weekend_prompt: "A question for educators",
    question:
      "What is one instructional practice from your most recent training programme that has become a permanent part of your teaching?",
    closing_quote:
      "Training introduces possibilities. Sustained professional learning transforms practice.",
    author: "Venugopal Bere",
    hashtags: [
      "FridayReflection",
      "TeacherProfessionalDevelopment",
      "ProfessionalLearning",
      "ClassroomTransformation",
    ],
    image_url: null,
    image_alt: null,
    related_article_id: null,
    linkedin_url: null,
    seo_description:
      "A workshop's value shows in what changes in classrooms afterwards, not in certificates or hours. A Friday Reflection by Venugopal Bere.",
    status: "approved",
    publish_at: "2026-10-23T00:30:00.000Z",
    updated_at: "2026-10-23T00:30:00.000Z",
  },
];

const nowIso = () => new Date().toISOString();

function withTimeout<T>(p: PromiseLike<T>, ms = 4000): Promise<T> {
  return Promise.race([
    Promise.resolve(p),
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Supabase timed out after ${ms} ms`)), ms),
    ),
  ]);
}

/** All live reflections, newest first. Never throws. */
export async function listReflections(
  limit = 200,
): Promise<{ reflections: ReflectionSummary[]; fallback: boolean }> {
  try {
    const { data, error } = await withTimeout(
      supabase
        .from("reflections")
        .select(SUMMARY_COLUMNS)
        .eq("status", "approved")
        .lte("publish_at", nowIso())
        .order("publish_at", { ascending: false })
        .limit(limit),
      3000,
    );
    if (error) throw error;
    if (data && data.length > 0)
      return { reflections: data as ReflectionSummary[], fallback: false };
  } catch (e) {
    console.error("[reflections] list unavailable", e);
  }
  return { reflections: FALLBACK_REFLECTIONS.slice(0, limit), fallback: true };
}

/** The newest live reflection in full (for the homepage). Never throws. */
export async function getLatestReflection(): Promise<Reflection | null> {
  try {
    const { data, error } = await withTimeout(
      supabase
        .from("reflections")
        .select(PUBLIC_COLUMNS)
        .eq("status", "approved")
        .lte("publish_at", nowIso())
        .order("publish_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      2500,
    );
    if (error) throw error;
    if (data) return data as unknown as Reflection;
  } catch (e) {
    console.error("[reflections] latest unavailable", e);
  }
  return FALLBACK_REFLECTIONS[0] ?? null;
}

async function relatedArticle(id: string | null) {
  if (!id) return null;
  const { data } = await supabase
    .from("articles")
    .select("slug,title")
    .eq("id", id)
    .eq("status", "approved")
    .lte("publish_at", nowIso())
    .maybeSingle();
  return (data as { slug: string; title: string } | null) ?? null;
}

/** One live reflection by slug (null if not found / not live). */
export async function getReflection(slug: string): Promise<Reflection | null> {
  try {
    const { data, error } = await withTimeout(
      supabase
        .from("reflections")
        .select(PUBLIC_COLUMNS)
        .eq("slug", slug)
        .eq("status", "approved")
        .lte("publish_at", nowIso())
        .maybeSingle(),
    );
    if (error) throw error;
    if (data) {
      const r = data as unknown as Reflection;
      r.related_article = await relatedArticle(r.related_article_id).catch(() => null);
      return r;
    }
    return null;
  } catch (e) {
    console.error("[reflections] item unavailable", e);
    return FALLBACK_REFLECTIONS.find((r) => r.slug === slug) ?? null;
  }
}

/** Draft / scheduled reflection, via the secret preview link. */
export async function getReflectionPreview(slug: string, token: string) {
  if (!/^[0-9a-f-]{36}$/i.test(token)) return null;
  const { data, error } = await supabase.rpc("get_reflection_preview", {
    p_slug: slug,
    p_token: token,
  });
  if (error || !data) return null;
  const r = data as Reflection;
  r.related_article = await relatedArticle(r.related_article_id).catch(() => null);
  return r;
}

/** Previous (older) and next (newer) live reflections. */
export async function getReflectionNeighbours(publishAt: string) {
  try {
    const [older, newer] = await Promise.all([
      supabase
        .from("reflections")
        .select("slug,title,publish_at")
        .eq("status", "approved")
        .lt("publish_at", publishAt)
        .order("publish_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("reflections")
        .select("slug,title,publish_at")
        .eq("status", "approved")
        .gt("publish_at", publishAt)
        .lte("publish_at", nowIso())
        .order("publish_at", { ascending: true })
        .limit(1)
        .maybeSingle(),
    ]);
    type N = { slug: string; title: string; publish_at: string } | null;
    return { previous: (older.data as N) ?? null, next: (newer.data as N) ?? null };
  } catch {
    return { previous: null, next: null };
  }
}

// --- Helpers -----------------------------------------------------------------

/** The opening lines as paragraphs (one per blank line, or per line). */
export function reflectionParagraphs(body: string): string[] {
  const parts = body.includes("\n\n") ? body.split(/\n\s*\n/) : body.split("\n");
  return parts.map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean);
}

/** Short plain-text summary for cards and share previews. */
export function reflectionSummary(r: Pick<Reflection, "body_md" | "key_insight">, max = 170) {
  const src = r.key_insight || reflectionParagraphs(r.body_md)[0] || "";
  return src.length > max ? `${src.slice(0, max - 1).trimEnd()}…` : src;
}

/** "Friday, 18 December 2026" in Indian time. */
export function formatReflectionDate(iso: string, withWeekday = true): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: withWeekday ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

/** The Friday 06:00 IST on or after the given date (default for new reflections). */
export function nextFridayIst(from = new Date()): string {
  // Work in IST wall-clock time.
  const ist = new Date(from.getTime() + 5.5 * 3600 * 1000);
  const day = ist.getUTCDay(); // 0 Sun … 5 Fri
  let add = (5 - day + 7) % 7;
  const at6 = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + add, 6, 0);
  if (add === 0 && ist.getTime() >= at6) add = 7;
  const target = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + add, 6, 0);
  return new Date(target - 5.5 * 3600 * 1000).toISOString();
}
