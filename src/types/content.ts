// types/content.ts
export type EpisodeDuration = string // "38:42"

export interface Episode {
  id: string
  number: number
  title: string
  synopsis: string
  duration: EpisodeDuration
  thumbnail: string
  seasonId: string
}

export interface Season {
  id: string
  number: number
  year: number
  episodes: ProgrammeEpisode[]
}

export interface CastMember {
  role: string
  name: string
}

export interface Series {
  id: string
  slug: string
  title: string
  year: number
  ageRating: string
  seasonsCount: number
  genres: string[]
  synopsis: string
  poster: string
  hero: string
  seasons: Season[]
  about: {
    stars: string[]
    writtenBy: string
    producedBy: string
    date: string
    language: string
    rights: string
  }
  extras: Array<{ id: string; title: string; duration: string; thumbnail: string }>
}

export interface Programme {
  id: string
  slug: string
  title: string
  synopsis: string
  poster: string
  hero: string
  episodes: ProgrammeEpisode[]
}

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

export interface WaitlistInterest {
  id: string
  label: string
}

export interface Chapter {
  id: string
  number: number
  title: string
  startTime: string // "00:00" — used for the "jump to" affordance later
}

export interface ProgrammeEpisode extends Episode {
  chapters: Chapter[]
}

export interface Programme {
  id: string
  slug: string
  title: string
  synopsis: string
  poster: string
  hero: string
  ageRating: string
  genres: string[]
  browseType: BrowseType        // ← new
  episodes: ProgrammeEpisode[]
  about: {
    director: string
    producer: string
    rights: string
  }
}

export type BrowseType = 'Series' | 'Documentary' | 'Film' | 'Animation'

export interface Programme {
  id: string
  slug: string
  title: string
  synopsis: string
  poster: string
  hero: string
  ageRating: string
  genres: string[]
  browseType: BrowseType        // ← new
  episodes: ProgrammeEpisode[]
  about: {
    director: string
    producer: string
    rights: string
  }
}