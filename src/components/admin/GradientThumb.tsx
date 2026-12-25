import { cx } from '../../utils/cx'

export function GradientThumb({
  gradient,
  className,
}: {
  gradient: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundImage: gradient }}
      className={cx('shrink-0 rounded-md', className)}
    />
  )
}