import type { Reflection } from "./reflections-db";

/**
 * Splits a LinkedIn-style post into the reflection's fields:
 *   FRIDAY REFLECTION | <title>        → title
 *   opening lines                      → body
 *   "That is …" line before "This weekend" → key insight
 *   "This weekend, reflect on …"       → weekend prompt
 *   line ending in "?" after it        → question
 *   remaining lines before "— Name"    → closing quote
 *   #tags                              → hashtags
 * Signature, publication name and motto lines are dropped (the page adds them).
 */
export function parsePost(text: string): Partial<Reflection> {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const out: Partial<Reflection> = {};
  const hashtags = [...text.matchAll(/#([\p{L}\p{N}_]+)/gu)].map((m) => m[1]);
  if (hashtags.length) out.hashtags = [...new Set(hashtags)];

  let rest = lines.filter((l) => !/^(#[\p{L}\p{N}_]+\s*)+$/u.test(l));
  const head = rest[0]?.match(/^friday\s+reflection\s*[|:–—-]\s*(.+)$/i);
  if (head) {
    const t = head[1].trim();
    // "FEEDBACK OR PROFESSIONAL GROWTH?" → "Feedback or Professional Growth?"
    out.title =
      t === t.toUpperCase()
        ? t
            .toLowerCase()
            .replace(/\b([a-z])([a-z]*)/g, (w, a: string, b: string) =>
              ["or", "and", "of", "the", "a", "an", "to", "in", "for", "on", "at", "by"].includes(w)
                ? w
                : a.toUpperCase() + b,
            )
            .replace(/^./, (c) => c.toUpperCase())
        : t;
    rest = rest.slice(1);
  }
  // Drop signature / masthead lines.
  const sigIdx = rest.findIndex((l) => /^[—–-]\s*\S/.test(l));
  if (sigIdx >= 0) rest = rest.slice(0, sigIdx);

  const promptIdx = rest.findIndex((l) => /^this weekend\b/i.test(l));
  if (promptIdx >= 0) {
    out.weekend_prompt = rest[promptIdx];
    const before = rest.slice(0, promptIdx);
    const after = rest.slice(promptIdx + 1);
    const qIdx = after.findIndex((l) => l.endsWith("?"));
    if (qIdx >= 0) {
      out.question = after[qIdx];
      // Quote lines may be wrapped mid-sentence: join them.
      const quote = after
        .slice(qIdx + 1)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      if (quote) out.closing_quote = quote;
    }
    if (before.length > 1 && /^(that|this) is\b/i.test(before[before.length - 1])) {
      out.key_insight = before.pop();
    }
    out.body_md = before.join("\n\n");
  } else {
    out.body_md = rest.join("\n\n");
  }
  return out;
}
