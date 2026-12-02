import { useEffect, useState } from 'react'
import { useLenis, scrollToTarget } from '../layout/lenis'

/** Fixed right-edge index showing the active home section (desktop). */
export function SectionIndex({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [items])

  return (
    <nav
      aria-label="Page sections"
      className={`fixed top-1/2 right-2 z-40 hidden -translate-y-1/2 transition-opacity duration-700 xl:block ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <ul className="flex flex-col items-end gap-0.5 rounded-full border border-char/10 bg-ivory/85 px-1 py-2 text-char shadow-[0_10px_30px_-12px_rgb(0_0_0/0.25)] backdrop-blur-md">
        {items.map((it, i) => {
          const on = active === it.id
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget(lenis, `#${it.id}`)
                }}
                aria-current={on ? 'true' : undefined}
                aria-label={it.label}
                className="group relative grid size-7 place-items-center rounded-full"
              >
                <span className="label pointer-events-none absolute right-full mr-2 rounded-full bg-char px-2 py-1 whitespace-nowrap text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {it.label}
                </span>
                <span className={`label !text-[0.6rem] transition-colors ${on ? 'text-bronze-deep' : 'opacity-40'}`}>0{i + 1}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
