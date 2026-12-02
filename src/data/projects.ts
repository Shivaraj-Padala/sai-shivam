/**
 * ─────────────────────────────────────────────────────────────────────
 *  PROJECTS — replace these SAMPLE entries with real completed work.
 * ─────────────────────────────────────────────────────────────────────
 *  Every entry below is a placeholder (`sample: true`). The images are
 *  original 3D sample visuals generated for this website — they are NOT
 *  photographs of real client projects.
 *
 *  To add a real project:
 *   1. Put photos in public/images/projects/<slug>/ as
 *      <name>-800.webp and <name>-1600.webp (or update `img()` usage).
 *   2. Copy an entry, set `sample: false`, and fill in real details only.
 *   3. Leave a field `undefined` rather than guessing it.
 */

export type ProjectCategory = 'residential' | 'commercial' | 'plans' | 'elevations' | 'layouts' | 'construction'

export const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'residential', label: 'Residential Buildings' },
  { id: 'commercial', label: 'Commercial Buildings' },
  { id: 'plans', label: 'Building Plans & Designs' },
  { id: 'elevations', label: '3D Elevations' },
  { id: 'layouts', label: 'Layout Projects' },
  { id: 'construction', label: 'Construction Projects' },
]

export const categoryLabel = (id: ProjectCategory) => CATEGORIES.find((c) => c.id === id)?.label ?? id

export interface ProjectImage {
  /** path under public/images without size suffix, e.g. "projects/x/front" */
  src: string
  alt: string
  caption?: string
}

export interface Project {
  slug: string
  sample: boolean
  title: string
  category: ProjectCategory
  location: string
  /** e.g. "2024" — leave undefined until known */
  year?: string
  status?: string
  scope: string[]
  summary: string
  description: string[]
  cover: ProjectImage
  gallery: ProjectImage[]
  /** Optional before/after pair (e.g. drawing → render, or site → completed) */
  compare?: { before: ProjectImage; after: ProjectImage; beforeLabel: string; afterLabel: string }
  featured?: boolean
}

const p = (slug: string, name: string) => `projects/${slug}/${name}`

const SAMPLE_NOTE =
  'Sample entry — replace this text with the real project brief, what Sai-Shivam delivered and any outcomes the client is happy to share.'

