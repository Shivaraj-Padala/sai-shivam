import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router'
import { X } from 'lucide-react'
import { NAV, SITE } from '../../data/site'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { useLenis } from './lenis'
import { PlaceholderTag } from '../ui/PlaceholderTag'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const lenis = useLenis()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    const reduce = prefersReducedMotion()
    if (open && !d.open) {
      d.showModal()
      lenis?.stop()
      if (!reduce) {
        gsap.fromTo(d, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
        gsap.fromTo(
          d.querySelectorAll('[data-menu-item]'),
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: 0.35 },
        )
        gsap.fromTo(d.querySelectorAll('[data-menu-fade]'), { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 0.6 })
      }
    } else if (!open && d.open) {
      lenis?.start()
      if (reduce) d.close()
      else gsap.to(d, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'expo.inOut', onComplete: () => d.close() })
    }
  }, [open, lenis])

  return (
    <dialog
      ref={ref}
      aria-label="Site menu"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-char p-0 text-ivory backdrop:bg-transparent"
    >
      <div className="bg-grid-dark flex h-full flex-col">
        <div className="container-x flex h-(--header-h) items-center justify-between">
          <span className="label opacity-60">Menu</span>
          <button type="button" onClick={onClose} className="grid size-11 place-items-center rounded-full border border-ivory/25" aria-label="Close menu">
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>
        <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center">
          <ul className="space-y-1">
            {NAV.map((item, i) => (
              <li key={item.to} className="overflow-hidden">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  data-menu-item=""
                  className={({ isActive }) => `flex items-baseline gap-4 py-1 ${isActive ? 'text-bronze-light' : ''}`}
                >
                  <span className="label w-8 opacity-50">0{i + 1}</span>
                  <span className="font-serif text-[clamp(2.75rem,12vw,5rem)] leading-none">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div data-menu-fade="" className="container-x grid gap-4 border-t border-ivory/10 py-6 text-sm sm:grid-cols-3">
          <a href={SITE.contact.phone.href} className="flex flex-wrap items-center gap-2 opacity-80">
            {SITE.contact.phone.display} {SITE.contact.phone.placeholder && <PlaceholderTag tone="dark" />}
          </a>
          <a href={SITE.contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className="flex flex-wrap items-center gap-2 opacity-80">
            WhatsApp {SITE.contact.whatsapp.placeholder && <PlaceholderTag tone="dark" />}
          </a>
          <p className="opacity-60">
            {SITE.location.city}, {SITE.location.region}
          </p>
        </div>
      </div>
    </dialog>
  )
}
