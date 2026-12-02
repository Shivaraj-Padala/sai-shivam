import { useRef } from 'react'
import { PILLARS } from '../../data/content'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'
import { SectionLabel } from '../ui/SectionLabel'
import { Picture } from '../ui/Picture'
import { ArrowLink } from '../ui/Cta'

const STATEMENT =
  'Sai-Shivam is an independent practice in Hubballi that guides clients through the entire building journey — from the first plan and design, through permissions, to construction on site.'

export function AboutIntro() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '[data-scrub-word]',
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: '[data-scrub]', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="about" data-theme="light" className="relative bg-ivory py-28 md:py-40" aria-labelledby="about-title">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel no="01">About Sai-Shivam</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <h2 id="about-title" className="sr-only">
              About Sai-Shivam
            </h2>
            <p data-scrub="" className="font-serif text-[clamp(2rem,4.4vw,4.4rem)] leading-[1.05] tracking-[-0.01em] text-char">
              {STATEMENT.split(' ').map((w, i) => (
                <span key={i} data-scrub-word="">
                  {w}{' '}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12 lg:gap-8">
          <figure className="lg:col-span-6">
            <div data-clip="" className="relative aspect-[5/4] overflow-hidden bg-paper">
              <Picture src="services/design" alt="Sample visual of a contemporary residence in an architectural model style" className="size-full object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <figcaption className="label mt-3 flex justify-between text-stone">
              <span>Fig. 01 — Sample visual</span>
              <span>Planning → Design → Approval → Build</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-5 lg:col-start-8">
            <p data-reveal="" className="text-lg leading-relaxed text-graphite">
              Building something is a series of connected decisions. We help you make them in the right order — so the plan suits the plot, the design suits the plan, the drawings are ready for approval, and construction follows what was agreed.
            </p>
            <ul className="mt-10 border-t border-char/10" data-stagger="">
              {PILLARS.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-char/10 py-5">
                  <span className="label pt-1 text-bronze-deep">0{i + 1}</span>
                  <div>
                    <h3 className="text-[1.05rem] font-medium">{p.title}</h3>
                    <p className="mt-1 text-[0.95rem] text-stone">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10" data-reveal="">
              <ArrowLink to="/about">More about our approach</ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