export const PROJECTS: Project[] = [
  {
    slug: 'sample-contemporary-residence',
    sample: true,
    title: 'Contemporary G+1 Residence',
    category: 'residential',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Building Planning', 'Architectural Design', '3D Elevation', 'Construction'],
    summary: 'A two-storey family home with a framed balcony, bronze screen and a shaded roof terrace.',
    description: [
      SAMPLE_NOTE,
      'Suggested structure: the client’s requirements, plot conditions, key design decisions (light, ventilation, privacy), how approvals were handled, and how construction was coordinated.',
    ],
    cover: { src: p('sample-contemporary-residence', 'front'), alt: 'Sample visual of a contemporary two-storey residence' },
    gallery: [
      { src: p('sample-contemporary-residence', 'front'), alt: 'Front three-quarter view', caption: 'Front view — sample visual' },
      { src: p('sample-contemporary-residence', 'dusk'), alt: 'Evening view with lights on', caption: 'Evening view — sample visual' },
      { src: p('sample-contemporary-residence', 'side'), alt: 'Side view showing the terrace and pergola', caption: 'Terrace side — sample visual' },
    ],
    compare: {
      before: { src: p('sample-contemporary-residence', 'drawing'), alt: 'Line drawing of the residence' },
      after: { src: p('sample-contemporary-residence', 'front'), alt: '3D render of the residence' },
      beforeLabel: 'Drawing',
      afterLabel: '3D design',
    },
    featured: true,
  },
  {
    slug: 'sample-commercial-complex',
    sample: true,
    title: 'G+3 Commercial Building',
    category: 'commercial',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Building Planning', 'Architectural Design', 'Approvals'],
    summary: 'Ground-floor retail with three office floors behind a rhythm of vertical bronze fins.',
    description: [
      SAMPLE_NOTE,
      'Suggested structure: the commercial brief, tenant mix, frontage design, parking and access, approvals, and execution.',
    ],
    cover: { src: p('sample-commercial-complex', 'front'), alt: 'Sample visual of a four-storey commercial building' },
    gallery: [
      { src: p('sample-commercial-complex', 'front'), alt: 'Street view of the commercial building', caption: 'Street view — sample visual' },
      { src: p('sample-commercial-complex', 'dusk'), alt: 'Evening view with lit shopfronts', caption: 'Evening view — sample visual' },
    ],
    compare: {
      before: { src: p('sample-commercial-complex', 'drawing'), alt: 'Line drawing of the commercial building' },
      after: { src: p('sample-commercial-complex', 'front'), alt: '3D render of the commercial building' },
      beforeLabel: 'Drawing',
      afterLabel: '3D design',
    },
    featured: true,
  },
  {
    slug: 'sample-urban-elevation',
    sample: true,
    title: 'Front Elevation for a 30×40 Home',
    category: 'elevations',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Elevation Design', '3D Visualisation'],
    summary: 'A G+2 urban home with a stone spine, cantilevered balconies and timber-toned fins.',
    description: [
      SAMPLE_NOTE,
      'Suggested structure: the original elevation, what the client wanted to change, the options explored and the final 3D elevation.',
    ],
    cover: { src: p('sample-urban-elevation', 'front'), alt: 'Sample visual of a three-storey urban house elevation' },
    gallery: [
      { src: p('sample-urban-elevation', 'front'), alt: 'Three-quarter street view', caption: 'Street view — sample visual' },
      { src: p('sample-urban-elevation', 'angle'), alt: 'Low-angle view of the elevation', caption: 'Low angle — sample visual' },
    ],
    compare: {
      before: { src: p('sample-urban-elevation', 'drawing'), alt: '2D front elevation drawing' },
      after: { src: p('sample-urban-elevation', 'render'), alt: '3D rendered front elevation' },
      beforeLabel: '2D elevation',
      afterLabel: '3D elevation',
    },
    featured: true,
  },
  {
    slug: 'sample-residential-layout',
    sample: true,
    title: 'Residential Layout Plan',
    category: 'layouts',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Land Layout Planning', 'Site Planning', 'Documentation'],
    summary: 'Plotted residential layout with a main road, internal roads and a central park.',
    description: [
      SAMPLE_NOTE,
      'Suggested structure: land area, layout objectives, road and plot arrangement, open spaces, documentation and approvals support.',
    ],
    cover: { src: p('sample-residential-layout', 'aerial'), alt: 'Sample visual: aerial view of a residential layout' },
    gallery: [
      { src: p('sample-residential-layout', 'aerial'), alt: 'Aerial view of the layout', caption: 'Aerial view — sample visual' },
      { src: p('sample-residential-layout', 'close'), alt: 'Closer view of the park and plots', caption: 'Park and plots — sample visual' },
    ],
    compare: {
      before: { src: p('sample-residential-layout', 'drawing'), alt: 'Layout line drawing' },
      after: { src: p('sample-residential-layout', 'aerial'), alt: 'Layout 3D view' },
      beforeLabel: 'Layout plan',
      afterLabel: '3D view',
    },
    featured: true,
  },
  {
    slug: 'sample-rcc-construction',
    sample: true,
    title: 'RCC Frame Construction',
    category: 'construction',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Construction', 'Project Coordination'],
    summary: 'Framed structure in progress — columns, beams and slabs ahead of masonry and finishes.',
    description: [
      SAMPLE_NOTE,
      'Suggested structure: project scale, construction stages, coordination on site, and progress photos from foundation to handover.',
    ],
    cover: { src: p('sample-rcc-construction', 'front'), alt: 'Sample visual of a concrete frame under construction' },
    gallery: [
      { src: p('sample-rcc-construction', 'front'), alt: 'Frame with scaffolding', caption: 'Structure stage — sample visual' },
      { src: p('sample-rcc-construction', 'close'), alt: 'Closer view of columns and brick infill', caption: 'Masonry begins — sample visual' },
    ],
    compare: {
      before: { src: p('sample-rcc-construction', 'drawing'), alt: 'Structural line drawing' },
      after: { src: p('sample-rcc-construction', 'front'), alt: 'Structure on site' },
      beforeLabel: 'Drawing',
      afterLabel: 'On site',
    },
    featured: true,
  },
  {
    slug: 'sample-floor-plan',
    sample: true,
    title: '3BHK Floor Plan & Space Planning',
    category: 'plans',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Building Planning', 'Space Planning'],
    summary: 'An efficient single-level plan with a connected living–dining space and two bedroom wings.',
    description: [
      SAMPLE_NOTE,
      'Suggested structure: plot size, family requirements, planning options considered and the final room arrangement.',
    ],
    cover: { src: p('sample-floor-plan', 'angle'), alt: 'Sample visual of a furnished floor plan cut-away' },
    gallery: [
      { src: p('sample-floor-plan', 'angle'), alt: 'Angled cut-away of the plan', caption: 'Cut-away — sample visual' },
      { src: p('sample-floor-plan', 'top'), alt: 'Top view of the plan', caption: 'Plan view — sample visual' },
    ],
    compare: {
      before: { src: p('sample-floor-plan', 'drawing'), alt: 'Floor plan line drawing' },
      after: { src: p('sample-floor-plan', 'top'), alt: 'Furnished 3D floor plan' },
      beforeLabel: '2D plan',
      afterLabel: '3D plan',
    },
    featured: true,
  },
  {
    slug: 'sample-twin-duplex',
    sample: true,
    title: 'Twin Duplex Residences',
    category: 'residential',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Building Planning', 'Architectural Design'],
    summary: 'Mirrored duplex homes sharing a stone spine, with butterfly roofs and screened porches.',
    description: [SAMPLE_NOTE],
    cover: { src: p('sample-twin-duplex', 'front'), alt: 'Sample visual of twin duplex houses' },
    gallery: [
      { src: p('sample-twin-duplex', 'front'), alt: 'Front view of the duplex pair', caption: 'Front view — sample visual' },
      { src: p('sample-twin-duplex', 'dusk'), alt: 'Evening view of the duplex pair', caption: 'Evening view — sample visual' },
    ],
    compare: {
      before: { src: p('sample-twin-duplex', 'drawing'), alt: 'Line drawing of the duplex pair' },
      after: { src: p('sample-twin-duplex', 'front'), alt: '3D render of the duplex pair' },
      beforeLabel: 'Drawing',
      afterLabel: '3D design',
    },
  },
  {
    slug: 'sample-approval-drawings',
    sample: true,
    title: 'Approval Drawings & Setback Study',
    category: 'plans',
    location: 'Location to be added',
    status: 'Sample',
    scope: ['Building Permissions', 'Documentation'],
    summary: 'Site plan with setbacks and a permissible building envelope, prepared ahead of approval.',
    description: [
      SAMPLE_NOTE,
      'Tip: for approval work, describe the process and support provided rather than naming specific officials or claiming timelines.',
    ],
    cover: { src: p('sample-approval-drawings', 'envelope'), alt: 'Sample visual of a building inside its setback envelope' },
    gallery: [
      { src: p('sample-approval-drawings', 'envelope'), alt: 'Building with setback envelope', caption: 'Envelope study — sample visual' },
      { src: p('sample-approval-drawings', 'drawing'), alt: 'Site plan drawing with setback lines', caption: 'Site plan — sample visual' },
    ],
  },
]

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)
