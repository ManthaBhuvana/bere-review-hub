/**
 * Skeleton shown when moving to a page whose data takes a moment to load
 * (articles, resources). Shapes match the page header and a few cards so the
 * layout doesn't jump when the real content arrives.
 */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page">
      <div className="on-ink bg-ink">
        <div className="container-editorial py-14 md:py-20">
          <div className="skeleton h-3 w-28" />
          <div className="skeleton mt-5 h-10 w-3/4 max-w-xl" />
          <div className="skeleton mt-4 h-4 w-full max-w-2xl" />
          <div className="skeleton mt-2 h-4 w-2/3 max-w-xl" />
        </div>
      </div>
      <div className="container-editorial grid gap-6 py-12 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-2xl border border-border p-5">
            <div className="skeleton aspect-[1200/630] w-full" />
            <div className="skeleton mt-4 h-3 w-20" />
            <div className="skeleton mt-3 h-5 w-4/5" />
            <div className="skeleton mt-2 h-4 w-full" />
            <div className="skeleton mt-2 h-4 w-3/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
