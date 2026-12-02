import { PROJECTS } from '../../data/projects'
import { SectionLabel } from '../ui/SectionLabel'
import { Split } from '../ui/Split'
import { Cta } from '../ui/Cta'
import { ProjectGrid } from '../projects/ProjectGrid'
import { PlaceholderTag } from '../ui/PlaceholderTag'

export function FeaturedProjects() {
  const featured = PROJECTS.filter((p) => p.featured)
  const hasSamples = featured.some((p) => p.sample)
  return (
    <section id="work" data-theme="light" className="relative bg-ivory py-28 md:py-40" aria-labelledby="work-title">
      <div className="container-x">
        <div className="mb-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel no="03">Selected work</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <Split id="work-title" text={'Projects across homes,\ncommerce and *land.*'} className="h-section" />
            <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <p data-reveal="" className="max-w-xl text-lg text-stone">
                Residential and commercial buildings, plans and 3D elevations, layouts and construction — a cross-section of the work Sai-Shivam takes on.
              </p>
              {hasSamples && (
                <p data-reveal="" className="flex max-w-xs items-start gap-2 text-xs text-stone">
                  <PlaceholderTag label="Sample" tone="light" />
                  <span>Entries shown are sample visuals until real project photographs are added.</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <ProjectGrid projects={featured} />

        <div className="mt-20 flex justify-center" data-reveal="">
          <Cta to="/projects" variant="dark">
            View all projects
          </Cta>
        </div>
      </div>
    </section>
  )
}
