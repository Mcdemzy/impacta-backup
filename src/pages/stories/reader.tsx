import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useToast } from '../../components/feedback/ToastProvider'
import { ArrowRight } from '../../components/ui/icons'
import { cx } from '../../utils/cx'
import { findStory, type StoryChapter } from '../../data/stories'
import { pickImage } from '../../data/programmes'
import NotFoundPage from '../not-found'

export default function StoryReaderPage() {
  const { slug = '', chapter = '1' } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const story = findStory(slug)
  const chapters = story?.chapters ?? []

  // Fall back to a stub if the story exists but has no full chapter data
  const chapterNum = Math.max(1, parseInt(chapter, 10) || 1)
  const chapterData: StoryChapter | undefined = chapters.find((c) => c.number === chapterNum)

  const [chaptersOpen, setChaptersOpen] = useState(false)
  const [textSize, setTextSize] = useState<'sm' | 'md' | 'lg'>('md')

  useEffect(() => {
    // Scroll to top on chapter change
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [chapterNum])

  useDocumentMeta({
    title: story ? `${story.title} · Chapter ${chapterNum} — Impacta` : 'Not found — Impacta',
    description: story?.excerpt,
  })

  if (!story) return <NotFoundPage />

  const total = chapters.length || 1
  const progress = Math.round((chapterNum / total) * 100)
  const prev = chapters.find((c) => c.number === chapterNum - 1)
  const next = chapters.find((c) => c.number === chapterNum + 1)

  const sizes = {
    sm: 'text-base sm:text-lg leading-[1.7]',
    md: 'text-lg sm:text-xl leading-[1.75]',
    lg: 'text-xl sm:text-2xl leading-[1.7]',
  } as const

  const cycleTextSize = () => {
    setTextSize((s) => (s === 'sm' ? 'md' : s === 'md' ? 'lg' : 'sm'))
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      showToast('Link copied to clipboard')
    } catch {
      showToast('Could not copy link')
    }
  }

  return (
    <>
      {/* Top bar */}
      <ReaderTopBar
        storyTitle={story.title}
        chapterNumber={chapterNum}
        totalChapters={total}
        progress={progress}
        onBack={() => navigate('/stories')}
        onToggleChapters={() => setChaptersOpen((o) => !o)}
        onCycleTextSize={cycleTextSize}
        onShare={handleShare}
      />

      {/* Main */}
      <div className="container-page relative pb-32 lg:pb-16">
        <div className="grid lg:grid-cols-[240px_1fr] lg:gap-12">
          {/* Left rail — desktop only */}
          <aside className="hidden lg:block">
            <ChapterList
              story={story}
              chapters={chapters}
              currentChapter={chapterNum}
            />
          </aside>

          {/* Reader column */}
          <article className="mx-auto w-full max-w-2xl pt-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Chapter {chapterNum}
            </p>

            <h1 className="font-editorial mt-3 text-4xl font-normal leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {chapterData?.title ?? `Chapter ${chapterNum}`}
            </h1>

            <p className="mt-4 text-sm text-text-muted">
              by {story.author} · {chapterData?.readTime ?? '9 min read'}
            </p>

            <div className="mt-6 h-px w-12 bg-accent" />

            {/* Quote */}
            {chapterData?.quote && (
              <blockquote className="font-editorial mt-10 text-2xl italic leading-[1.35] text-text-secondary sm:text-3xl">
                {chapterData.quote}
              </blockquote>
            )}

            {/* Body */}
            <div className={cx('font-serif mt-10 space-y-6 text-white/90', sizes[textSize])}>
              {(chapterData?.paragraphs ?? []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Prev / Next cards */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              {prev ? (
                <Link
                  to={`/stories/${story.slug}/${prev.number}`}
                  className="group flex flex-col gap-1 rounded-card border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <span className="flex items-center gap-2 text-xs text-text-muted">
                    ← Previous
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Chapter {prev.number} · {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next && (
                <Link
                  to={`/stories/${story.slug}/${next.number}`}
                  className="group flex flex-col gap-1 rounded-card border border-accent/40 bg-accent-muted p-5 text-right transition-colors hover:border-accent"
                >
                  <span className="flex items-center justify-end gap-2 text-xs text-accent">
                    Next <ArrowRight size={12} />
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Chapter {next.number} · {next.title}
                  </span>
                </Link>
              )}
            </div>

            {/* Cross promo */}
            <div className="mt-8">
              <Link
                to="/channel-vivart/firelight/firelight"
                className="group flex items-center gap-4 rounded-card border border-border-subtle bg-surface p-4 transition-colors hover:border-border-strong"
              >
                <div className="relative aspect-video w-20 shrink-0 overflow-hidden rounded-md">
                  <img
                    src={pickImage('story-promo-firelight')}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-accent">Now on Vivart Originals</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Watch &ldquo;Firelight&rdquo;, the documentary
                  </p>
                </div>
                <ArrowRight size={16} className="shrink-0 text-text-muted transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </div>
      </div>

      {/* Mobile chapter drawer */}
      {chaptersOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/60 lg:hidden"
          onClick={() => setChaptersOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col border-l border-border-subtle bg-surface"
          >
            <header className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
              <h2 className="text-base font-semibold text-white">Chapters</h2>
              <button
                onClick={() => setChaptersOpen(false)}
                aria-label="Close chapters"
                className="rounded-lg p-2 text-text-secondary hover:bg-elevated hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </header>
            <div className="flex-1 overflow-y-auto p-4">
              <ChapterList
                story={story}
                chapters={chapters}
                currentChapter={chapterNum}
                onSelect={() => setChaptersOpen(false)}
              />
            </div>
          </aside>
        </div>
      )}

      {/* Bottom dock — mobile only */}
      <MobileDock
        storySlug={story.slug}
        chapterNumber={chapterNum}
        totalChapters={total}
        progress={progress}
        prevNumber={prev?.number}
        nextNumber={next?.number}
      />
    </>
  )
}

/* ─────────────────────────  TOP BAR  ───────────────────────── */

function ReaderTopBar({
  storyTitle,
  chapterNumber,
  totalChapters,
  progress,
  onBack,
  onToggleChapters,
  onCycleTextSize,
  onShare,
}: {
  storyTitle: string
  chapterNumber: number
  totalChapters: number
  progress: number
  onBack: () => void
  onToggleChapters: () => void
  onCycleTextSize: () => void
  onShare: () => void
}) {
  return (
    <div className="sticky top-0 z-30 bg-base/95 backdrop-blur-md">
      <div className="container-page flex h-16 items-center gap-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Stories"
          className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{storyTitle}</p>
          <p className="text-xs text-text-muted">
            Chapter {chapterNumber} of {totalChapters}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onCycleTextSize}
            aria-label="Change text size"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7V4h16v3M9 20h6M12 4v16" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onToggleChapters}
            aria-label="Open chapters"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onShare}
            aria-label="Share"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
            </svg>
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 w-full bg-border-subtle">
        <div
          className="h-full bg-accent transition-all duration-500 ease-out-expo"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

/* ─────────────────────────  CHAPTER LIST  ───────────────────────── */

function ChapterList({
  story,
  chapters,
  currentChapter,
  onSelect,
}: {
  story: { slug: string; title: string }
  chapters: StoryChapter[]
  currentChapter: number
  onSelect?: () => void
}) {
  return (
    <div className="sticky top-24 pt-10">
      <p className="mb-4 text-xs font-medium uppercase tracking-wider text-text-muted">
        Chapters
      </p>
      <ul className="flex flex-col gap-1">
        {chapters.map((ch) => {
          const active = ch.number === currentChapter
          return (
            <li key={ch.number}>
              <Link
                to={`/stories/${story.slug}/${ch.number}`}
                onClick={onSelect}
                className={cx(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                  active
                    ? 'bg-accent-muted font-medium text-accent'
                    : 'text-text-secondary hover:bg-elevated hover:text-white'
                )}
              >
                <span className="w-6 shrink-0 text-xs tabular-nums">
                  {String(ch.number).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 truncate">{ch.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ─────────────────────────  MOBILE DOCK  ───────────────────────── */

function MobileDock({
  storySlug,
  chapterNumber,
  totalChapters,
  progress,
  prevNumber,
  nextNumber,
}: {
  storySlug: string
  chapterNumber: number
  totalChapters: number
  progress: number
  prevNumber?: number
  nextNumber?: number
}) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-border-subtle bg-base/95 backdrop-blur-md lg:hidden">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        {prevNumber ? (
          <Link
            to={`/stories/${storySlug}/${prevNumber}`}
            aria-label={`Previous chapter`}
            className="grid h-10 w-10 place-items-center rounded-full border border-border-strong text-text-secondary"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </Link>
        ) : (
          <span className="h-10 w-10" />
        )}

        <p className="text-xs text-text-secondary">
          Chapter {chapterNumber} of {totalChapters} · {progress}%
        </p>

        {nextNumber ? (
          <Link
            to={`/stories/${storySlug}/${nextNumber}`}
            aria-label={`Next chapter`}
            className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        ) : (
          <span className="h-10 w-10" />
        )}
      </div>
    </div>
  )
}