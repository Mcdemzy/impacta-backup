import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../../components/ui/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useInView } from '../../hooks/useInView'
import { ArrowRight } from '../../components/ui/icons'
import { cx } from '../../utils/cx'
import { initiatives, featuredInitiative } from '../../data/initiatives'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'Youth & education', label: 'Youth & education' },
  { id: 'Culture', label: 'Culture' },
  { id: 'Innovation', label: 'Innovation' },
  { id: 'Community', label: 'Community' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

export default function InitiativesPage() {
  useDocumentMeta({
    title: 'Initiatives — Impacta',
    description:
      'Some ideas deserve more than admiration. They deserve action. Impacta Initiatives bring people, creativity, talent and innovation together.',
  })

  const [filter, setFilter] = useState<FilterId>('all')

  const filtered =
    filter === 'all'
      ? initiatives
      : initiatives.filter((i) => i.categories.includes(filter))

  return (
    <>
      <IntroSection />
      <FeaturedCard />
      <FilterRow filter={filter} onChange={setFilter} />
      <InitiativesGrid items={filtered} />
      <PartnerCTA />
    </>
  )
}

/* ─────────────────────────  INTRO  ───────────────────────── */

function IntroSection() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page pt-14 pb-10 sm:pt-20">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
        <div>
          <p className="w-fit rounded-full border border-accent/40 bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
            Initiatives
          </p>

          <h1
            className={cx(
              'font-display mt-5 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl',
              'transition-all duration-700 ease-out-expo',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            Possibilities in action.
          </h1>
        </div>

        <div
          className={cx(
            'min-w-0 max-w-md space-y-4 pt-2 text-sm leading-relaxed text-text-secondary sm:text-[16px]',
            'transition-all delay-100 duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <p className="font-semibold text-white">
            Some ideas deserve more than admiration. They deserve action.
          </p>
          <p>
            Impacta Initiatives bring together people, creativity, talent and innovation to
            explore opportunities, develop solutions and create meaningful experiences.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  FEATURED CARD  ───────────────────────── */

function FeaturedCard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const f = featuredInitiative
  return (
    <section ref={ref} className="container-page pb-10">
      <div
        className={cx(
          'relative overflow-hidden rounded-card border border-border-subtle',
          'transition-all duration-700 ease-out-expo',
          inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        )}
      >
        <img
          src={f.image}
          alt="Young women collaborating around a table"
          loading="lazy"
          className="h-[420px] w-full object-cover sm:h-[480px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <div className="flex flex-wrap gap-2">
            <span className="w-fit rounded-full border border-success/60 bg-success/10 px-3 py-1 text-xs font-medium text-success">
              {f.eligibility}
            </span>
            <span className="w-fit rounded-full border border-accent/40 bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
              {f.tag}
            </span>
          </div>

          <h2 className="font-display mt-4 text-2xl font-bold text-white sm:text-4xl">
            {f.name} · {f.cohort}
          </h2>

          <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-[16px]">{f.blurb}</p>

          <div className="mt-5">
            <ButtonLink href={`/initiatives/${f.slug}`} size="lg" trailingArrow>
              Explore {f.name}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  FILTERS  ───────────────────────── */

function FilterRow({
  filter,
  onChange,
}: {
  filter: FilterId
  onChange: (f: FilterId) => void
}) {
  return (
    <section className="container-page pb-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
          All initiatives
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onChange(f.id)}
              aria-pressed={active}
              className={cx(
                'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
                active
                  ? 'border-white bg-white text-black'
                  : 'border-border-strong text-text-secondary hover:border-white hover:text-white'
              )}
            >
              {f.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}

/* ─────────────────────────  GRID  ───────────────────────── */

function InitiativesGrid({
  items,
}: {
  items: typeof initiatives
}) {
  return (
    <section className="container-page pb-12">
      {items.length === 0 ? (
        <div className="rounded-card border border-border-subtle bg-surface p-10 text-center">
          <p className="text-sm text-text-muted">No initiatives match that filter yet.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <InitiaveCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}

function InitiaveCard({ item }: { item: (typeof initiatives)[number] }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Link
      ref={ref as unknown as React.Ref<HTMLAnchorElement>}
      to={`/initiatives/${item.slug}`}
      className={cx(
        'group flex h-full flex-col overflow-hidden rounded-card border border-border-subtle bg-surface transition-all duration-500 ease-out-expo',
        'hover:-translate-y-0.5 hover:border-border-strong',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={item.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          {item.categories.map((cat, idx) => (
            <span
              key={cat}
              className={cx(
                'rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm',
                idx === 0
                  ? 'border-accent bg-black/40 text-accent'
                  : 'border-border-strong bg-black/40 text-text-secondary'
              )}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
          {item.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-accent">
          Explore initiative
          <ArrowRight
            size={14}
            className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  )
}

/* ─────────────────────────  PARTNER CTA  ───────────────────────── */

function PartnerCTA() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page pb-24 pt-4">
      <div
        className={cx(
          'rounded-card border border-accent/40 bg-surface p-8 sm:p-10',
          'transition-all duration-700 ease-out-expo',
          inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        )}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-lg">
            <h2 className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Have an initiative that belongs here?
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              We partner with schools, institutions, brands and communities. Tell us what
              you&rsquo;re building.
            </p>
          </div>
          <ButtonLink href="/about" size="lg" trailingArrow className="shrink-0">
            Start a conversation
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}