export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
        {children}
      </h2>
      <div className="h-px flex-1 bg-line" />
    </div>
  )
}
