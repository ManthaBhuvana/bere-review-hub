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

/** Shown only if the database is unreachable or has no live reflection yet. */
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
