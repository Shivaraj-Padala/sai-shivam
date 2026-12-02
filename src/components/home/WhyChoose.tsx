import { BadgeCheck, Gem, Layers, MapPin, Route, UserRound, type LucideIcon } from 'lucide-react'
import { REASONS } from '../../data/content'
import { SERVICES } from '../../data/services'
import { SITE } from '../../data/site'
import { SectionLabel } from '../ui/SectionLabel'
import { Split } from '../ui/Split'
import { Picture } from '../ui/Picture'

const ICONS: Record<(typeof REASONS)[number]['icon'], LucideIcon> = {
  'badge-check': BadgeCheck,
  layers: Layers,
  'user-round': UserRound,
  route: Route,
  'map-pin': MapPin,
  gem: Gem,
}

/** Facts only — no invented statistics. */
const FACTS = [
  { value: String(SERVICES.length).padStart(2, '0'), label: 'Core services under one roof' },
  { value: '01', label: 'Point of contact, start to finish' },
  { value: 'KA', label: `Serving clients across ${SITE.serviceArea}` },
]

export function WhyChoose() {
  return (
    <section data-theme="dark" className="relative overflow-hidden bg-ink py-28 text-ivory md:py-40" aria-labelledby="why-title">
      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionLabel no="04">Why Sai-Shivam</SectionLabel>
              <Split id="why-title" text={'Built on trust,\n*delivered* with care.'} className="h-section mt-8" accentClassName="italic text-bronze-light" />
              <div className="relative mt-12 hidden aspect-[4/3] overflow-hidden lg:block" data-clip="">
                <div data-parallax="0.18" className="absolute -inset-y-[12%] inset-x-0">
                  <Picture src="projects/sample-contemporary-residence/dusk" alt="Sample visual of a residence at dusk" className="size-full object-cover" sizes="40vw" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 lg:pl-8">
            <ul className="grid gap-px overflow-hidden border border-ivory/10 bg-ivory/10 sm:grid-cols-2" data-stagger="0.07">
              {REASONS.map((r) => {
                const Icon = ICONS[r.icon]
                return (
                  <li key={r.title} className="group relative bg-ink p-8 transition-colors duration-700 hover:bg-char-2 md:p-10">
                    <Icon className="size-7 text-bronze-light transition-transform duration-700 ease-(--ease-arch) group-hover:-translate-y-1" strokeWidth={1.2} aria-hidden />
                    <h3 className="mt-8 font-serif text-[1.85rem] leading-tight">{r.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/60">{r.body}</p>
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-bronze-light transition-transform duration-700 ease-(--ease-arch) group-hover:scale-x-100"
                    />
                  </li>
                )
              })}
            </ul>

            <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-ivory/10 pt-10 sm:grid-cols-3" data-stagger="0.1">
              {FACTS.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-serif text-7xl leading-none text-ivory">{f.value}</dd>
                  <dd className="label mt-3 text-ivory/50">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
