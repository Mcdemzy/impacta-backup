import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { useToast } from '../../components/feedback/ToastProvider'
import { homepageFeatured, siteTextDefaults } from '../../data/admin'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

export default function AdminSitePage() {
  useDocumentMeta({ title: 'Site — Impacta admin' })
  const { showToast } = useToast()

  const [aboutText, setAboutText] = useState(siteTextDefaults.aboutPage)
  const [contactText, setContactText] = useState(siteTextDefaults.contactPage)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    // TODO: wire to real API
    await new Promise((r) => setTimeout(r, 400))
    setSaving(false)
    showToast('Site settings saved')
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">Site</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Control what visitors see on the homepage and public pages.
        </p>
      </div>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-white">Featured on the homepage</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homepageFeatured.map((slot) => (
            <div
              key={slot.id}
              className="overflow-hidden rounded-card border border-border-subtle bg-surface"
            >
              <img
                src={slot.image}
                alt=""
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <div className="p-3">
                <p className="truncate text-sm font-medium text-white">{slot.title}</p>
                <p className="truncate text-xs text-text-muted">{slot.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-white">Page text</h2>
        <div className="flex flex-col gap-4 rounded-card border border-border-subtle bg-surface p-5">
          <Input
            label="About page copy"
            value={aboutText}
            onChange={(e) => setAboutText(e.target.value)}
          />
          <Input
            label="Contact page copy"
            value={contactText}
            onChange={(e) => setContactText(e.target.value)}
          />
        </div>
      </section>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving} size="md">
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </>
  )
}