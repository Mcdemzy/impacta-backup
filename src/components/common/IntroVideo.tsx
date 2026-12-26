import { useEffect, useRef, useState } from 'react'
import { cx } from '../../utils/cx'

const SESSION_KEY = 'impacta-intro-seen'
const VIDEO_SRC = '/videos/intro.mp4'
const POSTER_SRC = '/images/heroes/intro-thumbnail.png'

// How long the splash waits before auto-dismissing (ms)
const AUTO_ADVANCE_MS = 15_000

export function IntroVideo() {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'exiting' | 'hidden'>(() => {
    if (typeof window === 'undefined') return 'idle'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'hidden'
    return sessionStorage.getItem(SESSION_KEY) === '1' ? 'hidden' : 'idle'
  })
  const [error, setError] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const dismiss = () => {
    if (phase === 'exiting' || phase === 'hidden') return
    setPhase('exiting')
    sessionStorage.setItem(SESSION_KEY, '1')
    window.setTimeout(() => {
      videoRef.current?.pause()
      setPhase('hidden')
    }, 320)
  }

  const handleSkip = () => {
    dismiss()
  }

  // Show only on first visit per session, respect reduced motion
  useEffect(() => {
    if (typeof window === 'undefined') return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem(SESSION_KEY, '1')
    }
  }, [])

  // Auto-advance timer — dismiss splash if the user hasn't engaged
  useEffect(() => {
    if (phase !== 'idle') return
    const t = window.setTimeout(() => {
      dismiss()
    }, AUTO_ADVANCE_MS)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  // Lock scroll while visible
  useEffect(() => {
    if (phase === 'hidden') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [phase])

  // Keyboard shortcuts
  useEffect(() => {
    if (phase === 'hidden' || phase === 'exiting') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleSkip()
      }
      if (e.key === 'Enter' && phase === 'idle') {
        e.preventDefault()
        handlePlay()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  function handlePlay() {
    const v = videoRef.current
    if (!v) return
    v.muted = false
    const promise = v.play()
    if (promise) {
      promise
        .then(() => setPhase('playing'))
        .catch(() => {
          v.muted = true
          v.play()
            .then(() => setPhase('playing'))
            .catch(() => {
              setError(true)
              dismiss()
            })
        })
    }
  }

  if (phase === 'hidden') return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Impacta intro"
      className={cx(
        'fixed inset-0 z-[100] flex items-center justify-center bg-black',
        'transition-opacity duration-300 ease-out-expo',
        phase === 'exiting' ? 'opacity-0' : 'opacity-100'
      )}
    >
      {/* Video element — poster is the thumbnail so there's no black flash before playback */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        className={cx(
          'h-full w-full object-contain transition-opacity duration-500',
          phase === 'idle' ? 'opacity-100' : 'opacity-100'
        )}
        playsInline
        preload="auto"
        onEnded={dismiss}
        onError={() => {
          setError(true)
          sessionStorage.setItem(SESSION_KEY, '1')
          window.setTimeout(dismiss, 400)
        }}
      />

      {/* Splash overlay — shows the thumbnail as a full-bleed backdrop with a play button */}
      {phase === 'idle' && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play intro video"
          className="group absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/40 backdrop-blur-[1px] transition-colors hover:bg-black/30 focus-visible:outline-none"
        >
          {/* Big play button */}
          <span className="grid h-20 w-20 place-items-center rounded-full bg-accent text-white shadow-2xl transition-transform duration-300 ease-out-expo group-hover:scale-110 sm:h-24 sm:w-24">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="sm:h-9 sm:w-9"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="text-sm font-medium text-white drop-shadow-lg sm:text-base">
            Click to play intro
          </span>
        </button>
      )}

      {/* Skip button — visible during idle and playing */}
      {phase !== 'exiting' && (
        <button
          type="button"
          onClick={handleSkip}
          className={cx(
            'group absolute right-4 top-4 inline-flex items-center gap-2 rounded-full',
            'border border-white/20 bg-black/60 px-4 py-2 text-sm font-medium text-white',
            'backdrop-blur-md transition-colors hover:border-white/40 hover:bg-black/80',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black',
            'sm:right-6 sm:top-6'
          )}
        >
          Skip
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
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Error notice — brief, only shown if the video fails */}
      {error && (
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-4 py-1.5 text-xs text-white/70 backdrop-blur-md">
          Intro video unavailable — continuing
        </p>
      )}
    </div>
  )
}