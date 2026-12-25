import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useInView } from '../../hooks/useInView'
import { useToast } from '../../components/feedback/ToastProvider'
import { cx } from '../../utils/cx'
import {
  enquiryTopics,
  contactDetails,
  socialLinks,
  workWays,
  type EnquiryTopic,
} from '../../data/about'
import {
  EmailIcon,
  PhoneIcon,
  PinIcon,
  SendIcon,
  InstagramIcon,
  YouTubeIcon,
  XIcon,
  LinkedInIcon,
} from '../../components/ui/contactIcons'

export default function AboutPage() {
  useDocumentMeta({
    title: 'Contact & partnerships — Impacta',
    description:
      'Let’s create something meaningful. Reach out to Impacta about partnerships, creative collaboration, media and production.',
  })

  return (
    <>
      <ContactHero />
      <WaysToWork />
    </>
  )
}

/* ─────────────────────────  HERO  ───────────────────────── */

function ContactHero() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section ref={ref} className="container-page pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
        {/* Left — copy, contact info, socials */}
        <div
          className={cx(
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <p className="w-fit rounded-full border border-accent/40 bg-[#000000A3] px-3 py-1 text-xs font-medium text-accent">
            Contact &amp; partnerships
          </p>

          <h1 className="font-display mt-6 max-w-lg text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&rsquo;s create something meaningful.
          </h1>

          <div className="mt-6 max-w-lg space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[16px]">
            <p>
              We welcome conversations with individuals, organisations, institutions, creators
              and potential partners who share an interest in creativity, innovation, culture,
              development and meaningful collaboration.
            </p>
            <p>
              Whether you have an idea, a partnership proposal, a question or an opportunity to
              explore, we would be pleased to hear from you.
            </p>
          </div>

          {/* Contact details */}
          <ul className="mt-8 divide-y divide-border-subtle border-t border-border-subtle">
            {contactDetails.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center border border-accent/40 text-accent">
                  {item.icon === 'email' && <EmailIcon />}
                  {item.icon === 'phone' && <PhoneIcon />}
                  {item.icon === 'pin' && <PinIcon />}
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-text-muted">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-white transition-colors font-semibold hover:text-accent"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-white font-semibold">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Socials */}
          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#6E6E6E] text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                {social.id === 'instagram' && <InstagramIcon />}
                {social.id === 'youtube' && <YouTubeIcon />}
                {social.id === 'x' && <XIcon />}
                {social.id === 'linkedin' && <LinkedInIcon />}
              </a>
            ))}
          </div>
        </div>

        {/* Right — enquiry form */}
        <EnquiryForm inView={inView} />
      </div>
    </section>
  )
}

/* ─────────────────────────  ENQUIRY FORM  ───────────────────────── */

interface FormState {
  topic: EnquiryTopic
  fullName: string
  email: string
  organisation: string
  message: string
  consent: boolean
}

const initialForm: FormState = {
  topic: 'General enquiry',
  fullName: '',
  email: '',
  organisation: '',
  message: '',
  consent: false,
}

