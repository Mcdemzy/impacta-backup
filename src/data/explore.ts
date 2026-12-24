export const explorePillars = [
  { id: 'creativity', short: 'Cr', title: 'Creativity', tagline: 'Imagine. Create. Express.' },
  { id: 'potential', short: 'Po', title: 'Potential', tagline: 'Discover. Develop. Become.' },
  { id: 'culture', short: 'Cu', title: 'Culture', tagline: 'Preserve. Celebrate. Evolve.' },
  { id: 'innovation', short: 'In', title: 'Innovation', tagline: 'Question. Explore. Transform.' },
  { id: 'impact', short: 'Im', title: 'Impact', tagline: 'Inspire. Build. Make a difference.' },
] as const

export const explorePillarDetails = [
  {
    short: 'Cr',
    title: 'Creativity',
    tagline: 'Imagine. Create. Express.',
    description:
      'The power of imagination, originality and creative expression — storytelling, film, music, art, entertainment, design and publishing.',
  },
  {
    short: 'Po',
    title: 'Potential',
    tagline: 'Discover. Develop. Become.',
    description:
      'Discovering and developing human talent — youth development, education, leadership, skills and opportunities for growth.',
  },
  {
    short: 'Cu',
    title: 'Culture',
    tagline: 'Preserve. Celebrate. Evolve.',
    description:
      'Preserving and evolving cultural identity — African storytelling, traditions, history and cross-cultural engagement.',
  },
  {
    short: 'In',
    title: 'Innovation',
    tagline: 'Question. Explore. Transform.',
    description:
      'New ideas, technologies and solutions — problem-solving, entrepreneurship, research and creative experimentation.',
  },
  {
    short: 'Im',
    title: 'Impact',
    tagline: 'Inspire. Build. Make a difference.',
    description:
      'Turning possibilities into outcomes — social initiatives, community development, partnerships and measurable value.',
  },
] as const

export const exploreIdentities = [
  {
    id: 'impacta',
    badge: 'IMPACTA',
    badgeColor: '#FF6B1A',
    badgeStyle: 'letters' as const,
    subtitle: 'The master brand',
    description:
      'The larger vision, philosophy and ecosystem — the umbrella for every initiative, programme, production and future venture.',
    cta: 'Explore Impacta',
    href: '/explore',
  },
  {
    id: 'channel-vivart',
    badge: 'C',
    badgeColor: '#F5A524',
    title: 'Channel Vivart',
    subtitle: 'The media network',
    description:
      'The broadcasting arm: programmes, entertainment, documentaries, educational productions and cultural showcases.',
    cta: 'Explore Channel Vivart',
    href: '/channel-vivart',
  },
  {
    id: 'vivart-originals',
    badge: 'V',
    badgeColor: '#E5383F',
    badgeFilled: true,
    title: 'Vivart Originals',
    subtitle: 'The original production label',
    description:
      'Films, documentaries, series, animation and children’s content developed, commissioned or produced by Vivart.',
    cta: 'Discover Originals',
    href: '/originals',
  },
] as const

export const exploreWhereGoing = [
  'A growing network of media channels and original productions',
  'Educational and youth development programmes',
  'Cultural showcases, competitions and entertainment experiences',
  'Creative and innovation initiatives',
  'Opportunities for creators, innovators and emerging talent',
  'Partnerships with institutions, businesses and development organisations',
] as const