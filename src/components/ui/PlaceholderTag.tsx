import { SITE } from '../../data/site'

/** Small marker shown on content that still needs real business information. */
export function PlaceholderTag({ label = 'Placeholder', className = '', tone = 'auto' }: { label?: string; className?: string; tone?: 'auto' | 'dark' | 'light' }) {
  if (!SITE.showPlaceholderMarkers) return null
  const toneCls =
    tone === 'dark'
      ? 'border-ivory/25 text-ivory/70 bg-char/60'
      : tone === 'light'
        ? 'border-char/20 text-char/65 bg-ivory/80'
        : 'border-current/25 opacity-75'
  return (
    <span
      className={`label inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 !text-[0.6rem] !tracking-[0.12em] backdrop-blur-sm ${toneCls} ${className}`}
      title="Replace with real business information"
    >
      <span aria-hidden className="size-1 rounded-full bg-bronze" />
      {label}
    </span>
  )
}
