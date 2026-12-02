import type { RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from './motion'
import { takeIntroDelay } from './transitionState'

/**
 * Declarative scroll animations. Inside `scope`, elements opt in with:
 *  - data-intro="0..n"     plays immediately on page enter (ordered)
 *  - data-split            word-mask headline reveal on scroll
 *  - data-reveal           fade + rise on scroll (data-delay optional)
 *  - data-stagger          staggers its direct children on scroll
 *  - data-clip             image wipe reveal (inner <img> settles from scale)
 *  - data-parallax="0.2"   scrubbed vertical drift (fraction of height)
 *  - data-draw             SVG paths with pathLength=1 draw on scroll
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      const reduce = prefersReducedMotion()
      const q = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel))

      // ---------- intro (above the fold) ----------
      const intro = q('[data-intro]').sort((a, b) => Number(a.dataset.intro || 0) - Number(b.dataset.intro || 0))
      const extra = takeIntroDelay()
      if (!reduce) {
        intro.forEach((el) => {
          const delay = 0.15 + extra + Number(el.dataset.intro || 0) * 0.12
          const words = el.querySelectorAll('.split-word')
          gsap.set(el, { opacity: 1 })
          if (words.length) {
            gsap.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.06, delay })
          } else if (el.hasAttribute('data-clip')) {
            clipIn(el, delay)
          } else {
            gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', delay })
          }
        })
      } else {
        gsap.set(intro, { opacity: 1 })
      }
      document.documentElement.classList.add('app-ready')
      if (reduce) return

      // ---------- headlines ----------
      q('[data-split]:not([data-intro])').forEach((el) => {
        const words = el.querySelectorAll('.split-word')
        if (!words.length) return
        gsap.fromTo(
          words,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })

      // ---------- simple reveals ----------
      q('[data-reveal]:not([data-intro])').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: Number(el.dataset.y ?? 36) },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'expo.out',
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      })

      q('[data-stagger]').forEach((el) => {
        const kids = Array.from(el.children)
        gsap.fromTo(
          kids,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'expo.out',
            stagger: Number(el.dataset.stagger || 0.08),
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })

      // ---------- image clip reveals ----------
      q('[data-clip]:not([data-intro])').forEach((el) => {
        const tl = clipIn(el, 0, true)
        ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => tl.play() })
      })

      // ---------- parallax ----------
      q('[data-parallax]').forEach((el) => {
        const amt = Number(el.dataset.parallax || 0.15)
        gsap.fromTo(
          el,
          { yPercent: -amt * 50 },
          {
            yPercent: amt * 50,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      // ---------- svg line drawing ----------
      q<SVGGeometryElement>('[data-draw] [pathLength]').forEach((path) => {
        const host = path.closest('[data-draw]') as Element
        gsap.fromTo(
          path,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.8,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: host, start: 'top 85%', once: true },
          },
        )
      })
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  )
}

function clipIn(el: HTMLElement, delay = 0, paused = false) {
  const inner = el.querySelector('img, video, canvas')
  const dir = el.dataset.clip || 'up'
  const from =
    dir === 'left' ? 'inset(0 100% 0 0)' : dir === 'right' ? 'inset(0 0 0 100%)' : dir === 'center' ? 'inset(50% 50% 50% 50%)' : 'inset(100% 0 0 0)'
  const tl = gsap.timeline({ paused, delay })
  tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' })
  if (inner) tl.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 2, ease: 'expo.out' }, 0)
  return tl
}
