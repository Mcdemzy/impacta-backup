import { pickImage } from './programmes'

export const storyCategories = [
  'All',
  'Folktales',
  'Fiction',
  'Non-fiction',
  'Essays',
  'Culture & history',
  'Education',
] as const

export type StoryCategory = (typeof storyCategories)[number]

export interface StoryChapter {
  number: number
  title: string
  readTime: string
  paragraphs: string[]
  quote?: string
}

export interface Story {
  slug: string
  title: string
  author: string
  authorRole?: string
  category: string
  meta: string
  excerpt: string
  cover: string
  href: string
  kind: 'story' | 'article'
  chapters?: StoryChapter[]
}

/* ───────────────────────── Featured folktale ───────────────────────── */

export const featuredStory: Story & { chapters: StoryChapter[] } = {
  slug: 'the-firelight-tales',
  title: 'The Firelight Tales',
  author: 'Kemi Adebayo-Cole',
  category: 'Folktales',
  meta: '12 chapters · 48 min read',
  excerpt:
    'Around one fire, across one long harmattan, a grandmother tells the stories her village was built on — and her grandson finally learns why they matter.',
  cover: pickImage('story-firelight-cover'),
  href: '/stories/the-firelight-tales/1',
  kind: 'story',
  chapters: [
    {
      number: 1,
      title: 'The First Fire',
      readTime: '9 min read',
      paragraphs: [
        'The fire had been lit before anyone remembered to be afraid of the dark. That was how Mama Adunni began every story, and that night, with the harmattan pressing its dry hands against the compound walls, she began this one the same way.',
      ],
    },
    {
      number: 2,
      title: 'Tortoise and the Rain',
      readTime: '9 min read',
      paragraphs: ['Tortoise promised the rain he would keep her secret.'],
    },
    {
      number: 3,
      title: "The River's Promise",
      readTime: '9 min read',
      paragraphs: ['A river promised a fisherman something it could not give.'],
    },
    {
      number: 4,
      title: 'The Drum That Remembered',
      readTime: '9 min read',
      quote: '“Every village keeps its memory somewhere. Ours kept it in a drum.”',
      paragraphs: [
        'The fire had been lit before anyone remembered to be afraid of the dark. That was how Mama Adunni began every story, and that night, with the harmattan pressing its dry hands against the compound walls, she began this one the same way.',
        '“There was once a drum,” she said, “that could remember everything it had ever heard.” Kunle, who was nine and believed he was too old for drums, leaned closer anyway. The flames caught the brass of her bangles and threw small suns across the sand.',
        'The drum belonged to no one. It sat beneath the iroko tree at the edge of the village, and every evening someone would come and strike it once — not to make music, but to give it something to keep. A wedding. A quarrel. A child’s first word. The drum held them all.',
        '“And what happened when it was full?” Kunle asked. Mama Adunni smiled the smile she saved for good questions. “That,” she said, “is why we have chapter five.”',
      ],
    },
    { number: 5, title: 'When the Drum Was Full', readTime: '9 min read', paragraphs: ['The drum had never been full before.'] },
    { number: 6, title: "The Hunter's Wife", readTime: '9 min read', paragraphs: ['A hunter married a woman he had only ever seen by firelight.'] },
    { number: 7, title: 'Harmattan', readTime: '9 min read', paragraphs: ['The wind came down from the north and stayed for seven days.'] },
    { number: 8, title: 'The Long Rain', readTime: '8 min read', paragraphs: ['It rained for so long the roads forgot their names.'] },
    { number: 9, title: 'The Seventh Door', readTime: '8 min read', paragraphs: ['There were seven doors and only six keys.'] },
    { number: 10, title: 'Kunle’s Question', readTime: '8 min read', paragraphs: ['Kunle asked the question no one else had asked.'] },
    { number: 11, title: 'The Last Story', readTime: '8 min read', paragraphs: ['Mama Adunni told her last story.'] },
    { number: 12, title: 'The Ember', readTime: '7 min read', paragraphs: ['The ember stayed warm till morning.'] },
  ],
}

/* ───────────────────────── New & noteworthy ───────────────────────── */

