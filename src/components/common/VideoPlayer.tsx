import { useRef, useState } from 'react'
import { useToast } from '../../components/feedback/ToastProvider'

interface VideoPlayerProps {
  poster: string
  src?: string
  title: string
  onOpenChapters?: () => void
}

export function VideoPlayer({ poster, src, title, onOpenChapters }: VideoPlayerProps) {
  const { showToast } = useToast()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [playing, setPlaying] = useState(false)

  const handlePlay = () => {
    if (!src) {
      showToast('Video source not yet connected')
      return
    }
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => undefined)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-card border border-border-subtle bg-black">
      {src ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          preload="metadata"
          playsInline
          controls
          className="h-full w-full object-contain"
          aria-label={`Video player — ${title}`}
        />
      ) : (
        <>
          <img
            src={poster}
            alt=""
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Play ${title}`}
            className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-white shadow-lg transition-transform duration-200 ease-out-expo hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>

          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 py-3">
            <button
              type="button"
              onClick={handlePlay}
              aria-label={playing ? 'Pause' : 'Play'}
              className="text-white/90 transition-colors hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M8 5v14l11-7z'} />
              </svg>
            </button>
            <div className="h-1 flex-1 rounded-full bg-white/20">
              <div className="h-full w-0 rounded-full bg-accent" />
            </div>
            <span className="text-xs text-white/80">42:10</span>
            {onOpenChapters && (
              <button
                type="button"
                onClick={onOpenChapters}
                aria-label="Open chapters"
                className="text-white/90 transition-colors hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                </svg>
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}