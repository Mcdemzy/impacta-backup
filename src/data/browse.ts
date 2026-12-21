import { programmes } from './programmes'
import { crownOfIbadan } from './series'
import { slugify } from '../utils/slugify'
import type { BrowseType } from '../types/content'

export interface BrowseItem {
  id: string
  title: string
  type: BrowseType
  year: number
  ageRating: string
  synopsis: string
  poster: string
  duration?: string
  tags: string[]
  href: string
}

export function getBrowseItems(): BrowseItem[] {
  const items: BrowseItem[] = []

  // Full series (multi-season) show as a single browse entry
  items.push({
    id: crownOfIbadan.id,
    title: crownOfIbadan.title,
    type: 'Series',
    year: crownOfIbadan.year,
    ageRating: crownOfIbadan.ageRating,
    synopsis: crownOfIbadan.synopsis,
    poster: crownOfIbadan.poster,
    tags: crownOfIbadan.genres,
    href: `/originals/${crownOfIbadan.slug}`,
  })

  // Every programme episode gets its own browse entry
  for (const p of programmes) {
    const singleEpisode = p.episodes.length === 1
    for (const ep of p.episodes) {
      items.push({
        id: ep.id,
        title: singleEpisode ? ep.title : `${p.title} · ${ep.title}`,
        type: p.browseType,
        year: 2026,
        ageRating: p.ageRating,
        synopsis: ep.synopsis,
        poster: ep.thumbnail,
        duration: ep.duration,
        tags: p.genres,
        href: `/channel-vivart/${p.slug}/${slugify(ep.title)}`,
      })
    }
  }

  return items
}

export const BROWSE_FILTERS: { id: 'all' | BrowseType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Series', label: 'Series' },
  { id: 'Documentary', label: 'Documentary' },
  { id: 'Film', label: 'Film' },
  { id: 'Animation', label: 'Animation' },
]