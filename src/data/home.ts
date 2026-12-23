export interface ChannelPillar {
  id: string;
  short: string;
  title: string;
  blurb: string;
}

export const homeChannels = [
  {
    id: "channel-vivart",
    label: "Channel Vivart",
    blurb: "Stories worth watching. Experiences worth sharing.",
    badge: "C",
    color: "#FFB347", // gold
    filled: false,
    image: "/images/heroes/channel-vivart-card.png",
    href: "/channel-vivart",
  },
  {
    id: "vivart-originals",
    label: "Vivart Originals",
    blurb: "Original ideas deserve extraordinary expression.",
    badge: "V",
    color: "#E5383F", // red
    filled: true,
    image: "/images/heroes/vivart-originals-card.png",
    href: "/originals",
  },
  {
    id: "initiatives",
    label: "Initiatives",
    blurb: "Ideas that move the world forward.",
    badge: "In",
    color: "#FF6B1A", // accent orange
    filled: false,
    image: "/images/heroes/initiatives-card.png",
    href: "/initiatives",
  },
  {
    id: "stories",
    label: "Stories",
    blurb: "Every story opens a world.",
    badge: "St",
    color: "#FF6B1A", // accent orange
    filled: false,
    image: "/images/heroes/stories-card.png",
    href: "/stories",
  },
] as const;

export const homePillars: ChannelPillar[] = [
  {
    id: "creativity",
    short: "Cr",
    title: "Creativity",
    blurb: "Imagine. Create. Express.",
  },
  {
    id: "potential",
    short: "Po",
    title: "Potential",
    blurb: "Discover. Develop. Become.",
  },
  {
    id: "culture",
    short: "Cu",
    title: "Culture",
    blurb: "Preserve. Celebrate. Evolve.",
  },
  {
    id: "innovation",
    short: "In",
    title: "Innovation",
    blurb: "Question. Explore. Invent.",
  },
  {
    id: "impact",
    short: "Im",
    title: "Impact",
    blurb: "Inspire. Build. Make a difference.",
  },
];

export const homeFeatured = [
  {
    id: "f1",
    title: "Lagos After Dark",
    meta: "Documentary · Channel Vivart",
    badge: 'Channel Vivart',
    badgeVariant: 'channel' as const,
    duration: '42:10',
    image: "/images/heroes/stories-card.png",
    href: "/channel-vivart/lagos-after-dark/the-bridge",
  },
  {
    id: "f2",
    title: "The Paper Kite",
    meta: "Animation · Vivart Originals",
    badge: 'Vivart Originals',
    badgeVariant: 'original' as const,
    duration: '12:30',
    image: "/images/heroes/initiatives-card.png",
    href: "/channel-vivart/the-paper-kite/the-paper-kite",
  },
  {
    id: "f3",
    title: "Festival of Masks",
    meta: "Culture · Channel Vivart",
    badge: 'Channel Vivart',
    badgeVariant: 'channel' as const,
    duration: '25:40',
    image: "/images/heroes/vivart-originals-card.png",
    href: "/channel-vivart",
  },
  {
    id: "f4",
    title: "Sound of the City",
    meta: "Music · Channel Vivart",
    badge: 'Channel Vivart',
    badgeVariant: 'channel' as const,
    duration: '18:20',
    image: "/images/heroes/channel-vivart-card.png",
    href: "/channel-vivart",
  },
];

export const homeVivartChannelStrip = [
  {
    id: 'vc1',
    title: 'Young Builders',
    meta: 'Education · 6 episodes',
    badge: 'Channel Vivart',
    duration: '26:40',
    image: "/images/heroes/channel-vivart-card.png",
    href: "/channel-vivart",
  },
  {
    id: 'vc2',
    title: 'Festival of Masks',
    meta: 'Culture · Live coverage',
    badge: 'Channel Vivart',
    duration: '31:22',
    image: "/images/heroes/initiatives-card.png",
    href: "/channel-vivart",
  },
];

export const homeOriginals = [
  {
    id: 'o1',
    title: 'Crown of Ibadan',
    meta: 'Drama series · 2026',
    chip: 'S1 · 8 eps',
    image: '/images/heroes/initiatives-card.png',
    href: '/originals/crown-of-ibadan',
  },
  {
    id: 'o2',
    title: 'Night Shift',
    meta: 'Drama · Feature film',
    chip: 'Feature',
    image: '/images/heroes/channel-vivart-card.png',
    href: '/channel-vivart/night-shift/night-shift',
  },
  {
    id: 'o3',
    title: 'The Paper Kite',
    meta: 'Animation · Children',
    chip: 'S1 · 10 eps',
    image: '/images/heroes/stories-card.png',
    href: '/channel-vivart/the-paper-kite/the-paper-kite',
  },
  {
    id: 'o4',
    title: 'Firelight',
    meta: 'Documentary · 2027',
    chip: 'Feature',
    image: '/images/heroes/vivart-originals-card.png',
    href: '/channel-vivart/firelight/firelight',
  },
] as const

export const homeInitiatives = [
  {
    id: "queenmaker",
    title: "Queenmaker",
    blurb:
      "A leadership and talent programme discovering young women who will shape Africa's creative economy.",
      categories: ['Potential', 'Culture'],
    image: "/images/heroes/channel-vivart-card.png",
    href: "/initiatives",
  },
  {
    id: "ctrl-z",
    title: "CTRL Z",
    blurb:
      "An innovation lab where young problem-solvers rebuild failed ideas into working solutions.",
       categories: ['Potential', 'Culture'],
    image: "/images/heroes/stories-card.png",
    href: "/initiatives",
  },
];

export const homeStories = [
  {
    id: "s1",
    title: "The Firelight Tales",
    author: "John Doe",
    meta: "Fiction · 8 min read",
    image: "/images/heroes/channel-vivart-card.png",
    href: "/stories",
  },
  {
    id: "s2",
    title: "Where the River Remembers",
    author: "Jane Smith",
    meta: "Culture · 6 min read",
    image: "/images/heroes/vivart-originals-card.png",
    href: "/stories",
  },
  {
    id: "s3",
    title: "The Last Masquerade",
    author: "Alex Johnson",
    meta: "Culture · 5 min read",
    image: "/images/heroes/initiatives-card.png",
    href: "/stories",
  },
  {
    id: "s4",
    title: "Letters to Lagos",
    author: "Maria Garcia",
    meta: "Culture · 4 min read",
    image: "/images/heroes/stories-card.png",
    href: "/stories",
  },
];
