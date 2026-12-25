// components/ui/Button.tsx
import { forwardRef } from 'react'
import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
} from 'react'
import { cx } from '../../utils/cx'
import { ArrowRight as ArrowIcon } from './icons'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-base hover:bg-accent-hover active:scale-[0.98] disabled:bg-accent/50',
  secondary:
    'bg-transparent text-white border border-border-strong hover:border-accent hover:text-accent',
  ghost:
    'bg-transparent text-text-secondary hover:text-white hover:bg-elevated',
  danger: 'bg-danger text-white hover:bg-danger/90 active:scale-[0.98]',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm rounded-[4px] gap-1.5',
  md: 'h-11 px-5 text-sm rounded-[4px] gap-2',
  lg: 'h-12 px-6 text-base rounded-[4px] gap-2',
}

const base =
  'inline-flex items-center justify-center font-semibold transition-all duration-200 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer'

function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string
) {
  return cx(base, variantClasses[variant], sizeClasses[size], className)
}

/**
 * Default trailing arrow — inherits button text colour, nudges on hover
 * via the parent's `group/btn` class.
 */
function DefaultTrailingArrow() {
  return (
    <ArrowIcon
      size={18}
      className="transition-transform duration-200 ease-out-expo group-hover/btn:translate-x-0.5 text-white"
    />
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Adds a right-arrow after children. Pass true for the default arrow, or a custom node. */
  trailingArrow?: boolean | ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = 'primary', size = 'md', trailingArrow, className, children, ...rest },
    ref
  ) {
    return (
      <button
        ref={ref}
        className={cx('group/btn', buttonClasses(variant, size, className))}
        {...rest}
      >
        {children}
        {trailingArrow ? (
          trailingArrow === true ? (
            <DefaultTrailingArrow />
          ) : (
            trailingArrow
          )
        ) : null}
      </button>
    )
  }
)

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  trailingArrow?: boolean | ReactNode
}

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  function ButtonLink(
    { variant = 'primary', size = 'md', trailingArrow, className, children, ...rest },
    ref
  ) {
    return (
      <a
        ref={ref}
        className={cx('group/btn', buttonClasses(variant, size, className))}
        {...rest}
      >
        {children}
        {trailingArrow ? (
          trailingArrow === true ? (
            <DefaultTrailingArrow />
          ) : (
            trailingArrow
          )
        ) : null}
      </a>
    )
  }
)