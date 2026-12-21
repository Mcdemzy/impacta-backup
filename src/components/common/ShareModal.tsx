import { useEffect } from 'react'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useToast } from '../../components/feedback/ToastProvider'
import { Button } from '../../components/ui/Button'

interface ShareModalProps {
  open: boolean
  onClose: () => void
  url: string
  title: string
}

export function ShareModal({ open, onClose, url, title }: ShareModalProps) {
  useLockBodyScroll(open)
  const trapRef = useFocusTrap(open)
  const { showToast } = useToast()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      showToast('Copied to clipboard')
    } catch {
      showToast('Could not copy link')
    }
  }

  const shareTargets = [
    {
      label: 'X',
      href: `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.9 2H22l-7.4 8.4L23 22h-6.8l-5.3-6.9L4.8 22H1.7l7.9-9L1.3 2h7l4.8 6.3L18.9 2zm-1.2 18h1.9L7.4 4H5.4l12.3 16z" />
        </svg>
      ),
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .9.9-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.8c-.2-.1-1.4-.7-1.7-.8s-.4-.1-.6.1-.7.9-.9 1.1-.3.2-.6.1a6.6 6.6 0 0 1-3.3-2.9c-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5s-.6-1.5-.8-2-.5-.5-.6-.5h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-1 2.2 5.3 5.3 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4 5.4 5.4 0 0 0 3.3.6 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z" />
        </svg>
      ),
    },
    {
      label: 'Email',
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      ),
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
      onClick={onClose}
      aria-hidden="true"
    >
      <div
        ref={trapRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-modal border border-border-subtle bg-surface p-6"
      >
        <h2 id="share-modal-title" className="text-lg font-semibold text-white">
          Share this episode
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Share this episode with others
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {shareTargets.map((target) => (
            <a
              key={target.label}
              href={target.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-lg border border-border-subtle bg-elevated py-3 text-xs text-text-secondary transition-colors hover:border-accent hover:text-white"
            >
              {target.icon}
              <span>{target.label}</span>
            </a>
          ))}
        </div>

        <div className="mt-5">
          <p className="text-xs text-text-muted">Link</p>
          <div className="mt-1 flex items-center gap-2 rounded-lg border border-border-subtle bg-elevated px-3 py-2">
            <input
              readOnly
              value={url}
              aria-label="Share link"
              className="min-w-0 flex-1 bg-transparent text-sm text-text-secondary focus:outline-none"
              onFocus={(e) => e.currentTarget.select()}
            />
            <Button size="sm" onClick={copyLink}>
              Copy link
            </Button>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}