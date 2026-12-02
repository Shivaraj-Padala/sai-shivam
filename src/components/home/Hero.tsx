import { useRef } from 'react'
import { SITE } from '../../data/site'
import { SERVICES } from '../../data/services'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'
import { Split } from '../ui/Split'
import { Cta } from '../ui/Cta'
import { HeroCanvas } from './HeroCanvas'

function Blueprint() {
  const cols = [260, 640, 1020, 1400]
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full text-ivory" aria-hidden fill="none">
      <g stroke="currentColor" strokeWidth="1" opacity="0.13">
        {cols.map((x, i) => (
          <path key={x} d={`M${x} 128 V1000`} pathLength={1} className="draw" style={{ animationDelay: `${0.2 + i * 0.12}s` }} />
        ))}
        <path d="M0 760 H1600" pathLength={1} className="draw" style={{ animationDelay: '0.5s' }} />
      </g>
      <g stroke="currentColor" opacity="0.28">
        {cols.map((x, i) => (
          <circle key={x} cx={x} cy={100} r={17} pathLength={1} className="draw" style={{ animationDelay: `${0.6 + i * 0.1}s` }} />
        ))}
        {/* dimension line */}
        <path d={`M${cols[0]} 948 H${cols[3]}`} pathLength={1} className="draw" style={{ animationDelay: '1s' }} />
        {cols.map((x, i) => (
          <path key={`t${x}`} d={`M${x - 7} ${955} L${x + 7} ${941}`} pathLength={1} className="draw" style={{ animationDelay: `${1.2 + i * 0.08}s` }} />
        ))}
      </g>
      <g fill="currentColor" opacity="0.4" fontFamily="var(--font-mono)" fontSize="13" textAnchor="middle">
        {['A', 'B', 'C', 'D'].map((l, i) => (
          <text key={l} x={cols[i]} y={105}>
            {l}
          </text>
        ))}
      </g>
    </svg>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.to('[data-hero-copy]', {
        yPercent: -18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-hero-bg]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      id="top"
      data-theme="dark"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-char text-ivory lg:block"
      aria-labelledby="hero-title"
    >
      <div data-hero-bg="" className="absolute inset-0 -z-10">
        <div className="bg-grid-dark absolute inset-0" aria-hidden />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 72% 68%, rgb(176 122 79 / 0.22), transparent 70%), radial-gradient(40% 40% at 10% 0%, rgb(243 239 231 / 0.05), transparent 70%)',
          }}
        />
        <Blueprint />
      </div>

      {/* 3D model — below the copy on small screens, behind it on large ones */}
      <div className="relative order-2 -mt-6 h-[44svh] min-h-[280px] sm:h-[52svh] lg:absolute lg:inset-0 lg:mt-0 lg:h-full" aria-hidden>
        <HeroCanvas trigger={ref} />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-char via-char/30 to-transparent lg:block lg:w-[48%]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-char to-transparent lg:h-32" />
        <p className="label absolute right-[var(--gutter)] bottom-5 text-ivory/35 lg:hidden">Fig. 00 — Sample 3D model</p>
      </div>

      <div data-hero-copy="" className="container-x relative order-1 flex flex-col pt-[calc(var(--header-h)+1.5rem)] lg:min-h-[100svh] lg:pb-8">
        <div data-intro="0" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="label inline-flex items-center gap-2.5 rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 py-2 backdrop-blur-md">
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-bronze-light opacity-60 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-bronze-light" />
            </span>
            {SITE.location.city}, {SITE.location.region}, {SITE.location.country}
          </p>
          <p className="label hidden text-ivory/45 sm:block">{SITE.location.coords}</p>
        </div>

        <div className="mt-[7svh] max-w-[58rem] lg:mt-[12svh]">
          <Split
            as="h1"
            id="hero-title"
            intro={1}
            text={'From *Vision* to Reality.\nWe Build What *Matters.*'}
            accentClassName="italic text-bronze-light"
            className="display text-[clamp(3rem,7.4vw,8.6rem)]"
          />
          <p data-intro="4" className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-ivory/70 md:text-lg">
            Building Planning, Architectural Design, Construction &amp; Approval Solutions — All Under One Roof.
          </p>
          <div data-intro="5" className="mt-9 flex flex-wrap gap-3">
            <Cta to="/contact" variant="bronze">
              Discuss Your Project
            </Cta>
            <Cta to="/projects" variant="outline-light">
              Explore Our Work
            </Cta>
          </div>
        </div>

        <div data-intro="6" className="mt-auto hidden items-end justify-between gap-8 pt-10 lg:flex">
          <div className="flex items-center gap-4">
            <span className="relative block h-12 w-px overflow-hidden bg-ivory/15" aria-hidden>
              <span className="absolute inset-0 bg-bronze-light motion-safe:animate-[scroll-cue_2.4s_var(--ease-arch)_infinite]" />
            </span>
            <span className="label text-ivory/50">Scroll to explore</span>
          </div>
          <ul className="flex flex-wrap justify-end gap-x-6 gap-y-2" aria-label="Services">
            {SERVICES.map((s) => (
              <li key={s.slug} className="label text-ivory/55">
                <span className="text-bronze-light">{s.no}</span> {s.short}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
