import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../../components/ui/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useInView } from '../../hooks/useInView'
import { useDelayedFlag } from '../../hooks/useDelayedFlag'
import { SkeletonCard } from '../../components/feedback/SkeletonCard'
import { ArrowRight } from '../../components/ui/icons'
import { cx } from '../../utils/cx'
import {
  storyCategories,
  featuredStory,
  newAndNoteworthy,
  articlesAndEditorials,
  type StoryCategory,
} from '../../data/stories'
import type { Story } from '../../data/stories'

export default function StoriesLibraryPage() {
  useDocumentMeta({
    title: 'Stories — Impacta',
    description:
      'Stories entertain, challenge, preserve memories, expand perspectives and help us understand one another.',
  })

  const [filter, setFilter] = useState<StoryCategory>('All')
  const loading = useDelayedFlag(450)

  const filtered = newAndNoteworthy.filter(
    (s) => filter === 'All' || s.category === filter
  )

  return (
    <>
      <IntroSplit />
      <FeaturedFolktale />
      <Filters filter={filter} onChange={setFilter} />
      <NewAndNoteworthy stories={filtered} loading={loading} />
      <ArticlesSection />
    </>
  )
}

/* ─────────────────────────  INTRO SPLIT  ───────────────────────── */

function IntroSplit() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page pt-14 pb-10 sm:pt-20">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
        <h1
          className={cx(
            'font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl',
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          Open a story. Enter another world.
        </h1>

        <div
          className={cx(
            'min-w-0 max-w-md space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[16px]',
            'transition-all delay-100 duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <p>
            Stories entertain, challenge, preserve memories, expand perspectives and help us
            understand one another.
          </p>
          <p>
            Some stories make us think. Some make us feel. Some stay with us long after the
            final page.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  FEATURED FOLKTALE  ───────────────────────── */

function FeaturedFolktale() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const f = featuredStory

  return (
    <section ref={ref} className="container-page pb-12">
      <div
        className={cx(
          'rounded-card border border-border-subtle bg-surface p-5 sm:p-8',
          'transition-all duration-700 ease-out-expo',
          inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        )}
      >
        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <div className="relative aspect-[3/4] overflow-hidden rounded-card">
            <img
              src={f.cover}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <span className="w-fit rounded-full border border-accent/40 bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
              Featured · Folktale
            </span>

            <h2 className="font-display mt-4 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              {f.title}
            </h2>

            <p className="mt-2 text-sm text-text-muted">
              by {f.author} · {f.meta}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[16px]">
              {f.excerpt}
            </p>

            {/* Chapter preview rows */}
            <ul className="mt-6 flex flex-col divide-y divide-border-subtle border-b border-border-subtle">
              {f.chapters.slice(0, 3).map((ch) => (
                <li key={ch.number}>
                  <Link
                    to={`/stories/${f.slug}/${ch.number}`}
                    className="group flex items-center gap-4 py-3 transition-colors hover:bg-elevated/40"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border-strong text-xs font-medium text-text-secondary">
                      {ch.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white">
                        Chapter {ch.number}: {ch.title}
                      </p>
                      <p className="text-xs text-text-muted">{ch.readTime}</p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="shrink-0 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-white"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <ButtonLink href={f.href} size="md" trailingArrow>
                Start reading
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  FILTERS  ───────────────────────── */

function Filters({
  filter,
  onChange,
}: {
  filter: StoryCategory
  onChange: (f: StoryCategory) => void
}) {
  return (
    <section className="container-page pb-6">
      <div className="flex flex-wrap gap-2">
        {storyCategories.map((cat) => {
          const active = filter === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChange(cat)}
              aria-pressed={active}
              className={cx(
                'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
                active
                  ? 'border-white bg-white text-black'
                  : 'border-border-strong text-text-secondary hover:border-white hover:text-white'
              )}
            >
              {cat}
            </button>
          )
        })}
      </div>
    </section>
  )
}

/* ─────────────────────────  NEW AND NOTEWORTHY  ───────────────────────── */

function NewAndNoteworthy({
  stories,
  loading,
}: {
  stories: Story[]
  loading: boolean
}) {
  return (
    <section className="container-page py-8">
      <h2 className="font-display mb-6 text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
        New and noteworthy
      </h2>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <SkeletonCard key={i} variant="portrait" />
          ))}
        </div>
      ) : stories.length === 0 ? (
        <div className="rounded-card border border-border-subtle bg-surface p-10 text-center text-sm text-text-muted">
          Nothing in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {stories.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      )}
    </section>
  )
}

function StoryCard({ story }: { story: Story }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Link
      ref={ref as unknown as React.Ref<HTMLAnchorElement>}
      to={story.href}
      className={cx(
        'group block transition-all duration-500 ease-out-expo',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      )}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-card">
        <img
          src={story.cover}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-3">
        <p className="text-sm font-semibold leading-tight text-white group-hover:text-accent">
          {story.title}
        </p>
        <p className="mt-1 text-xs text-text-secondary">{story.author}</p>
        <p className="mt-0.5 text-xs text-text-muted">{story.meta}</p>
      </div>
    </Link>
  )
}

/* ─────────────────────────  ARTICLES & EDITORIALS  ───────────────────────── */

function ArticlesSection() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            Articles &amp; editorials
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Standalone pieces from across the ecosystem
          </p>
        </div>
        <Link
          to="#"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <ul className="divide-y divide-border-subtle border-y border-border-subtle">
        {articlesAndEditorials.map((a, i) => (
          <li
            key={a.id}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={cx(
              'transition-all duration-500 ease-out-expo',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <Link
              to={a.href}
              className="group flex items-center gap-4 py-5 transition-colors hover:bg-elevated/30"
            >
              <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-md sm:w-40">
                <img
                  src={a.cover}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-accent">{a.meta}</p>
                <p className="mt-1 text-[16px] font-semibold text-white sm:text-lg">{a.title}</p>
                <p className="mt-1 text-xs text-text-secondary sm:text-sm">{a.excerpt}</p>
              </div>
              <ArrowRight
                size={16}
                className="hidden shrink-0 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-white sm:block"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}