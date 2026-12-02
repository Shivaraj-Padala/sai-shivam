import { Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { SmoothScroll } from './SmoothScroll'
import { useLenis } from './lenis'
import { PageTransition } from './PageTransition'
import { getMeta } from '../../seo'
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect'
import { ScrollTrigger } from '../../lib/motion'

function RouteEffects() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()

  // Reset scroll before paint so view transitions capture the new page at the top.
  useIsomorphicLayoutEffect(() => {
    if (hash) return
    lenis?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) setTimeout(() => (lenis ? lenis.scrollTo(el as HTMLElement, { offset: -80 }) : el.scrollIntoView()), 60)
    }
    // keep meta tags in sync for client-side navigation
    const meta = getMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      const origin = new URL(canonical.getAttribute('href') ?? location.href).origin
      const path = `${import.meta.env.BASE_URL}${pathname.replace(/^\//, '')}`.replace(/\/?$/, '/')
      canonical.setAttribute('href', `${origin}${path}`)
    }
    // layout may shift after fonts/images settle
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [pathname, hash, lenis])

  return null
}

export function Layout() {
  return (
    <SmoothScroll>
      <RouteEffects />
      <PageTransition />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