function EnquiryForm({ inView }: { inView: boolean }) {
  const { showToast } = useToast()
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!form.message.trim()) nextErrors.message = 'Please tell us a little about your enquiry.'
    if (!form.consent) nextErrors.consent = 'Please confirm to continue.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    // TODO: wire to real API
    await new Promise((r) => setTimeout(r, 500))
    setSubmitting(false)
    setForm(initialForm)
    showToast('Enquiry sent — we’ll be in touch within 3 working days')
  }

  const messageLength = form.message.length
  const MAX = 1000

  return (
    <div
      style={{ transitionDelay: '100ms' }}
      className={cx(
        'rounded-card border border-border-subtle bg-surface p-6 sm:p-8',
        'transition-all duration-700 ease-out-expo',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      )}
    >
      <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
        Send an enquiry
      </h2>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5" noValidate>
        {/* Topic pills */}
        <div>
          <p className="mb-2.5 text-xs font-semibold text-text-muted">What is it about?</p>
          <div className="flex flex-wrap gap-2">
            {enquiryTopics.map((topic) => {
              const active = form.topic === topic
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setForm({ ...form, topic })}
                  aria-pressed={active}
                  className={cx(
                    'rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
                    active
                      ? 'border-white bg-white text-base'
                      : 'border-border-strong text-text-secondary hover:border-white hover:text-white'
                  )}
                >
                  {topic}
                </button>
              )
            })}
          </div>
        </div>

        {/* Full name + Email */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="about-full-name" className="text-xs font-medium text-text-primary">
              Full name
            </label>
            <input
              id="about-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Adaeze Okafor"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              aria-invalid={Boolean(errors.fullName) || undefined}
              className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
            />
            {errors.fullName && (
              <p role="alert" className="text-xs text-danger">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="about-email" className="text-xs font-medium text-text-primary">
              Email address
            </label>
            <input
              id="about-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="adaeze@studio.ng"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email) || undefined}
              className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
            />
            {errors.email && (
              <p role="alert" className="text-xs text-danger">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Organisation */}
        <div className="flex flex-col gap-2">
          <label htmlFor="about-org" className="text-xs font-medium text-text-primary">
            Organisation <span className="text-text-muted">(optional)</span>
          </label>
          <input
            id="about-org"
            name="organisation"
            type="text"
            autoComplete="organization"
            placeholder="Company, school or institution"
            value={form.organisation}
            onChange={(e) => setForm({ ...form, organisation: e.target.value })}
            className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
          />
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label htmlFor="about-message" className="text-xs font-medium text-text-primary">
            Message
          </label>
          <textarea
            id="about-message"
            name="message"
            rows={5}
            maxLength={MAX}
            placeholder="Tell us about your idea, project or partnership..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            aria-invalid={Boolean(errors.message) || undefined}
            className="resize-none rounded-md border border-border-subtle bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
          />
          <div className="flex items-center justify-between">
            {errors.message ? (
              <p role="alert" className="text-xs text-danger">
                {errors.message}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-text-muted tabular-nums">
              {messageLength}/{MAX}
            </span>
          </div>
        </div>

        {/* Consent */}
        <div>
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary">
            <span className="relative mt-0.5 inline-flex h-4 w-4 shrink-0">
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="peer h-4 w-4 cursor-pointer appearance-none rounded-[3px] border border-border-strong bg-transparent transition-colors checked:border-accent checked:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="pointer-events-none absolute inset-0 m-auto h-3 w-3 text-white opacity-0 transition-opacity peer-checked:opacity-100"
              >
                <path
                  fill="currentColor"
                  d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7 7a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06L6.25 10.69l6.47-6.47a.75.75 0 0 1 1.06 0Z"
                />
              </svg>
            </span>
            <span>
              I agree to Impacta storing my details to respond to this enquiry.
            </span>
          </label>
          {errors.consent && (
            <p role="alert" className="mt-2 text-xs text-danger">
              {errors.consent}
            </p>
          )}
        </div>

        {/* Submit row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="text-xs text-text-muted">We reply within 3 working days.</p>
          <Button type="submit" size="md" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send enquiry'}
            {!submitting && <SendIcon size={14} />}
          </Button>
        </div>
      </form>
    </div>
  )
}

/* ─────────────────────────  WAYS TO WORK  ───────────────────────── */

function WaysToWork() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section ref={ref} className="container-page pb-24">
      <h2 className="font-display mb-6 text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
        Ways to work with us
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {workWays.map((way, i) => (
          <div
            key={way.id}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={cx(
              'rounded-card border border-border-subtle p-6',
              'transition-all duration-500 ease-out-expo',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <span className="grid h-12 w-12 place-items-center border border-accent/50 text-2xl font-medium text-accent">
              {way.short}
            </span>
            <p className="mt-5 text-lg font-semibold text-white font-display">{way.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {way.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}