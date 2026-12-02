export function SectionLabel({ no, children, className = '' }: { no?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-3 ${className}`} data-reveal="" data-y="12">
      {no && <span className="text-bronze">({no})</span>}
      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  )
}
