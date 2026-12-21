// components/ui/Badge.tsx
import type { HTMLAttributes } from 'react'
import { cx } from '../../utils/cx'

type BadgeVariant = 'accent' | 'muted' | 'success' | 'warning' | 'outline'

const variantClasses: Record<BadgeVariant, string> = {
  accent: 'bg-accent-muted text-accent',
  muted: 'bg-elevated text-text-secondary',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-warning',
  outline: 'border border-border-strong text-text-secondary',
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ variant = 'muted', className, ...rest }: BadgeProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantClasses[variant],
        className
      )}
      {...rest}
    />
  )
}