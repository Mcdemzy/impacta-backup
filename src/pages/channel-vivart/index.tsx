import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import {
  getBrowseItems,
  BROWSE_FILTERS,
  type BrowseItem,
} from '../../data/browse'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cx } from '../../utils/cx'

export default function ChannelVivartBrowsePage() {
  useDocumentMeta({
    title: 'Browse Channel Vivart — Impacta',
    description:
      'Documentaries, series, films and experiments from across the Vivart network.',
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const filterParam = searchParams.get('filter') ?? 'all'

  const allItems = useMemo(() => getBrowseItems(), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allItems.filter((item) => {
      if (filterParam !== 'all' && item.type !== filterParam) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.synopsis.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [allItems, query, filterParam])

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    setSearchParams(next, { replace: true })
  }

  const clearAll = () => setSearchParams({}, { replace: true })
  const hasFilters = query.trim() !== '' || filterParam !== 'all'

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-12 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Channel Vivart
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Browse Channel Vivart
        </h1>
        <p className="mt-3 max-w-xl text-base text-text-secondary">
          Documentaries, series, films and experiments from across the Vivart network.
        </p>
      </section>

      {/* Search */}
      <section className="container-page">
        <div className="relative">
          <span
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam('q', e.target.value)}
            placeholder="Search programmes, series, episodes…"
            aria-label="Search Channel Vivart"
            className="h-12 w-full rounded-lg border border-border-subtle bg-elevated pl-11 pr-11 text-sm text-white placeholder:text-text-disabled transition-colors focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateParam('q', null)}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-text-muted transition-colors hover:bg-surface hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </section>

      {/* Filters */}
      <section className="container-page mt-6">
        <div className="flex flex-wrap items-center gap-2">
          {BROWSE_FILTERS.map((f) => {
            const isActive = filterParam === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => updateParam('filter', f.id === 'all' ? null : f.id)}
                aria-pressed={isActive}
                className={cx(
                  'rounded-full border px-4 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'border-accent bg-accent-muted text-accent'
                    : 'border-border-strong text-text-secondary hover:border-accent hover:text-white'
                )}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Results / empty state */}
      <section className="container-page mt-6 pb-16">
        {filtered.length === 0 ? (
          <EmptyState query={query} onClear={clearAll} hasFilters={hasFilters} />
        ) : (
          <>
            <p className="mb-4 text-sm text-text-muted">
              {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((item) => (
                <BrowseCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  )
}

function BrowseCard({ item }: { item: BrowseItem }) {
  return (
    <Link
      to={item.href}
      className="group block overflow-hidden rounded-card border border-border-subtle bg-surface transition-all duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong"
    >
      <div className="relative aspect-video overflow-hidden bg-elevated">
        <img
          src={item.poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-text-muted">
          <Badge variant="accent">{item.type}</Badge>
          <span>{item.year}</span>
          {item.duration && (
            <>
              <span>·</span>
              <span>{item.duration}</span>
            </>
          )}
        </div>
        <h3 className="mt-2 text-base font-semibold text-white">{item.title}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-text-secondary">{item.synopsis}</p>
      </div>
    </Link>
  )
}

function EmptyState({
  query,
  onClear,
  hasFilters,
}: {
  query: string
  onClear: () => void
  hasFilters: boolean
}) {
  const trimmed = query.trim()
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-border-subtle bg-surface px-6 py-16 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-elevated text-text-muted">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </div>
      <h2 className="mt-4 text-lg font-semibold text-white">
        {trimmed ? `Nothing matches "${trimmed}" yet` : 'Nothing here yet'}
      </h2>
      <p className="mt-2 max-w-sm text-sm text-text-secondary">
        Try another word, or browse the full library.
      </p>
      {hasFilters && (
        <Button onClick={onClear} variant="secondary" size="sm" className="mt-4">
          Clear filters
        </Button>
      )}
    </div>
  )
}