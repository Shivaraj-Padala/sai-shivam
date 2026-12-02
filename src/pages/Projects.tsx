import { Page } from '../components/layout/Page'
import { PageHero } from '../components/ui/PageHero'
import { CtaBand } from '../components/ui/CtaBand'
import { PlaceholderTag } from '../components/ui/PlaceholderTag'
import { ProjectGrid } from '../components/projects/ProjectGrid'
import { PROJECTS } from '../data/projects'

export default function Projects() {
  const samples = PROJECTS.some((p) => p.sample)
  return (
    <Page>
      <PageHero
        eyebrow="Projects"
        title={'Work that stands\non *solid* ground.'}
        intro="Residential and commercial buildings, building plans and designs, 3D elevations, layouts and construction projects."
        crumbs={[{ label: 'Projects' }]}
      />
      <section data-theme="light" className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          {samples && (
            <div className="mb-14 flex flex-col gap-3 border border-dashed border-char/20 bg-paper/60 p-5 text-sm text-graphite md:flex-row md:items-center" data-reveal="">
              <PlaceholderTag label="Sample" tone="light" />
              <p>
                The entries below are <strong className="font-medium">sample visuals</strong> created for this website’s layout. They will be replaced with photographs and details of Sai-Shivam’s completed client projects.
              </p>
            </div>
          )}
          <ProjectGrid projects={PROJECTS} />
        </div>
      </section>
      <CtaBand title={'Your project could\nbe *next.*'} />
    </Page>
  )
}
