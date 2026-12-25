import { pickImage } from './programmes'
// import type { BrowseType } from '../types/content'

export const originalsCategories = [
  'All',
  'Films',
  'Drama',
  'Series',
  'Documentaries',
  'Animation',
  'Children',
] as const

export type OriginalsCategory = (typeof originalsCategories)[number]

export const originalsSorts = ['Newest', 'Oldest', 'A–Z', 'Trending'] as const
export type OriginalsSort = (typeof originalsSorts)[number]

export interface OriginalItem {
  id: string
  title: string
  category: 'Drama' | 'Animation' | 'Documentaries' | 'Series' | 'Films' | 'Children'
  subtype: string
  meta: string
  chip: string
  poster: string
  href: string
  year: number
}

export const originalsCatalogue: OriginalItem[] = [
  // ── Drama ────────────────────────────────────────────────────────────
  { id: 'coi', title: 'Crown of Ibadan', category: 'Drama', subtype: 'Series', meta: 'Series · 2026', chip: 'S1 · 8 eps', poster: pickImage('orig-coi'), href: '/originals/crown-of-ibadan', year: 2026 },
  { id: 'ns', title: 'Night Shift', category: 'Drama', subtype: 'Film', meta: 'Film · 2026', chip: '1h 32m', poster: pickImage('orig-ns'), href: '/originals/night-shift', year: 2026 },
  { id: 'ti', title: 'The Inheritance', category: 'Drama', subtype: 'Film', meta: 'Film · 2025', chip: '1h 48m', poster: pickImage('orig-ti'), href: '/originals/the-inheritance', year: 2025 },
  { id: 'lh', title: 'Letters Home', category: 'Drama', subtype: 'Series', meta: 'Series · 2025', chip: 'S1 · 6 eps', poster: pickImage('orig-lh'), href: '/originals/letters-home', year: 2025 },
  { id: 'br', title: 'Bridges', category: 'Drama', subtype: 'Film', meta: 'Film · 2024', chip: '1h 41m', poster: pickImage('orig-br'), href: '/originals/bridges', year: 2024 },

  // ── Animation ────────────────────────────────────────────────────────
  { id: 'tpk', title: 'The Paper Kite', category: 'Animation', subtype: 'Series', meta: 'Series · Children', chip: 'S1 · 10 eps', poster: pickImage('orig-tpk'), href: '/originals/the-paper-kite', year: 2026 },
  { id: 'flt', title: 'Firelight Tales', category: 'Animation', subtype: 'Shorts', meta: 'Shorts · Family', chip: '12 shorts', poster: pickImage('orig-flt'), href: '/originals/firelight-tales', year: 2026 },
  { id: 'wtrr', title: 'Where the River Remembers', category: 'Animation', subtype: 'Feature', meta: 'Feature · 2027', chip: 'Coming soon', poster: pickImage('orig-wtrr'), href: '/originals/where-the-river-remembers', year: 2027 },
  { id: 'mm', title: 'Moonlit Market', category: 'Animation', subtype: 'Series', meta: 'Series · Children', chip: 'S1 · 8 eps', poster: pickImage('orig-mm'), href: '/originals/moonlit-market', year: 2026 },
  { id: 'ld', title: 'Little Drummer', category: 'Animation', subtype: 'Short', meta: 'Short · 2025', chip: '14m', poster: pickImage('orig-ld'), href: '/originals/little-drummer', year: 2025 },

  // ── Documentaries ────────────────────────────────────────────────────
  { id: 'sotc', title: 'Sound of the City: Live', category: 'Documentaries', subtype: 'Music', meta: 'Music · 2026', chip: '1h 04m', poster: pickImage('orig-sotc'), href: '/originals/sound-of-the-city-live', year: 2026 },
  { id: 'moo', title: 'Masks of Ọyọ́', category: 'Documentaries', subtype: 'Culture', meta: 'Culture · 2025', chip: '44m', poster: pickImage('orig-moo'), href: '/originals/masks-of-oyo', year: 2025 },
  { id: 'tb', title: 'The Builders', category: 'Documentaries', subtype: 'Youth', meta: 'Youth · 2026', chip: '52m', poster: pickImage('orig-tb'), href: '/originals/the-builders', year: 2026 },
  { id: 'lad', title: 'Lagos After Dark', category: 'Documentaries', subtype: 'Series', meta: 'Series · 2026', chip: '6 eps', poster: pickImage('orig-lad'), href: '/originals/lagos-after-dark', year: 2026 },
  { id: 'tfm', title: 'The Filmmaker', category: 'Documentaries', subtype: 'Portrait', meta: 'Portrait · 2024', chip: '58m', poster: pickImage('orig-tfm'), href: '/originals/the-filmmaker', year: 2024 },
]

