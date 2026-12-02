import { useSearchParams } from 'react-router'
import { Page } from '../components/layout/Page'
import { PageHero } from '../components/ui/PageHero'
import { SectionLabel } from '../components/ui/SectionLabel'
import { EnquiryForm } from '../components/contact/EnquiryForm'
import { ContactDetails } from '../components/contact/ContactDetails'
import { MapEmbed } from '../components/contact/MapEmbed'
import { Cta } from '../components/ui/Cta'
import { SITE } from '../data/site'
import { SERVICE_OPTIONS } from '../lib/enquiry'

const NEXT = [
  { t: 'We review', b: 'We read through your requirements and note any questions.' },
  { t: 'We call you', b: 'We get in touch on the number you shared to understand the project better.' },
  { t: 'Consultation', b: 'We discuss scope, the steps involved and how we can help.' },
]

export default function Contact() {
  const [params] = useSearchParams()
  const requested = params.get('service') ?? ''
  const defaultService = (SERVICE_OPTIONS as readonly string[]).includes(requested) ? requested : ''
  return (
    <Page>
      <PageHero
        eyebrow="Contact"
        title={'Planning to Build\n*Something?*'}
        intro="Let’s turn your ideas into a thoughtfully planned and beautifully executed project."
        crumbs={[{ label: 'Contact' }]}
      >
        <div data-intro="6" className="mt-10 flex flex-wrap gap-3">
          <Cta href={SITE.contact.phone.href} variant="light">
            Call {SITE.contact.phone.display}
          </Cta>
          <Cta href={SITE.contact.whatsapp.href} variant="outline-light" external>
            WhatsApp us
          </Cta>
        </div>
      </PageHero>

      <section data-theme="light" className="relative bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel no="01">Get in touch</SectionLabel>
            <p className="mt-8 font-serif text-4xl leading-tight" data-reveal="">
              Tell us about your plot, your plans and your timeline.
            </p>
            <div className="mt-10" data-reveal="">
              <ContactDetails />
            </div>
            <ol className="mt-12 space-y-5" data-stagger="0.08">
              {NEXT.map((n, i) => (
                <li key={n.t} className="grid grid-cols-[2.5rem_1fr] gap-2">
                  <span className="label pt-1 text-bronze-deep">0{i + 1}</span>
                  <div>
                    <p className="font-medium">{n.t}</p>
                    <p className="text-sm text-stone">{n.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:pl-8">
            <div className="border border-char/10 bg-white/40 p-6 backdrop-blur md:p-12" data-reveal="">
              <p className="label mb-10 text-stone">Enquiry form</p>
              <EnquiryForm key={defaultService} defaultService={defaultService} />
            </div>
          </div>
        </div>
      </section>

      <section data-theme="dark" className="bg-char pb-24 text-ivory md:pb-32">
        <div className="container-x pt-24">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionLabel no="02">Location</SectionLabel>
            <p className="text-ivory/60">
              Based in {SITE.location.city}, {SITE.location.region}. Serving clients across {SITE.serviceArea}.
            </p>
          </div>
          <div data-reveal="">
            <MapEmbed />
          </div>
        </div>
      </section>
    </Page>
  )
}
