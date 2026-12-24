import { pickImage } from './programmes'

export const channelCategories = [
  'All',
  'Programmes',
  'Documentaries',
  'Entertainment',
  'Education',
  'Culture',
  'Children',
  'Music',
  'Interviews',
] as const

export type ChannelCategory = (typeof channelCategories)[number]

export const trendingNow = [
  { rank: 1, title: 'Lagos After Dark', meta: 'Documentary · 6 episodes', duration: '42:10', image: pickImage('trending-lad'), href: '/channel-vivart/lagos-after-dark/the-bridge' },
  { rank: 2, title: 'Festival of Masks', meta: 'Culture · Live coverage', duration: '31:22', image: pickImage('trending-fom'), href: '/channel-vivart/festival-of-masks/featuring' },
  { rank: 3, title: 'Sound of the City', meta: 'Music · Live sessions', duration: '18:05', image: pickImage('trending-sotc'), href: '/channel-vivart/sound-of-the-city/live' },
  { rank: 4, title: 'Young Builders', meta: 'Education · 6 episodes', duration: '26:40', image: pickImage('trending-yb'), href: '/channel-vivart/young-builders/ep-1' },
] as const

export const newReleases = [
  { id: 'nr1', title: 'Young Builders', meta: 'Education · 6 episodes', duration: '26:40', badge: 'New', image: pickImage('nr1'), href: '/channel-vivart/young-builders/ep-1' },
  { id: 'nr2', title: 'The Paper Kite', meta: 'Animation · Children', duration: '24:00', badge: 'New', image: pickImage('nr2'), href: '/channel-vivart/the-paper-kite/the-paper-kite' },
  { id: 'nr3', title: 'Night Shift', meta: 'Drama · Short film', duration: '16:48', badge: 'New', image: pickImage('nr3'), href: '/channel-vivart/night-shift/night-shift' },
  { id: 'nr4', title: 'The Filmmaker', meta: 'Interview · Conversations', duration: '52:20', badge: 'New', image: pickImage('nr4'), href: '/channel-vivart/the-filmmaker/interview' },
] as const

export const programmes = [
  { id: 'p1', title: 'Sound of the City', meta: 'Music · Weekly', seasonChip: 'S1', image: pickImage('p1'), href: '/channel-vivart/sound-of-the-city/live' },
  { id: 'p2', title: 'Young Builders', meta: 'Education · Season 1', seasonChip: 'S1', image: pickImage('p2'), href: '/channel-vivart/young-builders/ep-1' },
  { id: 'p3', title: 'Lagos After Dark', meta: 'Documentary · Series', seasonChip: 'S1', image: pickImage('p3'), href: '/channel-vivart/lagos-after-dark/the-bridge' },
  { id: 'p4', title: 'Firelight Stories', meta: 'Culture · Storytelling', seasonChip: 'S1', image: pickImage('p4'), href: '/channel-vivart/firelight-stories/1' },
  { id: 'p5', title: 'The Filmmaker', meta: 'Interview · Monthly', seasonChip: 'S1', image: pickImage('p5'), href: '/channel-vivart/the-filmmaker/interview' },
] as const

export const ctrlZBanner = {
  eyebrow: 'From the initiatives',
  title: 'Young Builders is part of CTRL Z, the Impacta innovation lab.',
  body: 'Every episode follows a team taking a failed idea back to the drawing board.',
  ctaLabel: 'Explore CTRL Z',
  ctaHref: '/initiatives',
  image: pickImage('ctrlz-banner'),
} as const