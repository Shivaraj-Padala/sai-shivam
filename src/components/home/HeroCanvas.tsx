import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion, ScrollTrigger } from '../../lib/motion'
import { img } from '../../lib/assets'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Lazily boots the Three.js hero once the page is idle. Falls back to a
 * pre-rendered still on devices without WebGL or with Save-Data enabled.
 */
export function HeroCanvas({ trigger }: { trigger: React.RefObject<HTMLElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'fallback'>('loading')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    const capable = hasWebGL() && !nav.connection?.saveData
    const reduced = prefersReducedMotion()
    const small = window.matchMedia('(max-width: 767px)').matches
    const low = small || (nav.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency ?? 8) < 4
    let disposed = false
    let cleanup: (() => void) | undefined

    const boot = async () => {
      if (!capable) {
        setState('fallback')
        return
      }
      try {
        const { HeroScene } = await import('../../three/HeroScene')
        if (disposed) return
        const scene = new HeroScene(canvas, {
          reduced,
          quality: low ? 'low' : 'high',
          offsetX: () => (window.innerWidth >= 1024 ? 0.52 : 0),
        })
        await scene.init()
        if (disposed) {
          scene.dispose()
          return
        }
        setState('ready')

        const io = new IntersectionObserver(([e]) => {
          if (reduced) return
          if (e.isIntersecting && !document.hidden) scene.start()
          else scene.stop()
        })
        io.observe(canvas)
        const ro = new ResizeObserver(() => scene.resize())
        ro.observe(canvas)
        const onPointer = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return
          scene.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
        }
        const onVis = () => (document.hidden ? scene.stop() : !reduced && scene.start())
        window.addEventListener('pointermove', onPointer, { passive: true })
        document.addEventListener('visibilitychange', onVis)
        const st = trigger.current
          ? ScrollTrigger.create({
              trigger: trigger.current,
              start: 'top top',
              end: 'bottom top',
              onUpdate: (self) => scene.setScroll(self.progress),
            })
          : undefined
        if (reduced) scene.setScroll(0)
        cleanup = () => {
          io.disconnect()
          ro.disconnect()
          st?.kill()
          window.removeEventListener('pointermove', onPointer)
          document.removeEventListener('visibilitychange', onVis)
          scene.dispose()
        }
      } catch (err) {
        console.warn('Hero 3D unavailable, showing still image.', err)
        if (!disposed) setState('fallback')
      }
    }

    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300))
    const handle = ric(() => void boot(), { timeout: 1500 })
    return () => {
      disposed = true
      window.cancelIdleCallback?.(handle as number)
      cleanup?.()
    }
  }, [trigger])

  const still = img('hero/dusk')
  return (
    <>
      {state === 'fallback' && (
        <img
          src={still.src}
          srcSet={still.srcSet}
          sizes="(min-width: 1024px) 70vw, 100vw"
          alt="Sample 3D visual of a contemporary residence at dusk"
          className="absolute inset-0 size-full object-cover object-[70%_60%] opacity-80"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`absolute inset-0 size-full transition-opacity duration-[1.6s] ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`}
      />
    </>
  )
}
