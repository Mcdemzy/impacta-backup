export function SkeletonCard({ variant = 'video' }: { variant?: 'video' | 'portrait' }) {
  return (
    <div className="animate-pulse">
      <div
        className={
          variant === 'portrait'
            ? 'aspect-[3/4] w-full rounded-card bg-elevated'
            : 'aspect-video w-full rounded-card bg-elevated'
        }
      />
      <div className="mt-3 h-4 w-3/4 rounded bg-elevated" />
      <div className="mt-2 h-3 w-1/2 rounded bg-elevated" />
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="flex animate-pulse items-center gap-4">
      <div className="aspect-video w-28 shrink-0 rounded-md bg-elevated" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-3/4 rounded bg-elevated" />
        <div className="h-3 w-1/2 rounded bg-elevated" />
      </div>
    </div>
  )
}