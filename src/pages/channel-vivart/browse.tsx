import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { useInView } from "../../hooks/useInView";
import { cx } from "../../utils/cx";
import { channelCategories, type ChannelCategory } from "../../data/channels";
import { getBrowseItems } from "../../data/browse";
import { useDelayedFlag } from "../../hooks/useDelayedFlag";
import { SkeletonCard } from "../../components/feedback/SkeletonCard";

const SORTS = ["Newest", "Trending", "A–Z"] as const;
type Sort = (typeof SORTS)[number];

export default function ChannelVivartBrowsePage() {
  useDocumentMeta({
    title: "Browse Channel Vivart — Impacta",
    description:
      "Search and filter Channel Vivart programmes, documentaries, series and more.",
  });

  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const filter = (params.get("filter") ?? "All") as ChannelCategory;
  const sort = (params.get("sort") ?? "Newest") as Sort;
  const page = Math.max(1, parseInt(params.get("page") ?? "1", 10) || 1);

  const loading = useDelayedFlag(450);
  const allItems = useMemo(() => getBrowseItems(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = allItems.filter((item) => {
      if (filter !== "All") {
        const catMatch =
          item.tags.some((t) => t.toLowerCase() === filter.toLowerCase()) ||
          (filter === "Documentaries" && item.type === "Documentary") ||
          (filter === "Programmes" && item.type === "Series") ||
          (filter === "Entertainment" && item.type === "Film");
        if (!catMatch) return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.synopsis.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
    if (sort === "A–Z")
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [allItems, query, filter, sort]);

  const PAGE_SIZE = 8;
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (!value || value === "All" || value === "Newest") next.delete(key);
    else next.set(key, value);
    if (key !== "page") next.delete("page");
    setParams(next, { replace: true });
  };

  return (
    <div className="container-page pb-16 pt-14">
      <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Browse Channel Vivart
      </h1>

      {/* Search */}
      <div className="relative mt-6">
        <span
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          aria-hidden="true"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => updateParam("q", e.target.value)}
          placeholder="Search programmes, series, episodes…"
          aria-label="Search Channel Vivart"
          className="h-12 w-full rounded-lg border border-border-subtle bg-elevated pl-11 pr-11 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => updateParam("q", null)}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-text-muted hover:bg-surface hover:text-white"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Filter row */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {channelCategories.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => updateParam("filter", cat)}
              aria-pressed={active}
              className={cx(
                "rounded-full border px-3.5 py-1 text-xs font-medium transition-colors",
                active
                  ? "border-accent bg-accent text-white"
                  : "border-border-strong text-text-secondary hover:border-accent hover:text-white",
              )}
            >
              {cat}
            </button>
          );
        })}

        <div className="ml-auto">
          <select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="h-9 rounded-lg border border-border-strong bg-transparent px-3 text-xs text-text-secondary focus:border-accent focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s} value={s} className="bg-surface text-white">
                Sort: {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result count — hide during loading */}
      {!loading && (
        <p className="mt-4 text-xs text-text-muted">
          {filtered.length} {filtered.length === 1 ? "result" : "results"}
          {query && <> for &ldquo;{query}&rdquo;</>}
          {filter !== "All" && <> in {filter}</>}
        </p>
      )}

      {/* Grid */}
      {loading ? (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : pageItems.length === 0 ? (
        <EmptyState
          query={query}
          onClear={() => setParams({}, { replace: true })}
        />
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {pageItems.map((item) => (
            <BrowseCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pageCount > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => updateParam("page", String(Math.max(1, page - 1)))}
            disabled={page === 1}
            className="rounded-md border border-border-strong px-2.5 py-1 text-xs text-text-secondary disabled:opacity-40"
            aria-label="Previous page"
          >
            ←
          </button>
          <span className="text-xs text-text-secondary tabular-nums">
            {page} / {pageCount}
          </span>
          <button
            type="button"
            onClick={() =>
              updateParam("page", String(Math.min(pageCount, page + 1)))
            }
            disabled={page === pageCount}
            className="rounded-md border border-border-strong px-2.5 py-1 text-xs text-text-secondary disabled:opacity-40"
            aria-label="Next page"
          >
            →
          </button>
        </nav>
      )}
    </div>
  );
}

function BrowseCard({
  item,
}: {
  item: ReturnType<typeof getBrowseItems>[number];
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <Link
      ref={ref as unknown as React.Ref<HTMLAnchorElement>}
      to={item.href}
      className={cx(
        "group block transition-all duration-500 ease-out-expo",
        inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <div className="relative aspect-video overflow-hidden rounded-card">
        <img
          src={item.poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.duration && (
          <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-white backdrop-blur-sm">
            {item.duration}
          </span>
        )}
        <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white shadow-lg">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </div>
      <div className="mt-3">
        <p className="text-base font-semibold text-white group-hover:text-accent">
          {item.title}
        </p>
        <p className="mt-0.5 text-xs text-text-muted">{item.synopsis}</p>
      </div>
    </Link>
  );
}

function EmptyState({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const trimmed = query.trim();
  return (
    <div className="mt-8 flex flex-col items-center justify-center rounded-card border border-border-subtle bg-surface px-6 py-16 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-elevated text-text-muted">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </div>
      <h2 className="mt-4 text-lg font-semibold text-white">
        {trimmed ? `Nothing matches "${trimmed}" yet` : "Nothing here yet"}
      </h2>
      <p className="mt-2 max-w-sm text-sm text-text-secondary">
        Try another word, or browse the full library.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-md border border-border-strong px-4 py-2 text-sm text-white hover:border-accent hover:text-accent"
      >
        Clear filters
      </button>
    </div>
  );
}
