import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { PageHero } from '../components/ui/PageHero'
import { Picture } from '../components/ui/Picture'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Split } from '../components/ui/Split'
import { CtaBand } from '../components/ui/CtaBand'
import { ProjectCard } from '../components/projects/ProjectCard'
import { SERVICES, serviceBySlug } from '../data/services'
import { PROJECTS } from '../data/projects'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug = '' } = useParams()
  const s = serviceBySlug(slug)
  if (!s) return <NotFound />
  const idx = SERVICES.indexOf(s)
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length]
  const next = SERVICES[(idx + 1) % SERVICES.length]
  const related = PROJECTS.filter((p) => s.categories.includes(p.category)).slice(0, 2)

  return (
    <Page key={s.slug}>
      <PageHero eyebrow={`Service ${s.no}`} title={s.title} intro={s.summary} crumbs={[{ to: '/services', label: 'Services' }, { label: s.short }]} />

      <section data-theme="dark" className="bg-char pb-4 text-ivory">
        <div className="container-x">
          <figure data-intro="6" data-clip="" className="relative aspect-[16/9] overflow-hidden bg-char-2 md:aspect-[21/9]">
            <Picture src={s.image} alt={s.imageAlt} priority className="size-full object-cover" sizes="100vw" />
            <figcaption className="label absolute right-4 bottom-4 rounded-full bg-ivory/80 px-3 py-1.5 text-char backdrop-blur">Sample visual</figcaption>
          </figure>
        </div>
      </section>

      <section data-theme="light" className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel no="01">Overview</SectionLabel>
            <p className="mt-8 font-serif text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05]" data-reveal="">
              {s.kicker}.
            </p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-graphite" data-stagger="0.1">
              {s.intro.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border border-char/10 bg-white/40 p-8 md:p-10">
              <p className="label text-stone">What’s included</p>
              <ul className="mt-6 space-y-4" data-stagger="0.06">
                {s.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 border-b border-char/10 pb-4 text-lg">
                    <Check className="mt-1 size-4 shrink-0 text-bronze-deep" strokeWidth={2} aria-hidden />
                    {inc}
                  </li>
                ))}
              </ul>
              <p className="label mt-8 text-stone">Often a good fit for</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.goodFor.map((g) => (
                  <li key={g} className="rounded-full border border-char/15 px-3 py-1.5 text-sm">
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section data-theme="dark" className="bg-ink py-24 text-ivory md:py-32">
        <div className="container-x">
          <SectionLabel no="02">How it works</SectionLabel>
          <Split text={'A clear path,\n*step by step.*'} className="h-section mt-8" accentClassName="italic text-bronze-light" />
          <ol className="mt-16 grid gap-px bg-ivory/10 md:grid-cols-2 lg:grid-cols-4" data-stagger="0.1">
            {s.approach.map((a, i) => (
              <li key={a.title} className="bg-ink p-8">
                <span className="font-serif text-6xl leading-none text-bronze-light/80">0{i + 1}</span>
                <h3 className="mt-10 text-xl font-medium">{a.title}</h3>
                <p className="mt-3 text-ivory/60">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section data-theme="light" className="bg-ivory py-24 md:py-32">
          <div className="container-x">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionLabel no="03">Related work</SectionLabel>
                <Split text="Related *projects*" className="h-section mt-6" accentClassName="italic text-bronze-deep" />
              </div>
              <Link to="/projects" className="link-draw self-start font-medium md:self-auto">
                All projects
              </Link>
            </div>
            <div className="grid gap-10 md:grid-cols-2">
              {related.map((p) => (
                <div key={p.slug} data-reveal="">
                  <ProjectCard project={p} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav aria-label="More services" data-theme="dark" className="grid bg-char text-ivory md:grid-cols-2">
        {[
          { s: prev, dir: 'Previous service', Icon: ArrowLeft },
          { s: next, dir: 'Next service', Icon: ArrowRight },
        ].map(({ s: o, dir, Icon }, i) => (
          <Link
            key={dir}
            to={`/services/${o.slug}`}
           
            className={`group flex flex-col gap-6 border-ivory/10 p-[var(--gutter)] py-14 transition-colors duration-500 hover:bg-char-2 ${i === 0 ? 'md:border-r' : 'border-t md:items-end md:border-t-0 md:text-right'}`}
          >
            <span className="label flex items-center gap-2 text-ivory/50">
              {i === 0 && <Icon className="size-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />}
              {dir}
              {i === 1 && <Icon className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />}
            </span>
            <span className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-none">{o.title}</span>
          </Link>
        ))}
      </nav>

      <CtaBand title={`Talk to us about\n*${s.short.toLowerCase()}.*`} service={s.title} />
    </Page>
  )
}
