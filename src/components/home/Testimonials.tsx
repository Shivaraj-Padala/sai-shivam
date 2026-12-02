import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { SectionLabel } from '../ui/SectionLabel'
import { PlaceholderTag } from '../ui/PlaceholderTag'

export function Testimonials({ no = '06' }: { no?: string }) {
  const [i, setI] = useState(0)
  const quoteRef = useRef<HTMLDivElement>(null)
  const n = TESTIMONIALS.length
  const t = TESTIMONIALS[i]

  const go = (dir: 1 | -1) => {
    const next = (i + dir + n) % n
    const el = quoteRef.current
    if (!el || prefersReducedMotion()) {
      setI(next)
      return
    }
    gsap.to(el, {
      opacity: 0,
      y: -16 * dir,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: () => {
        setI(next)
        gsap.fromTo(el, { opacity: 0, y: 24 * dir }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' })
      },
    })
  }

  return (
    <section data-theme="dark" className="relative overflow-hidden bg-char py-28 text-ivory md:py-40" aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel no={no}>Client voices</SectionLabel>
          <h2 id="testimonials-title" className="sr-only">
            Client testimonials
          </h2>
        </div>
        <div className="lg:col-span-9">
          <svg viewBox="0 0 48 36" className="h-10 w-14 text-bronze-light" aria-hidden fill="currentColor" data-reveal="">
            <path d="M0 36V22Q0 8 13 0l4 5Q9 11 9 20h9v16Zm27 0V22q0-14 13-22l4 5q-8 6-8 15h9v16Z" />
          </svg>
          <div ref={quoteRef} className="mt-8 min-h-[16rem] md:min-h-[14rem]" aria-live="polite">
            {t.placeholder && <PlaceholderTag tone="dark" className="mb-5" />}
            <blockquote className={`font-serif text-[clamp(1.75rem,3.4vw,3.2rem)] leading-[1.12] ${t.placeholder ? 'text-ivory/55' : ''}`}>
              <p>{t.quote}</p>
            </blockquote>
            <footer className="mt-8 flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full border border-ivory/20 font-serif text-xl text-ivory/60" aria-hidden>
                {t.name.charAt(0)}
              </span>
              <span>
                <cite className="block not-italic">{t.name}</cite>
                <span className="label text-ivory/45">{t.context}</span>
              </span>
            </footer>
          </div>

          <div className="mt-14 flex items-center justify-between border-t border-ivory/10 pt-8">
            <p className="label text-ivory/50">
              <span className="text-ivory">{String(i + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-13 place-items-center rounded-full border border-ivory/20 transition-colors hover:border-ivory/60 hover:bg-ivory/5">
                <ArrowLeft className="size-5" strokeWidth={1.4} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-13 place-items-center rounded-full border border-ivory/20 transition-colors hover:border-ivory/60 hover:bg-ivory/5">
                <ArrowRight className="size-5" strokeWidth={1.4} />
              </button>
            </div>
          </div>
          <p className="mt-6 max-w-lg text-sm text-ivory/40">Genuine client feedback will be published here with each client’s permission.</p>
        </div>
      </div>
    </section>
  )
}
