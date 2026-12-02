import { useRef } from 'react'
import { PROCESS } from '../../data/content'
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../../lib/motion'
import { SectionLabel } from '../ui/SectionLabel'
import { Split } from '../ui/Split'

/** Animated timeline: a dimension line draws down as each step activates. */
export function Process({ no = '05', theme = 'light' }: { no?: string; theme?: 'light' | 'dark' }) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el) => el.classList.add('is-active'))
        return
      }
      gsap.fromTo(
        '[data-progress]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 60%', scrub: true } },
      )
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el) => {
        // a step lights up once the progress line reaches it, and stays lit below
        ScrollTrigger.create({ trigger: el, start: 'top 60%', end: 'max', toggleClass: { targets: el, className: 'is-active' } })
        gsap.fromTo(el.querySelector('[data-step-body]'), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    },
    { scope: ref },
  )

  const dark = theme === 'dark'
  return (
    <section
      ref={ref}
      id="process"
      data-theme={theme}
      className={`relative py-28 md:py-40 ${dark ? 'bg-char text-ivory' : 'bg-paper text-char'}`}
      aria-labelledby="process-title"
    >
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionLabel no={no}>Our process</SectionLabel>
            <Split id="process-title" text={'From first meeting\nto *final* handover.'} className="h-section mt-8" accentClassName={`italic ${dark ? 'text-bronze-light' : 'text-bronze-deep'}`} />
            <p data-reveal="" className={`mt-8 max-w-md text-lg ${dark ? 'text-ivory/65' : 'text-stone'}`}>
              A clear sequence, so you always know what happens next — and what we need from you.
            </p>
          </div>
        </div>

        <ol data-steps="" className="relative lg:col-span-7">
          <span aria-hidden className={`absolute top-2 bottom-2 left-[1.15rem] w-px md:left-[1.6rem] ${dark ? 'bg-ivory/12' : 'bg-char/12'}`} />
          <span aria-hidden data-progress="" className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top bg-bronze md:left-[1.6rem]" />
          {PROCESS.map((s) => (
            <li key={s.no} data-step="" className="group relative grid grid-cols-[2.4rem_1fr] gap-6 pb-16 last:pb-0 md:grid-cols-[3.3rem_1fr] md:gap-10">
              <span
                aria-hidden
                className={`relative z-10 mt-1 grid size-[2.3rem] place-items-center rounded-full border text-xs transition-all duration-700 md:size-[3.2rem] ${
                  dark ? 'border-ivory/20 bg-char' : 'border-char/20 bg-paper'
                } group-[.is-active]:border-bronze group-[.is-active]:bg-bronze group-[.is-active]:text-ink`}
              >
                <span className="font-mono">{s.no}</span>
              </span>
              <div data-step-body="">
                <p className={`label ${dark ? 'text-ivory/45' : 'text-stone'}`}>Step {s.no}</p>
                <h3 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-none">{s.title}</h3>
                <p className={`mt-4 max-w-lg text-[1.05rem] leading-relaxed ${dark ? 'text-ivory/70' : 'text-graphite'}`}>{s.body}</p>
                <p className={`label mt-5 ${dark ? 'text-bronze-light' : 'text-bronze-deep'}`}>{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
