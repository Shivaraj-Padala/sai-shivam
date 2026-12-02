import { useId, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { Picture } from '../ui/Picture'
import type { ProjectImage } from '../../data/projects'

/** Accessible before/after slider (keyboard + pointer via a native range input). */
export function Compare({ before, after, beforeLabel, afterLabel }: { before: ProjectImage; after: ProjectImage; beforeLabel: string; afterLabel: string }) {
  const [pos, setPos] = useState(50)
  const id = useId()
  return (
    <div className="relative aspect-[16/10] select-none overflow-hidden bg-paper">
      <Picture src={after.src} alt={after.alt} className="absolute inset-0 size-full object-cover" sizes="(min-width: 1024px) 80vw, 100vw" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Picture src={before.src} alt={before.alt} className="absolute inset-0 size-full object-cover" sizes="(min-width: 1024px) 80vw, 100vw" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-ivory shadow-[0_0_0_1px_rgb(0_0_0/0.08)]" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-char shadow-lg">
          <MoveHorizontal className="size-5" strokeWidth={1.5} />
        </span>
      </div>
      <span className="label pointer-events-none absolute top-4 left-4 rounded-full bg-char/80 px-3 py-1.5 text-ivory backdrop-blur">{beforeLabel}</span>
      <span className="label pointer-events-none absolute top-4 right-4 rounded-full bg-ivory/85 px-3 py-1.5 text-char backdrop-blur">{afterLabel}</span>
      <label htmlFor={id} className="sr-only">
        Compare {beforeLabel} and {afterLabel}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 size-full cursor-ew-resize appearance-none opacity-0"
        aria-valuetext={`${Math.round(pos)}% ${beforeLabel}`}
      />
    </div>
  )
}
