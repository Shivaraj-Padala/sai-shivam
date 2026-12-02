import { useRef, type ReactNode } from 'react'
import { useReveal } from '../../lib/useReveal'

/** Wraps each route: runs intro + scroll animations for everything inside. */
export function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
