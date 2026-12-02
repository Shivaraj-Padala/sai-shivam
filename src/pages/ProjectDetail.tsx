import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { Picture } from '../components/ui/Picture'
import { SectionLabel } from '../components/ui/SectionLabel'
import { PlaceholderTag } from '../components/ui/PlaceholderTag'
import { CtaBand } from '../components/ui/CtaBand'
import { Compare } from '../components/projects/Compare'
import { Lightbox } from '../components/projects/Lightbox'
import { Split } from '../components/ui/Split'
import { PROJECTS, categoryLabel, projectBySlug } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug = '' } = useParams()
  const p = projectBySlug(slug)
  const [lightbox, setLightbox] = useState<number | null>(null)
  if (!p) return <NotFound />
  const idx = PROJECTS.indexOf(p)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  const meta = [
    { k: 'Category', v: categoryLabel(p.category) },
    { k: 'Location', v: p.location, ph: p.sample },
    { k: 'Year', v: p.year ?? 'To be added', ph: !p.year },
    { k: 'Status', v: p.status ?? '—' },
  ]

  return (
    <Page key={p.slug}>
      <section data-theme="dark" className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-char text-ivory">
        <div className="absolute inset-0 -z-10">
          <Picture src={p.cover.src} alt={p.cover.alt} priority sizes="100vw" className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-char via-char/45 to-char/10" />
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-char/70 to-transparent" />
        </div>
        <div className="container-x pt-40 pb-12 md:pb-16">
          <nav aria-label="Breadcrumb" data-intro="0">
            <ol className="label flex flex-wrap items-center gap-2 text-ivory/60">
              <li>
                <Link to="/" className="hover:text-ivory">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link to="/projects" className="hover:text-ivory">
                  Projects
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ivory/85">
                {p.title}
              </li>
            </ol>
          </nav>
          <div data-intro="1" className="mt-8 flex flex-wrap items-center gap-3">
            <span className="label rounded-full border border-ivory/25 bg-ivory/10 px-3 py-1.5 backdrop-blur">{categoryLabel(p.category)}</span>
            {p.sample && <PlaceholderTag label="Sample project — replace with real work" tone="dark" />}
          </div>
          <Split as="h1" intro={2} text={p.title} className="display mt-6 max-w-[14ch] text-[clamp(3rem,8vw,8rem)]" />
          <p data-intro="4" className="mt-6 max-w-2xl text-lg text-ivory/75 md:text-xl">
            {p.summary}
          </p>
        </div>
      </section>

      <section data-theme="light" className="bg-ivory">
        <div className="container-x">
          <dl className="grid grid-cols-2 border-b border-char/10 md:grid-cols-4" data-stagger="0.06">
            {meta.map((m) => (
              <div key={m.k} className="border-char/10 py-6 pr-4 [&:not(:first-child)]:md:border-l [&:not(:first-child)]:md:pl-6">
                <dt className="label text-stone">{m.k}</dt>
                <dd className="mt-2 flex flex-wrap items-center gap-2 text-lg">
                  {m.v} {m.ph && <PlaceholderTag tone="light" />}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section data-theme="light" className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel no="01">The project</SectionLabel>
          </div>
          <div className="lg:col-span-6">
            <div className="space-y-6 text-lg leading-relaxed text-graphite" data-stagger="0.1">
              {p.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <p className="label text-stone">Scope</p>
            <ul className="mt-4 space-y-2" data-stagger="0.05">
              {p.scope.map((s) => (
                <li key={s} className="border-b border-char/10 pb-2">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {p.compare && (
        <section data-theme="dark" className="bg-char py-24 text-ivory md:py-32">
          <div className="container-x">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionLabel no="02">Before &amp; after</SectionLabel>
                <Split text={`${p.compare.beforeLabel} to *${p.compare.afterLabel}.*`} className="h-section mt-6" accentClassName="italic text-bronze-light" />
              </div>
              <p className="label text-ivory/50">Drag or use arrow keys to compare</p>
            </div>
            <div data-reveal="">
              <Compare {...p.compare} />
            </div>
          </div>
        </section>
      )}

      <section data-theme="light" className="bg-ivory py-24 md:py-32">
        <div className="container-x">
          <SectionLabel no={p.compare ? '03' : '02'}>Gallery</SectionLabel>
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {p.gallery.map((g, i) => (
              <figure key={g.src + i} className={i % 3 === 0 ? 'md:col-span-12' : 'md:col-span-6'}>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className={`group relative block w-full overflow-hidden bg-paper ${i % 3 === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
                  aria-label={`Open image: ${g.alt}`}
                >
                  <div data-clip="" className="absolute inset-0">
                    <Picture src={g.src} alt={g.alt} className="size-full object-cover transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.04]" sizes={i % 3 === 0 ? '100vw' : '50vw'} />
                  </div>
                  <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-ivory/85 text-char opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="size-4" strokeWidth={1.5} />
                  </span>
                </button>
                {g.caption && <figcaption className="label mt-3 text-stone">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Link to={`/projects/${next.slug}`} data-theme="dark" className="group relative block overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 opacity-30 transition-opacity duration-700 group-hover:opacity-50">
          <Picture src={next.cover.src} alt="" className="size-full scale-105 object-cover transition-transform duration-[1.8s] ease-(--ease-out-soft) group-hover:scale-100" sizes="100vw" />
        </div>
        <div className="container-x relative flex flex-col gap-6 py-24 md:flex-row md:items-end md:justify-between md:py-32">
          <div>
            <p className="label text-ivory/60">Next project</p>
            <p className="mt-4 font-serif text-[clamp(2.6rem,7vw,7rem)] leading-[0.95]">{next.title}</p>
          </div>
          <span className="grid size-20 shrink-0 place-items-center rounded-full bg-ivory text-char transition-transform duration-700 ease-(--ease-arch) group-hover:rotate-45">
            <ArrowUpRight className="size-7" strokeWidth={1.3} />
          </span>
        </div>
      </Link>

      <CtaBand />
      <Lightbox images={p.gallery} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </Page>
  )
}
