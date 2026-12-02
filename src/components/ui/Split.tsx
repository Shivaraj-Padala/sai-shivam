import type { ElementType, ReactNode } from 'react'

interface SplitProps {
  /** Text to split into word masks. Wrap words in *asterisks* for the accent style. */
  text: string
  as?: ElementType
  className?: string
  accentClassName?: string
  intro?: number
  id?: string
}

/**
 * Renders a headline as masked words so it can be revealed word-by-word.
 * Server-rendered and readable without JavaScript.
 */
export function Split({ text, as: Tag = 'h2', className, accentClassName = 'italic text-bronze', intro, id }: SplitProps) {
  const tokens = text.split(/(\*[^*]+\*|\n)/g).filter(Boolean)
  const out: ReactNode[] = []
  let k = 0
  for (const tok of tokens) {
    if (tok === '\n') {
      out.push(<br key={k++} />)
      continue
    }
    const accent = tok.startsWith('*') && tok.endsWith('*')
    const words = (accent ? tok.slice(1, -1) : tok).split(/(\s+)/)
    for (const w of words) {
      if (!w) continue
      if (/^\s+$/.test(w)) {
        out.push(' ')
        continue
      }
      out.push(
        <span className="split-mask" key={k++}>
          <span className={`split-word ${accent ? accentClassName : ''}`}>{w}</span>
        </span>,
      )
    }
  }
  return (
    <Tag id={id} className={className} data-split="" {...(intro !== undefined ? { 'data-intro': intro } : {})}>
      {out}
    </Tag>
  )
}
