import { SITE } from './data/site'
import { SERVICES, serviceBySlug } from './data/services'
import { PROJECTS, projectBySlug, categoryLabel } from './data/projects'

export interface PageMeta {
  title: string
  description: string
  image?: string
  status?: number
}

const brand = SITE.name
const loc = `${SITE.location.city}, ${SITE.location.region}`

/** Resolve meta tags for a path (without base). Used by SSG and client. */
export function getMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/'
  const parts = path.split('/').filter(Boolean)

  if (path === '/')
    return {
      title: `${brand} — Building Planning, Architectural Design, Construction & Approvals in ${loc}`,
      description: SITE.description,
      image: 'images/hero/dusk-1600.webp',
    }
  if (path === '/about')
    return {
      title: `About — ${brand} | Independent Building Consultancy, ${loc}`,
      description: `${brand} is an independent practice in ${loc} offering building planning, architectural design, construction, building permissions and layout works across ${SITE.serviceArea}.`,
      image: 'images/services/design-1600.webp',
    }
  if (path === '/services')
    return {
      title: `Services — Planning, Design, Construction, Permissions & Layouts | ${brand}`,
      description: `Explore ${brand}'s services: ${SERVICES.map((s) => s.title).join(', ')} — all under one roof in ${loc}.`,
      image: 'images/services/planning-1600.webp',
    }
  if (parts[0] === 'services' && parts[1]) {
    const s = serviceBySlug(parts[1])
    if (s)
      return {
        title: `${s.title} in ${loc} | ${brand}`,
        description: s.summary,
        image: `images/${s.image}-1600.webp`,
      }
  }
  if (path === '/projects')
    return {
      title: `Projects — Residential, Commercial, Layouts & Construction | ${brand}`,
      description: `Selected work by ${brand} across residential and commercial buildings, plans, 3D elevations, layouts and construction.`,
      image: `images/${PROJECTS[0].cover.src}-1600.webp`,
    }
  if (parts[0] === 'projects' && parts[1]) {
    const p = projectBySlug(parts[1])
    if (p)
      return {
        title: `${p.title} — ${categoryLabel(p.category)} | ${brand}`,
        description: p.summary,
        image: `images/${p.cover.src}-1600.webp`,
      }
  }
  if (path === '/contact')
    return {
      title: `Contact — Discuss Your Project | ${brand}, ${loc}`,
      description: `Planning to build something? Send an enquiry to ${brand} for building planning, design, construction, approvals or layout works in ${SITE.serviceArea}.`,
      image: 'images/hero/dusk-1600.webp',
    }
  return { title: `Page not found | ${brand}`, description: SITE.description, status: 404 }
}

/** Every route to prerender. */
export function allPaths() {
  return [
    '/',
    '/about',
    '/services',
    ...SERVICES.map((s) => `/services/${s.slug}`),
    '/projects',
    ...PROJECTS.map((p) => `/projects/${p.slug}`),
    '/contact',
  ]
}

export function structuredData(siteUrl: string) {
  const c = SITE.contact
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: SITE.name,
    description: SITE.description,
    url: siteUrl,
    image: `${siteUrl}images/hero/dusk-1600.webp`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
    },
    areaServed: { '@type': 'State', name: SITE.serviceArea },
    knowsAbout: SERVICES.map((s) => s.title),
    makesOffer: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.summary },
    })),
  }
  if (!c.phone.placeholder) data.telephone = c.phone.display
  if (!c.email.placeholder) data.email = c.email.display
  return data
}
