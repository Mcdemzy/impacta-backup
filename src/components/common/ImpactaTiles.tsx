import { cx } from '../../utils/cx'

interface ImpactaTilesProps {
  inView: boolean
  replayKey?: number | string
  className?: string
}

const TILE_ROTATIONS = [-4, 2, -2, 3, -3, 2, -1]

export function ImpactaTiles({ inView, replayKey, className }: ImpactaTilesProps) {
  const letters = 'IMPACTA'.split('')

  return (
    <div
      className={cx('mt-8 flex flex-wrap gap-1.5 sm:mt-10 sm:gap-2', className)}
      aria-hidden="true"
    >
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
              // Mobile: h-9 w-9. Tablet/desktop: h-12 / h-16
              'grid h-9 w-9 place-items-center border border-accent/50 bg-transparent sm:h-12 sm:w-12 lg:h-16 lg:w-16',
              'text-[13px] font-medium text-accent sm:text-lg lg:text-xl',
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