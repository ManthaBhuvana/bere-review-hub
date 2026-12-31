import { Countdown, ProgressSteps, Spinner, StripedBar } from "@/components/site/Loaders";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ClipboardPaste, ExternalLink, Save } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatReflectionDate, type Reflection } from "@/lib/reflections-db";
import { parsePost } from "@/lib/reflection-post";
import { absoluteUrl } from "@/lib/site";
import { ReflectionFeature } from "../components/site/ReflectionFeature";
import {
  AdminGate,
  CHANGED_ELSEWHERE,
  EMPTY_SLUG,
  Field,
  fieldsAreValid,
  IMAGE_ACCEPT,
  inputCls,
  IstDateInput,
  keepNewerEdits,
  slugify,
  statusOf,
  uploadFile,
  type Role,
} from "../components/admin/admin-kit";

export const Route = createFileRoute("/admin/reflections/$id")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Edit reflection · Editorial Desk" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => <AdminGate>{({ role }) => <Editor role={role} />}</AdminGate>,
});

type ArticleOption = { id: string; title: string; week_number: number | null };

function Editor({ role }: { role: Role }) {
  const { id } = Route.useParams();
  const [r, setR] = useState<Reflection | null>(null);
  const [tags, setTags] = useState("");
  const [articles, setArticles] = useState<ArticleOption[]>([]);
  const [paste, setPaste] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase
      .from("reflections")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data, error }) => {
        if (error) return setMsg(error.message);
        const x = data as Reflection;
        setR(x);
        setTags(x.hashtags.map((t) => `#${t}`).join(" "));
      });
    supabase
      .from("articles")
      .select("id,title,week_number")
      .order("publish_at")
      .then(({ data }) => setArticles((data as ArticleOption[]) ?? []));
  }, [id]);

  if (!r)
    return (
      <div className="container-editorial py-20 text-sm text-muted-foreground">
        {msg ?? "Loading…"}
      </div>
    );

  const set = <K extends keyof Reflection>(k: K, v: Reflection[K]) =>
    // From the newest text, so an upload that ends later does not undo typing.
    setR((now) => now && { ...now, [k]: v });
  const hashtags = [...tags.matchAll(/#?([\p{L}\p{N}_]+)/gu)].map((m) => m[1]);

  const save = async (status?: Reflection["status"]) => {
    if (!fieldsAreValid(root.current)) return setMsg("Not saved: please correct the marked box.");
    if (!r.slug) return setMsg(`Not saved: ${EMPTY_SLUG}`);
    setMsg("Saving…");
    const payload = {
      slug: r.slug,
      title: r.title,
      body_md: r.body_md,
      key_insight: r.key_insight || null,
      weekend_prompt: r.weekend_prompt || null,
      question: r.question || null,
      closing_quote: r.closing_quote || null,
      author: r.author,
      hashtags,
      image_url: r.image_url || null,
      image_alt: r.image_alt || null,
      related_article_id: r.related_article_id || null,
      linkedin_url: r.linkedin_url || null,
      seo_description: r.seo_description || null,
      publish_at: r.publish_at,
      status: status ?? r.status,
    };
    const { data, error } = await supabase
      .from("reflections")
      .update(payload)
      .eq("id", r.id)
      // Open in two tabs: only save over the version this tab has loaded.
      .eq("updated_at", r.updated_at)
      .select("*")
      .maybeSingle();
    if (error) return setMsg(`Not saved: ${error.message}`);
    if (!data) return setMsg(CHANGED_ELSEWHERE);
    setR((now) => keepNewerEdits(data as Reflection, r, now ?? r));
    setMsg(
      (data as Reflection).status !== payload.status
        ? "Saved — content changed, so it went back to “Awaiting approval”."
        : "Saved.",
    );
  };

  const fillFromPost = () => {
    const parsed = parsePost(paste);
    const next = { ...r, ...parsed };
    if (parsed.title && r.slug.startsWith("untitled-reflection")) next.slug = slugify(parsed.title);
    setR(next);
    if (parsed.hashtags) setTags(parsed.hashtags.map((t) => `#${t}`).join(" "));
    setMsg("Fields filled from the post — check each one, then Save.");
  };

  const upload = async (file?: File) => {
    if (!file) return;
    setMsg("Uploading image…");
    try {
      set("image_url", await uploadFile("article-images", file, `reflections/${r.slug}`));
      setMsg("Image uploaded — remember to Save.");
    } catch (e) {
      setMsg((e as Error).message);
    }
  };

  const previewUrl = absoluteUrl(`/friday-reflection/${r.slug}?preview=${r.preview_token}`);
  const st = statusOf(r);
  const live = r.status === "approved" && new Date(r.publish_at) <= new Date();
  const step = live ? 3 : r.status === "approved" ? 2 : r.status === "in_review" ? 1 : 0;
  const busy = msg === "Saving…" || msg === "Uploading image…";
  const isFriday =
    new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Asia/Kolkata" }).format(
      new Date(r.publish_at),
    ) === "Friday";

  return (
    <div ref={root} className="container-editorial py-10">
      <Link
        to="/admin"
        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Editorial Desk
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="min-w-0 max-w-full font-serif text-2xl text-foreground md:text-3xl">
          {r.title}
        </h1>
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${st.cls}`}>
          {st.label}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <ProgressSteps steps={["Draft", "Awaiting approval", "Approved", "Live"]} current={step} />
        {r.status === "approved" && !live && <Countdown to={r.publish_at} />}
      </div>

      {/* Action bar */}
      <div className="sticky top-16 z-20 mt-4 flex flex-wrap items-center gap-2 rounded-2xl glass border border-border p-3 lg:top-20">
        <button
          onClick={() => save()}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-70"
        >
          {msg === "Saving…" ? <Spinner /> : <Save className="h-4 w-4" />} Save
        </button>
        {r.status === "draft" && (
          <button
            onClick={() => save("in_review")}
            disabled={busy}
            className="disabled:opacity-70 rounded-md border border-amber-400 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900"
          >
            Send for approval
          </button>
        )}
        {role === "editor" && r.status !== "approved" && (
          <button
            onClick={() => {
              const due = new Date(r.publish_at) <= new Date();
              if (
                due &&
                !window.confirm(
                  `The scheduled date (${formatReflectionDate(r.publish_at)}) has already passed.\n\nApproving now publishes the reflection immediately, keeping that date.\n\nContinue?`,
                )
              )
                return;
              void save("approved");
            }}
            disabled={busy}
            className="disabled:opacity-70 rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
          >
            {new Date(r.publish_at) <= new Date() ? "Approve & publish now" : "Approve & schedule"}
          </button>
        )}
        {r.status === "approved" && (
          <button
            onClick={() => save("in_review")}
            disabled={busy}
            className="rounded-md border border-border px-4 py-2 text-sm"
          >
            Withdraw approval
          </button>
        )}
        <a
          href={previewUrl}
          target="_blank"
          rel="noreferrer"
          className="ml-auto inline-flex items-center gap-1 text-sm text-primary underline"
        >
          <ExternalLink className="h-4 w-4" /> Open preview
        </a>
        {msg === "Uploading image…" ? (
          <StripedBar label="Uploading image…" />
        ) : (
          msg &&
          msg !== "Saving…" && <span className="w-full text-xs text-muted-foreground">{msg}</span>
        )}
      </div>

      {/* Quick fill from the LinkedIn post */}
      <details className="mt-6 rounded-xl border border-border bg-card p-4" open={!r.body_md}>
        <summary className="cursor-pointer text-sm font-semibold">
          <ClipboardPaste className="mr-2 inline h-4 w-4 text-primary" />
          Paste the LinkedIn post to fill the fields
        </summary>
        <textarea
          className={`${inputCls} mt-3 min-h-48 font-mono text-[13px]`}
          placeholder={
            "FRIDAY REFLECTION | TITLE\nOpening lines…\nThis weekend, reflect on…\nQuestion?\nClosing thought…\n— Venugopal Bere\n#FridayReflection …"
          }
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
        />
        <button
          type="button"
          onClick={fillFromPost}
          disabled={!paste.trim()}
          className="mt-2 rounded-md border border-primary px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
        >
          Fill the fields below
        </button>
        <p className="mt-2 text-xs text-muted-foreground">
          Nothing is saved until you press Save. The wording is kept exactly; only the title's
          capitals are adjusted (e.g. FEEDBACK OR … → Feedback or …).
        </p>
      </details>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Field label="Title">
          <input
            className={inputCls}
            value={r.title}
            onChange={(e) => set("title", e.target.value)}
          />
        </Field>
        <Field
          label="Publication date & time (IST)"
          hint={isFriday ? "Friday ✓" : "⚠ not a Friday"}
        >
          <IstDateInput value={r.publish_at} onChange={(iso) => set("publish_at", iso)} />
        </Field>
        <Field label="URL slug" hint={`/friday-reflection/${r.slug}`}>
          <div className="flex gap-2">
            <input
              className={inputCls}
              value={r.slug}
              onChange={(e) => set("slug", slugify(e.target.value))}
            />
            <button
              type="button"
              onClick={() => set("slug", slugify(r.title))}
              className="shrink-0 rounded-md border border-border px-3 text-xs"
            >
              From title
            </button>
          </div>
        </Field>
        <Field label="Author">
          <input
            className={inputCls}
            value={r.author}
            onChange={(e) => set("author", e.target.value)}
          />
        </Field>

        <Field label="Opening lines" hint="one paragraph per line">
          <textarea
            className={`${inputCls} min-h-40`}
            value={r.body_md}
            onChange={(e) => set("body_md", e.target.value)}
          />
        </Field>
        <div className="space-y-6">
          <Field label="Key insight" hint="shown highlighted">
            <textarea
              className={inputCls}
              rows={2}
              value={r.key_insight ?? ""}
              onChange={(e) => set("key_insight", e.target.value)}
            />
          </Field>
          <Field label="Weekend prompt" hint="“This weekend, reflect on …”">
            <textarea
              className={inputCls}
              rows={2}
              value={r.weekend_prompt ?? ""}
              onChange={(e) => set("weekend_prompt", e.target.value)}
            />
          </Field>
        </div>
        <Field label="Reflective question">
          <textarea
            className={inputCls}
            rows={2}
            value={r.question ?? ""}
            onChange={(e) => set("question", e.target.value)}
          />
        </Field>
        <Field label="Closing thought" hint="shown as a quotation by the author">
          <textarea
            className={inputCls}
            rows={3}
            value={r.closing_quote ?? ""}
            onChange={(e) => set("closing_quote", e.target.value)}
          />
        </Field>
        <Field label="Hashtags" hint="separated by spaces">
          <input className={inputCls} value={tags} onChange={(e) => setTags(e.target.value)} />
        </Field>
        <Field label="Follows on from article" hint="optional — shows “Read this week's article”">
          <select
            className={inputCls}
            value={r.related_article_id ?? ""}
            onChange={(e) => set("related_article_id", e.target.value || null)}
          >
            <option value="">— none —</option>
            {articles.map((a) => (
              <option key={a.id} value={a.id}>
                {a.week_number ? `Wk ${a.week_number}: ` : ""}
                {a.title}
              </option>
            ))}
          </select>
        </Field>
        <Field label="LinkedIn post URL" hint="optional — “Discuss this on LinkedIn”">
          <input
            className={inputCls}
            value={r.linkedin_url ?? ""}
            onChange={(e) => set("linkedin_url", e.target.value)}
            placeholder="https://www.linkedin.com/posts/…"
          />
        </Field>
        <Field
          label="Meta description"
          hint={`${(r.seo_description ?? "").length} characters (aim 120–160; empty = key insight)`}
        >
          <textarea
            className={inputCls}
            rows={2}
            value={r.seo_description ?? ""}
            onChange={(e) => set("seo_description", e.target.value)}
          />
        </Field>
        <div className="space-y-2">
          <Field label="Share image" hint="optional, 1200 × 630 px (else the site image is used)">
            <input
              className={inputCls}
              value={r.image_url ?? ""}
              onChange={(e) => set("image_url", e.target.value)}
              placeholder="URL, or upload ↓"
            />
          </Field>
          <input
            type="file"
            accept={IMAGE_ACCEPT}
            disabled={busy}
            onChange={(e) => upload(e.target.files?.[0])}
            className="text-sm"
          />
          <input
            className={inputCls}
            value={r.image_alt ?? ""}
            onChange={(e) => set("image_alt", e.target.value)}
            placeholder="Image description (alt text)"
          />
        </div>
      </div>

      <div className="mt-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-foreground/80">
          Live preview (as on the homepage)
        </div>
        <div className="mt-3">
          <ReflectionFeature
            reflection={{ ...r, hashtags }}
            showLinks={false}
            headingId="preview"
          />
        </div>
      </div>
    </div>
  );
}
