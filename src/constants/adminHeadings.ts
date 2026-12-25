export type AdminTopbarAction = 'create' | 'export-csv'

export interface AdminHeading {
  title: string
  subtitle: string
  topbarAction: AdminTopbarAction
}

export const ADMIN_HEADINGS: Record<string, AdminHeading> = {
  '/admin': {
    title: 'Good afternoon, Ada',
    subtitle: "Here's what's happening across Impacta today.",
    topbarAction: 'create',
  },
  '/admin/content': {
    title: 'Content',
    subtitle: 'Videos, productions, stories and initiatives — all in one place.',
    topbarAction: 'create',
  },
  '/admin/site': {
    title: 'Site',
    subtitle: "Choose what's featured on the homepage and edit the words on each page.",
    topbarAction: 'create',
  },
  '/admin/waitlist': {
    title: 'Waitlist',
    subtitle: 'People waiting for Impacta to open.',
    topbarAction: 'export-csv',
  },
}

export function getAdminHeading(pathname: string): AdminHeading {
  const path = pathname.replace(/\/+$/, '') || '/admin'
  return (
    ADMIN_HEADINGS[path] ?? {
      title: 'Admin',
      subtitle: '',
      topbarAction: 'create',
    }
  )
}

export function getTimeGreeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}