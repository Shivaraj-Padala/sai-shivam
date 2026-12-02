import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { Page } from '../components/layout/Page'
import { PageHero } from '../components/ui/PageHero'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Split } from '../components/ui/Split'
import { Picture } from '../components/ui/Picture'
import { PlaceholderTag } from '../components/ui/PlaceholderTag'
import { CtaBand } from '../components/ui/CtaBand'
import { Process } from '../components/home/Process'
import { PILLARS } from '../data/content'
import { SERVICES } from '../data/services'
import { SITE } from '../data/site'

export default function About() {
  return (
    <Page>
      <PageHero
        eyebrow="About Sai-Shivam"
        title={'One partner for the\n*whole* building journey.'}
        intro={`${SITE.name} is an independent building planning, architectural design, construction and liaisoning practice based in ${SITE.location.city}, serving clients across ${SITE.serviceArea}.`}
        crumbs={[{ label: 'About' }]}
      />

      <section data-theme="light" className="bg-ivory py-28 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel no="01">Our approach</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <Split text={'Planning first. Design with purpose.\nBuild with *care.*'} className="h-section" accentClassName="italic text-bronze-deep" />
            <div className="mt-14 grid gap-10 text-lg leading-relaxed text-graphite md:grid-cols-2" data-stagger="0.12">
              <p>
                Most building projects involve several separate steps — a plan, a design, drawings for approval, and then construction. When these are handled by different people, details get lost between them. Sai-Shivam brings them together.
              </p>
              <p>
                We work closely with each client, starting from their requirements and budget, and stay involved through design, approvals and — where needed — construction on site. You get one point of contact who knows the project from the beginning.
              </p>
              <p>
                Our planning is practical: we think about light, ventilation, privacy, how the space will be used day to day, and what it will realistically take to build.
              </p>
              <p>
                Having completed multiple client projects across homes, commercial buildings, plans, elevations, layouts and approvals, we understand how each stage affects the next.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section data-theme="dark" className="relative h-[70svh] min-h-[420px] overflow-hidden bg-char" aria-label="Sample visual">
        <div data-parallax="0.25" className="absolute -inset-y-[15%] inset-x-0">
          <Picture src="projects/sample-commercial-complex/dusk" alt="Sample visual of a commercial building at dusk" className="size-full object-cover" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-char/80 via-transparent to-transparent" />
        <div className="container-x absolute inset-x-0 bottom-8 flex items-end justify-between text-ivory">
          <p className="max-w-md font-serif text-3xl leading-tight md:text-4xl">Every project, planned as a whole.</p>
          <p className="label hidden text-ivory/50 sm:block">Fig. 02 — Sample visual</p>
        </div>
      </section>

      <section data-theme="light" className="bg-ivory py-28 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel no="02">What guides us</SectionLabel>
          </div>
          <ol className="lg:col-span-9">
            {PILLARS.map((p, i) => (
              <li key={p.title} className="grid gap-4 border-t border-char/12 py-10 md:grid-cols-12 md:gap-8" data-reveal="">
                <span className="font-serif text-6xl leading-none text-bronze md:col-span-2">0{i + 1}</span>
                <h3 className="font-serif text-[clamp(1.9rem,3vw,2.8rem)] leading-none md:col-span-5">{p.title}</h3>
                <p className="text-lg text-stone md:col-span-5">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-theme="dark" className="bg-char py-28 text-ivory md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel no="03">Local knowledge</SectionLabel>
            <Split text={'Rooted in\n*Hubballi.* Working\nacross Karnataka.'} className="h-section mt-8" accentClassName="italic text-bronze-light" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ivory/70 lg:col-span-6 lg:col-start-7" data-stagger="0.1">
            <p>
              Building in Karnataka involves local requirements — setbacks, permissible built-up area, documentation and approval procedures — that vary by location and project type.
            </p>
            <p>
              Our familiarity with these processes helps clients plan correctly from the start, prepare the right documents, and avoid surprises later in the project.
            </p>
            <p>Whether your site is in Hubballi or elsewhere in the state, we’re happy to discuss what your project will need.</p>
          </div>
        </div>
      </section>

      <section data-theme="light" className="bg-paper py-28 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel no="04">The people</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <div className="grid gap-10 md:grid-cols-[minmax(0,18rem)_1fr]" data-reveal="">
              <div className="relative aspect-[4/5] border border-dashed border-char/25 bg-ivory">
                <div className="absolute inset-0 grid place-items-center p-6 text-center">
                  <span className="label text-stone">Portrait photo</span>
                </div>
              </div>
              <div>
                <PlaceholderTag />
                <h3 className="mt-5 font-serif text-5xl leading-none">Founder / principal name</h3>
                <p className="label mt-3 text-stone">Role · to be added</p>
                <p className="mt-6 max-w-xl text-lg text-graphite">
                  Placeholder — introduce the person behind Sai-Shivam: background, what drew them to building and design, and how they work with clients. Add qualifications, registrations or memberships only if they are current and verifiable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-theme="light" className="bg-ivory py-28 md:py-36">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel no="05">What we do</SectionLabel>
            </div>
            <ul className="grid gap-px bg-char/10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3" data-stagger="0.06">
              {SERVICES.map((s) => (
                <li key={s.slug} className="bg-ivory">
                  <Link to={`/services/${s.slug}`} className="group flex h-full flex-col justify-between gap-12 p-7 transition-colors duration-500 hover:bg-char hover:text-ivory">
                    <span className="flex items-center justify-between">
                      <span className="label text-bronze-deep group-hover:text-bronze-light">{s.no}</span>
                      <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.4} />
                    </span>
                    <span>
                      <span className="block font-serif text-3xl leading-tight">{s.title}</span>
                      <span className="mt-2 block text-sm text-stone group-hover:text-ivory/60">{s.kicker}</span>
                    </span>
                  </Link>
                </li>
              ))}
              <li className="bg-char text-ivory sm:col-span-2 lg:col-span-1">
                <Link to="/contact" className="group flex h-full flex-col justify-between gap-12 p-7 transition-colors duration-500 hover:bg-ink">
                  <span className="label text-bronze-light">Not sure yet?</span>
                  <span>
                    <span className="block font-serif text-3xl leading-tight">Tell us about your project</span>
                    <span className="link-draw mt-2 inline-block text-sm text-ivory/70">We’ll suggest where to start →</span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Process no="06" theme="dark" />
      <CtaBand />
    </Page>
  )
}
