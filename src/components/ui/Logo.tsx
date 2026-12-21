import { cx } from '../../utils/cx'

interface LogoProps {
  variant?: 'impacta' | 'vivart-originals'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14',
}

export function Logo({ variant = 'impacta', size = 'md', className }: LogoProps) {
  if (variant === 'vivart-originals') {
    return (
      <span
        className={cx('inline-flex items-center gap-2 text-white', className)}
        aria-label="Vivart Originals"
      >
        <span className="grid h-6 w-6 place-items-center rounded bg-danger text-xs font-bold">V</span>
        <span className="text-sm font-semibold">Vivart Originals</span>
      </span>
    )
  }

  return (
    <img
      src="/images/brand/impacta-logo.png"
      alt="Impacta — Stream, Watch, Read, Create"
      width={100}
      height={96}
      className={cx('w-auto select-none', sizeClasses[size], className)}
      draggable={false}
    />
  )
}