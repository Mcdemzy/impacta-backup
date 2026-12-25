import { pickImage } from './programmes'

export interface Initiative {
  id: string
  slug: string
  title: string
  description: string
  categories: string[]
  image: string
  featured?: boolean
  meta?: string
}

export const initiatives: Initiative[] = [
  {
    id: 'queenmaker',
    slug: 'queenmaker',
    title: 'Queenmaker',
    description:
      "A leadership and talent programme discovering young women who will shape Africa's creative economy.",
    categories: ['Potential', 'Impact'],
    image: pickImage('init-queenmaker'),
    featured: true,
  },
  {
    id: 'ctrl-z',
    slug: 'ctrl-z',
    title: 'CTRL Z',
    description:
      'An innovation lab where young problem-solvers rebuild failed ideas into working solutions.',
    categories: ['Innovation', 'Potential'],
    image: pickImage('init-ctrlz'),
  },
  {
    id: 'heritage-live',
    slug: 'heritage-live',
    title: 'Heritage Live',
    description:
      'A touring showcase that brings masquerade, music and craft traditions to new audiences.',
    categories: ['Culture', 'Creativity'],
    image: pickImage('init-heritage'),
  },
  {
    id: 'story-seeds',
    slug: 'story-seeds',
    title: 'Story Seeds',
    description:
      "A children's literacy programme pairing schools with Nigerian storytellers and illustrators.",
    categories: ['Potential', 'Culture'],
    image: pickImage('init-storyseeds'),
  },
  {
    id: 'sound-lab',
    slug: 'sound-lab',
    title: 'Sound Lab',
    description:
      'A studio residency for emerging musicians, producers and sound engineers.',
    categories: ['Creativity', 'Potential'],
    image: pickImage('init-soundlab'),
  },
  {
    id: 'lagos-lens',
    slug: 'lagos-lens',
    title: 'Lagos Lens',
    description:
      'Short-film bootcamps teaching teenagers to tell stories about their own streets.',
    categories: ['Creativity', 'Impact'],
    image: pickImage('init-lagoslens'),
  },
]

export const featuredInitiative = {
  slug: 'queenmaker',
  name: 'Queenmaker',
  cohort: 'Cohort 2',
  eligibility: 'Applications open',
  tag: 'Potential',
  blurb:
    'Forty young women. Twenty weeks. One stage. Applications close 31 January 2027.',
  image: pickImage('init-featured-queenmaker'),
}

/* ───────────────────────── Initiative detail — Queenmaker ───────────────────────── */

export interface ProgrammeStep {
  number: number
  when: string
  title: string
  description: string
  highlight?: boolean
}

export const initiativeDetails: Record<
  string,
  {
    eyebrow: string
    title: string
    tagline: string
    badges: { label: string; variant: 'accent' | 'success' | 'muted' | 'outline' }[]
    meta: { label: string; value: string }[]
    overview: {
      heading: string
      paragraphs: string[]
      background: string
      objectives: string[]
    }
    steps: ProgrammeStep[]
    media: {
      feature: {
        title: string
        meta: string
        duration: string
        badge: string
        image: string
        href: string
      }
      tiles: { id: string; image: string; href: string }[]
    }
    updates: { date: string; title: string; href: string }[]
    ctaTitle: string
  }
> = {
  queenmaker: {
    eyebrow: 'Initiatives',
    title: 'Queenmaker',
    tagline:
      "Discovering and developing the young women who will shape Africa's creative economy.",
    badges: [
      { label: 'Potential', variant: 'accent' },
      { label: 'Impact', variant: 'accent' },
      { label: 'Applications open', variant: 'success' },
    ],
    meta: [
      { label: 'Who', value: 'Women aged 18–30' },
      { label: 'Where', value: 'Lagos & Ibadan' },
      { label: 'When', value: 'Feb – Jun 2027' },
      { label: 'Cost', value: 'Fully funded' },
    ],
    overview: {
      heading: "Talent is everywhere. Opportunity isn't.",
      paragraphs: [
        "Queenmaker finds young women with creative, entrepreneurial and leadership potential and gives them twenty weeks of mentorship, training and a public stage. Each cohort ends with a showcase broadcast on Channel Vivart.",
      ],
      background:
        "Background: across Nigeria's creative industries, women lead fewer than one in five funded projects. Queenmaker exists to change who gets backed — and who gets seen.",
      objectives: [
        'Identify 40 high-potential women each year',
        'Pair every participant with an industry mentor',
        'Fund and produce 10 participant-led projects',
        'Broadcast the final showcase on Channel Vivart',
      ],
    },
    steps: [
      {
        number: 1,
        when: 'Nov – Jan',
        title: 'Discovery',
        description: 'Open call and regional info sessions in Lagos and Ibadan.',
      },
      {
        number: 2,
        when: 'February',
        title: 'Selection weekend',
        description: 'Forty finalists pitch to a panel of creative leaders.',
        highlight: true,
      },
      {
        number: 3,
        when: 'Mar – May',
        title: 'Mentorship',
        description: 'Weekly workshops, 1:1 mentoring and project funding.',
      },
      {
        number: 4,
        when: 'June',
        title: 'Showcase',
        description: 'A live final, filmed and broadcast on Channel Vivart.',
      },
    ],
    media: {
      feature: {
        title: 'Queenmaker: The Selection Weekend',
        meta: 'Documentary · Channel Vivart',
        duration: '24:10',
        badge: 'Channel Vivart',
        image: pickImage('qm-feature'),
        href: '/channel-vivart/queenmaker-the-selection-weekend/doc',
      },
      tiles: [
        { id: 't1', image: pickImage('qm-tile1'), href: '/channel-vivart' },
        { id: 't2', image: pickImage('qm-tile2'), href: '/channel-vivart' },
        { id: 't3', image: pickImage('qm-tile3'), href: '/channel-vivart' },
        { id: 't4', image: pickImage('qm-tile4'), href: '/channel-vivart' },
      ],
    },
    updates: [
      { date: '28 Nov 2026', title: 'Inside the Queenmaker selection weekend', href: '/stories' },
      { date: '14 Oct 2026', title: 'Cohort 2 applications are open', href: '/initiatives/queenmaker' },
      { date: '2 Jul 2026', title: 'Cohort 1 showcase: watch the final', href: '/channel-vivart' },
    ],
    ctaTitle: 'Take part',
  },
}