import { cx } from '../../utils/cx'

interface ImpactaTilesProps {
  inView: boolean
  /** Change this key to force a replay even while still in view (e.g. if you want to re-trigger from parent). */
  replayKey?: number | string
  className?: string
}

// Slight per-letter rotation matching the reference — some lean left, some right, none too far.
const TILE_ROTATIONS = [-4, 2, -2, 3, -3, 2, -1]

export function ImpactaTiles({ inView, replayKey, className }: ImpactaTilesProps) {
  const letters = 'IMPACTA'.split('')

  return (
    <div className={cx('mt-10 flex flex-wrap gap-2', className)} aria-hidden="true">
      {letters.map((letter, i) => {
        const rotation = TILE_ROTATIONS[i] ?? 0
        return (
          <span
            key={`${replayKey ?? 0}-${i}`}
            style={{
              transitionDelay: `${300 + i * 70}ms`,
              transform: inView
                ? `translateY(0) rotate(${rotation}deg)`
                : `translateY(14px) rotate(${rotation}deg) scale(0.96)`,
            }}
            className={cx(
              'grid h-12 w-12 place-items-center border border-accent/50 bg-transparent',
              'text-[16px] font-medium text-accent sm:h-16 sm:w-16 sm:text-xl',
              'will-change-transform',
              'transition-all duration-500 ease-out-expo',
              inView ? 'opacity-100' : 'opacity-0'
            )}
          >
            {letter}
          </span>
        )
      })}
    </div>
  )
}