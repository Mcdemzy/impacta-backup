// components/ui/Button.tsx
import { forwardRef } from 'react'
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-hover active:scale-[0.98] disabled:bg-accent/50',
  secondary:
    'bg-transparent text-white border border-border-strong hover:border-accent hover:text-accent',
  ghost: 'bg-transparent text-text-secondary hover:text-white hover:bg-elevated',
  danger: 'bg-danger text-white hover:bg-danger/90 active:scale-[0.98]',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm rounded-lg gap-2',
  lg: 'h-12 px-6 text-base rounded-sm gap-2',
}

const base =
  'inline-flex items-center justify-center font-medium transition-all duration-200 ease-out-expo focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60'

function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string
) {
  return cx(base, variantClasses[variant], sizeClasses[size], className)
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = 'primary', size = 'md', className, ...rest }, ref) {
    return (
      <button ref={ref} className={buttonClasses(variant, size, className)} {...rest} />
    )
  }
)

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  function ButtonLink({ variant = 'primary', size = 'md', className, ...rest }, ref) {
    return (
      <a ref={ref} className={buttonClasses(variant, size, className)} {...rest} />
    )
  }
)