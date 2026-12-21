import { Input } from '../ui/Input'
import { Logo } from '../ui/Logo'

export function AdminTopbar() {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border-subtle bg-base/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="lg:hidden">
        <Logo size="sm" />
      </div>

      <div className="hidden flex-1 sm:block">
        <div className="relative max-w-md">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <Input
            aria-label="Search admin"
            placeholder="Search content, people, episodes..."
            className="h-10 pl-9"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <span className="hidden text-sm text-text-secondary sm:inline">{greeting}, Ada</span>
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
        </button>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-muted text-xs font-semibold text-accent">
          AO
        </span>
      </div>
    </header>
  )
}