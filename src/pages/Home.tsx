import { Page } from '../components/layout/Page'
import { Hero } from '../components/home/Hero'
import { AboutIntro } from '../components/home/AboutIntro'
import { Marquee } from '../components/home/Marquee'
import { ServicesShowcase } from '../components/home/ServicesShowcase'
import { FeaturedProjects } from '../components/home/FeaturedProjects'
import { WhyChoose } from '../components/home/WhyChoose'
import { Process } from '../components/home/Process'
import { Testimonials } from '../components/home/Testimonials'
import { ContactSection } from '../components/home/ContactSection'
import { SectionIndex } from '../components/home/SectionIndex'

export default function Home() {
  return (
    <Page>
      <Hero />
      <AboutIntro />
      <Marquee items={['Building Planning', 'Architectural Design', 'Construction', 'Permissions', 'Layout Works']} />
      <ServicesShowcase />
      <FeaturedProjects />
      <WhyChoose />
      <Process />
      <Testimonials />
      <ContactSection />
      <SectionIndex
        items={[
          { id: 'about', label: 'About' },
          { id: 'services', label: 'Services' },
          { id: 'work', label: 'Work' },
          { id: 'process', label: 'Process' },
          { id: 'contact', label: 'Contact' },
        ]}
      />
    </Page>
  )
}
