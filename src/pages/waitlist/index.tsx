import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Checkbox } from '../../components/ui/Checkbox'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { waitlistInterests } from '../../data/waitlist-options'
import { ROUTES } from '../../constants/routes'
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
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      nextErrors.email = 'Enter a valid email address.'
    if (!form.consent) nextErrors.consent = 'Please confirm to continue.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    // TODO: wire to services/waitlist.submit(form) when API is available
    await new Promise((r) => setTimeout(r, 500))
    setSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) return <SuccessState />

  return (
    <div className="lg:min-h-[calc(100vh-64px)]">
      <div className="grid lg:grid-cols-2">
        {/* LEFT — hero image (full height on desktop, capped on mobile) */}
        <HeroSide />

        {/* RIGHT — form */}
        <FormSide
          form={form}
          errors={errors}
          submitting={submitting}
          toggleInterest={toggleInterest}
          setForm={setForm}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  )
}

/* ─────────────────────────  HERO SIDE  ───────────────────────── */

function HeroSide() {
  return (
    <div className="relative h-[520px] overflow-hidden sm:h-[560px] lg:h-full">
      <img
        src="/images/heroes/waitlist-hero.png"
        alt="A performer on stage under warm golden light"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-linear-to-b from-base via-base/50 to-base/10 lg:bg-linear-to-b lg:from-base lg:via-base/30 lg:to-transparent" />

      <div className="container-page relative flex h-full flex-col justify-between py-10 sm:py-14 lg:py-16">
        <NextTiles />

        <div>
          <h1 className="font-display max-w-md text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Don&rsquo;t just watch what&rsquo;s next. Be part of it.
          </h1>
          <p className="mt-4 max-w-md text-sm text-white/70 sm:text-[16px] lg:max-w-lg">
            Impacta is an evolving ecosystem of creativity, stories, productions, initiatives
            and opportunities.
          </p>
        </div>
      </div>
    </div>
  )
}

function NextTiles() {
  // Slight per-letter tilt — same treatment as the reference
  const rotations = [-6, 2, -3, 3]
  return (
    <div className="flex gap-3" aria-hidden="true">
      {'NEXT'.split('').map((letter, i) => (
        <span
          key={i}
          style={{ transform: `rotate(${rotations[i] ?? 0}deg)` }}
          className="grid h-11 w-11 place-items-center border border-accent/70 text-[16px] font-medium text-accent sm:h-12 sm:w-12 sm:text-lg"
        >
          {letter}
        </span>
      ))}
    </div>
  )
}

/* ─────────────────────────  FORM SIDE  ───────────────────────── */

interface FormSideProps {
  form: FormState
  errors: Partial<Record<keyof FormState, string>>
  submitting: boolean
  toggleInterest: (id: string) => void
  setForm: (next: FormState) => void
  onSubmit: (e: React.FormEvent) => void
}

function FormSide({
  form,
  errors,
  submitting,
  toggleInterest,
  setForm,
  onSubmit,
}: FormSideProps) {
  return (
    <div className="flex items-center px-4 py-12 sm:px-6 lg:py-16 lg:pl-12 lg:pr-8">
      <div className="mx-auto w-full max-w-xl lg:mx-0">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Join the waitlist
        </h2>
        <p className="mt-3 text-sm text-text-secondary">
          Stay informed about developments, new content, upcoming programmes and opportunities
          to engage with the platform.
        </p>

        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5" noValidate>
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
              What interests you most?{' '}
              <span className="font-normal text-text-muted">Optional</span>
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
                        ? 'border-white bg-white text-black'
                        : 'border-border-strong text-text-secondary hover:border-white hover:text-white'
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

          <Button type="submit" size="lg" trailingArrow className="w-full" disabled={submitting}>
            {submitting ? 'Joining…' : 'Join the waitlist'}
          </Button>

          <p className="flex items-start gap-2 text-xs text-text-muted">
            <InfoIcon />
            <span>
              Joining the waitlist doesn&rsquo;t create an account.{' '}
              <Link to={ROUTES.privacy} className="underline-offset-4 hover:underline">
                Read our privacy notice.
              </Link>
            </span>
          </p>
        </form>
      </div>
    </div>
  )
}

function InfoIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  )
}

/* ─────────────────────────  SUCCESS STATE  ───────────────────────── */

function SuccessState() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-accent-muted text-accent">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <h1 className="font-display mt-6 text-3xl font-bold text-white sm:text-4xl">
        Thank you for joining us.
      </h1>
      <p className="mt-3 max-w-md text-sm text-text-secondary">
        Your interest has been recorded. Keep an eye on your inbox for updates from Impacta.
      </p>
      <Link
        to={ROUTES.home}
        className="mt-6 text-sm text-text-secondary underline-offset-4 hover:text-white hover:underline"
      >
        Back to home
      </Link>
    </section>
  )
}