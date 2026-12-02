import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, Check, ChevronDown, Loader2, Mail, MessageCircle, RotateCcw } from 'lucide-react'
import {
  BUDGETS,
  EMPTY,
  PROJECT_TYPES,
  SERVICE_OPTIONS,
  mailtoLink,
  submitEnquiry,
  validate,
  whatsappLink,
  type Enquiry,
  type Errors,
  type SubmitResult,
} from '../../lib/enquiry'
import { SITE } from '../../data/site'
import { gsap, prefersReducedMotion } from '../../lib/motion'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const ORDER: (keyof Enquiry)[] = ['name', 'phone', 'email', 'location', 'service', 'projectType', 'budget', 'message']

export function EnquiryForm({ defaultService = '' }: { defaultService?: string }) {
  const uid = useId()
  const id = (k: string) => `${uid}-${k}`
  const [values, setValues] = useState<Enquiry>({ ...EMPTY, service: defaultService })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Enquiry, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [result, setResult] = useState<SubmitResult | null>(null)
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(0)
  const formRef = useRef<HTMLFormElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const liveRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const set = <K extends keyof Enquiry>(k: K, v: Enquiry[K]) => {
    const next = { ...values, [k]: v }
    setValues(next)
    if (touched[k] || errors[k]) setErrors((e) => ({ ...e, [k]: validate(next)[k] }))
  }
  const blur = (k: keyof Enquiry) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors((e) => ({ ...e, [k]: validate(values)[k] }))
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (status === 'submitting') return
    const errs = validate(values)
    setErrors(errs)
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])))
    const first = ORDER.find((k) => errs[k])
    if (first) {
      const n = Object.keys(errs).length
      if (liveRef.current) liveRef.current.textContent = `Please fix ${n} ${n === 1 ? 'field' : 'fields'} before sending.`
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)
      el?.focus({ preventScroll: false })
      return
    }
    setStatus('submitting')
    const res = await submitEnquiry(values, { honeypot, startedAt: startedAt.current })
    setResult(res)
    setStatus(res.ok ? 'success' : 'error')
  }

  useEffect(() => {
    if (status !== 'success' && status !== 'error') return
    const el = panelRef.current
    if (!el) return
    el.focus()
    if (!prefersReducedMotion()) gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' })
  }, [status])

  const reset = () => {
    setValues({ ...EMPTY, service: defaultService })
    setErrors({})
    setTouched({})
    setStatus('idle')
    setResult(null)
    startedAt.current = Date.now()
  }

  if (status === 'success') {
    return (
      <div ref={panelRef} tabIndex={-1} role="status" className="flex min-h-[32rem] flex-col justify-center border border-char/10 bg-white/50 p-8 outline-none backdrop-blur md:p-12">
        <span className="grid size-16 place-items-center rounded-full bg-bronze text-ink">
          <Check className="size-7" strokeWidth={1.6} />
        </span>
        <h3 className="mt-8 font-serif text-5xl leading-none">Thank you, {values.name.split(' ')[0]}.</h3>
        <p className="mt-5 max-w-md text-lg text-graphite">Your enquiry has been sent. We’ll review your requirements and get back to you on {values.phone}.</p>
        <button type="button" onClick={reset} className="mt-10 inline-flex items-center gap-2 self-start text-sm font-medium link-draw">
          <RotateCcw className="size-4" strokeWidth={1.6} /> Send another enquiry
        </button>
      </div>
    )
  }

  const err = (k: keyof Enquiry) => (touched[k] ? errors[k] : undefined)
  const fieldProps = (k: keyof Enquiry) => ({
    id: id(k),
    name: k,
    value: values[k],
    'aria-invalid': err(k) ? true : undefined,
    'aria-describedby': err(k) ? id(`${k}-err`) : undefined,
    onBlur: () => blur(k),
  })

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative" aria-describedby={id('note')}>
      <p ref={liveRef} className="sr-only" aria-live="assertive" />

      {status === 'error' && result && !result.ok && (
        <div ref={panelRef} tabIndex={-1} role="alert" className="mb-10 border border-[#b4442e]/30 bg-[#b4442e]/[0.06] p-6 outline-none">
          <p className="flex items-center gap-2 font-medium text-[#8f3322]">
            <AlertCircle className="size-5" strokeWidth={1.6} />
            {result.reason === 'not-configured'
              ? 'Online enquiries aren’t connected yet.'
              : result.reason === 'rate-limited'
                ? 'You’ve sent several enquiries in a short time.'
                : 'Your enquiry couldn’t be sent.'}
          </p>
          <p className="mt-2 text-sm text-graphite">
            {result.reason === 'not-configured'
              ? 'Please send the same details directly — your message is already written for you:'
              : result.reason === 'rate-limited'
                ? 'Please wait a few minutes, or reach us directly:'
                : 'Please check your connection and try again, or reach us directly — your details are ready to send:'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {result.reason !== 'not-configured' && result.reason !== 'rate-limited' && (
              <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-char px-4 py-2 text-sm text-ivory">
                <RotateCcw className="size-4" strokeWidth={1.6} /> Try again
              </button>
            )}
            <a href={whatsappLink(values)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-char/20 px-4 py-2 text-sm hover:border-char/60">
              <MessageCircle className="size-4" strokeWidth={1.6} /> Send via WhatsApp
            </a>
            <a href={mailtoLink(values)} className="inline-flex items-center gap-2 rounded-full border border-char/20 px-4 py-2 text-sm hover:border-char/60">
              <Mail className="size-4" strokeWidth={1.6} /> Send via email
            </a>
          </div>
          {(SITE.contact.whatsapp.placeholder || SITE.contact.email.placeholder) && (
            <p className="mt-3 text-xs text-stone">Note for the site owner: the WhatsApp number and email are still placeholders in src/data/site.ts.</p>
          )}
        </div>
      )}

      {/* Honeypot — hidden from people, tempting for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>Leave this field empty</label>
        <input id={id('website')} name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
        <Field label="Full name" htmlFor={id('name')} error={err('name')} errId={id('name-err')} required>
          <input {...fieldProps('name')} className="field" type="text" autoComplete="name" placeholder="Your name" maxLength={80} onChange={(e) => set('name', e.target.value)} />
        </Field>
        <Field label="Phone number" htmlFor={id('phone')} error={err('phone')} errId={id('phone-err')} required>
          <input {...fieldProps('phone')} className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" maxLength={20} onChange={(e) => set('phone', e.target.value)} />
        </Field>
        <Field label="Email address" htmlFor={id('email')} error={err('email')} errId={id('email-err')} hint="Optional">
          <input {...fieldProps('email')} className="field" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" maxLength={120} onChange={(e) => set('email', e.target.value)} />
        </Field>
        <Field label="Project location" htmlFor={id('location')} error={err('location')} errId={id('location-err')} required>
          <input {...fieldProps('location')} className="field" type="text" autoComplete="address-level2" placeholder="Town / area, district" maxLength={120} onChange={(e) => set('location', e.target.value)} />
        </Field>
        <Field label="Service required" htmlFor={id('service')} error={err('service')} errId={id('service-err')} required>
          <div className="relative">
            <select {...fieldProps('service')} className="field pr-8" onChange={(e) => set('service', e.target.value)}>
              <option value="" disabled>
                Select a service
              </option>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 opacity-50" />
          </div>
        </Field>
        <Field label="Approximate budget" htmlFor={id('budget')} errId={id('budget-err')} hint="Optional">
          <div className="relative">
            <select {...fieldProps('budget')} className="field pr-8" onChange={(e) => set('budget', e.target.value)}>
              <option value="">Prefer not to say</option>
              {BUDGETS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 opacity-50" />
          </div>
        </Field>

        <fieldset className="md:col-span-2" aria-describedby={err('projectType') ? id('projectType-err') : undefined}>
          <legend className="label mb-3 text-stone">
            Project type <span className="text-bronze-deep">*</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {PROJECT_TYPES.map((t) => {
              const checked = values.projectType === t
              return (
                <label
                  key={t}
                  className={`relative cursor-pointer rounded-full border px-5 py-2.5 text-sm transition-all duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-bronze ${
                    checked ? 'border-char bg-char text-ivory' : 'border-char/20 hover:border-char/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="projectType"
                    value={t}
                    checked={checked}
                    onChange={() => {
                      set('projectType', t)
                      setTouched((x) => ({ ...x, projectType: true }))
                    }}
                    className="sr-only"
                  />
                  {t}
                </label>
              )
            })}
          </div>
          {err('projectType') && (
            <p id={id('projectType-err')} className="mt-2 text-sm text-[#a43a26]">
              {err('projectType')}
            </p>
          )}
        </fieldset>

        <Field label="Project description / requirements" htmlFor={id('message')} error={err('message')} errId={id('message-err')} required className="md:col-span-2">
          <textarea
            {...fieldProps('message')}
            className="field min-h-36 resize-y leading-relaxed"
            placeholder="Plot size, number of floors, rooms you need, timeline, approvals required…"
            maxLength={2000}
            rows={5}
            onChange={(e) => set('message', e.target.value)}
          />
          <span className="label pointer-events-none absolute right-0 -bottom-6 text-stone/70">{values.message.length}/2000</span>
        </Field>
      </div>

      <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p id={id('note')} className="max-w-sm text-xs leading-relaxed text-stone">
          Fields marked * are required. Your details are used only to respond to this enquiry.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group/cta inline-flex h-14 items-center gap-4 self-start rounded-full bg-char pr-1.5 pl-7 font-medium text-ivory transition-colors duration-500 hover:bg-ink disabled:cursor-wait disabled:opacity-80 md:self-auto"
        >
          {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
          <span className="grid size-11 place-items-center rounded-full bg-bronze text-ink transition-transform duration-500 group-hover/cta:rotate-45">
            {status === 'submitting' ? <Loader2 className="size-5 animate-spin" /> : <ArrowUpRight className="size-5" strokeWidth={1.6} />}
          </span>
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  htmlFor,
  error,
  errId,
  hint,
  required,
  className = '',
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  errId: string
  hint?: string
  required?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={htmlFor} className="label flex justify-between text-stone">
        <span>
          {label} {required && <span className="text-bronze-deep">*</span>}
        </span>
        {hint && <span className="opacity-70">{hint}</span>}
      </label>
      <div className="relative">{children}</div>
      {error && (
        <p id={errId} className="mt-2 text-sm text-[#a43a26]">
          {error}
        </p>
      )}
    </div>
  )
}
