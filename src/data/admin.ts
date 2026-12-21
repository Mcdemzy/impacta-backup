export const adminStats = {
  published: 128,
  viewers: '46 · 212',
  seriesProgrammes: 6,
  watchTime: '4,812',
}

export interface AdminContentItem {
  id: string
  title: string
  type: 'Series' | 'Documentary' | 'Film' | 'Initiative' | 'Episode'
  status: 'Published' | 'Draft' | 'Needs review'
  views: string
  updated: string
  poster: string
  live: boolean
}

export const adminContent: AdminContentItem[] = [
  {
    id: 'c1',
    title: 'Lagos After Dark · Ep 2',
    type: 'Documentary',
    status: 'Published',
    views: '8,420',
    updated: '2 Dec 2026',
    poster: '/images/posters/lad-e2.webp',
    live: true,
  },
  {
    id: 'c2',
    title: 'Bound by Silence · Season 1',
    type: 'Series',
    status: 'Draft',
    views: '—',
    updated: '28 Nov 2026',
    poster: '/images/posters/bound-by-silence.webp',
    live: false,
  },
  {
    id: 'c3',
    title: "The Things We Don't Say · Ep 5",
    type: 'Series',
    status: 'Draft',
    views: '—',
    updated: '26 Nov 2026',
    poster: '/images/posters/things-we-dont-say.webp',
    live: false,
  },
  {
    id: 'c4',
    title: 'Queenmaker · Cohort 2',
    type: 'Initiative',
    status: 'Published',
    views: '3,102',
    updated: '22 Nov 2026',
    poster: '/images/initiatives/queenmaker.webp',
    live: true,
  },
  {
    id: 'c5',
    title: 'Sound Lab · S01 Ep01',
    type: 'Documentary',
    status: 'Published',
    views: '12,048',
    updated: '20 Nov 2026',
    poster: '/images/posters/sound-lab-1.webp',
    live: true,
  },
  {
    id: 'c6',
    title: 'Sound Lab · Ep 2',
    type: 'Documentary',
    status: 'Draft',
    views: '—',
    updated: '18 Nov 2026',
    poster: '/images/posters/sound-lab-2.webp',
    live: false,
  },
  {
    id: 'c7',
    title: 'Sound Lab · The City That Prays',
    type: 'Documentary',
    status: 'Draft',
    views: '—',
    updated: '15 Nov 2026',
    poster: '/images/posters/sound-lab-3.webp',
    live: false,
  },
  {
    id: 'c8',
    title: 'The People vs Wande',
    type: 'Film',
    status: 'Draft',
    views: '—',
    updated: '12 Nov 2026',
    poster: '/images/posters/people-vs-wande.webp',
    live: false,
  },
]

export interface WaitlistEntry {
  id: string
  name: string
  email: string
  joined: string
  status: 'Pending' | 'Approved' | 'Invited'
  interest: string
}

export const waitlistEntries: WaitlistEntry[] = [
  { id: 'w1', name: 'Kemi Adeyemi', email: 'kemi@example.com', joined: '2 Dec 2026', status: 'Pending', interest: 'Channel Vivart' },
  { id: 'w2', name: 'Tunde Bakare', email: 'tunde@example.com', joined: '2 Dec 2026', status: 'Approved', interest: 'Vivart Originals' },
  { id: 'w3', name: 'Chidi Okeke', email: 'chidi@example.com', joined: '1 Dec 2026', status: 'Invited', interest: 'Initiatives' },
  { id: 'w4', name: 'Amina Bello', email: 'amina@example.com', joined: '1 Dec 2026', status: 'Pending', interest: 'Stories' },
  { id: 'w5', name: 'Ifeanyi Nwosu', email: 'ifeanyi@example.com', joined: '30 Nov 2026', status: 'Approved', interest: 'Partnerships' },
  { id: 'w6', name: 'Ngozi Eze', email: 'ngozi@example.com', joined: '29 Nov 2026', status: 'Pending', interest: 'Channel Vivart' },
]

export const waitlistStats = {
  total: '4,812',
  thisWeek: '312',
  today: '2',
}

export const homepageFeatured = [
  { id: 'f1', title: 'Lagos After Dark · Ep 2', subtitle: 'Hero banner', image: '/images/posters/lad-e2.webp' },
  { id: 'f2', title: 'Crown of Ibadan', subtitle: 'Secondary slot', image: '/images/posters/crown-of-ibadan.webp' },
  { id: 'f3', title: 'Queenmaker · Cohort 2', subtitle: 'Secondary slot', image: '/images/initiatives/queenmaker.webp' },
  { id: 'f4', title: 'Sound Lab', subtitle: 'Secondary slot', image: '/images/initiatives/sound-lab.webp' },
]

export const needsAttention = [
  { id: 'n1', kind: 'Comment', message: 'A new comment needs a reply', linkedTo: 'Lagos After Dark · Ep 2', time: '2h ago' },
  { id: 'n2', kind: 'Flag', message: 'A contributor flagged an upload', linkedTo: 'The City After Dark', time: '5h ago' },
  { id: 'n3', kind: 'Comment', message: 'A comment needs a reply', linkedTo: 'Crown of Ibadan · Ep 1', time: '1d ago' },
]

export const siteTextDefaults = {
  aboutPage:
    'Impacta is an evolving ecosystem of creativity, stories, productions, initiatives and opportunities.',
  contactPage:
    'We partner with schools, institutions, brands and communities. Tell us what you are building.',
}