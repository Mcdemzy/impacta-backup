export type SiteSection = 'impacta' | 'channel-vivart' | 'originals'

export function getSectionFromPath(pathname: string): SiteSection {
  if (pathname.startsWith('/channel-vivart')) return 'channel-vivart'
  if (pathname.startsWith('/originals')) return 'originals'
  return 'impacta'
}

export const SECTION_CONFIG = {
  impacta: {
    logoVariant: 'impacta' as const,
    accent: '#FF5C00',
    underlineNavHref: null,
  },
  'channel-vivart': {
    logoVariant: 'channel-vivart' as const,
    accent: '#F5A524',
    underlineNavHref: '/channel-vivart',
  },
  originals: {
    logoVariant: 'vivart-originals' as const,
    accent: '#E5383F',
    underlineNavHref: '/originals',
  },
} satisfies Record<
  SiteSection,
  { logoVariant: 'impacta' | 'channel-vivart' | 'vivart-originals'; accent: string; underlineNavHref: string | null }
>