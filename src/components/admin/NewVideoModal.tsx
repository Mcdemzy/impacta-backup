import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useToast } from '../feedback/ToastProvider'

interface NewVideoModalProps {
  open: boolean
  onClose: () => void
}

export function NewVideoModal({ open, onClose }: NewVideoModalProps) {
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
    <NewVideoForm
      onClose={onClose}
      trapRef={trapRef as unknown as React.RefObject<HTMLFormElement>}
    />
  )
}

function NewVideoForm({
  onClose,
  trapRef,
}: {
  onClose: () => void
  trapRef: React.RefObject<HTMLFormElement>
}) {
  const { showToast } = useToast()
  const [title, setTitle] = useState('')
  const [programme, setProgramme] = useState('')
  const [duration, setDuration] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !programme.trim()) {
      setError('Title and programme are required.')
      return
    }
    // TODO: wire to real API
    showToast(`"${title}" added as a draft`)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
      onClick={onClose}
    >
      <form
        ref={trapRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-video-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-modal border border-border-subtle bg-surface p-6"
      >
        <h2 id="new-video-title" className="text-lg font-semibold text-white">
          New video
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Add a new video to Channel Vivart or Vivart Originals.
        </p>

        <div className="mt-5 flex flex-col gap-4">
          <Input
            label="Title"
            placeholder="e.g. Lagos After Dark · Ep 3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            label="Programme"
            placeholder="e.g. Lagos After Dark"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
          />
          <Input
            label="Duration"
            placeholder="e.g. 42:10"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </div>

        {error && (
          <p role="alert" className="mt-4 text-xs text-danger">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Create draft
          </Button>
        </div>
      </form>
    </div>
  )
}