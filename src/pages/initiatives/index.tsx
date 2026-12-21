import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { initiatives, featuredInitiative } from '../../data/initiatives'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { Reveal } from '../../components/ui/Reveal'
import { useToast } from '../../components/feedback/ToastProvider'
import { cx } from '../../utils/cx'

const FILTERS = [
  { id: 'all', label: 'All initiatives' },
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

  const [activeFilter, setActiveFilter] = useState<FilterId>('all')
  const { showToast } = useToast()

  const filtered =
    activeFilter === 'all'
      ? initiatives
      : initiatives.filter((i) => i.categories.includes(activeFilter))

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-12 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Initiatives</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Possibilities in action.
        </h1>
        <div className="mt-4 max-w-2xl">
          <p className="text-base font-medium text-white">
            Some ideas deserve more than admiration. They deserve action.
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            Impacta Initiatives bring together people, creativity, talent and innovation to
            explore opportunities, develop solutions and create meaningful experiences.
          </p>
        </div>
      </section>

      {/* Featured card */}
      <section className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-card border border-border-subtle">
            <img
              src={featuredInitiative.image}
              alt="Young women collaborating around a table"
              loading="lazy"
              className="h-[420px] w-full object-cover sm:h-[480px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <div className="flex flex-wrap gap-2">
                <Badge variant="accent">{featuredInitiative.eligibility}</Badge>
                <Badge variant="muted">Featured</Badge>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                {featuredInitiative.name} · {featuredInitiative.cohort}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/80">
                {featuredInitiative.blurb}
              </p>
              <button
                type="button"
                onClick={() => showToast('Initiative detail pages coming soon')}
                className="mt-4 inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Explore {featuredInitiative.name} →
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Filters */}
      <section className="container-page mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">All initiatives</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const count =
              filter.id === 'all'
                ? initiatives.length
                : initiatives.filter((i) => i.categories.includes(filter.id)).length
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
                className={cx(
                  'rounded-full border px-4 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'border-accent bg-accent-muted text-accent'
                    : 'border-border-strong text-text-secondary hover:border-accent hover:text-white'
                )}
              >
                {filter.label} ({count})
              </button>
            )
          })}
        </div>
      </section>

      {/* Grid */}
      <section className="container-page mt-8 pb-16">
        {filtered.length === 0 ? (
          <div className="rounded-card border border-border-subtle bg-surface p-10 text-center">
            <p className="text-sm text-text-muted">No initiatives match that filter yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((initiative) => (
              <Reveal key={initiative.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-border-subtle bg-surface transition-all duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong">
                  <div className="relative aspect-[4/3] overflow-hidden bg-elevated">
                    <img
                      src={initiative.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {initiative.categories.map((cat) => (
                        <Badge key={cat} variant="muted">
                          {cat}
                        </Badge>
                      ))}
                      {initiative.featured && <Badge variant="accent">Featured</Badge>}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-white">{initiative.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-text-secondary">
                      {initiative.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => showToast('Initiative detail pages coming soon')}
                      className="mt-4 inline-flex items-center self-start text-sm text-accent transition-colors hover:text-accent-hover"
                    >
                      Explore initiative →
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Partner CTA */}
      <section className="container-page pb-20">
        <div className="rounded-card border border-border-subtle bg-surface p-8 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Have an initiative that belongs here?
              </h2>
              <p className="mt-1 max-w-xl text-sm text-text-secondary">
                We partner with schools, institutions, brands and communities. Tell us what
                you&rsquo;re building.
              </p>
            </div>
            <Link
              to="#"
              onClick={(e) => {
                e.preventDefault()
                showToast('Contact form coming soon')
              }}
              className="inline-flex h-11 shrink-0 items-center rounded-lg bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Start a conversation →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}