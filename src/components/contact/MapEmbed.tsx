import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { SITE } from '../../data/site'
import { PlaceholderTag } from '../ui/PlaceholderTag'

/** Click-to-load Google Map (no third-party requests until the visitor asks). */
export function MapEmbed() {
  const [load, setLoad] = useState(false)
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-char text-ivory md:aspect-[21/9]">
      {load ? (
        <iframe
          title={`Map of ${SITE.location.city}, ${SITE.location.region}`}
          src={SITE.map.embedUrl}
          className="absolute inset-0 size-full border-0 grayscale-[0.6]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="bg-grid-dark absolute inset-0">
          <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full text-ivory/15" aria-hidden fill="none" stroke="currentColor">
            <path d="M-20 220 C160 180 260 260 420 210 S700 120 840 160" strokeWidth="10" />
            <path d="M300 -10 L360 360" strokeWidth="6" />
            <path d="M560 -10 C520 120 600 220 540 360" strokeWidth="6" />
            <path d="M-20 90 H840" strokeWidth="3" />
            <circle cx="400" cy="170" r="70" strokeDasharray="4 6" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-bronze text-ink">
              <MapPin className="size-6" strokeWidth={1.5} />
            </span>
            <p className="font-serif text-3xl">
              {SITE.location.city}, {SITE.location.region}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button type="button" onClick={() => setLoad(true)} className="rounded-full bg-ivory px-5 py-2.5 text-sm font-medium text-char hover:bg-white">
                Load Google Map
              </button>
              <a href={SITE.map.linkUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ivory/30 px-5 py-2.5 text-sm hover:border-ivory/70">
                Open in Google Maps
              </a>
            </div>
            {SITE.map.placeholder && <PlaceholderTag tone="dark" label="Exact office pin to be added" />}
          </div>
        </div>
      )}
    </div>
  )
}
