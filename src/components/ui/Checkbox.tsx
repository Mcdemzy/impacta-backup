// components/ui/Checkbox.tsx
import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, id, ...rest }, ref) {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <label htmlFor={inputId} className="flex items-start gap-3 text-sm text-text-secondary">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong bg-elevated accent-accent"
          {...rest}
        />
        <span>{label}</span>
      </label>
    )
  }
)