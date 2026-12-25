import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useToast } from '../feedback/ToastProvider'

export function NewVideoDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useLockBodyScroll(open)
  const trapRef = useFocusTrap(open)
  const { showToast } = useToast()

  const [title, setTitle] = useState('The Paper Kite · Episode 1')
  const [destination, setDestination] = useState('Vivart Originals')
  const [category, setCategory] = useState('Animation · Children')
  const [description, setDescription] = useState(
    'A paper kite carries a girl’s wish across Lagos — and brings back an answer she never expected.'
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const handlePublish = () => {
    showToast(`"${title}" published to ${destination}`)
    onClose()
  }

  const handleSave = () => {
    showToast('Saved as draft')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60"
      onClick={onClose}
    >
      <aside
        ref={trapRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-video-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-border-subtle bg-surface"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <h2 id="new-video-title" className="font-display text-lg font-semibold text-white">
            New video
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Upload block */}
          <div className="rounded-md border border-dashed border-accent/60 bg-elevated/40 p-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-16 shrink-0 rounded-md bg-gradient-to-br from-[#D9662C] to-[#8B3A0F]" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  the-paper-kite-ep1.mp4
                </p>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-border-strong">
                  <div className="h-full w-[64%] bg-accent" />
                </div>
                <p className="mt-1 text-xs text-text-muted">
                  1.2 GB of 1.9 GB · about 2 min left
                </p>
              </div>
              <span className="text-xs font-medium text-accent">64%</span>
            </div>
          </div>
          <p className="mt-2 text-xs text-text-muted">
            MP4 or MOV, up to 8 GB. 1080p or higher.
          </p>

          {/* Title */}
          <div className="mt-6">
            <label htmlFor="nv-title" className="text-xs font-medium text-text-primary">
              Title
            </label>
            <input
              id="nv-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 h-11 w-full rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white focus:border-accent focus:outline-none"
            />
          </div>

          {/* Publish to / Category */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="nv-destination" className="text-xs font-medium text-text-primary">
                Publish to
              </label>
              <select
                id="nv-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="mt-2 h-11 w-full rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white focus:border-accent focus:outline-none"
              >
                <option className="bg-surface">Channel Vivart</option>
                <option className="bg-surface">Vivart Originals</option>
              </select>
            </div>
            <div>
              <label htmlFor="nv-category" className="text-xs font-medium text-text-primary">
                Category
              </label>
              <select
                id="nv-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-2 h-11 w-full rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white focus:border-accent focus:outline-none"
              >
                <option className="bg-surface">Animation · Children</option>
                <option className="bg-surface">Documentary</option>
                <option className="bg-surface">Culture</option>
                <option className="bg-surface">Music</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <label htmlFor="nv-description" className="text-xs font-medium text-text-primary">
              Description
            </label>
            <textarea
              id="nv-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-2 w-full resize-none rounded-md border border-border-subtle bg-transparent px-3 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
            />
          </div>

          {/* Thumbnail */}
          <div className="mt-6">
            <p className="text-xs font-medium text-text-primary">Thumbnail</p>
            <div className="mt-2 flex items-center gap-4">
              <div className="h-16 w-24 rounded-md bg-gradient-to-br from-[#D9662C] to-[#8B3A0F]" />
              <button
                type="button"
                className="h-10 rounded-md border border-border-strong px-4 text-sm text-white hover:border-accent hover:text-accent"
              >
                Replace
              </button>
            </div>
            <p className="mt-2 text-xs text-text-muted">JPG or PNG, 1920 × 1080 px.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-border-subtle px-6 py-4">
          <p className="text-xs text-text-muted">Saved as draft until you publish.</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="h-10 rounded-md px-4 text-sm text-white hover:bg-elevated"
            >
              Save draft
            </button>
            <Button size="sm" onClick={handlePublish}>
              Publish
            </Button>
          </div>
        </div>
      </aside>
    </div>
  )
}