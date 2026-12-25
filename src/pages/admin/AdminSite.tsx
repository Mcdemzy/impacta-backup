import { useState } from 'react'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { Button } from '../../components/ui/Button'
import { GradientThumb } from '../../components/admin/GradientThumb'
import { useToast } from '../../components/feedback/ToastProvider'
import { homepageSlots, pageTextSections, pageTextFields } from '../../data/admin'
import { cx } from '../../utils/cx'

export default function AdminSitePage() {
  useDocumentMeta({ title: 'Site — Impacta admin' })
  const { showToast } = useToast()

  const [activePage, setActivePage] = useState<string>('home')
  const fields = pageTextFields[activePage] ?? []
  const [draft, setDraft] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      fields.map((f) => [f.label, f.value])
    )
  )

  const switchPage = (id: string) => {
    setActivePage(id)
    const next = pageTextFields[id] ?? []
    setDraft(Object.fromEntries(next.map((f) => [f.label, f.value])))
  }

  const handleSave = () => {
    showToast('Saved as draft')
  }
  const handlePublish = () => {
    showToast('Changes published')
  }

  return (
    <div className="mx-auto max-w-7xl">

      {/* Featured slots */}
      <section className="rounded-card border border-border-subtle bg-surface p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-white">Featured on the homepage</h2>
          <p className="hidden text-xs text-text-muted sm:block">
            Pick from published content — no re-uploading.
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {homepageSlots.map((slot) => (
            <div
              key={slot.id}
              className="overflow-hidden rounded-card border border-border-subtle bg-base p-3"
            >
              <GradientThumb gradient={slot.gradient} className="aspect-video w-full rounded-md" />
              <p className="mt-3 text-xs text-accent">{slot.slot}</p>
              <p className="mt-0.5 text-sm font-semibold text-white">{slot.title}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[11px] text-text-muted">From published</span>
                <button
                  type="button"
                  onClick={() => showToast(`Change ${slot.slot} — picker coming soon`)}
                  className="text-xs text-text-secondary transition-colors hover:text-white"
                >
                  Change
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Page text editor */}
      <section className="mt-6 rounded-card border border-border-subtle bg-surface p-5">
        <h2 className="mb-4 text-base font-semibold text-white">Page text</h2>

        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          {/* Page selector */}
          <nav aria-label="Page selector">
            <ul className="flex flex-col gap-1">
              {pageTextSections.map((s) => {
                const active = activePage === s.id
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => switchPage(s.id)}
                      className={cx(
                        'flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors',
                        active
                          ? 'bg-elevated font-medium text-white'
                          : 'text-text-secondary hover:bg-elevated hover:text-white'
                      )}
                    >
                      {s.label}
                      {active && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Fields */}
          <div className="min-w-0">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handlePublish()
              }}
              className="flex flex-col gap-5"
            >
              {fields.map((f) => (
                <div key={f.label} className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-primary">{f.label}</label>
                  {f.multiline ? (
                    <textarea
                      rows={3}
                      value={draft[f.label] ?? ''}
                      onChange={(e) => setDraft({ ...draft, [f.label]: e.target.value })}
                      className="resize-none rounded-md border border-border-subtle bg-transparent px-3 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={draft[f.label] ?? ''}
                      onChange={(e) => setDraft({ ...draft, [f.label]: e.target.value })}
                      className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white focus:border-accent focus:outline-none"
                    />
                  )}
                </div>
              ))}

              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                <p className="text-xs text-text-muted">
                  Last published 2 Dec 2026 by Ada Okoro
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="text-sm text-white hover:text-accent"
                  >
                    Save draft
                  </button>
                  <Button type="submit" size="md">
                    Publish changes
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}