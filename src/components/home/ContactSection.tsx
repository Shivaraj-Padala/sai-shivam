import { SectionLabel } from '../ui/SectionLabel'
import { Split } from '../ui/Split'
import { EnquiryForm } from '../contact/EnquiryForm'
import { ContactDetails } from '../contact/ContactDetails'

export function ContactSection({ no = '07' }: { no?: string }) {
  return (
    <section id="contact" data-theme="light" className="relative bg-ivory py-28 md:py-40" aria-labelledby="contact-title">
      <div className="bg-grid-light pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" aria-hidden />
      <div className="container-x relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel no={no}>Connect with us</SectionLabel>
          <Split id="contact-title" text={'Planning to\nBuild *Something?*'} className="h-section mt-8" accentClassName="italic text-bronze-deep" />
          <p data-reveal="" className="mt-8 max-w-md text-lg text-graphite">
            Let’s turn your ideas into a thoughtfully planned and beautifully executed project.
          </p>
          <div className="mt-12" data-reveal="">
            <ContactDetails />
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 lg:pl-8" data-reveal="">
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
