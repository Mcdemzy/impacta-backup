import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { useToast } from '../feedback/ToastProvider'
import { cx } from '../../utils/cx'
import { getAdminHeading, getTimeGreeting } from '../../constants/adminHeadings'
import { exportWaitlistCsv } from '../../services/export'

export function AdminTopbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  const heading = useMemo(() => {
    const base = getAdminHeading(pathname)
    // For Overview, refresh the greeting on each visit
    if (pathname.replace(/\/+$/, '') === '/admin') {
      return { ...base, title: `${getTimeGreeting()}, Ada` }
    }
    return base
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onDocClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center gap-4 border-b border-border-subtle bg-base/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left — mobile logo + route heading */}
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <div className="shrink-0 lg:hidden">
          <Logo size="sm" />
        </div>

        <div className="min-w-0">
          <h1 className="truncate font-display text-lg font-bold leading-tight tracking-tight text-white sm:text-xl lg:text-2xl">
            {heading.title}
          </h1>
          {heading.subtitle && (
            <p className="hidden truncate text-xs text-text-secondary sm:block sm:text-sm">
              {heading.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right — contextual action */}
      <div className="flex shrink-0 items-center gap-3">
        {heading.topbarAction === 'create' && (
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-accent px-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:px-4"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className="hidden sm:inline">Create</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="hidden sm:block">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-md border border-border-subtle bg-surface py-1 shadow-lg"
              >
                <MenuItem
                  onClick={() => {
                    setMenuOpen(false)
                    navigate('/admin/content')
                  }}
                >
                  New video
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setMenuOpen(false)
                    showToast('Story editor coming soon')
                  }}
                >
                  New story
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setMenuOpen(false)
                    showToast('Initiative builder coming soon')
                  }}
                >
                  New initiative
                </MenuItem>
              </div>
            )}
          </div>
        )}

        {heading.topbarAction === 'export-csv' && (
          <button
            type="button"
            onClick={() => exportWaitlistCsv(showToast)}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border-strong px-3 text-sm text-white transition-colors hover:border-accent hover:text-accent sm:px-4"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        )}

        {/* Avatar — mobile only (sidebar shows the user block on desktop) */}
        <button
          type="button"
          aria-label="Account"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-elevated text-xs font-semibold text-text-primary transition-colors hover:bg-border-strong lg:hidden"
        >
          AO
        </button>
      </div>
    </header>
  )
}

function MenuItem({
  children,
  onClick,
}: {
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cx(
        'block w-full px-4 py-2 text-left text-sm text-text-secondary transition-colors',
        'hover:bg-elevated hover:text-white'
      )}
    >
      {children}
    </button>
  )
}