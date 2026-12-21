// components/ui/Card.tsx
import type { HTMLAttributes } from 'react'
import { cx } from '../../utils/cx'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
}

export function Card({ interactive, className, ...rest }: CardProps) {
  return (
    <div
      className={cx(
        'rounded-card border border-border-subtle bg-surface',
        interactive &&
          'transition-all duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong',
        className
      )}
      {...rest}
    />
  )
}