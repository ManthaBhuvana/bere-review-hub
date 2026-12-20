import { Link } from "@tanstack/react-router";
import {
  formatPublishDate,
  readingMinutes,
  summaryText,
  type ArticleSummary,
} from "@/lib/articles-db";

/** One article in a grid: image, title, summary and a line of details. No box around it. */
export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to="/articles/$slug"
        params={{ slug: article.slug }}
        className="block aspect-[1200/630] overflow-hidden rounded-lg bg-ink"
        tabIndex={-1}
        aria-hidden="true"
      >
        {article.featured_image_url ? (
          <img
            src={article.featured_image_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center font-serif text-3xl text-primary/70">
            The Bere Review
          </div>
        )}
      </Link>
      <h3 className="mt-5 font-serif text-xl leading-snug text-foreground">
        <Link
          to="/articles/$slug"
          params={{ slug: article.slug }}
          className="group-hover:text-primary"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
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
