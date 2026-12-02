import { Link } from 'react-router'
import { ArrowUp } from 'lucide-react'
import { NAV, SITE } from '../../data/site'
import { SERVICES } from '../../data/services'
import { PlaceholderTag } from '../ui/PlaceholderTag'
import { Cta } from '../ui/Cta'
import { Logo } from '../ui/Logo'
import { scrollToTarget, useLenis } from './lenis'

export function Footer() {
  const lenis = useLenis()
  const c = SITE.contact
  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-ink text-ivory">
      <div className="bg-grid-dark absolute inset-0 opacity-60" aria-hidden />
      <div className="container-x relative pt-24 pb-10 md:pt-32">
        <div className="grid gap-12 border-b border-ivory/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label text-bronze-light">Start a conversation</p>
            <p className="mt-6 font-serif text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.95]">
              Have a project <em className="text-bronze-light">in mind?</em>
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Cta to="/contact" variant="bronze">
                Discuss Your Project
              </Cta>
              <Cta href={c.whatsapp.href} variant="outline-light" external>
                WhatsApp
              </Cta>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="label mb-5 opacity-50">Pages</p>
              <ul className="space-y-2.5 text-[0.95rem]">
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="link-draw opacity-80 hover:opacity-100">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-5 opacity-50">Services</p>
              <ul className="space-y-2.5 text-[0.95rem]">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="link-draw opacity-80 hover:opacity-100">
                      {s.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="label mb-5 opacity-50">Contact</p>
              <ul className="space-y-3 text-[0.95rem]">
                {[c.phone, c.email].map((item) => (
                  <li key={item.label} className="flex flex-col items-start gap-1">
                    <a href={item.href} className="link-draw opacity-80 hover:opacity-100">
                      {item.display}
                    </a>
                    {item.placeholder && <PlaceholderTag tone="dark" />}
                  </li>
                ))}
                <li className="opacity-70">
                  {SITE.location.city}, {SITE.location.region}, {SITE.location.country}
                </li>
                <li className="opacity-50">Serving clients across {SITE.serviceArea}</li>
              </ul>
            </div>
          </div>
        </div>

        <div aria-hidden className="pointer-events-none select-none py-8 md:py-4">
          <p className="font-serif text-[clamp(4.5rem,25vw,30rem)] leading-[0.78] tracking-[-0.045em] text-ivory/[0.07] whitespace-nowrap">Sai-Shivam</p>
        </div>

        <div className="flex flex-col gap-6 border-t border-ivory/10 pt-8 text-sm text-ivory/60 md:flex-row md:items-center md:justify-between">
          <Logo className="text-ivory" />
          <p>
            © {__BUILD_YEAR__} {SITE.name} · {SITE.location.city}, {SITE.location.region}
          </p>
          <p className="max-w-sm text-xs text-ivory/40">Project visuals marked “Sample” are illustrative 3D renders, not photographs of completed work.</p>
          <button
            type="button"
            onClick={() => scrollToTarget(lenis, 0)}
            className="group inline-flex items-center gap-2 self-start text-ivory/80 hover:text-ivory md:self-auto"
          >
            Back to top
            <span className="grid size-9 place-items-center rounded-full border border-ivory/20 transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp className="size-4" strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
