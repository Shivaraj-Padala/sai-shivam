import { useRef, useState } from 'react'
import { CATEGORIES, type Project, type ProjectCategory } from '../../data/projects'
import { Flip, gsap, prefersReducedMotion } from '../../lib/motion'
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect'
import { ProjectCard } from './ProjectCard'

type Filter = 'all' | ProjectCategory

/** Editorial rhythm for the grid: column spans + aspect ratios by visible index. */
const PATTERN = [
  { span: 'md:col-span-7', aspect: 'aspect-[4/3]' },
  { span: 'md:col-span-5 md:mt-24', aspect: 'aspect-[4/5]' },
  { span: 'md:col-span-5', aspect: 'aspect-[4/5]' },
  { span: 'md:col-span-7 md:mt-16', aspect: 'aspect-[4/3]' },
  { span: 'md:col-span-6', aspect: 'aspect-[16/11]' },
  { span: 'md:col-span-6 md:mt-20', aspect: 'aspect-[16/11]' },
]

export function ProjectGrid({ projects, showEmptyHint = true }: { projects: Project[]; showEmptyHint?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all')
  const gridRef = useRef<HTMLDivElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)
  const available = CATEGORIES.filter((c) => projects.some((p) => p.category === c.id))
  const visible = projects.filter((p) => filter === 'all' || p.category === filter)

  const choose = (f: Filter) => {
    if (f === filter) return
    if (gridRef.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll('[data-flip]'))
    }
    setFilter(f)
  }

  useIsomorphicLayoutEffect(() => {
    const state = flipState.current
    if (!state) return
    flipState.current = null
    Flip.from(state, {
      duration: 0.9,
      ease: 'expo.inOut',
      absolute: true,
      nested: true,
      prune: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', delay: 0.2 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.45, ease: 'power2.in' }),
    })
  }, [filter])

  const order = new Map(visible.map((p, i) => [p.slug, i]))
  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="-mx-1 mb-12 flex flex-wrap gap-2" data-reveal="">
        {[{ id: 'all' as Filter, label: 'All work' }, ...available].map((c) => {
          const active = filter === c.id
          const count = c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => choose(c.id)}
              className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all duration-500 ${
                active ? 'border-char bg-char text-ivory' : 'border-char/15 text-char/75 hover:border-char/50 hover:text-char'
              }`}
            >
              {c.label}
              <sup className={`label !text-[0.55rem] ${active ? 'text-bronze-light' : 'text-stone'}`}>{String(count).padStart(2, '0')}</sup>
            </button>
          )
        })}
      </div>

      <div ref={gridRef} className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
        {projects.map((p, i) => {
          const index = order.get(p.slug)
          const show = index !== undefined
          const pat = PATTERN[(index ?? i) % PATTERN.length]
          return (
            <div key={p.slug} data-flip="" data-flip-id={p.slug} className={`${pat.span} ${show ? '' : 'hidden'}`} aria-hidden={!show}>
              <ProjectCard project={p} aspect={pat.aspect} index={index} sizes="(min-width: 768px) 55vw, 100vw" />
            </div>
          )
        })}
      </div>
      {showEmptyHint && visible.length === 0 && <p className="py-20 text-center text-stone">No projects in this category yet — check back soon.</p>}
      <p aria-live="polite" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>
    </div>
  )
}
