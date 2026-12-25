import { useEffect, useRef, useState } from 'react'

interface UseInViewOptions extends IntersectionObserverInit {
  /** If true, only triggers on the first entry and then disconnects. Default: false (re-triggers every entry). */
  once?: boolean
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
) {
  const { once = false, ...observerInit } = options
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(() =>
    typeof window !== 'undefined' &&
    (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  )

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setInView(false)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px', ...observerInit }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once, observerInit.threshold, observerInit.rootMargin, observerInit.root])

  return { ref, inView }
}