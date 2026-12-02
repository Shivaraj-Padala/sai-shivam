/**
 * Enquiry submission — validation, spam checks and delivery.
 *
 * Delivery is configured at build time with ONE of these env variables
 * (see README → "Connecting the enquiry form"):
 *
 *   VITE_ENQUIRY_ENDPOINT   Your own endpoint, e.g. the included Google Apps
 *                           Script (stores in a Google Sheet + emails you).
 *   VITE_WEB3FORMS_KEY      Web3Forms access key (emails you).
 *   VITE_FORMSPREE_ID       Formspree form id (emails you + dashboard).
 */
import { SERVICES } from '../data/services'
import { SITE } from '../data/site'

export const PROJECT_TYPES = ['Residential', 'Commercial', 'Layout', 'Other'] as const
export const BUDGETS = ['Under ₹25 lakh', '₹25 – 50 lakh', '₹50 lakh – ₹1 crore', 'Above ₹1 crore', 'Not decided yet'] as const
export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), 'Complete project (multiple services)', 'Not sure yet'] as const

export interface Enquiry {
  name: string
  phone: string
  email: string
  location: string
  service: string
  projectType: string
  budget: string
  message: string
}

export type Errors = Partial<Record<keyof Enquiry, string>>

export const EMPTY: Enquiry = { name: '', phone: '', email: '', location: '', service: '', projectType: '', budget: '', message: '' }

const PHONE_RE = /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/
const INTL_PHONE_RE = /^\+?[1-9][\d\s-]{7,16}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(v: Enquiry): Errors {
  const e: Errors = {}
  const name = v.name.trim()
  if (name.length < 2) e.name = 'Please enter your full name.'
  else if (name.length > 80) e.name = 'Name is too long.'
  const phone = v.phone.trim()
  if (!phone) e.phone = 'Please enter a phone number so we can call you back.'
  else if (!PHONE_RE.test(phone) && !INTL_PHONE_RE.test(phone)) e.phone = 'Please enter a valid phone number, e.g. 98765 43210.'
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'This email address doesn’t look right.'
  if (v.location.trim().length < 2) e.location = 'Where is the project? A town or area is enough.'
  if (!v.service) e.service = 'Please choose a service.'
  if (!v.projectType) e.projectType = 'Please choose a project type.'
  const msg = v.message.trim()
  if (msg.length < 15) e.message = 'Please share a little more about your requirements (at least 15 characters).'
  else if (msg.length > 2000) e.message = 'Please keep your message under 2000 characters.'
  else if ((msg.match(/https?:\/\//g) ?? []).length > 2) e.message = 'Please remove the links from your message.'
  return e
}

export type SubmitResult =
  | { ok: true; simulated?: boolean }
  | { ok: false; reason: 'not-configured' | 'network' | 'server' | 'rate-limited'; message?: string }

const RATE_KEY = 'ss-enquiry-log'

function rateLimited() {
  try {
    const now = Date.now()
    const log: number[] = JSON.parse(localStorage.getItem(RATE_KEY) ?? '[]').filter((t: number) => now - t < 10 * 60_000)
    return log.length >= 3
  } catch {
    return false
  }
}
function logSubmit() {
  try {
    const now = Date.now()
    const log: number[] = JSON.parse(localStorage.getItem(RATE_KEY) ?? '[]').filter((t: number) => now - t < 10 * 60_000)
    log.push(now)
    localStorage.setItem(RATE_KEY, JSON.stringify(log))
  } catch {
    /* storage unavailable — ignore */
  }
}

export function isConfigured() {
  const env = import.meta.env
  return Boolean(env.VITE_ENQUIRY_ENDPOINT || env.VITE_WEB3FORMS_KEY || env.VITE_FORMSPREE_ID)
}

/**
 * @param trap  honeypot value + form start time (ms) for bot detection
 */
export async function submitEnquiry(data: Enquiry, trap: { honeypot: string; startedAt: number }): Promise<SubmitResult> {
  // Bots: silently pretend success so they don't retry.
  if (trap.honeypot || Date.now() - trap.startedAt < 2500) return { ok: true, simulated: true }
  if (rateLimited()) return { ok: false, reason: 'rate-limited' }

  const env = import.meta.env
  const payload = {
    ...Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v).trim()])),
    source: typeof location !== 'undefined' ? location.href : '',
    submittedAt: new Date().toISOString(),
    elapsedMs: Date.now() - trap.startedAt,
  }
  const subject = `New enquiry — ${data.service || 'Website'} — ${data.name}`

  let req: { url: string; init: RequestInit } | null = null
  if (env.VITE_ENQUIRY_ENDPOINT) {
    // text/plain avoids a CORS preflight (required for Google Apps Script).
    req = { url: env.VITE_ENQUIRY_ENDPOINT, init: { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) } }
  } else if (env.VITE_WEB3FORMS_KEY) {
    req = {
      url: 'https://api.web3forms.com/submit',
      init: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: env.VITE_WEB3FORMS_KEY, subject, from_name: `${SITE.name} website`, botcheck: '', ...payload }),
      },
    }
  } else if (env.VITE_FORMSPREE_ID) {
    req = {
      url: `https://formspree.io/f/${env.VITE_FORMSPREE_ID}`,
      init: { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: subject, ...payload }) },
    }
  }

  if (!req) return { ok: false, reason: 'not-configured' }

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 15_000)
  try {
    const res = await fetch(req.url, { ...req.init, signal: ctrl.signal })
    let body: { ok?: boolean; success?: boolean; error?: string; message?: string } = {}
    try {
      body = await res.json()
    } catch {
      /* non-JSON response */
    }
    if (!res.ok || body.ok === false || body.success === false) {
      return { ok: false, reason: 'server', message: body.error ?? body.message }
    }
    logSubmit()
    return { ok: true }
  } catch {
    return { ok: false, reason: 'network' }
  } finally {
    clearTimeout(timer)
  }
}

/** Plain-text summary used for WhatsApp / email fallbacks. */
export function summary(v: Enquiry) {
  return [
    `Hello ${SITE.name}, I'd like to discuss a project.`,
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    `Location: ${v.location}`,
    `Service: ${v.service}`,
    `Project type: ${v.projectType}`,
    v.budget && `Budget: ${v.budget}`,
    `Requirements: ${v.message}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function whatsappLink(v: Enquiry) {
  const base = SITE.contact.whatsapp.href ?? 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(summary(v))}`
}

export function mailtoLink(v: Enquiry) {
  const to = (SITE.contact.email.href ?? 'mailto:').replace(/^mailto:/, '')
  return `mailto:${to}?subject=${encodeURIComponent(`Project enquiry — ${v.name}`)}&body=${encodeURIComponent(summary(v))}`
}
