// constants/nav.ts
import { ROUTES } from './routes'

export const primaryNav = [
  { label: 'Explore', href: ROUTES.explore },
  { label: 'Channel Vivart', href: ROUTES.channelVivart },
  { label: 'Originals', href: ROUTES.originals },
  { label: 'Initiatives', href: ROUTES.initiatives },
  { label: 'Stories', href: ROUTES.stories },
  { label: 'About', href: ROUTES.about },
] as const