import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { ButtonLink } from '../ui/Button'
import { primaryNav } from '../../constants/nav'
import { ROUTES } from '../../constants/routes'
import { SECTION_CONFIG, getSectionFromPath } from '../../constants/section'
import { MobileNavDrawer } from './MobileNavDrawer'
import { cx } from '../../utils/cx'

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const section = getSectionFromPath(pathname)
  const config = SECTION_CONFIG[section]

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-base/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link to={ROUTES.home} className="shrink-0">
          <Logo variant={config.logoVariant} />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {primaryNav.map((item) => {
              const isUnderlined = config.underlineNavHref === item.href

              // "Active" = route matches this nav item OR the section's underlined item
              const isActive =
                isUnderlined ||
                pathname === item.href ||
                pathname.startsWith(item.href + '/')

              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cx(
                      'relative py-1 text-sm transition-colors',
                      isActive
                        ? 'font-semibold text-white'
                        : 'text-text-secondary hover:text-white'
                    )}
                  >
                    {item.label}
                    {isUnderlined && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                        style={{ backgroundColor: config.accent }}
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={ROUTES.channelVivartBrowse}
            aria-label="Browse and search Channel Vivart"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>

          <ButtonLink href={ROUTES.waitlist} size="sm" className="hidden sm:inline-flex">
            Join waitlist
          </ButtonLink>

          <button
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}