import { Link } from "@tanstack/react-router";
import { SafeImage } from "./SafeImage";
import {
  formatPublishDate,
  readingMinutes,
  summaryText,
  type ArticleSummary,
} from "@/lib/articles-db";

/**
 * One article in a grid: image, title, summary and a line of details. No box
 * around it. `lead` is the large version for the newest article.
 */
export function ArticleCard({
  article,
  lead = false,
}: {
  article: ArticleSummary;
  lead?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to="/articles/$slug"
        params={{ slug: article.slug }}
        className={`block overflow-hidden rounded-lg bg-ink ${
          lead ? "aspect-1200/630 lg:aspect-4/3" : "aspect-1200/630"
        }`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <SafeImage
          src={article.featured_image_url ?? undefined}
          alt=""
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="card-image h-full w-full object-cover"
          fallback={
            <div className="grid h-full w-full place-items-center font-serif text-3xl text-primary/70">
              The Bere Review
            </div>
          }
        />
      </Link>
      <h3
        className={`mt-5 font-serif text-foreground ${
          lead ? "text-2xl leading-tight md:text-3xl" : "text-lg leading-snug"
        }`}
      >
        <Link
          to="/articles/$slug"
          params={{ slug: article.slug }}
          className="group-hover:text-primary"
        >
          {article.title}
        </Link>
      </h3>
      <p
        className={`mt-2 line-clamp-3 leading-relaxed text-muted-foreground ${
          lead ? "max-w-2xl text-base" : "flex-1 text-sm"
        }`}
      >
        {summaryText(article)}
      </p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span>{article.category}</span>
        <time dateTime={article.publish_at}>{formatPublishDate(article.publish_at)}</time>
        <span>{readingMinutes(article)} min read</span>
      </p>
    </article>
  );
}
