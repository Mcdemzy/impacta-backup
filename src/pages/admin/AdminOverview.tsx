import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { GradientThumb } from '../../components/admin/GradientThumb'
import { StatusChip } from '../../components/admin/StatusChip'
import {
  adminContent,
  adminStats,
  homepageSlots,
  needsAttention,
} from '../../data/admin'
import { cx } from '../../utils/cx'

export default function AdminOverviewPage() {
  useDocumentMeta({ title: 'Overview — Impacta admin' })

  const recent = adminContent.slice(0, 5)

  return (
    <div className="mx-auto max-w-7xl">

      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {adminStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-card border border-border-subtle bg-surface p-5"
          >
            <p className="text-xs text-text-muted">{stat.label}</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
              {stat.value}
            </p>
            <p
              className={cx(
                'mt-2 text-xs',
                stat.hintColor === 'success' && 'text-success',
                stat.hintColor === 'accent' && 'text-accent',
                stat.hintColor === 'muted' && 'text-text-muted'
              )}
            >
              {stat.hint}
            </p>
          </div>
        ))}
      </div>

      {/* Recent content + Needs attention */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Recent content */}
        <section className="rounded-card border border-border-subtle bg-surface">
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="text-base font-semibold text-white">Recent content</h2>
            <Link
              to="/admin/content"
              className="group inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover"
            >
              View all
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>

          <ul className="divide-y divide-border-subtle">
            {recent.map((item) => (
              <li key={item.id} className="flex items-center gap-4 px-5 py-3.5">
                <GradientThumb gradient={item.gradient} className="h-10 w-16" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">{item.title}</p>
                  <p className="truncate text-xs text-text-muted">
                    {item.type} · {item.destination}
                  </p>
                </div>
                <div className="hidden sm:block">
                  <StatusChip status={item.status} />
                </div>
                <span className="hidden shrink-0 text-xs text-text-muted lg:block">
                  {item.updated}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Right column — Needs attention + On the homepage */}
        <div className="flex flex-col gap-6">
          <section className="rounded-card border border-border-subtle bg-surface">
            <h2 className="border-b border-border-subtle px-5 py-4 text-base font-semibold text-white">
              Needs attention
            </h2>
            <ul className="divide-y divide-border-subtle">
              {needsAttention.map((item) => (
                <li key={item.id} className="flex items-start gap-3 px-5 py-4">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-accent-muted text-accent">
                    {item.kind === 'chapter' && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                      </svg>
                    )}
                    {item.kind === 'upload' && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                      </svg>
                    )}
                    {item.kind === 'flag' && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M4 22V4a2 2 0 0 1 2-2h12l-2 5 2 5H6" />
                      </svg>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    {typeof item.progress === 'number' ? (
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-elevated">
                        <div
                          className="h-full bg-accent transition-[width] duration-500"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    ) : (
                      <p className="text-xs text-text-muted">{item.detail}</p>
                    )}
                  </div>
                  {item.action && item.href && (
                    <Link
                      to={item.href}
                      className="shrink-0 text-sm text-accent hover:text-accent-hover"
                    >
                      {item.action}
                    </Link>
                  )}
                  {typeof item.progress === 'number' && (
                    <span className="shrink-0 text-xs text-accent">{item.progress}%</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-card border border-border-subtle bg-surface">
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
              <h2 className="text-base font-semibold text-white">On the homepage</h2>
              <Link
                to="/admin/site"
                className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover"
              >
                Manage
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            </div>
            <ul className="divide-y divide-border-subtle">
              {homepageSlots.map((slot) => (
                <li key={slot.id} className="flex items-center gap-3 px-5 py-3">
                  <GradientThumb gradient={slot.gradient} className="h-10 w-14" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-accent">{slot.slot}</p>
                    <p className="truncate text-sm font-medium text-white">{slot.title}</p>
                  </div>
                  <Link
                    to="/admin/site"
                    className="shrink-0 text-xs text-text-muted transition-colors hover:text-white"
                  >
                    Change
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}