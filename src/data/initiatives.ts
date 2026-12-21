import type { Initiative } from '../types/content'

export const initiatives: Initiative[] = [
  {
    id: 'queenmaker',
    slug: 'queenmaker',
    title: 'Queenmaker',
    description:
      "A leadership and talent programme discovering young women who will shape Africa's creative economy.",
    categories: ['Youth & education'],
    image: '/images/initiatives/queenmaker.webp',
    featured: true,
  },
  {
    id: 'ctrl-z',
    slug: 'ctrl-z',
    title: 'CTRL Z',
    description:
      'An innovation lab where young problem-solvers rebuild failed ideas into working solutions.',
    categories: ['Innovation'],
    image: '/images/initiatives/ctrl-z.webp',
  },
  {
    id: 'heritage-live',
    slug: 'heritage-live',
    title: 'Heritage Live',
    description:
      'A touring showcase that brings masquerade, music and craft traditions to new audiences.',
    categories: ['Culture'],
    image: '/images/initiatives/heritage-live.webp',
  },
  {
    id: 'story-seeds',
    slug: 'story-seeds',
    title: 'Story Seeds',
    description:
      'A children\u2019s literacy programme pairing schools with Nigerian storytellers and illustrators.',
    categories: ['Youth & education'],
    image: '/images/initiatives/story-seeds.webp',
  },
  {
    id: 'sound-lab',
    slug: 'sound-lab',
    title: 'Sound Lab',
    description:
      'A studio residency for emerging musicians, producers and sound engineers.',
    categories: ['Innovation'],
    image: '/images/initiatives/sound-lab.webp',
  },
  {
    id: 'lagos-lens',
    slug: 'lagos-lens',
    title: 'Lagos Lens',
    description:
      'Short film bootcamps teaching teenagers to tell stories about their own streets.',
    categories: ['Innovation'],
    image: '/images/initiatives/lagos-lens.webp',
  },
]

export const featuredInitiative = {
  slug: 'queenmaker',
  name: 'Queenmaker',
  cohort: 'Cohort 2',
  eligibility: 'Applications open',
  blurb:
    'Forty young women. Twenty weeks. One stage. Applications close 31 January 2027.',
  image: '/images/initiatives/queenmaker-featured.webp',
}