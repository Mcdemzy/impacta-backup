import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { primaryNav } from '../../constants/nav'
import { ROUTES } from '../../constants/routes'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { getSectionFromPath, SECTION_CONFIG } from '../../constants/section'
import { cx } from '../../utils/cx'

interface Props {
  open: boolean
  onClose: () => void
}

const socials = [
  { id: 'instagram', href: 'https://instagram.com', label: 'Instagram' },
  { id: 'youtube', href: 'https://youtube.com', label: 'YouTube' },
  { id: 'x', href: 'https://x.com', label: 'X' },
  { id: 'linkedin', href: 'https://linkedin.com', label: 'LinkedIn' },
] as const

export function MobileNavDrawer({ open, onClose }: Props) {
  useLockBodyScroll(open)
  const trapRef = useFocusTrap(open)
  const { pathname } = useLocation()
  const section = getSectionFromPath(pathname)
  const config = SECTION_CONFIG[section]

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const isHomeActive = pathname === ROUTES.home

  return (
    <div
      ref={trapRef}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-50 flex h-screen flex-col bg-base lg:hidden"
    >
      {/* Top bar */}
      <div className="container-page flex h-16 items-center justify-between border-b border-border-subtle">
        <Logo variant={config.logoVariant} />
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Nav list */}
      <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto">
        <ul className="container-page flex flex-col divide-y divide-border-subtle">
          {/* Home row */}
          <li>
            <Link
              to={ROUTES.home}
              onClick={onClose}
              aria-current={isHomeActive ? 'page' : undefined}
              className={cx(
                'flex items-center justify-between py-4 text-lg font-medium transition-colors',
                isHomeActive
                  ? 'text-accent'
                  : 'text-white hover:text-accent'
              )}
            >
              Home
              <span
                className={cx(
                  'transition-colors',
                  isHomeActive ? 'text-accent' : 'text-text-muted'
                )}
                aria-hidden="true"
              >
                <ArrowUpRightSmall />
              </span>
            </Link>
          </li>

          {primaryNav.map((item) => {
            // Exact match, or nested under it
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + '/')

            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={cx(
                    'flex items-center justify-between py-4 text-lg transition-colors',
                    isActive
                      ? 'font-semibold text-accent'
                      : 'font-medium text-white hover:text-accent'
                  )}
                >
                  {item.label}
                  <span
                    className={cx(
                      'transition-colors',
                      isActive ? 'text-white' : 'text-text-muted'
                    )}
                    aria-hidden="true"
                  >
                    <ArrowUpRightSmall />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom CTA + socials */}
      <div className="container-page border-t border-border-subtle py-4">
        <ButtonLink href={ROUTES.waitlist} size="lg" trailingArrow className="w-full">
          Join the waitlist
        </ButtonLink>

        <div className="mt-4 flex items-center gap-4 text-text-muted">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="transition-colors hover:text-white"
            >
              <SocialIcon id={s.id} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

function ArrowUpRightSmall() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  )
}

function SocialIcon({ id }: { id: 'instagram' | 'youtube' | 'x' | 'linkedin' }) {
  if (id === 'instagram') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (id === 'youtube') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="3" />
        <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (id === 'x') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.9 2H22l-7.4 8.4L23 22h-6.8l-5.3-6.9L4.8 22H1.7l7.9-9L1.3 2h7l4.8 6.3L18.9 2zm-1.2 18h1.9L7.4 4H5.4l12.3 16z" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v1" />
    </svg>
  )
}