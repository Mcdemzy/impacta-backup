import type { Programme } from '../types/content'

// ─── Shared image pool — deterministic rotation per slug ───────────────
const IMAGE_POOL = [
  '/images/heroes/channel-vivart-card.png',
  '/images/heroes/home-hero.png',
  '/images/heroes/initiatives-card.png',
  '/images/heroes/manifesto-bg.png',
  '/images/heroes/stories-card.png',
  '/images/heroes/vivart-originals-card.png',
] as const

/** Deterministic pick — same slug always returns the same image. */
function pickImage(seed: string): string {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i)
    hash |= 0 // force 32-bit
  }
  const index = Math.abs(hash) % IMAGE_POOL.length
  return IMAGE_POOL[index]
}

export const lagosAfterDark: Programme = {
  id: 'lagos-after-dark',
  slug: 'lagos-after-dark',
  title: 'Lagos After Dark',
  synopsis:
    'A documentary series following the people who keep Lagos working between midnight and dawn.',
  poster: pickImage('lagos-after-dark-poster'),
  hero: pickImage('lagos-after-dark-hero'),
  ageRating: '13+',
  genres: ['Documentary'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'lad-e1',
      number: 1,
      title: 'Night Shift',
      synopsis: 'Nurses on Lagos Island trade stories between emergencies.',
      duration: '38:42',
      thumbnail: pickImage('lad-e1'),
      seasonId: 'lad',
      chapters: [],
    },
    {
      id: 'lad-e2',
      number: 2,
      title: 'The Bridge',
      synopsis: 'Three journeys across Third Mainland between midnight and dawn.',
      duration: '42:10',
      thumbnail: pickImage('lad-e2'),
      seasonId: 'lad',
      chapters: [
        { id: 'lad-e2-ch1', number: 1, title: 'The First Rule', startTime: '00:00' },
        { id: 'lad-e2-ch2', number: 2, title: 'The Fixer', startTime: '05:42' },
        { id: 'lad-e2-ch3', number: 3, title: 'The Room', startTime: '12:18' },
        { id: 'lad-e2-ch4', number: 4, title: 'The Six-Minute Rule', startTime: '18:50' },
        { id: 'lad-e2-ch5', number: 5, title: "When the Client Wasn't Good", startTime: '24:10' },
        { id: 'lad-e2-ch6', number: 6, title: "The Fixer's Wife", startTime: '31:05' },
        { id: 'lad-e2-ch7', number: 7, title: 'Remastered', startTime: '36:40' },
      ],
    },
    {
      id: 'lad-e3',
      number: 3,
      title: 'Market Before Light',
      synopsis: 'Mile 12 market comes alive at 4 a.m.',
      duration: '38:42',
      thumbnail: pickImage('lad-e3'),
      seasonId: 'lad',
      chapters: [],
    },
  ],
  about: {
    director: 'Vivart Communications',
    producer: 'Vivart Communications',
    rights: '© Vivart · All rights reserved',
  },
}

// ─── Single-episode programmes ─────────────────────────────────────────

export const nightShift: Programme = {
  id: 'night-shift',
  slug: 'night-shift',
  title: 'Night Shift',
  synopsis:
    'A nurse on the night rota trades stories between emergencies, and the city only ever shows one face at a time.',
  poster: pickImage('night-shift-poster'),
  hero: pickImage('night-shift-hero'),
  ageRating: '13+',
  genres: ['Documentary', 'Film'],
  browseType: 'Film',
  episodes: [
    {
      id: 'night-shift-e1',
      number: 1,
      title: 'Night Shift',
      synopsis: 'A nurse on the night rota trades stories between emergencies.',
      duration: '38:42',
      thumbnail: pickImage('night-shift-e1'),
      seasonId: 'night-shift',
      chapters: [],
    },
  ],
  about: {
    director: 'Vivart Communications',
    producer: 'Vivart Communications',
    rights: '© Vivart · All rights reserved',
  },
}

