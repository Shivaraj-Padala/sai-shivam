import { Page } from '../components/layout/Page'
import { Cta } from '../components/ui/Cta'
import { Split } from '../components/ui/Split'

export default function NotFound() {
  return (
    <Page>
      <section data-theme="dark" className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-char text-ivory">
        <div className="bg-grid-dark absolute inset-0 -z-10" aria-hidden />
        <div className="container-x py-40">
          <p data-intro="0" className="label text-bronze-light">
            Error 404
          </p>
          <Split as="h1" intro={1} text={'This plot is\nstill *empty.*'} className="display mt-6 text-[clamp(3.2rem,10vw,10rem)]" accentClassName="italic text-bronze-light" />
          <p data-intro="3" className="mt-8 max-w-lg text-lg text-ivory/70">
            The page you’re looking for doesn’t exist or has moved. Let’s get you back on solid ground.
          </p>
          <div data-intro="4" className="mt-10 flex flex-wrap gap-3">
            <Cta to="/" variant="bronze">
              Back to home
            </Cta>
            <Cta to="/projects" variant="outline-light">
              View projects
            </Cta>
          </div>
        </div>
      </section>
    </Page>
  )
}
