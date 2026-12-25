import { NavLink } from 'react-router-dom'
import { cx } from '../../utils/cx'

const ITEMS = [
  {
    to: '/admin',
    label: 'Overview',
    end: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
  {
    to: '/admin/content',
    label: 'Content',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="m12 2 10 5-10 5L2 7z" />
        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    to: '/admin/site',
    label: 'Site',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    to: '/admin/waitlist',
    label: 'Waitlist',
    badge: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
]

export function AdminMobileNav() {
  return (
    <nav
      aria-label="Admin mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-border-subtle bg-base/95 backdrop-blur-md lg:hidden"
    >
      <ul className="grid grid-cols-4">
        {ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cx(
                  'relative flex flex-col items-center gap-1 py-3 text-[11px] transition-colors',
                  isActive ? 'text-accent' : 'text-text-secondary'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cx(
                      'relative grid h-8 w-12 place-items-center rounded-full transition-colors',
                      isActive && 'bg-accent-muted'
                    )}
                  >
                    {item.icon}
                    {item.badge && (
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-1 h-1.5 w-1.5 rounded-full bg-danger"
                      />
                    )}
                  </span>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}