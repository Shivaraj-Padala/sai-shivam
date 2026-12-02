import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { setIntroDelay } from '../../lib/transitionState'
import { NAV } from '../../data/site'
import { serviceBySlug } from '../../data/services'
import { projectBySlug } from '../../data/projects'
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect'
import { useLenis } from './lenis'

function labelFor(pathname: string) {
  const [a, b] = pathname.split('/').filter(Boolean)
  if (a === 'services' && b) return serviceBySlug(b)?.title ?? 'Services'
  if (a === 'projects' && b) return projectBySlug(b)?.title ?? 'Projects'
  return NAV.find((n) => n.to === `/${a ?? ''}`)?.label ?? 'Sai-Shivam'
}

/**
 * Curtain transition between routes. Internal link clicks are intercepted
 * (capture phase), the curtain covers the screen, the route changes, and
 * the curtain lifts as the new page's intro plays.
 */
export function PageTransition() {
  const curtain = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [label, setLabel] = useState('')
  const pending = useRef(false)
  const busy = useRef(false)
  const lenis = useLenis()

  useEffect(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || !a.href || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin) return
      if (base && !url.pathname.startsWith(base)) return
      const to = url.pathname.slice(base.length) || '/'
      const here = location.pathname.slice(base.length) || '/'
      if (to.replace(/\/$/, '') === here.replace(/\/$/, '')) return // same page / hash links
      if (prefersReducedMotion() || !curtain.current) return
      e.preventDefault()
      if (busy.current) return
      busy.current = true
      setLabel(labelFor(to))
      const el = curtain.current
      gsap.set(el, { y: 0, yPercent: 100, visibility: 'visible' })
      gsap
        .timeline({
          onComplete: () => {
            pending.current = true
            setIntroDelay(0.35)
            navigate(to + url.search + url.hash)
          },
        })
        .to(el, { yPercent: 0, duration: 0.7, ease: 'expo.inOut' })
        .fromTo(el.querySelector('[data-curtain-label]'), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out' }, 0.3)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [navigate])

  // New route committed → lift the curtain
  useIsomorphicLayoutEffect(() => {
    if (!pending.current || !curtain.current) return
    pending.current = false
    lenis?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    const el = curtain.current
    gsap
      .timeline({
        delay: 0.05,
        onComplete: () => {
          gsap.set(el, { visibility: 'hidden', yPercent: 100 })
          busy.current = false
        },
      })
      .to(el.querySelector('[data-curtain-label]'), { yPercent: -60, opacity: 0, duration: 0.45, ease: 'power2.in' })
      .to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, 0.15)
  }, [pathname])

  return (
    <div
      ref={curtain}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] flex items-end bg-char text-ivory"
      style={{ visibility: 'hidden' }}
    >
      <div className="bg-grid-dark absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-bronze" />
      <div className="container-x relative pb-[8vh]">
        <div className="overflow-hidden">
          <p data-curtain-label="" className="font-serif text-[clamp(3rem,10vw,9rem)] leading-none">
            {label}
          </p>
        </div>
      </div>
    </div>
  )
}
