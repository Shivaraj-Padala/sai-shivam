import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { SectionLabel } from '../ui/SectionLabel'
import { Split } from '../ui/Split'
import { Picture } from '../ui/Picture'
import { ArrowLink } from '../ui/Cta'

/**
 * Interactive service index: hovering / focusing a row swaps the sticky
 * preview on the right with a clip-path wipe. On touch screens each row
 * shows its own image.
 */
export function ServicesShowcase() {
  const [active, setActive] = useState(0)

  return (
    <section id="services" data-theme="dark" className="relative bg-char py-28 text-ivory md:py-40" aria-labelledby="services-title">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel no="02">Services</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <Split id="services-title" text={'Five disciplines.\n*One* point of contact.'} className="h-section" accentClassName="italic text-bronze-light" />
            <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p data-reveal="" className="max-w-xl text-lg text-ivory/65">
                Engage us for a single service or for the complete journey. Either way, planning, design, approvals and construction stay connected.
              </p>
              <div data-reveal="">
                <ArrowLink to="/services" className="text-ivory">
                  All services
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12">
          <ol className="lg:col-span-7" data-stagger="0.1">
            {SERVICES.map((s, i) => {
              const on = active === i
              return (
                <li key={s.slug} className="border-t border-ivory/12 last:border-b">
                  <Link
                    to={`/services/${s.slug}`}
                   
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-[2.75rem_1fr_auto] items-start gap-x-3 py-7 md:grid-cols-[4rem_1fr_auto] md:py-9"
                  >
                    <span className={`label pt-3 transition-colors duration-500 md:pt-5 ${on ? 'text-bronze-light' : 'text-ivory/40'}`}>{s.no}</span>
                    <div className="min-w-0">
                      <h3
                        className={`font-serif text-[clamp(2rem,4.2vw,3.9rem)] leading-[1] tracking-tight transition-all duration-700 ease-(--ease-arch) ${
                          on ? 'lg:translate-x-3 lg:text-ivory' : 'lg:text-ivory/55'
                        }`}
                      >
                        {s.title}
                      </h3>
                      <div className={`grid grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-(--ease-arch) ${on ? 'lg:grid-rows-[1fr]' : 'lg:grid-rows-[0fr]'}`}>
                        <div className="overflow-hidden">
                          <div className={`pt-4 transition-opacity duration-700 lg:translate-x-3 ${on ? 'opacity-100' : 'lg:opacity-0'}`}>
                            <p className="max-w-lg text-ivory/65">{s.summary}</p>
                            <ul className="mt-4 flex flex-wrap gap-1.5">
                              {s.includes.slice(0, 4).map((inc) => (
                                <li key={inc} className="label rounded-full border border-ivory/15 px-2.5 py-1 !text-[0.6rem] text-ivory/60">
                                  {inc}
                                </li>
                              ))}
                            </ul>
                            <div className="relative mt-6 aspect-[16/10] overflow-hidden bg-char-2 lg:hidden">
                              <Picture src={s.image} alt={s.imageAlt} className="size-full object-cover" sizes="100vw" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`mt-2 grid size-11 place-items-center rounded-full border transition-all duration-500 ease-(--ease-arch) md:mt-4 md:size-12 ${
                        on ? 'rotate-45 border-bronze-light bg-bronze-light text-ink' : 'border-ivory/20 text-ivory/70'
                      }`}
                    >
                      <ArrowUpRight className="size-5" strokeWidth={1.5} />
                      <span className="sr-only">Learn more about {s.title}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>

          <div className="hidden lg:col-span-5 lg:block" aria-hidden>
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-char-2">
                {SERVICES.map((s, i) => (
                  <div
                    key={s.slug}
                    className="absolute inset-0 transition-[clip-path] duration-[1.1s] ease-(--ease-arch)"
                    style={{ clipPath: active === i ? 'inset(0 0 0 0)' : i < active ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)' }}
                  >
                    <Picture
                      src={s.image}
                      alt=""
                      sizes="40vw"
                      className={`size-full object-cover transition-transform duration-[1.6s] ease-(--ease-out-soft) ${active === i ? 'scale-100' : 'scale-115'}`}
                    />
                  </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/70 to-transparent p-5">
                  <span className="font-serif text-7xl leading-none text-ivory/90">{SERVICES[active].no}</span>
                  <span className="label text-ivory/70">Sample visual · {SERVICES[active].short}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
