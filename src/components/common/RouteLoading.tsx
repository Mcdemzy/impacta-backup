// components/common/RouteLoading.tsx
export function RouteLoading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
        Impacta loading
      </p>
      <p className="text-5xl font-bold text-accent animate-pulse">3</p>
    </div>
  )
}