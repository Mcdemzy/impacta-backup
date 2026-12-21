// data/series.ts
import type { Series } from './../types/content'

export const crownOfIbadan: Series = {
  id: 'crown-of-ibadan',
  slug: 'crown-of-ibadan',
  title: 'Crown of Ibadan',
  year: 2026,
  ageRating: '16+',
  seasonsCount: 2,
  genres: ['Drama', 'Family', 'Mystery'],
  synopsis:
    'When a reluctant heir returns to Ibadan to bury her father, she inherits a house, a feud and a family secret older than the city walls.',
  poster: '/images/posters/crown-of-ibadan.webp',
  hero: '/images/heroes/crown-of-ibadan-hero.webp',
  seasons: [
    {
      id: 'crown-of-ibadan-s1',
      number: 1,
      year: 2026,
      episodes: [
        {
          id: 'crown-s1e1',
          number: 1,
          title: 'The Funeral',
          synopsis: 'A daughter comes home to a city that already knows her name.',
          duration: '42:10',
          thumbnail: '/images/posters/crown-s1e1.webp',
          seasonId: 'crown-of-ibadan-s1',
        },
        {
          id: 'crown-s1e2',
          number: 2,
          title: 'The Will',
          synopsis: 'A sealed letter names an heir no one expected.',
          duration: '45:20',
          thumbnail: '/images/posters/crown-s1e2.webp',
          seasonId: 'crown-of-ibadan-s1',
        },
        {
          id: 'crown-s1e3',
          number: 3,
          title: 'The Inheritance',
          synopsis: 'Funmi learns what the house has actually cost.',
          duration: '38:42',
          thumbnail: '/images/posters/crown-s1e3.webp',
          seasonId: 'crown-of-ibadan-s1',
        },
        {
          id: 'crown-s1e4',
          number: 4,
          title: 'Market Day',
          synopsis: 'Allies and rivals meet at Oja Oba.',
          duration: '40:12',
          thumbnail: '/images/posters/crown-s1e4.webp',
          seasonId: 'crown-of-ibadan-s1',
        },
        {
          id: 'crown-s1e5',
          number: 5,
          title: 'Old Walls',
          synopsis: 'A historian finds a map hidden in the palace archive.',
          duration: '43:20',
          thumbnail: '/images/posters/crown-s1e5.webp',
          seasonId: 'crown-of-ibadan-s1',
        },
      ],
    },
  ],
  about: {
    stars: ['Bisola Adeyemi'],
    writtenBy: 'Funmi Adeyemi, Kunle Afolabi, Ife Duro',
    producedBy: 'Vivart Originals',
    date: '14 Nov 2026',
    language: 'English, Yoruba (subtitled)',
    rights: '© Vivart Originals',
  },
  extras: [
    {
      id: 'crown-extra-trailer',
      title: 'Official trailer',
      duration: '2:14',
      thumbnail: '/images/heroes/crown-trailer.webp',
    },
    {
      id: 'crown-extra-making',
      title: 'Making the crown',
      duration: '8:40',
      thumbnail: '/images/heroes/crown-making.webp',
    },
  ],
}