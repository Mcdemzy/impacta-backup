export interface ChannelPillar {
  id: string
  short: string
  title: string
  blurb: string
}

export const homeChannels = [
  {
    id: 'channel-vivart',
    label: 'Channel Vivart',
    blurb: 'Documentaries, original content and cultural experiences.',
    image: '/images/heroes/channel-vivart-card.png',
    href: '/channel-vivart',
  },
  {
    id: 'vivart-originals',
    label: 'Vivart Originals',
    blurb: 'Original films, series and scripts developed in-house.',
    image: '/images/heroes/vivart-originals-card.png',
    href: '/originals',
  },
  {
    id: 'initiatives',
    label: 'Initiatives',
    blurb: 'Programmes creating real-world impact.',
    image: '/images/heroes/initiatives-card.png',
    href: '/initiatives',
  },
  {
    id: 'stories',
    label: 'Stories',
    blurb: 'Articles, ideas and perspectives that shape culture.',
    image: '/images/heroes/stories-card.png',
    href: '/stories',
  },
] as const

export const homePillars: ChannelPillar[] = [
  { id: 'creativity', short: 'Cr', title: 'Creativity', blurb: 'Imagine. Create. Express.' },
  { id: 'potential', short: 'Po', title: 'Potential', blurb: 'Discover. Develop. Become.' },
  { id: 'culture', short: 'Cu', title: 'Culture', blurb: 'Preserve. Celebrate. Evolve.' },
  { id: 'innovation', short: 'In', title: 'Innovation', blurb: 'Question. Explore. Invent.' },
  { id: 'impact', short: 'Im', title: 'Impact', blurb: 'Inspire. Build. Make a difference.' },
]

export const homeFeatured = [
  { id: 'f1', title: 'Lagos After Dark', meta: 'Documentary · Channel Vivart', image: '/images/heroes/stories-card.png', href: '/channel-vivart/lagos-after-dark/the-bridge' },
  { id: 'f2', title: 'The Paper Kite', meta: 'Animation · Vivart Originals', image: '/images/heroes/initiatives-card.png', href: '/channel-vivart/the-paper-kite/the-paper-kite' },
  { id: 'f3', title: 'Festival of Masks', meta: 'Culture · Channel Vivart', image: '/images/heroes/vivart-originals-card.png', href: '/channel-vivart' },
  { id: 'f4', title: 'Sound of the City', meta: 'Music · Channel Vivart', image: '/images/heroes/channel-vivart-card.png', href: '/channel-vivart' },
]

export const homeVivartChannelStrip = [
  { id: 'vc1', title: 'Young Builders', meta: 'Education · Experience', image: '/images/heroes/channel-vivart-card.png', href: '/channel-vivart' },
  { id: 'vc2', title: 'Festival of Masks', meta: 'Culture · Live Experience', image: '/images/heroes/initiatives-card.png', href: '/channel-vivart' },
]

export const homeOriginals = [
  { id: 'o1', title: 'Crown of Ibadan', meta: 'Drama series · 2026', image: '/images/heroes/channel-vivart-card.png', href: '/originals/crown-of-ibadan' },
  { id: 'o2', title: 'Night Shift', meta: 'Film · 2026', image: '/images/heroes/vivart-originals-card.png', href: '/channel-vivart/night-shift/night-shift' },
  { id: 'o3', title: 'The Paper Kite', meta: 'Animation · 2026', image: '/images/heroes/initiatives-card.png', href: '/channel-vivart/the-paper-kite/the-paper-kite' },
  { id: 'o4', title: 'Firelight', meta: 'Documentary · 2027', image: '/images/heroes/stories-card.png', href: '/channel-vivart/firelight/firelight' },
]

export const homeInitiatives = [
  {
    id: 'queenmaker',
    title: 'Queenmaker',
    blurb: "A leadership and talent programme discovering young women who will shape Africa's creative economy.",
    image: '/images/initiatives/queenmaker.webp',
    href: '/initiatives',
  },
  {
    id: 'ctrl-z',
    title: 'CTRL Z',
    blurb: 'An innovation lab where young problem-solvers rebuild failed ideas into working solutions.',
    image: '/images/initiatives/ctrl-z.webp',
    href: '/initiatives',
  },
]

export const homeStories = [
  { id: 's1', title: 'The Firelight Tales', meta: 'Fiction · 8 min read', image: '/images/heroes/story-firelight.webp', href: '/stories' },
  { id: 's2', title: 'Where the River Remembers', meta: 'Culture · 6 min read', image: '/images/heroes/story-river.webp', href: '/stories' },
  { id: 's3', title: 'The Last Masquerade', meta: 'Culture · 5 min read', image: '/images/heroes/story-masquerade.webp', href: '/stories' },
  { id: 's4', title: 'Letters to Lagos', meta: 'Culture · 4 min read', image: '/images/heroes/story-letters.webp', href: '/stories' },
]