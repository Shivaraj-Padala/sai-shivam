import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { ProjectImage } from '../../data/projects'
import { img } from '../../lib/assets'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { useLenis } from '../layout/lenis'

export function Lightbox({ images, index, onClose, onIndex }: { images: ProjectImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const lenis = useLenis()
  const open = index !== null

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      lenis?.stop()
      if (!prefersReducedMotion()) gsap.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.5 })
    } else if (!open && d.open) {
      d.close()
      lenis?.start()
    }
  }, [open, lenis])

  useEffect(() => {
    if (index === null || !imgRef.current || prefersReducedMotion()) return
    gsap.fromTo(imgRef.current, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out' })
  }, [index])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onIndex(((index ?? 0) + 1) % images.length)
      if (e.key === 'ArrowLeft') onIndex(((index ?? 0) - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, images.length, onIndex])

  const cur = index !== null ? images[index] : null
  const src = cur ? img(cur.src) : null
  return (
    <dialog
      ref={ref}
      aria-label="Image viewer"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-ivory backdrop:bg-ink/60"
    >
      {cur && src && (
        <div className="flex h-full flex-col">
          <div className="container-x flex h-(--header-h) items-center justify-between">
            <p className="label text-ivory/60">
              {String((index ?? 0) + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </p>
            <button type="button" onClick={onClose} aria-label="Close image viewer" className="grid size-11 place-items-center rounded-full border border-ivory/25">
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 md:px-20">
            <img ref={imgRef} src={src.src} srcSet={src.srcSet} sizes="90vw" alt={cur.alt} className="max-h-[78vh] w-auto max-w-full object-contain" />
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => onIndex(((index ?? 0) - 1 + images.length) % images.length)} aria-label="Previous image" className="absolute left-3 grid size-12 place-items-center rounded-full bg-ivory/10 backdrop-blur hover:bg-ivory/20 md:left-6">
                  <ArrowLeft className="size-5" strokeWidth={1.5} />
                </button>
                <button type="button" onClick={() => onIndex(((index ?? 0) + 1) % images.length)} aria-label="Next image" className="absolute right-3 grid size-12 place-items-center rounded-full bg-ivory/10 backdrop-blur hover:bg-ivory/20 md:right-6">
                  <ArrowRight className="size-5" strokeWidth={1.5} />
                </button>
              </>
            )}
          </div>
          <p className="container-x py-6 text-center text-sm text-ivory/60">{cur.caption ?? cur.alt}</p>
        </div>
      )}
    </dialog>
  )
}
