import { useMemo, useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { NewVideoModal } from '../../components/admin/NewVideoModal'
import { adminContent } from '../../data/admin'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cx } from '../../utils/cx'
import type { AdminContentItem } from '../../data/admin'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'published', label: 'Published' },
  { id: 'draft', label: 'Draft' },
] as const

type TabId = (typeof TABS)[number]['id']

export default function AdminContentPage() {
  useDocumentMeta({ title: 'Content — Impacta admin' })
  const [tab, setTab] = useState<TabId>('all')
  const [newOpen, setNewOpen] = useState(false)

  const filtered = useMemo(() => {
    if (tab === 'all') return adminContent
    if (tab === 'published') return adminContent.filter((c) => c.status === 'Published')
    return adminContent.filter((c) => c.status === 'Draft')
  }, [tab])

  return (
    <>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Content</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Every series, programme, film and episode across Impacta.
          </p>
        </div>
        <Button size="md" onClick={() => setNewOpen(true)}>
          + New video
        </Button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const count =
            t.id === 'all'
              ? adminContent.length
              : adminContent.filter(
                  (c) =>
                    (t.id === 'published' && c.status === 'Published') ||
                    (t.id === 'draft' && c.status === 'Draft')
                ).length
          const isActive = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-pressed={isActive}
              className={cx(
                'rounded-full border px-4 py-1.5 text-sm transition-colors',
                isActive
                  ? 'border-accent bg-accent-muted text-accent'
                  : 'border-border-strong text-text-secondary hover:border-accent hover:text-white'
              )}
            >
              {t.label} ({count})
            </button>
          )
        })}
      </div>

      <div className="overflow-hidden rounded-card border border-border-subtle bg-surface">
        <div className="hidden border-b border-border-subtle px-4 py-3 text-xs uppercase tracking-wider text-text-muted sm:grid sm:grid-cols-[minmax(0,1fr)_120px_120px_100px_120px] sm:items-center sm:gap-4">
          <span>Name</span>
          <span>Type</span>
          <span>Status</span>
          <span>Views</span>
          <span>Updated</span>
        </div>

        <ul className="divide-y divide-border-subtle">
          {filtered.map((item) => (
            <ContentRow key={item.id} item={item} />
          ))}
          {filtered.length === 0 && (
            <li className="p-8 text-center text-sm text-text-muted">
              No content matches this filter.
            </li>
          )}
        </ul>
      </div>

      <NewVideoModal open={newOpen} onClose={() => setNewOpen(false)} />
    </>
  )
}

function ContentRow({ item }: { item: AdminContentItem }) {
  return (
    <li className="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_120px_120px_100px_120px] sm:items-center sm:gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={item.poster}
          alt=""
          loading="lazy"
          className="h-10 w-16 shrink-0 rounded-md object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{item.title}</p>
          <p className="text-xs text-text-muted sm:hidden">
            {item.type} · {item.updated}
          </p>
        </div>
      </div>
      <span className="hidden text-xs text-text-secondary sm:block">{item.type}</span>
      <span className="hidden sm:block">
        <Badge variant={item.live ? 'success' : 'warning'}>
          {item.live ? 'Live · Published' : 'Draft'}
        </Badge>
      </span>
      <span className="hidden text-xs text-text-secondary sm:block">{item.views}</span>
      <span className="hidden text-xs text-text-muted sm:block">{item.updated}</span>
    </li>
  )
}