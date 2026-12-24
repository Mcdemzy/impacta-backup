import { cx } from '../../utils/cx'

interface PillarTilesProps {
  inView: boolean
  className?: string
}

const TILES = [
  { short: 'Cr', title: 'Creativity', rotation: -3, row: 1 },
  { short: 'Po', title: 'Potential', rotation: 1.5, row: 1 },
  { short: 'Cu', title: 'Culture', rotation: -1, row: 1 },
  { short: 'In', title: 'Innovation', rotation: 3, row: 2 },
  { short: 'Im', title: 'Impact', rotation: -1.5, row: 2, filled: true },
] as const

export function PillarTiles({ inView, className }: PillarTilesProps) {
  const row1 = TILES.filter((t) => t.row === 1)
  const row2 = TILES.filter((t) => t.row === 2)

  return (
    <div className={cx('flex flex-col gap-4', className)} aria-hidden="true">
      {/* Row 1 — 3 tiles */}
      <div className="flex flex-wrap gap-4">
        {row1.map((tile, i) => (
          <Tile key={tile.short} tile={tile} inView={inView} index={i} />
        ))}
      </div>

      {/* Row 2 — 2 tiles, indented */}
      <div className="flex flex-wrap gap-4 pl-8 sm:pl-10">
        {row2.map((tile, i) => (
          <Tile key={tile.short} tile={tile} inView={inView} index={i + row1.length} />
        ))}
      </div>
    </div>
  )
}

interface TileProps {
  tile: (typeof TILES)[number]
  inView: boolean
  index: number
}

function Tile({ tile, inView, index }: TileProps) {
  const filled = 'filled' in tile && tile.filled

  return (
    <span
      style={{
        transitionDelay: `${200 + index * 70}ms`,
        transform: inView
          ? `translateY(0) rotate(${tile.rotation}deg)`
          : `translateY(14px) rotate(${tile.rotation}deg) scale(0.95)`,
      }}
      className={cx(
        'flex h-[88px] w-[104px] flex-col justify-between p-3 sm:h-[112px] sm:w-[130px] sm:p-4',
        'border transition-all duration-500 ease-out-expo',
        filled
          ? 'border-accent bg-accent text-white'
          : 'border-accent/40 bg-transparent',
        inView ? 'opacity-100' : 'opacity-0'
      )}
    >
      {/* Short code — top-left, larger */}
      <span
        className={cx(
          'font-display text-2xl font-semibold leading-none sm:text-3xl',
          filled ? 'text-base' : 'text-accent'
        )}
      >
        {tile.short}
      </span>

      {/* Label — bottom-left, small muted */}
      <span
        className={cx(
          'text-[11px] leading-tight font-medium sm:text-xs',
          filled ? 'text-base' : 'text-text-secondary'
        )}
      >
        {tile.title}
      </span>
    </span>
  )
}