import { useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { useToast } from '../../components/feedback/ToastProvider'
import { StatCard } from '../../components/admin/StatCard'
import { waitlistEntries, waitlistStats } from '../../data/admin'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

export default function AdminWaitlistPage() {
  useDocumentMeta({ title: 'Waitlist — Impacta admin' })
  const { showToast } = useToast()
  const [entries, setEntries] = useState(waitlistEntries)

  const approve = (id: string) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: 'Approved' as const } : e))
    )
    // TODO: wire to real API
    showToast('Invite sent')
  }

  const invite = (id: string) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: 'Invited' as const } : e))
    )
    showToast('Invitation queued')
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">Waitlist</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Everyone who has signed up for early access.
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total" value={waitlistStats.total} />
        <StatCard label="This week" value={waitlistStats.thisWeek} />
        <StatCard label="New today" value={waitlistStats.today} />
      </div>

      <div className="overflow-hidden rounded-card border border-border-subtle bg-surface">
        <div className="hidden border-b border-border-subtle px-4 py-3 text-xs uppercase tracking-wider text-text-muted sm:grid sm:grid-cols-[1fr_1fr_120px_120px_120px] sm:gap-4">
          <span>Name</span>
          <span>Email</span>
          <span>Joined</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        <ul className="divide-y divide-border-subtle">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="grid gap-3 p-4 sm:grid-cols-[1fr_1fr_120px_120px_120px] sm:items-center sm:gap-4"
            >
              <div>
                <p className="text-sm font-medium text-white">{entry.name}</p>
                <p className="text-xs text-text-muted">{entry.interest}</p>
              </div>
              <span className="truncate text-xs text-text-secondary">{entry.email}</span>
              <span className="text-xs text-text-muted">{entry.joined}</span>
              <span>
                <Badge
                  variant={
                    entry.status === 'Approved'
                      ? 'success'
                      : entry.status === 'Invited'
                        ? 'accent'
                        : 'warning'
                  }
                >
                  {entry.status}
                </Badge>
              </span>
              <div className="flex gap-2">
                {entry.status === 'Pending' && (
                  <Button size="sm" onClick={() => approve(entry.id)}>
                    Approve
                  </Button>
                )}
                {entry.status === 'Approved' && (
                  <Button size="sm" variant="secondary" onClick={() => invite(entry.id)}>
                    Invite
                  </Button>
                )}
                {entry.status === 'Invited' && (
                  <span className="text-xs text-text-muted">Invitation sent</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}