// The landing "New on Vivart Originals" row — subset
export const originalsNew = originalsCatalogue.filter((o) =>
  ['coi', 'ns', 'tpk', 'sotc', 'fl', 'br'].includes(o.id)
)

// Category cards shown in the "Browse the catalogue" strip
export const originalsCatalogueTiles = [
  { id: 'films', label: 'Films', count: 6, image: pickImage('cat-films'), href: '/originals/library?filter=Films' },
  { id: 'series', label: 'Series', count: 4, image: pickImage('cat-series'), href: '/originals/library?filter=Series' },
  { id: 'docs', label: 'Documentaries', count: 5, image: pickImage('cat-docs'), href: '/originals/library?filter=Documentaries' },
  { id: 'anim', label: 'Animation', count: 3, image: pickImage('cat-anim'), href: '/originals/library?filter=Animation' },
  { id: 'children', label: 'Children', count: 4, image: pickImage('cat-children'), href: '/originals/library?filter=Children' },
] as const

// "Where the River Remembers" banner on the landing
export const upcomingFeature = {
  badge: 'Coming March 2027',
  title: 'Where the River Remembers',
  blurb:
    "An animated feature adapted from Tunde Okoye's story on Impacta Stories — a fisherman's son, a talking river and a promise kept for a hundred years.",
  primaryCta: 'Read the original story',
  primaryHref: '/stories',
  secondaryCta: 'Watch the teaser',
  secondaryHref: '#',
  image: pickImage('upcoming-wtrr'),
} as const

// Extras panel data for Crown of Ibadan (series detail)
export const crownExtras = [
  { id: 'ex-trailer', title: 'Official trailer', label: 'Trailer', duration: '2:14', image: pickImage('crown-trailer') },
  { id: 'ex-making', title: 'Making the crown', label: 'Behind the scenes', duration: '8:40', image: pickImage('crown-making') },
] as const

// More-like-this row for series detail
export const moreLikeThisSeries = [
  { id: 'mlt-ns', title: 'Night Shift', meta: 'Film · 2026', chip: 'Watch', image: pickImage('mlt-ns'), href: '/originals/night-shift' },
  { id: 'mlt-lh', title: 'Letters Home', meta: 'Series · 2025', chip: 'Watch', image: pickImage('mlt-lh'), href: '/originals/letters-home' },
  { id: 'mlt-ti', title: 'The Inheritance', meta: 'Film · 2025', chip: 'Watch', image: pickImage('mlt-ti'), href: '/originals/the-inheritance' },
  { id: 'mlt-fl', title: 'Firelight', meta: 'Documentary · 2027', chip: 'Watch', image: pickImage('mlt-fl'), href: '/originals/firelight' },
  { id: 'mlt-tpk', title: 'The Paper Kite', meta: 'Animation', chip: 'Watch', image: pickImage('mlt-tpk'), href: '/originals/the-paper-kite' },
] as const

// Series detail seasons tabs (Crown of Ibadan)
export const crownSeasons = [
  { id: 's1', label: 'Season 1' },
  { id: 's2', label: 'Season 2 · 2027', disabled: true },
] as const