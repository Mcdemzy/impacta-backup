// components/ui/Reveal.tsx
import type { ElementType, ReactNode } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { cx } from '../../utils/cx'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: ElementType
}

export function Reveal({ children, className, as: Tag = 'div' }: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>()
  return (
    <Tag ref={ref} className={cx('reveal', className)}>
      {children}
    </Tag>
  )
}