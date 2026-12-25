import { useEffect, useState } from 'react'

export function RouteLoading() {
  const [count, setCount] = useState(3)

  useEffect(() => {
    if (count <= 0) return
    const t = setTimeout(() => setCount((c) => c - 1), 600)
    return () => clearTimeout(t)
  }, [count])

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Impacta"
      className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-base px-4"
    >
      {/* Power icon inside a bordered square */}
      <div className="grid h-14 w-14 place-items-center border border-accent/60 text-accent">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2v10" />
          <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />
        </svg>
      </div>

      <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">
        Impacta loading
      </p>

      {/* Big countdown */}
      <p
        key={count}
        className="font-display text-7xl font-bold leading-none text-accent animate-[pulse_1.2s_ease-in-out_infinite]"
      >
        {count}
      </p>

      {/* Thin progress bar */}
      <div className="h-px w-48 overflow-hidden bg-border-subtle">
        <div
          className="h-full bg-accent transition-[width] duration-500 ease-out-expo"
          style={{ width: `${((3 - count) / 3) * 100}%` }}
        />
      </div>

      <p className="text-xs text-text-muted">Chapters loading…</p>
    </div>
  )
}