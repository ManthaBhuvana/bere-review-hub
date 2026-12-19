import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCloseOnBack } from "@/hooks/use-close-on-back";
import { Menu, Search, X } from "lucide-react";
import { Crest } from "./Crest";
import { ARTICLES } from "../../data/articles";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/articles", label: "Articles & Insights", short: "Articles" },
  { to: "/friday-reflection", label: "Friday Reflection", short: "Reflection" },
  { to: "/current-issue", label: "Current Issue" },
  { to: "/publications", label: "Publications" },
  { to: "/frameworks", label: "Frameworks" },
  { to: "/resources", label: "Resources" },
  // Desktop menu always says "Speaking" (full name in the phone menu), so the
  // logo keeps its room with nine items.
  { to: "/speaking", label: "Speaking & Training", short: "Speaking", desktopShort: true },
  { to: "/contact", label: "Contact" },
] as const satisfies readonly { to: string; label: string; short?: string; desktopShort?: boolean }[];

// Static pages that aren't in ARTICLES but should still be searchable.
const SEARCHABLE_PAGES = [
  { to: "/about", label: "About the Author", type: "Page" },
  { to: "/articles", label: "Articles & Insights", type: "Page" },
  { to: "/friday-reflection", label: "Friday Reflection", type: "Page" },
  { to: "/current-issue", label: "Current Issue", type: "Page" },
  { to: "/publications", label: "Publications", type: "Page" },
  { to: "/frameworks", label: "Frameworks", type: "Page" },
  {
    to: "/frameworks/professional-learning-framework",
    label: "The Bere Professional Learning Framework",
    type: "Framework",
  },
  { to: "/resources", label: "Resources", type: "Page" },
  { to: "/speaking", label: "Speaking & Training", type: "Page" },
  { to: "/for-contributors", label: "For Contributors", type: "Page" },
  { to: "/contact", label: "Contact", type: "Page" },
] as const;

type SearchResult = { to: string; label: string; type: string };

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q)
      return SEARCHABLE_PAGES.slice(0, 6).map((p) => ({ to: p.to, label: p.label, type: p.type }));

    const fromArticles: SearchResult[] = ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.shortTitle ?? "").toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tag.toLowerCase().includes(q),
    ).map((a) => ({
      to: `/articles/${a.slug}`,
      label: a.shortTitle ?? a.title,
      type: a.tag,
    }));

    const fromPages: SearchResult[] = SEARCHABLE_PAGES.filter((p) =>
      p.label.toLowerCase().includes(q),
    ).map((p) => ({ to: p.to, label: p.label, type: p.type }));

    return [...fromArticles, ...fromPages].slice(0, 8);
  }, [query]);

  const [active, setActive] = useState(0);
  const [isMac, setIsMac] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
    setActive(0);
    searchButton.current?.focus();
  };

  useEffect(() => setActive(0), [query]);
  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  // Command menu shortcuts: Ctrl+K / Cmd+K anywhere, or "/" when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest(
        "input, textarea, select, [contenteditable]",
      );
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Back gesture / Escape closes the open panel instead of leaving the page.
  useCloseOnBack(searchOpen, closeSearch);
  useCloseOnBack(open, () => setOpen(false));

  const go = (r: SearchResult | undefined) => {
    if (!r) return;
    navigate({ to: r.to as never });
    closeSearch();
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    go(results[active]);
  };

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border/60 backdrop-blur transition-colors ${
        scrolled ? "bg-background/95" : "bg-background/80"
      }`}
    >
      <div className="container-editorial flex h-16 items-center gap-4 lg:h-20">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Crest className="h-9 w-9 shrink-0 lg:h-11 lg:w-11" />
          <div className="min-w-0 leading-tight">
            <div className="truncate font-serif text-sm font-bold tracking-tight text-foreground sm:text-base lg:text-lg">
              The Venugopal Bere
            </div>
            <div className="truncate text-[10px] uppercase tracking-[0.2em] text-primary sm:text-[11px]">
              Educational Review
            </div>
          </div>
        </Link>

        <nav className="ml-auto hidden items-center gap-3 xl:gap-5 lg:flex">
          {/* "Home" is left out on desktop: the logo already links home (keeps the logo readable). */}
          {NAV.filter((n) => n.to !== "/").map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="link-underline link-underline-hover whitespace-nowrap text-[13px] font-medium xl:text-sm text-foreground/85 transition-colors hover:text-primary [&.active]:text-primary"
              activeProps={{ className: "active" }}
              activeOptions={{ exact: false }}
            >
              {"short" in n ? (
                "desktopShort" in n ? (
                  n.short
                ) : (
                  <>
                    <span className="xl:hidden">{n.short}</span>
                    <span className="hidden xl:inline">{n.label}</span>
                  </>
                )
              ) : (
                n.label
              )}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <button
            ref={searchButton}
            aria-label="Search"
            aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
            aria-expanded={searchOpen}
            onClick={() => (searchOpen ? closeSearch() : setSearchOpen(true))}
            className="hit-slop flex h-10 items-center gap-2 rounded-full px-3 text-foreground/80 hover:bg-secondary hover:text-primary"
          >
            <Search className="h-4 w-4" />
            <kbd className="hidden lg:inline-block">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="hit-slop grid h-10 w-10 place-items-center rounded-full text-foreground/80 hover:bg-secondary hover:text-primary lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border/60 bg-background">
          <div className="container-editorial py-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <Search className="h-4 w-4 shrink-0 text-primary" />
              <input
                autoFocus
                type="search"
                role="combobox"
                aria-label="Search the site"
                aria-expanded={results.length > 0}
                aria-controls="site-search-results"
                aria-activedescendant={results[active] ? `search-result-${active}` : undefined}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onSearchKeyDown}
                placeholder="Search articles, publications, frameworks…"
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                className="shrink-0 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary"
              >
                Close
              </button>
            </form>

            {query.trim() === "" && (
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Go to
              </div>
            )}
            <ul
              id="site-search-results"
              role="listbox"
              className="mt-3 max-h-80 divide-y divide-border/60 overflow-y-auto rounded-lg border border-border/60"
            >
              {results.length > 0 ? (
                results.map((r, i) => (
                  <li
                    key={`${r.type}-${r.to}`}
                    id={`search-result-${i}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseMove={() => setActive(i)}
                  >
                    <Link
                      to={r.to as never}
                      onClick={closeSearch}
                      className={`flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-foreground/85 hover:text-primary ${
                        i === active ? "bg-secondary text-primary" : ""
                      }`}
                    >
                      <span className="truncate">{r.label}</span>
                      <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                        {r.type}
                      </span>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="px-4 py-2.5 text-sm text-muted-foreground">
                  No results for "{query}".
                </li>
              )}
            </ul>
            <p className="mt-2 hidden items-center gap-3 text-[11px] text-muted-foreground lg:flex">
              <span>
                <kbd>↑</kbd> <kbd>↓</kbd> to move
              </span>
              <span>
                <kbd>Enter</kbd> to open
              </span>
              <span>
                <kbd>Esc</kbd> to close
              </span>
            </p>
          </div>
        </div>
      )}

      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="container-editorial flex flex-col py-3">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="border-b border-border/40 py-3 text-sm font-medium text-foreground/85 hover:text-primary [&.active]:text-primary"
                activeProps={{ className: "active" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
