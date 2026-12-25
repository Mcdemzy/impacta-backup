import { useMemo, useState } from 'react'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { GradientThumb } from '../../components/admin/GradientThumb'
import { StatusChip } from '../../components/admin/StatusChip'
import { NewVideoDrawer } from '../../components/admin/NewVideoDrawer'
import {
  adminContent,
  type AdminContentItem,
  type AdminContentStatus,
} from '../../data/admin'
import { cx } from '../../utils/cx'

const TYPE_TABS = [
  { id: 'all', label: 'All', count: 214 },
  { id: 'Video', label: 'Videos', count: 128 },
  { id: 'Production', label: 'Productions', count: 9 },
  { id: 'Story', label: 'Stories', count: 46 },
  { id: 'Initiative', label: 'Initiatives', count: 6 },
] as const

const STATUS_FILTERS: ('all' | AdminContentStatus)[] = [
  'all',
  'Published',
  'Draft',
  'Unpublished',
  'Archived',
]

export default function AdminContentPage() {
  useDocumentMeta({ title: 'Content — Impacta admin' })

  const [typeFilter, setTypeFilter] = useState<(typeof TYPE_TABS)[number]['id']>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | AdminContentStatus>('all')
  const [query, setQuery] = useState('')
  const [newOpen, setNewOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return adminContent.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false
      if (statusFilter !== 'all' && item.status !== statusFilter) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.destination.toLowerCase().includes(q)
      )
    })
  }, [typeFilter, statusFilter, query])

  return (
    <div className="mx-auto max-w-7xl">
      <div className="rounded-card border border-border-subtle bg-surface">
        {/* Type tabs */}
        <div className="flex flex-wrap gap-6 border-b border-border-subtle px-5 pt-4">
          {TYPE_TABS.map((tab) => {
            const active = typeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className={cx(
                  'relative pb-3 text-sm transition-colors',
                  active
                    ? 'font-semibold text-white'
                    : 'text-text-secondary hover:text-white'
                )}
              >
                {tab.label}{' '}
                <span className={cx('ml-1 text-xs', active ? 'text-accent' : 'text-text-muted')}>
                  {tab.count}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-px left-0 right-0 h-0.5 bg-accent"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Search + status pills */}
        <div className="flex flex-wrap items-center gap-3 border-b border-border-subtle px-5 py-4">
          <div className="relative flex-1 sm:max-w-xs">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles"
              aria-label="Search titles"
              className="h-10 w-full rounded-md border border-border-subtle bg-elevated pl-9 pr-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((status) => {
              const active = statusFilter === status
              const label = status === 'all' ? 'All' : status
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  aria-pressed={active}
                  className={cx(
                    'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'border-white bg-white text-black'
                      : 'border-border-strong text-text-secondary hover:border-white hover:text-white'
                  )}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setNewOpen(true)}
            className="ml-auto hidden h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover sm:inline-flex"
          >
            + New video
          </button>
        </div>

        {/* Table header */}
        <div className="hidden grid-cols-[minmax(0,1fr)_140px_110px_100px_100px_40px] items-center gap-4 border-b border-border-subtle px-5 py-3 text-xs uppercase tracking-wider text-text-muted sm:grid">
          <span>Title</span>
          <span>Type</span>
          <span>Status</span>
          <span>Views</span>
          <span>Updated</span>
          <span />
        </div>

        {/* Rows */}
        <ul className="divide-y divide-border-subtle">
          {filtered.length === 0 ? (
            <li className="p-10 text-center text-sm text-text-muted">
              No content matches those filters.
            </li>
          ) : (
            filtered.map((item) => <ContentRow key={item.id} item={item} />)
          )}
        </ul>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border-subtle px-5 py-4 text-xs text-text-muted">
          <span>Showing 1–{filtered.length} of 214</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled
              className="grid h-8 w-8 place-items-center rounded-md border border-border-strong text-text-secondary disabled:opacity-40"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next page"
              className="grid h-8 w-8 place-items-center rounded-md border border-border-strong text-text-secondary hover:border-accent hover:text-accent"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <NewVideoDrawer open={newOpen} onClose={() => setNewOpen(false)} />
    </div>
  )
}

function ContentRow({ item }: { item: AdminContentItem }) {
  return (
    <li className="grid gap-3 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_140px_110px_100px_100px_40px] sm:items-center sm:gap-4">
      {/* Title */}
      <div className="flex min-w-0 items-center gap-3">
        <GradientThumb gradient={item.gradient} className="h-10 w-16" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{item.title}</p>
          <p className="text-xs text-text-muted sm:hidden">
            {item.type} · {item.destination}
          </p>
        </div>
      </div>

      {/* Type */}
      <span className="hidden text-xs text-text-secondary sm:block">
        {item.type} · {item.destination}
      </span>

      {/* Status */}
      <span className="hidden sm:block">
        <StatusChip status={item.status} />
      </span>

      {/* Views */}
      <span className="hidden text-xs text-text-secondary tabular-nums sm:block">
        {item.views}
      </span>

      {/* Updated */}
      <span className="hidden text-xs text-text-muted sm:block">{item.updated}</span>

      {/* Actions */}
      <button
        type="button"
        aria-label="More actions"
        className="grid h-8 w-8 place-items-center rounded-md text-text-muted transition-colors hover:bg-elevated hover:text-white"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="19" cy="12" r="1.5" />
        </svg>
      </button>
    </li>
  )
}