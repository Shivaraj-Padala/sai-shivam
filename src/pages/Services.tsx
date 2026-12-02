import { Check } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { PageHero } from '../components/ui/PageHero'
import { Picture } from '../components/ui/Picture'
import { ArrowLink } from '../components/ui/Cta'
import { CtaBand } from '../components/ui/CtaBand'
import { Process } from '../components/home/Process'
import { SERVICES } from '../data/services'
import { scrollToTarget, useLenis } from '../components/layout/lenis'

export default function Services() {
  const lenis = useLenis()
  return (
    <Page>
      <PageHero
        eyebrow="Services"
        title={'Everything your\nbuilding *needs.*'}
        intro="Building planning, architectural design, construction, building permissions and complete layout works — available individually or as one connected service."
        crumbs={[{ label: 'Services' }]}
      >
        <ul data-intro="6" className="mt-12 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget(lenis, `#${s.slug}`)
                }}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/15 px-4 py-2 text-sm text-ivory/80 transition-colors hover:border-ivory/50 hover:text-ivory"
              >
                <span className="label text-bronze-light">{s.no}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {SERVICES.map((s, i) => {
        const flip = i % 2 === 1
        return (
          <section
            key={s.slug}
            id={s.slug}
            data-theme="light"
            className={`py-24 md:py-32 ${flip ? 'bg-paper' : 'bg-ivory'}`}
            aria-labelledby={`${s.slug}-title`}
          >
            <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <figure className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
                <div data-clip={flip ? 'left' : 'right'} className="relative aspect-[5/4] overflow-hidden bg-sand">
                  <Picture src={s.image} alt={s.imageAlt} className="size-full object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
                <figcaption className="label mt-3 flex justify-between text-stone">
                  <span>Fig. {s.no} — Sample visual</span>
                  <span>{s.short}</span>
                </figcaption>
              </figure>
              <div className="lg:col-span-6">
                <p className="font-serif text-[7rem] leading-[0.8] text-bronze/30" aria-hidden data-reveal="">
                  {s.no}
                </p>
                <h2 id={`${s.slug}-title`} className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.95]" data-reveal="">
                  {s.title}
                </h2>
                <p className="label mt-4 text-bronze-deep" data-reveal="">
                  {s.kicker}
                </p>
                <p className="mt-6 text-lg leading-relaxed text-graphite" data-reveal="">
                  {s.summary}
                </p>
                <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2" data-stagger="0.05">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 border-b border-char/10 pb-3 text-[0.98rem]">
                      <Check className="mt-0.5 size-4 shrink-0 text-bronze-deep" strokeWidth={2} aria-hidden />
                      {inc}
                    </li>
                  ))}
                </ul>
                <div className="mt-10" data-reveal="">
                  <ArrowLink to={`/services/${s.slug}`}>Explore {s.title}</ArrowLink>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <Process no="06" theme="dark" />
      <CtaBand />
    </Page>
  )
}
