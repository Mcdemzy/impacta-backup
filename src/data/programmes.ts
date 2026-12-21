import type { Programme } from '../types/content'

export const lagosAfterDark: Programme = {
  browseType: 'Series',
  id: 'lagos-after-dark',
  slug: 'lagos-after-dark',
  title: 'Lagos After Dark',
  synopsis:
    'A documentary series following the people who keep Lagos working between midnight and dawn.',
  poster: '/images/posters/lagos-after-dark.webp',
  hero: '/images/heroes/lagos-after-dark-hero.webp',
  ageRating: '13+',
  genres: ['Documentary'],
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

export const programmes: Programme[] = [lagosAfterDark]

export function findProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug)
}