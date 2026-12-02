import type { ProjectCategory } from './projects'

export interface Service {
  slug: string
  no: string
  title: string
  /** Short noun phrase used in menus / chips */
  short: string
  kicker: string
  summary: string
  intro: string[]
  includes: string[]
  approach: { title: string; body: string }[]
  goodFor: string[]
  image: string
  imageAlt: string
  categories: ProjectCategory[]
}

export const SERVICES: Service[] = [
  {
    slug: 'building-planning',
    no: '01',
    title: 'Building Planning',
    short: 'Planning',
    kicker: 'Plans that work for the way you live and work',
    summary:
      'Residential and commercial building plans, custom floor plans and layouts that make every square foot of your plot count.',
    intro: [
      'A good building begins with a good plan. We study your plot, your requirements and your budget, then develop floor plans that balance light, ventilation, circulation and privacy.',
      'Whether it is a compact home on a city plot or a commercial building with multiple tenants, the plan is drawn around how the spaces will actually be used.',
    ],
    includes: [
      'Residential building plans',
      'Commercial building plans',
      'Custom floor plans',
      'Space planning and optimisation',
      'Building layouts',
    ],
    approach: [
      { title: 'Brief & site study', body: 'We note your needs, family or business requirements, plot dimensions, orientation and road access.' },
      { title: 'Concept options', body: 'Initial planning options are shared so you can compare room arrangements and circulation.' },
      { title: 'Refinement', body: 'The chosen option is refined with you until room sizes, openings and flow feel right.' },
      { title: 'Final drawings', body: 'Final plans are prepared to support design development, approvals and construction.' },
    ],
    goodFor: ['New homes', 'Commercial buildings', 'Renovation and extension planning', 'Rental and mixed-use buildings'],
    image: 'services/planning',
    imageAlt: 'Sample visual: cut-away floor plan model showing rooms, walls and furniture layout',
    categories: ['plans'],
  },
  {
    slug: 'architectural-design',
    no: '02',
    title: 'Architectural Design',
    short: 'Design',
    kicker: 'Modern, practical architecture with character',
    summary:
      'Modern house designs, residential and commercial architecture, elevation designs and 2D / 3D building designs tailored to you.',
    intro: [
      'Design is where your building gets its character. We develop the form, the elevations and the material palette so the building looks considered from every side — not just the front.',
      '2D drawings and 3D visualisations help you see the design clearly before construction begins, so decisions are made with confidence.',
    ],
    includes: [
      'Modern house designs',
      'Residential and commercial architecture',
      'Elevation designs',
      '2D and 3D building designs',
      'Customised architectural concepts',
    ],
    approach: [
      { title: 'Design direction', body: 'We discuss styles, references, materials and the feel you want the building to have.' },
      { title: 'Massing & elevations', body: 'The building form and elevations are explored in 2D and 3D.' },
      { title: '3D visualisation', body: 'Views of the design help you understand proportions, finishes and light.' },
      { title: 'Design freeze', body: 'Once approved, the design is documented for approvals and construction.' },
    ],
    goodFor: ['Independent houses and villas', 'Front elevation redesigns', 'Commercial frontages', 'Duplex and twin homes'],
    image: 'services/design',
    imageAlt: 'Sample visual: contemporary two-storey house with bronze louvers and a framed balcony',
    categories: ['residential', 'elevations', 'commercial'],
  },
  {
    slug: 'construction',
    no: '03',
    title: 'Construction',
    short: 'Construction',
    kicker: 'Execution that stays true to the drawings',
    summary:
      'Residential and commercial construction with complete project execution and coordination — from foundation to finishing.',
    intro: [
      'Construction is where planning pays off. We coordinate the work on site so that what gets built matches what was designed and approved.',
      'With one team responsible for planning, design and execution, there are fewer gaps between drawings and the site.',
    ],
    includes: [
      'Residential construction',
      'Commercial construction',
      'Complete construction solutions',
      'Project execution and coordination',
    ],
    approach: [
      { title: 'Pre-construction', body: 'Drawings, scope and schedule are reviewed together before work starts.' },
      { title: 'Structure', body: 'Foundation, frame and slabs are executed as per the structural drawings.' },
      { title: 'Building works', body: 'Masonry, services and finishes are coordinated stage by stage.' },
      { title: 'Handover', body: 'The completed work is reviewed with you before handover.' },
    ],
    goodFor: ['New residential construction', 'Commercial buildings', 'Owners who want a single point of responsibility'],
    image: 'services/construction',
    imageAlt: 'Sample visual: reinforced concrete frame under construction with scaffolding',
    categories: ['construction'],
  },
  {
    slug: 'building-permissions',
    no: '04',
    title: 'Building Permissions & Liaisoning',
    short: 'Permissions',
    kicker: 'Approvals handled with clarity, not confusion',
    summary:
      'Building plan approval assistance, permission documentation and coordination with the relevant government authorities.',
    intro: [
      'Approvals can feel like the most uncertain part of building. We help you understand what is required, prepare the documentation and coordinate with the concerned authorities through the process.',
      'Planning with regulations in mind from the start — setbacks, coverage and permissible built-up area — avoids redesigns later.',
    ],
    includes: [
      'Building plan approval assistance',
      'Building permission documentation',
      'Government authority coordination',
      'Approval and licensing assistance',
    ],
    approach: [
      { title: 'Requirement check', body: 'We review your plot documents and the applicable requirements for your project.' },
      { title: 'Drawings & documents', body: 'Approval drawings and supporting documents are prepared.' },
      { title: 'Submission & follow-up', body: 'We assist with submission and coordinate with the concerned offices.' },
      { title: 'Updates', body: 'You are kept informed on progress and any clarifications needed.' },
    ],
    goodFor: ['New building approvals', 'Owners unfamiliar with the process', 'Projects needing documentation support'],
    image: 'services/permissions',
    imageAlt: 'Sample visual: building inside a translucent setback envelope on its plot',
    categories: ['plans'],
  },
  {
    slug: 'layout-works',
    no: '05',
    title: 'Complete Layout Works',
    short: 'Layouts',
    kicker: 'Land, roads and plots — planned as a whole',
    summary:
      'Land layout planning, site planning, residential layout planning, development coordination and related documentation and approvals.',
    intro: [
      'A layout shapes how a neighbourhood will live for decades. We plan plots, roads and open spaces to make efficient, practical use of the land.',
      'From the first site plan through to documentation and approvals, layout works are coordinated end to end.',
    ],
    includes: [
      'Land layout planning',
      'Site planning',
      'Layout development coordination',
      'Residential layout planning',
      'Related documentation and approvals',
    ],
    approach: [
      { title: 'Land study', body: 'Survey details, access and surroundings are studied.' },
      { title: 'Layout planning', body: 'Plots, roads, open spaces and amenities are arranged.' },
      { title: 'Documentation', body: 'Layout drawings and supporting documents are prepared for approvals.' },
      { title: 'Development coordination', body: 'On-ground development work is coordinated as required.' },
    ],
    goodFor: ['Landowners', 'Residential layout developments', 'Site planning for larger properties'],
    image: 'services/layouts',
    imageAlt: 'Sample visual: aerial view of a residential layout with roads, plots and a central park',
    categories: ['layouts'],
  },
]

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug)
