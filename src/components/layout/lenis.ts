import { createContext, useContext } from 'react'
import type Lenis from 'lenis'

export const LenisContext = createContext<Lenis | null>(null)

export const useLenis = () => useContext(LenisContext)

/** Smoothly scroll to an element selector or a y position. */
export function scrollToTarget(lenis: Lenis | null, target: string | number, immediate = false) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === 'string' ? -80 : 0, immediate, force: true })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' })
  }
}