export const newAndNoteworthy: Story[] = [
  {
    slug: 'the-firelight-tales',
    title: 'The Firelight Tales',
    author: 'Kemi Adebayo-Cole',
    category: 'Folktales',
    meta: '12 chapters · 48 min',
    excerpt: '',
    cover: pickImage('sn-firelight'),
    href: '/stories/the-firelight-tales/1',
    kind: 'story',
  },
  {
    slug: 'where-the-river-remembers',
    title: 'Where the River Remembers',
    author: 'Tunde Okoye',
    category: 'Fiction',
    meta: '8 chapters · 35 min',
    excerpt: '',
    cover: pickImage('sn-river'),
    href: '/stories/where-the-river-remembers/1',
    kind: 'story',
  },
  {
    slug: 'the-last-masquerade',
    title: 'The Last Masquerade',
    author: 'Ifeoma Nwosu',
    category: 'Fiction',
    meta: 'Short story · 9 min',
    excerpt: '',
    cover: pickImage('sn-masquerade'),
    href: '/stories/the-last-masquerade/1',
    kind: 'story',
  },
  {
    slug: 'letters-to-lagos',
    title: 'Letters to Lagos',
    author: 'Chidi Eze',
    category: 'Essays',
    meta: 'Essay series · 4 parts',
    excerpt: '',
    cover: pickImage('sn-letters'),
    href: '/stories/letters-to-lagos/1',
    kind: 'story',
  },
  {
    slug: 'the-kite-maker',
    title: 'The Kite Maker',
    author: 'Amara Bello',
    category: 'Fiction',
    meta: '6 chapters · 22 min',
    excerpt: '',
    cover: pickImage('sn-kite'),
    href: '/stories/the-kite-maker/1',
    kind: 'story',
  },
  {
    slug: 'crown-of-ibadan-the-novel',
    title: 'Crown of Ibadan: The Novel',
    author: 'Bisola Adeyemi',
    category: 'Fiction',
    meta: '20 chapters · 3 h',
    excerpt: '',
    cover: pickImage('sn-crown-novel'),
    href: '/stories/crown-of-ibadan-the-novel/1',
    kind: 'story',
  },
  {
    slug: 'night-shift-diaries',
    title: 'Night Shift Diaries',
    author: 'Ngozi Obi',
    category: 'Non-fiction',
    meta: 'Non-fiction · 14 min',
    excerpt: '',
    cover: pickImage('sn-nightshift'),
    href: '/stories/night-shift-diaries/1',
    kind: 'story',
  },
  {
    slug: 'songs-the-city-sings',
    title: 'Songs the City Sings',
    author: 'Femi Ojo',
    category: 'Essays',
    meta: 'Essay · 11 min',
    excerpt: '',
    cover: pickImage('sn-songs'),
    href: '/stories/songs-the-city-sings/1',
    kind: 'story',
  },
  {
    slug: 'builders',
    title: 'Builders',
    author: 'Zainab Musa',
    category: 'Non-fiction',
    meta: 'Profile · 8 min',
    excerpt: '',
    cover: pickImage('sn-builders'),
    href: '/stories/builders/1',
    kind: 'story',
  },
  {
    slug: 'the-lens',
    title: 'The Lens',
    author: 'Tolu Bankole',
    category: 'Culture & history',
    meta: 'Interview · 12 min',
    excerpt: '',
    cover: pickImage('sn-lens'),
    href: '/stories/the-lens/1',
    kind: 'story',
  },
]

/* ───────────────────────── Articles & editorials ───────────────────────── */

export const articlesAndEditorials = [
  {
    id: 'art-1',
    title: 'Why African animation is having its moment',
    excerpt: 'Three studios, one question: what does a Nigerian cartoon look like in 2027?',
    meta: 'Editorial · 6 min · 4 Dec 2026',
    cover: pickImage('art-1'),
    href: '#',
  },
  {
    id: 'art-2',
    title: 'Inside the Queenmaker selection weekend',
    excerpt: 'Forty finalists, two days, one unforgettable pitch room.',
    meta: 'Initiative update · 5 min · 28 Nov 2026',
    cover: pickImage('art-2'),
    href: '#',
  },
  {
    id: 'art-3',
    title: 'The masks that remember',
    excerpt: 'A carver from Ọyọ́ on the meaning behind every line.',
    meta: 'Culture · 8 min · 20 Nov 2026',
    cover: pickImage('art-3'),
    href: '#',
  },
] as const

/* ───────────────────────── Utility: find a story ───────────────────────── */

export function findStory(slug: string): Story | undefined {
  if (slug === featuredStory.slug) return featuredStory
  return newAndNoteworthy.find((s) => s.slug === slug)
}