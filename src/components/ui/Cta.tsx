import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Variant = 'light' | 'dark' | 'bronze' | 'outline-light' | 'outline-dark'

const styles: Record<Variant, string> = {
  light: 'bg-ivory text-char hover:bg-white',
  dark: 'bg-char text-ivory hover:bg-ink',
  bronze: 'bg-bronze text-ink hover:bg-bronze-light',
  'outline-light': 'border border-ivory/30 text-ivory hover:border-ivory/70 hover:bg-ivory/5 backdrop-blur-md',
  'outline-dark': 'border border-char/25 text-char hover:border-char/60',
}
const dot: Record<Variant, string> = {
  light: 'bg-char text-ivory',
  dark: 'bg-ivory text-char',
  bronze: 'bg-ink text-bronze-light',
  'outline-light': 'bg-ivory text-char',
  'outline-dark': 'bg-char text-ivory',
}

interface CtaProps {
  to?: string
  href?: string
  children: ReactNode
  variant?: Variant
  className?: string
  icon?: ReactNode
  onClick?: () => void
  external?: boolean
}

export function Cta({ to, href, children, variant = 'light', className = '', icon, onClick, external }: CtaProps) {
  const cls = `group/cta relative inline-flex h-13 items-center gap-4 rounded-full pl-6 pr-1.5 text-[0.95rem] font-medium tracking-tight transition-colors duration-500 ${styles[variant]} ${className}`
  const inner = (
    <>
      <span className="relative overflow-hidden">
        <span className="block transition-transform duration-500 ease-(--ease-arch) group-hover/cta:-translate-y-full">{children}</span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-(--ease-arch) group-hover/cta:translate-y-0">
          {children}
        </span>
      </span>
      <span className={`grid size-10 place-items-center rounded-full transition-transform duration-500 ease-(--ease-arch) group-hover/cta:rotate-45 ${dot[variant]}`}>
        {icon ?? <ArrowUpRight className="size-4" strokeWidth={1.6} />}
      </span>
    </>
  )
  if (to)
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {inner}
      </Link>
    )
  return (
    <a href={href} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {inner}
    </a>
  )
}

export function ArrowLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`group/al inline-flex items-center gap-2 font-medium ${className}`}>
      <span className="link-draw pb-0.5">{children}</span>
      <ArrowUpRight className="size-4 transition-transform duration-500 ease-(--ease-arch) group-hover/al:translate-x-0.5 group-hover/al:-translate-y-0.5" strokeWidth={1.6} />
    </Link>
  )
}
