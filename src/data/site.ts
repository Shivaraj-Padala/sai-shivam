/**
 * ─────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single place to edit business details.
 * ─────────────────────────────────────────────────────────────────────
 *  Anything marked `placeholder: true` is shown on the site with a small
 *  "Placeholder" tag until you replace it and set the flag to false.
 *  Do not publish invented numbers, names, licences or affiliations.
 */

export interface ContactItem {
  label: string
  display: string
  href?: string
  placeholder: boolean
}

export const SITE = {
  name: 'Sai-Shivam',
  legalName: 'Sai-Shivam',
  shortTagline: 'Plan · Design · Build · Approve',
  businessType: 'Independent Building Planning, Design, Construction & Liaisoning Services',
  description:
    'Sai-Shivam is an independent building planning, architectural design, construction and building-permission consultancy based in Hubballi, Karnataka — helping clients across Karnataka from first sketch to finished building.',
  location: {
    city: 'Hubballi',
    region: 'Karnataka',
    country: 'India',
    countryCode: 'IN',
    /** Coordinates of Hubballi city (not the office). */
    coords: '15.3647° N, 75.1240° E',
  },
  serviceArea: 'Karnataka',

  contact: {
    phone: {
      label: 'Phone',
      display: '+91 00000 00000',
      href: 'tel:+910000000000',
      placeholder: true,
    } as ContactItem,
    whatsapp: {
      label: 'WhatsApp',
      display: 'Chat on WhatsApp',
      /** Format: https://wa.me/91XXXXXXXXXX (country code, no + or spaces) */
      href: 'https://wa.me/910000000000',
      placeholder: true,
    } as ContactItem,
    email: {
      label: 'Email',
      display: 'hello@your-domain.in',
      href: 'mailto:hello@your-domain.in',
      placeholder: true,
    } as ContactItem,
    address: {
      label: 'Studio',
      display: 'Office address, Hubballi, Karnataka',
      placeholder: true,
    } as ContactItem,
    hours: {
      label: 'Hours',
      display: 'Mon – Sat · Add your working hours',
      placeholder: true,
    } as ContactItem,
  },

  /**
   * Google Maps embed. Replace with your exact office location:
   * Google Maps → Share → Embed a map → copy the iframe `src`.
   * The current value only points at Hubballi city.
   */
  map: {
    embedUrl: 'https://www.google.com/maps?q=Hubballi,+Karnataka,+India&output=embed',
    linkUrl: 'https://maps.google.com/?q=Hubballi,+Karnataka,+India',
    placeholder: true,
  },

  social: [] as { label: string; href: string }[],

  /** Show "Placeholder" / "Sample" markers on unverified content. */
  showPlaceholderMarkers: true,
} as const

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
] as const
