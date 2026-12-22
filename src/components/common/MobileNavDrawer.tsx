// components/common/MobileNavDrawer.tsx
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { ButtonLink } from '../../components/ui/Button'
import { Logo } from '../../components/ui/Logo'
import { primaryNav } from '../../constants/nav'
import { ROUTES } from '../../constants/routes'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useFocusTrap } from '../../hooks/useFocusTrap'

interface Props {
  open: boolean
  onClose: () => void
}

export function MobileNavDrawer({ open, onClose }: Props) {
  useLockBodyScroll(open)
  const trapRef = useFocusTrap(open)

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={trapRef}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-50 flex flex-col bg-base lg:hidden"
    >
      <div className="container-page flex h-16 items-center justify-between border-b border-border-subtle">
        <Logo />
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav aria-label="Mobile primary" className="container-page flex-1 overflow-y-auto py-12">
        <ul className="flex flex-col gap-1">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={onClose}
                className="block rounded-lg px-3 py-3 text-lg font-medium text-white transition-colors hover:bg-elevated"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page border-t border-border-subtle py-4">
        <ButtonLink href={ROUTES.waitlist} size="lg" className="w-full">
          Join waitlist
        </ButtonLink>
      </div>
    </div>
  )
}