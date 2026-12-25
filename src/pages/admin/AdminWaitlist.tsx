import { useMemo, useState } from 'react'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { waitlistRows, waitlistStats, type WaitlistRow } from '../../data/admin'
import { cx } from '../../utils/cx'

export default function AdminWaitlistPage() {
  useDocumentMeta({ title: 'Waitlist — Impacta admin' })

  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<'all' | 'flagged'>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return waitlistRows.filter((row) => {
      if (tab === 'flagged' && !row.flag) return false
      if (!q) return true
      return (
        row.name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q)
      )
    })
  }, [query, tab])


  return (
    <div className="mx-auto max-w-7xl">
      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Total sign-ups" value={waitlistStats.total} hint="+18% vs last week" hintColor="success" />
        <StatCard label="This week" value={waitlistStats.thisWeek} hint="Most interested in Stories" hintColor="muted" />
        <StatCard label="Flagged" value={String(waitlistStats.flagged)} hint="Check before export" hintColor="danger" />
      </div>

      {/* Table */}
      <div className="mt-6 rounded-card border border-border-subtle bg-surface">
        {/* Search + tabs */}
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
              placeholder="Search by name or email"
              aria-label="Search by name or email"
              className="h-10 w-full rounded-md border border-border-subtle bg-elevated pl-9 pr-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab('all')}
              aria-pressed={tab === 'all'}
              className={cx(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                tab === 'all'
                  ? 'border-white bg-white text-black'
                  : 'border-border-strong text-text-secondary hover:border-white hover:text-white'
              )}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setTab('flagged')}
              aria-pressed={tab === 'flagged'}
              className={cx(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                tab === 'flagged'
                  ? 'border-white bg-white text-black'
                  : 'border-border-strong text-text-secondary hover:border-white hover:text-white'
              )}
            >
              Flagged · 2
            </button>
          </div>
        </div>

        {/* Table header */}
        <div className="hidden grid-cols-[minmax(0,1.4fr)_1fr_100px_140px_40px] items-center gap-4 border-b border-border-subtle px-5 py-3 text-xs uppercase tracking-wider text-text-muted sm:grid">
          <span>Name</span>
          <span>Interested in</span>
          <span>Joined</span>
          <span>Check</span>
          <span />
        </div>

        {/* Rows */}
        <ul className="divide-y divide-border-subtle">
          {filtered.length === 0 ? (
            <li className="p-10 text-center text-sm text-text-muted">
              No entries match those filters.
            </li>
          ) : (
            filtered.map((row) => <WaitlistRowItem key={row.id} row={row} />)
          )}
        </ul>
      </div>
    </div>
  )
}

function WaitlistRowItem({ row }: { row: WaitlistRow }) {
  return (
    <li className="grid gap-3 px-5 py-4 sm:grid-cols-[minmax(0,1.4fr)_1fr_100px_140px_40px] sm:items-center sm:gap-4">
      {/* Name */}
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-elevated text-xs font-semibold text-text-primary">
          {row.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{row.name}</p>
          <p
            className={cx(
              'truncate text-xs',
              row.emailInvalid ? 'text-danger' : 'text-text-muted'
            )}
          >
            {row.email}
          </p>
        </div>
      </div>

      {/* Interested in */}
      <span className="hidden text-xs text-text-secondary sm:block">
        {row.interests}
      </span>

      {/* Joined */}
      <span className="text-xs text-text-muted">{row.joined}</span>

      {/* Check */}
      <span className="hidden sm:block">
        {row.flag === 'duplicate' && (
          <span className="inline-flex items-center rounded-full border border-warning/40 bg-warning/15 px-2.5 py-0.5 text-[11px] font-medium text-warning">
            Possible duplicate
          </span>
        )}
        {row.flag === 'invalid-email' && (
          <span className="inline-flex items-center rounded-full border border-danger/40 bg-danger/15 px-2.5 py-0.5 text-[11px] font-medium text-danger">
            Invalid email
          </span>
        )}
        {!row.flag && <span className="text-xs text-text-muted">—</span>}
      </span>

      {/* Actions */}
      <button
        type="button"
        aria-label={`Actions for ${row.name}`}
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

function StatCard({
  label,
  value,
  hint,
  hintColor,
}: {
  label: string
  value: string
  hint: string
  hintColor: 'success' | 'muted' | 'danger'
}) {
  return (
    <div className="rounded-card border border-border-subtle bg-surface p-5">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="mt-2 font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
        {value}
      </p>
      <p
        className={cx(
          'mt-2 text-xs',
          hintColor === 'success' && 'text-success',
          hintColor === 'muted' && 'text-text-muted',
          hintColor === 'danger' && 'text-danger'
        )}
      >
        {hint}
      </p>
    </div>
  )
}