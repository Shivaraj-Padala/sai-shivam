import { SITE } from '../../data/site'
import { Cta } from './Cta'
import { Split } from './Split'

export function CtaBand({ title = 'Have a plot, a plan\nor an *idea?*', body = 'Tell us what you have in mind. We’ll help you understand the next steps — planning, design, approvals or construction.', service }: { title?: string; body?: string; service?: string }) {
  return (
    <section data-theme="light" className="relative overflow-hidden bg-sand py-24 md:py-32">
      <div className="bg-grid-light absolute inset-0 opacity-70" aria-hidden />
      <div className="container-x relative grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Split text={title} className="h-section" accentClassName="italic text-bronze-deep" />
          <p data-reveal="" className="mt-6 max-w-xl text-lg text-graphite">
            {body}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end" data-reveal="">
          <Cta to={service ? `/contact?service=${encodeURIComponent(service)}` : '/contact'} variant="dark">
            Discuss Your Project
          </Cta>
          <Cta href={SITE.contact.phone.href} variant="outline-dark">
            Call us
          </Cta>
        </div>
      </div>
    </section>
  )
}
