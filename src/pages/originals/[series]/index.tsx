import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ButtonLink } from '../../../components/ui/Button'
import { useDocumentMeta } from '../../../hooks/useDocumentMeta'
import { useInView } from '../../../hooks/useInView'
import { ArrowRight } from '../../../components/ui/icons'
import { cx } from '../../../utils/cx'
import { crownOfIbadan } from '../../../data/series'
import {
  crownExtras,
  crownSeasons,
  moreLikeThisSeries,
} from '../../../data/originals'
import { pickImage } from '../../../data/programmes'
import NotFoundPage from '../../not-found'

export default function OriginalsSeriesDetailPage() {
  const { series: slug } = useParams()
  const series = slug === 'crown-of-ibadan' ? crownOfIbadan : null

  useDocumentMeta({
    title: series ? `${series.title} — Vivart Originals` : 'Not found — Vivart Originals',
    description: series?.synopsis,
  })

  const [activeSeason, setActiveSeason] = useState<string>(crownSeasons[0].id)
  const [activeEpisode, setActiveEpisode] = useState(crownOfIbadan.seasons[0].episodes[0].id)

  if (!series) return <NotFoundPage />

  return (
    <>
      <SeriesHero />
      <EpisodeSection
        activeSeason={activeSeason}
        onSeasonChange={setActiveSeason}
        activeEpisode={activeEpisode}
        onEpisodeChange={setActiveEpisode}
      />
      <MoreLikeThis />
    </>
  )
}

/* ─────────────────────────  HERO  ───────────────────────── */

function SeriesHero() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const series = crownOfIbadan
  const heroImg = pickImage('crown-hero')

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="" className="h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/60 to-base/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/40 to-transparent" />
      </div>

      <div className="container-page relative flex min-h-[520px] flex-col justify-end pb-14 pt-24 sm:min-h-[600px] sm:pb-20">
        <Link to="/originals" className="text-xs text-text-muted hover:text-white">
          ← Vivart Originals · Drama
        </Link>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="w-fit rounded-full border border-[#E5383F] px-3 py-1 text-xs font-medium text-[#E5383F]">
            Vivart Original
          </span>
        </div>

        <h1
          className={cx(
            'font-display mt-4 max-w-2xl text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl',
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          {series.title}
        </h1>

        <p className="mt-3 text-sm text-text-secondary">
          {series.year} · {series.ageRating} · {series.seasonsCount} seasons ·{' '}
          {series.genres.join(' · ')}
        </p>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[16px]">
          {series.synopsis}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="#" size="lg" trailingArrow>
            Play S1 E1
          </ButtonLink>
          <ButtonLink href="#" variant="secondary" size="lg">
            Watch trailer
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  EPISODES + ABOUT  ───────────────────────── */

function EpisodeSection({
  activeSeason,
  onSeasonChange,
  activeEpisode,
  onEpisodeChange,
}: {
  activeSeason: string
  onSeasonChange: (id: string) => void
  activeEpisode: string
  onEpisodeChange: (id: string) => void
}) {
  const series = crownOfIbadan
  const season = series.seasons[0]

  return (
    <div className="container-page py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        {/* Episodes column */}
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
              Episodes
            </h2>
            <div className="flex items-center gap-6">
              {crownSeasons.map((s) => {
                const isActive = activeSeason === s.id
                const isDisabled = 'disabled' in s && s.disabled
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => !isDisabled && onSeasonChange(s.id)}
                    disabled={isDisabled}
                    className={cx(
                      'relative pb-2 text-xs transition-colors',
                      isActive
                        ? 'font-semibold text-white'
                        : isDisabled
                        ? 'text-text-disabled'
                        : 'text-text-secondary hover:text-white'
                    )}
                  >
                    {s.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-px left-0 right-0 h-0.5 bg-[#E5383F]"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <ul className="mt-6 flex flex-col gap-2">
            {season.episodes.map((ep) => {
              const isActive = activeEpisode === ep.id
              return (
                <li key={ep.id}>
                  <button
                    type="button"
                    onClick={() => onEpisodeChange(ep.id)}
                    className={cx(
                      'flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors',
                      isActive
                        ? 'border-[#E5383F]/50 bg-[#E5383F]/10'
                        : 'border-border-subtle bg-surface hover:border-border-strong'
                    )}
                  >
                    <span className="w-6 text-center text-base font-medium text-text-muted">
                      {ep.number}
                    </span>

                    <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-md">
                      <img
                        src={ep.thumbnail}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 py-0.5 text-[9px] text-white">
                        {ep.duration}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-base font-semibold text-white">
                        Episode {ep.number} · {ep.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-text-muted">
                        {ep.synopsis}
                      </p>
                    </div>

                    {isActive ? (
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#E5383F] text-white">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    ) : (
                      <ArrowRight size={16} className="text-text-muted" />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            className="mt-6 flex w-full items-center justify-center gap-1.5 text-sm text-text-secondary hover:text-white"
          >
            Show all 8 episodes
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* About / Extras column */}
        <aside className="flex flex-col gap-8">
          <div>
            <h3 className="mb-4 text-base font-semibold text-white">About</h3>
            <div className="rounded-card border border-border-subtle bg-surface p-5">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs text-text-muted">Created by</dt>
                  <dd className="mt-1 text-sm text-white">{series.about.stars.join(', ')}</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Starring</dt>
                  <dd className="mt-1 text-sm text-white">{series.about.writtenBy}</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Genre</dt>
                  <dd className="mt-1 text-sm text-white">{series.genres.join(' · ')}</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Released</dt>
                  <dd className="mt-1 text-sm text-white">{series.about.date}</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Languages</dt>
                  <dd className="mt-1 text-sm text-white">{series.about.language}</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Rights</dt>
                  <dd className="mt-1 text-sm text-white">{series.about.rights}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Extras</h3>
            <div className="flex flex-col gap-4">
              {crownExtras.map((ex) => (
                <Link key={ex.id} to="#" className="group block">
                  <div className="relative aspect-video overflow-hidden rounded-card">
                    <img
                      src={ex.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-white">
                      {ex.duration}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">{ex.title}</p>
                  <p className="text-xs text-text-muted">{ex.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

/* ─────────────────────────  MORE LIKE THIS  ───────────────────────── */

function MoreLikeThis() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page pb-24 pt-4">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
          More like this
        </h2>
        <Link
          to="/originals/library"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {moreLikeThisSeries.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={cx(
              'group block transition-all duration-500 ease-out-expo',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-card">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded-full border border-[#E5383F] bg-black/40 px-2 py-0.5 text-[10px] font-medium text-[#E5383F] backdrop-blur-sm">
                Vivart Original
              </span>
              <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                {item.chip}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-base font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}