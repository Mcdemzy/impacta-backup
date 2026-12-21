import { useEffect } from 'react'
import type { Chapter } from '../../types/content'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cx } from '../../utils/cx'

interface ChaptersDrawerProps {
  open: boolean
  onClose: () => void
  chapters: Chapter[]
  activeChapterId?: string
  onSelect?: (chapter: Chapter) => void
}

export function ChaptersDrawer({
  open,
  onClose,
  chapters,
  activeChapterId,
  onSelect,
}: ChaptersDrawerProps) {
  useLockBodyScroll(open)
  const trapRef = useFocusTrap(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={onClose}>
      <aside
        ref={trapRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chapters-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-sm flex-col border-l border-border-subtle bg-surface"
      >
        <header className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <h2 id="chapters-drawer-title" className="text-base font-semibold text-white">
            Chapters
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chapters"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto py-2">
          {chapters.length === 0 ? (
            <p className="px-5 py-6 text-sm text-text-muted">
              No chapters available for this episode.
            </p>
          ) : (
            <ul>
              {chapters.map((chapter) => {
                const isActive = chapter.id === activeChapterId
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => onSelect?.(chapter)}
                      className={cx(
                        'flex w-full items-center gap-3 px-5 py-3 text-left transition-colors',
                        isActive
                          ? 'bg-accent-muted text-accent'
                          : 'text-text-secondary hover:bg-elevated hover:text-white'
                      )}
                    >
                      <span className="text-xs font-medium text-text-muted">
                        {String(chapter.number).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-sm">{chapter.title}</span>
                      <span className="text-xs text-text-muted">{chapter.startTime}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  )
}