/**
 * Serialises structured data for a <script type="application/ld+json"> tag.
 * JSON.stringify alone does not escape "<", so a title containing
 * "</script><script>…" would break out of the tag and run as JavaScript.
 * Escaping <, > and & as Unicode keeps the JSON identical for Google.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
