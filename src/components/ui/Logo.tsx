/** Wordmark + monogram. Replace with the official logo when available. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden>
        <rect x="1.5" y="1.5" width="29" height="29" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M23 9.5H9.5V16H22.5V22.5H9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
        <circle cx="23" cy="9.5" r="1.9" fill="var(--color-bronze)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-medium tracking-[0.2em] uppercase">Sai-Shivam</span>
        <span className="label mt-1 !text-[0.55rem] opacity-60">Plan · Design · Build</span>
      </span>
    </span>
  )
}
