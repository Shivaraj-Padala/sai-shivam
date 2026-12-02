import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'

let registered = false
export function registerGsap() {
  if (registered || typeof window === 'undefined') return
  gsap.registerPlugin(ScrollTrigger, Flip, useGSAP)
  gsap.defaults({ ease: 'power3.out', duration: 1 })
  registered = true
}
registerGsap()

export const EASE = {
  arch: 'expo.inOut',
  out: 'expo.out',
  soft: 'power3.out',
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export { gsap, ScrollTrigger, Flip, useGSAP }
