import { Link } from 'react-router'
import { Split } from './Split'
import { SITE } from '../../data/site'

interface Crumb {
  to?: string
  label: string
}

export function PageHero({ eyebrow, title, intro, crumbs = [], children }: { eyebrow: string; title: string; intro?: string; crumbs?: Crumb[]; children?: React.ReactNode }) {
  return (
    <section data-theme="dark" className="grain relative isolate overflow-hidden bg-char pt-[calc(var(--header-h)+5rem)] pb-16 text-ivory md:pt-[calc(var(--header-h)+8rem)] md:pb-24">
      <div className="bg-grid-dark absolute inset-0 -z-10" aria-hidden />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(50% 60% at 85% 20%, rgb(176 122 79 / 0.18), transparent 70%)' }}
      />
      <div className="container-x">
        <nav aria-label="Breadcrumb" data-intro="0">
          <ol className="label flex flex-wrap items-center gap-2 text-ivory/50">
            <li>
              <Link to="/" className="hover:text-ivory">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {c.to ? (
                  <Link to={c.to} className="hover:text-ivory">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ivory/80">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p data-intro="1" className="label mt-14 text-bronze-light">
          {eyebrow}
        </p>
        <Split as="h1" intro={2} text={title} accentClassName="italic text-bronze-light" className="display mt-6 max-w-[16ch] text-[clamp(3rem,8vw,8.5rem)]" />
        <div className="mt-12 grid gap-8 border-t border-ivory/10 pt-8 md:grid-cols-12">
          {intro && (
            <p data-intro="4" className="text-lg leading-relaxed text-ivory/70 md:col-span-7 md:text-xl">
              {intro}
            </p>
          )}
          <p data-intro="5" className="label text-ivory/40 md:col-span-4 md:col-start-9 md:text-right">
            {SITE.location.city}, {SITE.location.region} — {SITE.location.coords}
          </p>
        </div>
        {children}
      </div>
    </section>
  )
}
