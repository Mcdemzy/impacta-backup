// components/common/ContentCard.tsx
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cx } from '../../utils/cx'

interface ContentCardProps {
  href: string
  image: string
  imageAlt: string
  title: string
  meta?: string
  badges?: ReactNode
  className?: string
}

export function ContentCard({
  href,
  image,
  imageAlt,
  title,
  meta,
  badges,
  className,
}: ContentCardProps) {
  return (
    <Link
      to={href}
      className={cx(
        'group block overflow-hidden rounded-card border border-border-subtle bg-surface transition-all duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong',
        className
      )}
    >
      <div className="relative aspect-video overflow-hidden bg-elevated">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        {badges && <div className="mb-2 flex flex-wrap gap-1.5">{badges}</div>}
        <h3 className="text-base font-semibold text-white">{title}</h3>
        {meta && <p className="mt-1 text-xs text-text-muted">{meta}</p>}
      </div>
    </Link>
  )
}