export const lettersHome: Programme = {
  id: 'letters-home',
  slug: 'letters-home',
  title: 'Letters Home',
  synopsis:
    'A series built from the letters Lagosians sent back to the people who stayed.',
  poster: pickImage('letters-home-poster'),
  hero: pickImage('letters-home-hero'),
  ageRating: '13+',
  genres: ['Documentary', 'Series'],
  browseType: 'Series',
  episodes: [
    {
      id: 'letters-home-e1',
      number: 1,
      title: 'Letters Home',
      synopsis: 'The first bundle arrives from a dock in Apapa.',
      duration: '34:15',
      thumbnail: pickImage('letters-home-e1'),
      seasonId: 'letters-home',
      chapters: [],
    },
  ],
  about: {
    director: 'Vivart Communications',
    producer: 'Vivart Communications',
    rights: '© Vivart · All rights reserved',
  },
}

export const theInheritance: Programme = {
  id: 'the-inheritance',
  slug: 'the-inheritance',
  title: 'The Inheritance',
  synopsis:
    'What a family actually inherits — the house, the debt, the story they tell themselves about both.',
  poster: pickImage('the-inheritance-poster'),
  hero: pickImage('the-inheritance-hero'),
  ageRating: '16+',
  genres: ['Drama', 'Film'],
  browseType: 'Film',
  episodes: [
    {
      id: 'the-inheritance-e1',
      number: 1,
      title: 'The Inheritance',
      synopsis: 'The will is read on a Thursday afternoon in Ibadan.',
      duration: '1:32:00',
      thumbnail: pickImage('the-inheritance-e1'),
      seasonId: 'the-inheritance',
      chapters: [],
    },
  ],
  about: {
    director: 'Vivart Communications',
    producer: 'Vivart Communications',
    rights: '© Vivart · All rights reserved',
  },
}

export const firelight: Programme = {
  id: 'firelight',
  slug: 'firelight',
  title: 'Firelight',
  synopsis:
    'A documentary following the last generation of open-fire cooks in the Niger Delta.',
  poster: pickImage('firelight-poster'),
  hero: pickImage('firelight-hero'),
  ageRating: '13+',
  genres: ['Documentary'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'firelight-e1',
      number: 1,
      title: 'Firelight',
      synopsis: 'In Warri, a kitchen becomes a history lesson.',
      duration: '52:20',
      thumbnail: pickImage('firelight-e1'),
      seasonId: 'firelight',
      chapters: [],
    },
  ],
  about: {
    director: 'Vivart Communications',
    producer: 'Vivart Communications',
    rights: '© Vivart · All rights reserved',
  },
}

export const thePaperKite: Programme = {
  id: 'the-paper-kite',
  slug: 'the-paper-kite',
  title: 'The Paper Kite',
  synopsis:
    'An animated short about a boy, a kite and the wind that carries both of them further than intended.',
  poster: pickImage('the-paper-kite-poster'),
  hero: pickImage('the-paper-kite-hero'),
  ageRating: 'All',
  genres: ['Animation', 'Family'],
  browseType: 'Animation',
  episodes: [
    {
      id: 'paper-kite-e1',
      number: 1,
      title: 'The Paper Kite',
      synopsis: 'A boy loses his kite above the rooftops of Surulere.',
      duration: '11:30',
      thumbnail: pickImage('paper-kite-e1'),
      seasonId: 'the-paper-kite',
      chapters: [],
    },
  ],
  about: {
    director: 'Vivart Communications',
    producer: 'Vivart Communications',
    rights: '© Vivart · All rights reserved',
  },
}

