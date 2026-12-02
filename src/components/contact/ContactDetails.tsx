import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SITE } from '../../data/site'
import { PlaceholderTag } from '../ui/PlaceholderTag'

export function ContactDetails({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const c = SITE.contact
  const rows = [
    { icon: Phone, item: c.phone },
    { icon: MessageCircle, item: c.whatsapp, external: true },
    { icon: Mail, item: c.email },
    { icon: MapPin, item: { ...c.address, display: c.address.display } },
    { icon: Clock, item: c.hours },
  ]
  const dark = tone === 'dark'
  return (
    <ul className={`divide-y ${dark ? 'divide-ivory/10 border-ivory/10' : 'divide-char/10 border-char/10'} border-y`}>
      {rows.map(({ icon: Icon, item, external }) => {
        const content = (
          <>
            <Icon className={`mt-0.5 size-5 shrink-0 ${dark ? 'text-bronze-light' : 'text-bronze-deep'}`} strokeWidth={1.4} aria-hidden />
            <span className="min-w-0 flex-1">
              <span className={`label block ${dark ? 'text-ivory/45' : 'text-stone'}`}>{item.label}</span>
              <span className="mt-1 block text-[1.05rem]">{item.display}</span>
            </span>
            {item.placeholder && <PlaceholderTag tone={dark ? 'dark' : 'light'} className="self-center" />}
          </>
        )
        return (
          <li key={item.label}>
            {item.href ? (
              <a
                href={item.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`flex items-start gap-4 py-4 transition-colors ${dark ? 'hover:text-bronze-light' : 'hover:text-bronze-deep'}`}
              >
                {content}
              </a>
            ) : (
              <div className="flex items-start gap-4 py-4">{content}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
