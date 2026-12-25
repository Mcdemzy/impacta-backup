import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useDelayedFlag } from '../../hooks/useDelayedFlag'
import { useInView } from '../../hooks/useInView'
import { SkeletonCard } from '../../components/feedback/SkeletonCard'
import { ArrowRight } from '../../components/ui/icons'
import { cx } from '../../utils/cx'
import {
  originalsCatalogue,
  originalsCategories,
  originalsSorts,
  type OriginalItem,
  type OriginalsCategory,
  type OriginalsSort,
} from '../../data/originals'

export default function OriginalsLibraryPage() {
  useDocumentMeta({
    title: 'Originals library — Vivart Originals',
    description: '22 productions across five categories.',
  })

  const [params, setParams] = useSearchParams()
  const filter = (params.get('filter') ?? 'All') as OriginalsCategory
  const sort = (params.get('sort') ?? 'Newest') as OriginalsSort
  const loading = useDelayedFlag(450)

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'All' || value === 'Newest') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  // Group by category when 'All' is selected; otherwise show the single filtered group
  const grouped = useMemo(() => {
    let items = originalsCatalogue.filter((item) => {
      if (filter === 'All') return true
      if (filter === 'Films') return item.subtype === 'Film'
      if (filter === 'Series') return item.subtype === 'Series'
      return item.category === filter
    })

    if (sort === 'A–Z') items = [...items].sort((a, b) => a.title.localeCompare(b.title))
    else if (sort === 'Oldest') items = [...items].sort((a, b) => a.year - b.year)
    else if (sort === 'Newest') items = [...items].sort((a, b) => b.year - a.year)

    if (filter !== 'All') return [{ category: filter === 'Films' ? 'Films' : filter, items }]

    const map = new Map<string, OriginalItem[]>()
    for (const item of items) {
      if (!map.has(item.category)) map.set(item.category, [])
      map.get(item.category)!.push(item)
    }
    return Array.from(map.entries()).map(([category, items]) => ({ category, items }))
  }, [filter, sort])

  const totalCount = grouped.reduce((n, g) => n + g.items.length, 0)

  return (
    <div className="container-page pb-20 pt-14">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Originals library
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            {loading ? 'Loading catalogue…' : `${totalCount} productions across five categories`}
          </p>
        </div>

        <div>
          <select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="h-10 rounded-lg border border-border-strong bg-transparent px-3 text-sm text-text-secondary focus:border-accent focus:outline-none"
          >
            {originalsSorts.map((s) => (
              <option key={s} value={s} className="bg-surface text-white">
                Sort: {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="mt-6 flex flex-wrap gap-4 border-b border-border-subtle">
        {originalsCategories.map((cat) => {
          const active = filter === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => updateParam('filter', cat)}
              aria-pressed={active}
              className={cx(
                'relative pb-3 text-sm transition-colors',
                active
                  ? 'font-semibold text-white'
                  : 'text-text-secondary hover:text-white'
              )}
            >
              {cat}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-px left-0 right-0 h-0.5 bg-[#E5383F]"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Grid grouped by category */}
      {loading ? (
        <div className="mt-10 space-y-12">
          {Array.from({ length: 3 }).map((_, g) => (
            <div key={g}>
              <div className="mb-4 h-6 w-40 animate-pulse rounded bg-elevated" />
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <SkeletonCard key={i} variant="portrait" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {grouped.map(({ category, items }) => (
            <CategoryGroup key={category} category={category} items={items} />
          ))}
        </div>
      )}
    </div>
  )
}

function CategoryGroup({
  category,
  items,
}: {
  category: string
  items: OriginalItem[]
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
          {category}
        </h2>
        <Link
          to={`/originals/library?filter=${encodeURIComponent(category)}`}
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={cx(
              'group block transition-all duration-500 ease-out-expo',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-card">
              <img
                src={item.poster}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded-full border border-[#E5383F] bg-black/40 px-2 py-0.5 text-[10px] font-medium text-[#E5383F] backdrop-blur-sm">
                Vivart Original
              </span>
              <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                {item.chip}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-[16px] font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}