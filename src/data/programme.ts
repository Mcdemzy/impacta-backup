import type { Programme } from '../types/content'

export const lagosAfterDark: Programme = {
  id: 'lagos-after-dark',
  slug: 'lagos-after-dark',
  title: 'Lagos After Dark',
  synopsis:
    'A documentary series following the people who keep Lagos working between midnight and dawn.',
  poster: '/images/posters/lagos-after-dark.webp',
  hero: '/images/heroes/lagos-after-dark-hero.webp',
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
      thumbnail: '/images/posters/lad-e1.webp',
      seasonId: 'lad',
      chapters: [],
    },
    {
      id: 'lad-e2',
      number: 2,
      title: 'The Bridge',
      synopsis: 'Three journeys across Third Mainland between midnight and dawn.',
      duration: '42:10',
      thumbnail: '/images/posters/lad-e2.webp',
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
      thumbnail: '/images/posters/lad-e3.webp',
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

// ─── Single-episode programmes (browse-able via the video page) ─────────

export const nightShift: Programme = {
  id: 'night-shift',
  slug: 'night-shift',
  title: 'Night Shift',
  synopsis:
    'A nurse on the night rota trades stories between emergencies, and the city only ever shows one face at a time.',
  poster: '/images/posters/night-shift.webp',
  hero: '/images/heroes/night-shift-hero.webp',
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
      thumbnail: '/images/posters/night-shift.webp',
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
  poster: '/images/posters/letters-home.webp',
  hero: '/images/heroes/letters-home-hero.webp',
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
      thumbnail: '/images/posters/letters-home.webp',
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
  poster: '/images/posters/the-inheritance.webp',
  hero: '/images/heroes/the-inheritance-hero.webp',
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
      thumbnail: '/images/posters/the-inheritance.webp',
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
  poster: '/images/posters/firelight.webp',
  hero: '/images/heroes/firelight-hero.webp',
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
      thumbnail: '/images/posters/firelight.webp',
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
  poster: '/images/posters/paper-kite.webp',
  hero: '/images/heroes/paper-kite-hero.webp',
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
      thumbnail: '/images/posters/paper-kite.webp',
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

export const programmes: Programme[] = [
  lagosAfterDark,
  nightShift,
  lettersHome,
  theInheritance,
  firelight,
  thePaperKite,
]

export function findProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug)
}