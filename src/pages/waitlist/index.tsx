// pages/waitlist/index.tsx
import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Checkbox } from '../../components/ui/Checkbox'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { waitlistInterests } from '../../data/waitlist-options'
import { cx } from '../../utils/cx'

interface FormState {
  fullName: string
  email: string
  interests: string[]
  consent: boolean
}

const initialState: FormState = {
  fullName: '',
  email: '',
  interests: [],
  consent: false,
}

export default function WaitlistPage() {
  useDocumentMeta({
    title: 'Join the waitlist — Impacta',
    description:
      "Don't just watch what's next. Be part of it. Join the Impacta waitlist.",
  })

  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const toggleInterest = (id: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((x) => x !== id)
        : [...prev.interests, id],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!form.consent) nextErrors.consent = 'Please confirm to continue.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 500))
    setSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-accent-muted text-accent">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
          Thank you for joining us.
        </h1>
        <p className="mt-3 max-w-md text-sm text-text-secondary">
          Your interest has been recorded. Keep an eye on your inbox for updates from
          Impacta.
        </p>
        <a
          href="/"
          className="mt-6 text-sm text-text-secondary underline-offset-4 hover:text-white hover:underline"
        >
          Back to home
        </a>
      </section>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
          <img
            src="/images/heroes/waitlist-hero.webp"
            alt="A performer on stage under warm golden light"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base via-base/40 to-transparent" />
          <div className="container-page relative flex h-full flex-col justify-end pb-12">
            <NextTiles />
            <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Don&rsquo;t just watch what&rsquo;s next. Be part of it.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-text-secondary">
              Impacta is an evolving ecosystem of creativity, stories, productions,
              initiatives and opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="container-page py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-semibold text-white">Join the waitlist</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Stay informed about developments, new content, upcoming programmes and
            opportunities to engage with the platform.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6" noValidate>
            <Input
              label="Full name"
              placeholder="Adaeze Okafor"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              error={errors.fullName}
              autoComplete="name"
            />
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
              hint="We'll only use this to send Impacta updates."
              autoComplete="email"
            />

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-text-secondary">
                What interests you most? <span className="text-text-muted">Optional</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {waitlistInterests.map((interest) => {
                  const selected = form.interests.includes(interest.id)
                  return (
                    <button
                      type="button"
                      key={interest.id}
                      onClick={() => toggleInterest(interest.id)}
                      aria-pressed={selected}
                      className={cx(
                        'rounded-full border px-4 py-2 text-sm transition-colors',
                        selected
                          ? 'border-accent bg-accent-muted text-accent'
                          : 'border-border-strong text-text-secondary hover:border-accent hover:text-white'
                      )}
                    >
                      {interest.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div>
              <Checkbox
                label="I agree to receive relevant updates from Impacta and understand that I can withdraw my consent at any time."
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              />
              {errors.consent && (
                <p role="alert" className="mt-2 text-xs text-danger">
                  {errors.consent}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? 'Joining…' : 'Join the waitlist'}
            </Button>

            <p className="text-xs text-text-muted">
              Joining the waitlist doesn&rsquo;t create an account.{' '}
              <a href="/privacy" className="underline-offset-4 hover:underline">
                Read our privacy notice.
              </a>
            </p>
          </form>
        </div>
      </section>
    </>
  )
}

function NextTiles() {
  return (
    <div className="flex gap-2" aria-hidden="true">
      {'NEXT'.split('').map((letter, i) => (
        <span
          key={i}
          className="grid h-12 w-12 place-items-center rounded-lg border border-accent/50 bg-accent-muted text-base font-bold text-accent sm:h-14 sm:w-14 sm:text-lg"
        >
          {letter}
        </span>
      ))}
    </div>
  )
}