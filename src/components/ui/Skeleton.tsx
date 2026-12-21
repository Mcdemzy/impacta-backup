// components/ui/Skeleton.tsx
import { cx } from '../../utils/cx'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx('animate-pulse rounded-lg bg-elevated', className)}
    />
  )
}