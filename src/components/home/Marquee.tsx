import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'

/** Scroll-driven (not looping) band of large serif words. */
export function Marquee({ items, theme = 'light' }: { items: string[]; theme?: 'light' | 'dark' }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '[data-track]',
        { xPercent: 0 },
        { xPercent: -30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: ref },
  )
  const row = [...items, ...items, ...items]
  return (
    <div
      ref={ref}
      aria-hidden
      data-theme={theme}
      className={`overflow-hidden border-y py-6 md:py-8 ${theme === 'dark' ? 'border-ivory/10 bg-char text-ivory' : 'border-char/10 bg-ivory text-char'}`}
    >
      <div data-track="" className="flex w-max items-center gap-10 whitespace-nowrap font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-none">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={i % 2 ? 'italic text-bronze' : ''}>{t}</span>
            <svg viewBox="0 0 20 20" className="size-5 text-bronze md:size-7" fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="3" y="3" width="14" height="14" transform="rotate(45 10 10)" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
