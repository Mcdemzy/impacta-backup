import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button, ButtonLink } from '../../components/ui/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useInView } from '../../hooks/useInView'
import { useToast } from '../../components/feedback/ToastProvider'
import { ArrowRight } from '../../components/ui/icons'
import { cx } from '../../utils/cx'
import { initiativeDetails } from '../../data/initiatives'
import { pickImage } from '../../data/programmes'
import NotFoundPage from '../not-found'

export default function InitiativeDetailPage() {
  const { slug = '' } = useParams()
  const detail = initiativeDetails[slug]

  useDocumentMeta({
    title: detail ? `${detail.title} — Impacta Initiatives` : 'Not found — Impacta',
    description: detail?.tagline,
  })

  if (!detail) return <NotFoundPage />

  return (
    <>
      <Hero detail={detail} />
      <OverviewSection detail={detail} />
      <HowItRuns steps={detail.steps} />
      <WatchAndSee media={detail.media} />
      <LatestUpdates updates={detail.updates} ctaTitle={detail.ctaTitle} />
    </>
  )
}

/* ─────────────────────────  HERO  ───────────────────────── */

function Hero({ detail }: { detail: NonNullable<typeof initiativeDetails[string]> }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const heroImg = pickImage(`init-hero-${detail.title}`)

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="" className="h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/70 to-base/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/40 to-transparent" />
      </div>

      <div className="container-page relative flex min-h-[540px] flex-col justify-end pb-14 pt-24 sm:min-h-[640px]">
        <Link to="/initiatives" className="text-xs text-text-muted hover:text-white">
          ← All initiatives
        </Link>

        <div className="mt-4 flex flex-wrap gap-2">
          {detail.badges.map((badge) => (
            <span
              key={badge.label}
              className={cx(
                'w-fit rounded-full border px-3 py-1 text-xs font-medium',
                badge.variant === 'success' && 'border-success/60 bg-success/10 text-success',
                badge.variant === 'accent' && 'border-accent/40 bg-accent-muted text-accent',
                badge.variant === 'muted' && 'border-border-strong bg-base/60 text-text-secondary',
                badge.variant === 'outline' && 'border-border-strong text-white'
              )}
            >
              {badge.label}
            </span>
          ))}
        </div>

        <h1
          className={cx(
            'font-display mt-4 max-w-3xl text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl',
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          {detail.title}
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[16px]">
          {detail.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="#take-part" size="lg" trailingArrow>
            Register interest
          </ButtonLink>
          <ButtonLink href="/about" variant="secondary" size="lg">
            Partner with us
          </ButtonLink>
        </div>

        {/* Meta bar */}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border-subtle bg-border-subtle sm:grid-cols-4">
          {detail.meta.map((m) => (
            <div key={m.label} className="bg-base/80 p-5 backdrop-blur-sm">
              <p className="text-xs text-text-muted">{m.label}</p>
              <p className="mt-1 text-base font-semibold text-white">{m.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  OVERVIEW  ───────────────────────── */

function OverviewSection({
  detail,
}: {
  detail: NonNullable<typeof initiativeDetails[string]>
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const o = detail.overview

  return (
    <section ref={ref} className="container-page py-16 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
        <div
          className={cx(
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Overview
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {o.heading}
          </h2>

          <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[16px]">
            {o.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="text-text-muted">{o.background}</p>
          </div>
        </div>

        <div
          style={{ transitionDelay: '100ms' }}
          className={cx(
            'rounded-card border border-border-subtle bg-surface p-6',
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <h3 className="text-[16px] font-semibold text-white">Objectives</h3>
          <ul className="mt-4 space-y-3">
            {o.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-3 text-sm text-text-secondary">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rotate-45 border border-accent"
                  aria-hidden="true"
                />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  HOW IT RUNS  ───────────────────────── */

function HowItRuns({
  steps,
}: {
  steps: NonNullable<typeof initiativeDetails[string]>['steps']
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-16">
      <h2 className="font-display mb-8 text-3xl font-semibold tracking-[-0.015em] text-white sm:text-4xl">
        How the programme runs
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <div
            key={step.number}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              'rounded-card border p-5 transition-all duration-500 ease-out-expo',
              step.highlight
                ? 'border-accent/60 bg-accent-muted'
                : 'border-border-subtle bg-surface',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cx(
                  'grid h-7 w-7 place-items-center border text-xs font-semibold',
                  step.highlight
                    ? 'border-accent text-accent'
                    : 'border-border-strong text-text-secondary'
                )}
              >
                {step.number}
              </span>
              <span className="text-xs text-text-muted">{step.when}</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-white">{step.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  WATCH & SEE  ───────────────────────── */

function WatchAndSee({
  media,
}: {
  media: NonNullable<typeof initiativeDetails[string]>['media']
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-16">
      <h2 className="font-display mb-8 text-3xl font-semibold tracking-[-0.015em] text-white sm:text-4xl">
        Watch &amp; see
      </h2>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        {/* Feature */}
        <Link
          to={media.feature.href}
          style={{ transitionDelay: '0ms' }}
          className={cx(
            'group block transition-all duration-500 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <div className="relative aspect-video overflow-hidden rounded-card">
            <img
              src={media.feature.image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-2 left-2 rounded-full border border-[#FFB347] bg-black/40 px-2.5 py-0.5 text-[10px] font-medium text-[#FFB347] backdrop-blur-sm">
              {media.feature.badge}
            </span>
            <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-white backdrop-blur-sm">
              {media.feature.duration}
            </span>
          </div>
          <p className="mt-3 text-[16px] font-semibold text-white">{media.feature.title}</p>
          <p className="text-xs text-text-muted">{media.feature.meta}</p>
        </Link>

        {/* Tiles 2×2 */}
        <div className="grid grid-cols-2 gap-4">
          {media.tiles.map((tile, i) => (
            <Link
              key={tile.id}
              to={tile.href}
              style={{ transitionDelay: `${80 + i * 60}ms` }}
              className={cx(
                'group block overflow-hidden rounded-card',
                'transition-all duration-500 ease-out-expo',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              )}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={tile.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  LATEST UPDATES + TAKE PART  ───────────────────────── */

function LatestUpdates({
  updates,
  ctaTitle,
}: {
  updates: NonNullable<typeof initiativeDetails[string]>['updates']
  ctaTitle: string
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const { showToast } = useToast()

  const [role, setRole] = useState('Participant')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const roles = ['Participant', 'Mentor', 'Partner or sponsor']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      showToast('Please enter your name and a valid email')
      return
    }
    showToast('Interest registered — we’ll be in touch')
    setName('')
    setEmail('')
  }

  return (
    <section ref={ref} id="take-part" className="container-page py-16 pb-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
        {/* Latest updates */}
        <div
          className={cx(
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <h2 className="font-display mb-6 text-3xl font-semibold tracking-[-0.015em] text-white sm:text-4xl">
            Latest updates
          </h2>

          <ul className="divide-y divide-border-subtle border-y border-border-subtle">
            {updates.map((u) => (
              <li key={u.title}>
                <Link
                  to={u.href}
                  className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-elevated/30"
                >
                  <div>
                    <p className="text-xs text-text-muted">{u.date}</p>
                    <p className="mt-1 text-[16px] font-semibold text-white group-hover:text-accent">
                      {u.title}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-white"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Take part form */}
        <div
          style={{ transitionDelay: '100ms' }}
          className={cx(
            'rounded-card border border-accent/40 bg-surface p-6',
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            {ctaTitle}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Tell us how you&rsquo;d like to be involved and we&rsquo;ll be in touch.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4" noValidate>
            <fieldset>
              <legend className="mb-2 text-xs font-medium text-text-muted">
                I want to join as
              </legend>
              <div className="flex flex-col gap-2">
                {roles.map((r) => (
                  <label
                    key={r}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-text-secondary"
                  >
                    <span className="relative inline-flex h-4 w-4 shrink-0">
                      <input
                        type="radio"
                        name="role"
                        checked={role === r}
                        onChange={() => setRole(r)}
                        className="peer h-4 w-4 cursor-pointer appearance-none rounded-full border border-border-strong bg-transparent transition-colors checked:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      />
                      <span className="pointer-events-none absolute inset-1 rounded-full bg-accent opacity-0 transition-opacity peer-checked:opacity-100" />
                    </span>
                    <span className={role === r ? 'text-white' : ''}>{r}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-2">
              <label htmlFor="init-name" className="text-xs font-medium text-text-primary">
                Full name
              </label>
              <input
                id="init-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="init-email" className="text-xs font-medium text-text-primary">
                Email address
              </label>
              <input
                id="init-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
              />
            </div>

            <Button type="submit" size="md" trailingArrow className="mt-2 w-full">
              Register interest
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}