export const festivalOfMasks: Programme = {
  id: 'festival-of-masks',
  slug: 'festival-of-masks',
  title: 'Festival of Masks',
  synopsis: 'A touring showcase that brings masquerade, music and craft traditions to new audiences.',
  poster: pickImage('festival-of-masks-poster'),
  hero: pickImage('festival-of-masks-hero'),
  ageRating: 'All',
  genres: ['Culture'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'festival-of-masks-e1',
      number: 1,
      title: 'Featuring',
      synopsis: 'Live coverage from the touring showcase.',
      duration: '31:22',
      thumbnail: pickImage('festival-of-masks-e1'),
      seasonId: 'festival-of-masks',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const soundOfTheCity: Programme = {
  id: 'sound-of-the-city',
  slug: 'sound-of-the-city',
  title: 'Sound of the City',
  synopsis: 'Live music sessions from Lagos — the sound of the streets, recorded where it lives.',
  poster: pickImage('sound-of-the-city-poster'),
  hero: pickImage('sound-of-the-city-hero'),
  ageRating: 'All',
  genres: ['Music'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'sound-of-the-city-e1',
      number: 1,
      title: 'Live',
      synopsis: 'Live sessions from the city.',
      duration: '18:05',
      thumbnail: pickImage('sound-of-the-city-e1'),
      seasonId: 'sound-of-the-city',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const youngBuilders: Programme = {
  id: 'young-builders',
  slug: 'young-builders',
  title: 'Young Builders',
  synopsis: 'A team of young innovators takes failed ideas back to the drawing board.',
  poster: pickImage('young-builders-poster'),
  hero: pickImage('young-builders-hero'),
  ageRating: 'All',
  genres: ['Education'],
  browseType: 'Series',
  episodes: [
    {
      id: 'young-builders-e1',
      number: 1,
      title: 'Ep 1',
      synopsis: 'The team meets for the first time.',
      duration: '26:40',
      thumbnail: pickImage('young-builders-e1'),
      seasonId: 'young-builders',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const theFilmmaker: Programme = {
  id: 'the-filmmaker',
  slug: 'the-filmmaker',
  title: 'The Filmmaker',
  synopsis: 'Long-form conversations with the people behind the lens.',
  poster: pickImage('the-filmmaker-poster'),
  hero: pickImage('the-filmmaker-hero'),
  ageRating: 'All',
  genres: ['Interview', 'Conversations'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'the-filmmaker-e1',
      number: 1,
      title: 'Interview',
      synopsis: 'A conversation with a working filmmaker.',
      duration: '52:20',
      thumbnail: pickImage('the-filmmaker-e1'),
      seasonId: 'the-filmmaker',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const firelightStories: Programme = {
  id: 'firelight-stories',
  slug: 'firelight-stories',
  title: 'Firelight Stories',
  synopsis: 'Culture · Storytelling. The stories told around the fire, brought to the screen.',
  poster: pickImage('firelight-stories-poster'),
  hero: pickImage('firelight-stories-hero'),
  ageRating: 'All',
  genres: ['Culture', 'Storytelling'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'firelight-stories-e1',
      number: 1,
      title: '1',
      synopsis: 'The first story.',
      duration: '34:10',
      thumbnail: pickImage('firelight-stories-e1'),
      seasonId: 'firelight-stories',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const theLastMasquerade: Programme = {
  id: 'the-last-masquerade',
  slug: 'the-last-masquerade',
  title: 'The Last Masquerade',
  synopsis: 'A short film about the final masquerade of a season.',
  poster: pickImage('the-last-masquerade-poster'),
  hero: pickImage('the-last-masquerade-hero'),
  ageRating: '13+',
  genres: ['Culture', 'Film'],
  browseType: 'Film',
  episodes: [
    {
      id: 'the-last-masquerade-e1',
      number: 1,
      title: 'The Last Masquerade',
      synopsis: 'A short film about the final masquerade of a season.',
      duration: '16:48',
      thumbnail: pickImage('the-last-masquerade-e1'),
      seasonId: 'the-last-masquerade',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const masksOfOyo: Programme = {
  id: 'masks-of-oyo',
  slug: 'masks-of-oyo',
  title: 'Masks of Ọyọ́',
  synopsis: 'Documentary · 2025. Inside the masquerade traditions of Ọyọ́.',
  poster: pickImage('masks-of-oyo-poster'),
  hero: pickImage('masks-of-oyo-hero'),
  ageRating: 'All',
  genres: ['Culture', 'Documentary'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'masks-of-oyo-e1',
      number: 1,
      title: 'Masks of Ọyọ́',
      synopsis: 'Inside the masquerade traditions of Ọyọ́.',
      duration: '28:05',
      thumbnail: pickImage('masks-of-oyo-e1'),
      seasonId: 'masks-of-oyo',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const egungunTheReturn: Programme = {
  id: 'egungun-the-return',
  slug: 'egungun-the-return',
  title: 'Ègúngún: The Return',
  synopsis: 'Documentary · Culture. The return of a masquerade after decades away.',
  poster: pickImage('egungun-the-return-poster'),
  hero: pickImage('egungun-the-return-hero'),
  ageRating: 'All',
  genres: ['Culture', 'Documentary'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'egungun-the-return-e1',
      number: 1,
      title: 'Ègúngún: The Return',
      synopsis: 'The return of a masquerade after decades away.',
      duration: '38:10',
      thumbnail: pickImage('egungun-the-return-e1'),
      seasonId: 'egungun-the-return',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const festivalDiaries: Programme = {
  id: 'festival-diaries',
  slug: 'festival-diaries',
  title: 'Festival Diaries',
  synopsis: 'Culture · 4 episodes. Four episodes from inside a festival.',
  poster: pickImage('festival-diaries-poster'),
  hero: pickImage('festival-diaries-hero'),
  ageRating: 'All',
  genres: ['Culture'],
  browseType: 'Series',
  episodes: [
    {
      id: 'festival-diaries-e1',
      number: 1,
      title: '1',
      synopsis: 'From inside the festival.',
      duration: '19:30',
      thumbnail: pickImage('festival-diaries-e1'),
      seasonId: 'festival-diaries',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const behindTheMask: Programme = {
  id: 'behind-the-mask',
  slug: 'behind-the-mask',
  title: 'Behind the Mask',
  synopsis: 'Interview · Conversations. The people behind the mask, in their own words.',
  poster: pickImage('behind-the-mask-poster'),
  hero: pickImage('behind-the-mask-hero'),
  ageRating: 'All',
  genres: ['Culture', 'Interview'],
  browseType: 'Documentary',
  episodes: [
    {
      id: 'behind-the-mask-e1',
      number: 1,
      title: 'Behind the Mask',
      synopsis: 'The people behind the mask, in their own words.',
      duration: '27:16',
      thumbnail: pickImage('behind-the-mask-e1'),
      seasonId: 'behind-the-mask',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const theCarversDaughter: Programme = {
  id: 'the-carvers-daughter',
  slug: 'the-carvers-daughter',
  title: "The Carver's Daughter",
  synopsis: 'Animation · Children. A girl who inherits her father’s carving tools.',
  poster: pickImage('the-carvers-daughter-poster'),
  hero: pickImage('the-carvers-daughter-hero'),
  ageRating: 'All',
  genres: ['Animation', 'Children'],
  browseType: 'Animation',
  episodes: [
    {
      id: 'the-carvers-daughter-e1',
      number: 1,
      title: "The Carver's Daughter",
      synopsis: 'A girl who inherits her father’s carving tools.',
      duration: '23:40',
      thumbnail: pickImage('the-carvers-daughter-e1'),
      seasonId: 'the-carvers-daughter',
      chapters: [],
    },
  ],
  about: { director: 'Vivart Communications', producer: 'Vivart Communications', rights: '© Vivart · All rights reserved' },
}

export const programmes: Programme[] = [
  lagosAfterDark,
  nightShift,
  lettersHome,
  theInheritance,
  firelight,
  thePaperKite,
  festivalOfMasks,
  soundOfTheCity,
  youngBuilders,
  theFilmmaker,
  firelightStories,
  theLastMasquerade,
  masksOfOyo,
  egungunTheReturn,
  festivalDiaries,
  behindTheMask,
  theCarversDaughter,
]

export function findProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug)
}

// ─── Export the helper so other data files can use the same pool ──────
export { pickImage, IMAGE_POOL }