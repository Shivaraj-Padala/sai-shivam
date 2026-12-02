import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { NAV } from '../../data/site'
import { Logo } from '../ui/Logo'
import { MobileMenu } from './MobileMenu'

type Theme = 'dark' | 'light'

/**
 * Sticky header that hides on scroll-down, returns on scroll-up and
 * switches between light/dark ink based on the section beneath it.
 */
export function Header() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    let lastY = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setScrolled(y > 24)
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 240)
        lastY = y
      }
      const probeY = 36
      const els = document.elementsFromPoint(window.innerWidth / 2, probeY)
      const section = els.find((el) => !headerRef.current?.contains(el))?.closest<HTMLElement>('[data-theme]')
      setTheme((section?.dataset.theme as Theme) || 'light')
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [pathname])

  const dark = theme === 'dark'
  const ink = dark ? 'text-ivory' : 'text-char'
  const glass = scrolled ? (dark ? 'bg-char/55 border-ivory/10' : 'bg-ivory/70 border-char/10') : 'bg-transparent border-transparent'

  return (
    <>
      <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-full bg-bronze px-4 py-2 text-sm font-medium text-ink">
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-(--ease-arch) ${hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div
          className={`border-b backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,color] duration-500 ${glass} ${ink}`}
        >
          <div className="container-x flex h-(--header-h) items-center justify-between gap-6">
            <Link to="/" aria-label="Sai-Shivam — home" className="relative z-10">
              <Logo />
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                     
                      className={({ isActive }) =>
                        `group relative flex items-center gap-2 rounded-full px-4 py-2 text-[0.92rem] transition-opacity ${isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            aria-hidden
                            className={`size-1.5 rounded-full bg-bronze transition-transform duration-500 ease-(--ease-arch) ${isActive ? 'scale-100' : 'scale-0 group-hover:scale-75'}`}
                          />
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                to="/contact"
               
                className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-[0.9rem] font-medium transition-colors duration-500 md:inline-flex ${dark ? 'bg-ivory text-char hover:bg-bronze-light' : 'bg-char text-ivory hover:bg-bronze-deep'}`}
              >
                Discuss Your Project
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className={`flex h-11 items-center gap-3 rounded-full border px-4 text-sm lg:hidden ${dark ? 'border-ivory/25' : 'border-char/20'}`}
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
              >
                <span>Menu</span>
                <span aria-hidden className="flex w-5 flex-col gap-[5px]">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-3/5 bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
