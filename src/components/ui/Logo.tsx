import { cx } from '../../utils/cx'

interface LogoProps {
  variant?: 'impacta' | 'channel-vivart' | 'vivart-originals'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = { sm: 'h-8', md: 'h-10', lg: 'h-14' }

export function Logo({ variant = 'impacta', size = 'md', className }: LogoProps) {
  if (variant === 'channel-vivart') {
    return (
      <span
        className={cx('inline-flex items-center gap-2.5 text-white', className)}
        aria-label="Channel Vivart"
      >
        <span className="grid h-7 w-7 place-items-center border-[1.5px] border-[#F5A524] text-sm font-bold text-[#F5A524]">
          C
        </span>
        <span className="text-[16px] font-semibold">Channel Vivart</span>
      </span>
    )
  }

  if (variant === 'vivart-originals') {
    return (
      <span
        className={cx('inline-flex items-center gap-2.5 text-white', className)}
        aria-label="Vivart Originals"
      >
        <span className="grid h-7 w-7 place-items-center bg-[#E5383F] text-sm font-bold text-white">
          V
        </span>
        <span className="text-[16px] font-semibold">Vivart Originals</span>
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