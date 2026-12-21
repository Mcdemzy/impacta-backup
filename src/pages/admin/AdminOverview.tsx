import { useState } from 'react'
import { Link } from 'react-router-dom'
import { StatCard } from '../../components/admin/StatCard'
import { NewVideoModal } from '../../components/admin/NewVideoModal'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import {
  adminContent,
  adminStats,
  homepageFeatured,
  needsAttention,
} from '../../data/admin'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

export default function AdminOverviewPage() {
  useDocumentMeta({ title: 'Overview — Impacta admin' })
  const [newOpen, setNewOpen] = useState(false)

  const recent = adminContent.slice(0, 5)

  return (
    <>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Good afternoon, Ada</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Here&rsquo;s what&rsquo;s happening across the platform today.
          </p>
        </div>
        <Button size="md" onClick={() => setNewOpen(true)}>
          + New video
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Published" value={adminStats.published} accent />
        <StatCard label="Viewers" value={adminStats.viewers} />
        <StatCard label="Series / Programmes" value={adminStats.seriesProgrammes} />
        <StatCard label="Watch time" value={adminStats.watchTime} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent content</h2>
            <Link to="/admin/content" className="text-sm text-text-secondary hover:text-white">
              View all →
            </Link>
          </div>
          <div className="rounded-card border border-border-subtle bg-surface">
            <ul className="divide-y divide-border-subtle">
              {recent.map((item) => (
                <li key={item.id} className="flex items-center gap-4 p-4">
                  <img
                    src={item.poster}
                    alt=""
                    loading="lazy"
                    className="h-12 w-20 shrink-0 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">{item.title}</p>
                    <p className="text-xs text-text-muted">
                      {item.type} · {item.updated}
                    </p>
                  </div>
                  <Badge variant={item.live ? 'success' : 'warning'}>
                    {item.live ? 'Live' : 'Draft'}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="flex flex-col gap-6">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-white">Needs attention</h2>
            <div className="rounded-card border border-border-subtle bg-surface">
              <ul className="divide-y divide-border-subtle">
                {needsAttention.map((item) => (
                  <li key={item.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-muted text-accent">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          {item.kind === 'Comment' ? (
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          ) : (
                            <>
                              <path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.86a2 2 0 0 0-3.4 0z" />
                              <path d="M12 9v4M12 17h.01" />
                            </>
                          )}
                        </svg>
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-white">{item.message}</p>
                        <p className="mt-0.5 text-xs text-text-muted">
                          {item.linkedTo} · {item.time}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">On the homepage</h2>
              <Link to="/admin/site" className="text-sm text-text-secondary hover:text-white">
                Edit →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {homepageFeatured.map((slot) => (
                <div
                  key={slot.id}
                  className="overflow-hidden rounded-lg border border-border-subtle bg-surface"
                >
                  <img
                    src={slot.image}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-2">
                    <p className="truncate text-xs font-medium text-white">{slot.title}</p>
                    <p className="truncate text-[10px] text-text-muted">{slot.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <NewVideoModal open={newOpen} onClose={() => setNewOpen(false)} />
    </>
  )
}