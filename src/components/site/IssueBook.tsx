import { blurStyle } from "@/lib/blur-placeholders";

/**
 * Volume 1, Issue 1 as a bound copy: the existing cover image and a page edge,
 * tilted together with one CSS transform (no 3D library). Decorative parts are hidden from
 * screen readers; the cover image keeps its description.
 */
export function IssueBook({ className = "" }: { className?: string }) {
  return (
    <div className={`book ${className}`}>
      <div className="book-body">
        <span className="book-pages" aria-hidden="true" />
        <img
          src="/images/pdfs/volume-1-cover.webp"
          style={blurStyle("/images/pdfs/volume-1-cover.webp")}
          alt="Cover of Volume 1, Issue 1 of The Venugopal Bere Educational Review"
          width={1184}
          height={1614}
          loading="lazy"
          className="book-cover"
        />
      </div>
    </div>
  );
}
