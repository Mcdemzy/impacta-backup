// components/common/EpisodeListItem.tsx
import { Link } from 'react-router-dom'
import type { Episode } from '../../types/content'
import { cx } from '../../utils/cx'

interface EpisodeListItemProps {
  episode: Episode
  href: string
  active?: boolean
}

export function EpisodeListItem({ episode, href, active }: EpisodeListItemProps) {
  return (
    <Link
      to={href}
      className={cx(
        'group flex items-center gap-4 rounded-xl border border-transparent p-3 transition-colors',
        active
          ? 'border-accent/40 bg-accent-muted'
          : 'hover:border-border-subtle hover:bg-elevated'
      )}
    >
      <span className="w-6 shrink-0 text-center text-sm font-medium text-text-muted">
        {episode.number}
      </span>
      <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-md bg-elevated">
        <img
          src={episode.thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-white">
          Episode {episode.number} · {episode.title}
        </p>
        <p className="mt-0.5 line-clamp-2 text-xs text-text-muted">
          {episode.synopsis}
        </p>
      </div>
      <span className="shrink-0 text-xs text-text-muted">{episode.duration}</span>
    </Link>
  )
}