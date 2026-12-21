interface StatCardProps {
  label: string
  value: string | number
  hint?: string
  accent?: boolean
}

export function StatCard({ label, value, hint, accent }: StatCardProps) {
  return (
    <div className="rounded-card border border-border-subtle bg-surface p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-text-muted">{label}</p>
      <p className={`mt-2 text-2xl font-semibold ${accent ? 'text-accent' : 'text-white'}`}>
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-text-muted">{hint}</p>}
    </div>
  )
}