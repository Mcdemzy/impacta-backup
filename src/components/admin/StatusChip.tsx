import { cx } from '../../utils/cx'
import type { AdminContentStatus } from '../../data/admin'

const COLORS: Record<AdminContentStatus, string> = {
  Published: 'border-success/40 bg-success/15 text-success',
  Draft: 'border-border-strong bg-transparent text-text-secondary',
  Unpublished: 'border-warning/40 bg-warning/15 text-warning',
  Processing: 'border-accent/40 bg-accent/15 text-accent',
  Archived: 'border-border-strong bg-transparent text-text-muted',
}

export function StatusChip({ status }: { status: AdminContentStatus }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
        COLORS[status]
      )}
    >
      {status}
    </span>
  )
}