import { cx } from '../../utils/cx'

interface ManifestoTilesProps {
  inView: boolean
}

const LETTERS = [
  { char: 'W', rotation: -3 },
  { char: 'E', rotation: 2 },
  { char: 'A', rotation: -1 },
  { char: 'R', rotation: 3 },
  { char: 'E', rotation: -2 },
  { char: 'I', rotation: 2 },
  { char: 'M', rotation: -3 },
  { char: 'P', rotation: 1 },
  { char: 'A', rotation: -2 },
  { char: 'C', rotation: 3 },
  { char: 'T', rotation: -1 },
  { char: 'A', rotation: 2 },
] as const

export function ManifestoTiles({ inView }: ManifestoTilesProps) {
  return (
    <div className="flex flex-wrap gap-2" aria-hidden="true">
      {LETTERS.map((letter, i) => (
        <span
          key={`${letter.char}-${i}`}
          style={{
            transitionDelay: `${300 + i * 50}ms`,
            transform: inView
              ? `translateY(0) rotate(${letter.rotation}deg)`
              : `translateY(10px) rotate(${letter.rotation}deg) scale(0.95)`,
          }}
          className={cx(
            'grid h-9 w-9 place-items-center border border-accent/70 text-[16px] font-medium text-accent transition-all duration-500 ease-out-expo sm:h-10 sm:w-10',
            inView ? 'opacity-100' : 'opacity-0'
          )}
        >
          {letter.char}
        </span>
      ))}
    </div>
  )
}