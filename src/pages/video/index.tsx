import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { VideoPlayer } from '../../components/common/VideoPlayer'
import { ShareModal } from '../../components/common/ShareModal'
import { ChaptersDrawer } from '../../components/common/ChaptersDrawer'
import { findProgramme } from '../../data/programmes'
import { crownOfIbadan } from '../../data/series'
import { slugify } from '../../utils/slugify'
import { ROUTES } from '../../constants/routes'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import NotFoundPage from '../../pages/not-found'
import type { Chapter, Episode, Programme, ProgrammeEpisode, Series } from '../../types/content'

type FoundContent =
  | { kind: 'programme'; programme: Programme; episode: ProgrammeEpisode; allEpisodes: ProgrammeEpisode[] }
  | { kind: 'series'; series: Series; episode: Episode; allEpisodes: Episode[] }

function findContent(programmeSlug: string, episodeSlug: string): FoundContent | null {
  const programme = findProgramme(programmeSlug)
  if (programme) {
    const episode = programme.episodes.find((e) => slugify(e.title) === episodeSlug)
    if (episode) {
      return { kind: 'programme', programme, episode, allEpisodes: programme.episodes }
    }
  }

  // Fallback: series episodes (flatten all seasons)
  if (crownOfIbadan.slug === programmeSlug) {
    const allEpisodes = crownOfIbadan.seasons.flatMap((s) => s.episodes)
    const episode = allEpisodes.find((e) => slugify(e.title) === episodeSlug)
    if (episode) {
      return { kind: 'series', series: crownOfIbadan, episode, allEpisodes }
    }
  }

  return null
}

export default function VideoPage() {
  const { programme: programmeSlug = '', ep: episodeSlug = '' } = useParams()

  const [shareOpen, setShareOpen] = useState(false)
  const [chaptersOpen, setChaptersOpen] = useState(false)
  const [activeChapterId, setActiveChapterId] = useState<string | undefined>()

  const found = findContent(programmeSlug, episodeSlug)

  useDocumentMeta({
    title: found ? `${found.episode.title} — Impacta` : 'Not found — Impacta',
    description: found?.episode.synopsis,
  })

  if (!found) {
    return <NotFoundPage />
  }

  const isProgramme = found.kind === 'programme'
  const programmeTitle = isProgramme ? found.programme.title : found.series.title
  const breadcrumbParent = isProgramme ? 'Channel Vivart' : 'Vivart Originals'
  const breadcrumbParentHref = isProgramme ? ROUTES.channelVivart : ROUTES.originals
  const ageRating = isProgramme ? found.programme.ageRating : found.series.ageRating
  const genres = isProgramme ? found.programme.genres : found.series.genres
  const chapters: Chapter[] = isProgramme ? found.episode.chapters : []
  const about = isProgramme
    ? found.programme.about
    : {
        director: found.series.about.producedBy,
        producer: found.series.about.producedBy,
        rights: found.series.about.rights,
      }

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : `https://impacta.ng${ROUTES.video(programmeSlug, episodeSlug)}`

  const currentIndex = found.allEpisodes.findIndex((e) => e.id === found.episode.id)
  const nextEpisode = found.allEpisodes[currentIndex + 1]

  const moreFromLabel = isProgramme ? 'More from this programme' : 'More from this series'

  return (
    <>
      <div className="container-page py-6">
        <nav aria-label="Breadcrumb" className="text-xs text-text-muted">
          <Link to={breadcrumbParentHref} className="hover:text-white">
            ← {breadcrumbParent}
          </Link>
          <span className="mx-2">›</span>
          <span>{programmeTitle}</span>
          <span className="mx-2">›</span>
          <span className="text-text-secondary">Episode {found.episode.number}</span>
        </nav>

        <div className="mt-4">
          <VideoPlayer
            poster={found.episode.thumbnail}
            title={found.episode.title}
            onOpenChapters={chapters.length > 0 ? () => setChaptersOpen(true) : undefined}
          />
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{breadcrumbParent}</Badge>
            {genres.map((g) => (
              <Badge key={g} variant="muted">
                {g}
              </Badge>
            ))}
            <Badge variant="outline">{ageRating}</Badge>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {programmeTitle} · Episode {found.episode.number}: {found.episode.title}
          </h1>

          <p className="mt-2 text-sm text-text-muted">
            Published 2 Dec 2026 · {found.episode.duration} · Programme: {programmeTitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button onClick={() => setShareOpen(true)} variant="secondary" size="sm">
              Share
            </Button>
            {nextEpisode && (
              <Link
                to={ROUTES.video(programmeSlug, slugify(nextEpisode.title))}
                className="text-sm text-text-secondary hover:text-white"
              >
                Next episode →
              </Link>
            )}
          </div>

          <p className="mt-6 max-w-3xl text-base text-text-secondary">
            {found.episode.synopsis}
          </p>

          <dl className="mt-8 grid gap-6 border-t border-border-subtle pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-wider text-text-muted">Director</dt>
              <dd className="mt-1 text-sm text-text-primary">{about.director}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-text-muted">Producer</dt>
              <dd className="mt-1 text-sm text-text-primary">{about.producer}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-text-muted">Rights</dt>
              <dd className="mt-1 text-sm text-text-primary">{about.rights}</dd>
            </div>
          </dl>

          <section className="mt-12">
            <h2 className="mb-4 text-xl font-semibold text-white">{moreFromLabel}</h2>
            <ul className="flex flex-col gap-2">
              {found.allEpisodes.map((ep) => {
                const isCurrent = ep.id === found.episode.id
                return (
                  <li key={ep.id}>
                    <Link
                      to={ROUTES.video(programmeSlug, slugify(ep.title))}
                      className={`flex items-center gap-4 rounded-xl border p-3 transition-colors ${
                        isCurrent
                          ? 'border-accent/40 bg-accent-muted'
                          : 'border-border-subtle hover:border-border-strong hover:bg-elevated'
                      }`}
                    >
                      <span className="w-6 text-center text-sm text-text-muted">{ep.number}</span>
                      <span className="text-sm font-medium text-white">
                        Episode {ep.number} · {ep.title}
                      </span>
                      <span className="ml-auto text-xs text-text-muted">{ep.duration}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>
      </div>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        url={shareUrl}
        title={`${programmeTitle} · Episode ${found.episode.number}: ${found.episode.title}`}
      />

      <ChaptersDrawer
        open={chaptersOpen}
        onClose={() => setChaptersOpen(false)}
        chapters={chapters}
        activeChapterId={activeChapterId}
        onSelect={(chapter) => {
          setActiveChapterId(chapter.id)
          setChaptersOpen(false)
        }}
      />
    </>
  )
}