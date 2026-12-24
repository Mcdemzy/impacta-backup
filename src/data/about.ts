export const enquiryTopics = [
  'General enquiry',
  'Partnership opportunity',
  'Creative collaboration',
  'Media & production',
  'Institutional',
] as const

export type EnquiryTopic = (typeof enquiryTopics)[number]

export const contactDetails = [
  {
    id: 'email',
    label: 'Email',
    value: 'hello@impacta.ng',
    href: 'mailto:hello@impacta.ng',
    icon: 'email' as const,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+234 (0) 800 000 0000',
    href: 'tel:+2348000000000',
    icon: 'phone' as const,
  },
  {
    id: 'studio',
    label: 'Studio',
    value: 'Lekki Phase 1, Lagos, Nigeria',
    href: null,
    icon: 'pin' as const,
  },
] as const

export const socialLinks = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
  { id: 'x', label: 'X', href: 'https://x.com' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com' },
] as const

export const workWays = [
  {
    id: 'partnerships',
    short: 'Pa',
    title: 'Partnerships',
    description:
      'Co-create initiatives, programmes and showcases with institutions, brands and development organisations.',
  },
  {
    id: 'creative',
    short: 'Co',
    title: 'Creative collaboration',
    description:
      'Bring a story, a format or a production idea to Channel Vivart or Vivart Originals.',
  },
  {
    id: 'media',
    short: 'Me',
    title: 'Media & production',
    description: 'Commissioning, distribution, licensing and production services.',
  },
] as const