import type { Shot } from '../three/studio'

const P = 'projects/'

export const SHOTS: Shot[] = [
  // hero fallback (matches the live hero framing)
  { id: 'hero--dusk', model: 'villa', look: 'dusk', pos: [24, 9, 30], target: [0, 3.2, 0], fov: 30, sun: [-0.8, 0.45, 0.6], w: 1600, h: 1000 },

  // services
  { id: 'services--planning', model: 'plan', look: 'clay', pos: [10, 26, 16], target: [0, 0, -0.6], fov: 34, sun: [-0.5, 1, 0.35] },
  { id: 'services--design', model: 'villa', look: 'clay', pos: [-22, 8, 28], target: [-1, 3.8, 0], fov: 32, sun: [0.7, 0.9, 0.6] },
  { id: 'services--construction', model: 'frame', look: 'clay', pos: [20, 9, 24], target: [0, 3.2, 0], fov: 34, sun: [-0.6, 0.9, 0.5] },
  { id: 'services--permissions', model: 'envelope', look: 'clay', pos: [26, 22, 30], target: [0, 3, 0], fov: 32, sun: [-0.6, 1, 0.4] },
  { id: 'services--layouts', model: 'layout', look: 'clay', pos: [70, 75, 85], target: [0, 0, 0], fov: 32, sun: [-0.5, 1, 0.3] },

  // sample project: contemporary villa
  { id: P + 'sample-contemporary-residence--front', model: 'villa', look: 'clay', pos: [22, 8.5, 30], target: [0, 3.6, 0], fov: 31, sun: [-0.7, 0.9, 0.6] },
  { id: P + 'sample-contemporary-residence--side', model: 'villa', look: 'clay', pos: [-28, 6, 16], target: [-2, 4, -1], fov: 32, sun: [0.6, 0.8, 0.7] },
  { id: P + 'sample-contemporary-residence--dusk', model: 'villa', look: 'dusk', pos: [-14, 5, 30], target: [-1, 4.2, 0], fov: 32, sun: [0.8, 0.35, 0.6] },
  { id: P + 'sample-contemporary-residence--drawing', model: 'villa', look: 'paper', pos: [22, 8.5, 30], target: [0, 3.6, 0], fov: 31 },

  // sample project: 30x40 elevation
  { id: P + 'sample-urban-elevation--front', model: 'townhouse', look: 'clay', pos: [9, 6, 30], target: [0, 5.6, 0], fov: 30, sun: [-0.5, 0.9, 0.8] },
  { id: P + 'sample-urban-elevation--angle', model: 'townhouse', look: 'clay', pos: [-16, 4, 22], target: [0, 6, 0], fov: 38, sun: [0.6, 0.9, 0.7] },
  { id: P + 'sample-urban-elevation--drawing', model: 'townhouse', look: 'paper', pos: [0, 6.2, 60], target: [0, 6.2, 0], ortho: 17 },
  { id: P + 'sample-urban-elevation--render', model: 'townhouse', look: 'clay', pos: [0, 6.2, 60], target: [0, 6.2, 0], ortho: 17, sun: [-0.4, 0.8, 0.9] },

  // sample project: twin duplex
  { id: P + 'sample-twin-duplex--front', model: 'duplex', look: 'clay', pos: [18, 7, 28], target: [0, 3.4, 0], fov: 34, sun: [-0.6, 0.9, 0.6] },
  { id: P + 'sample-twin-duplex--dusk', model: 'duplex', look: 'dusk', pos: [-16, 5, 26], target: [0, 3.4, 0], fov: 34, sun: [0.8, 0.35, 0.6] },
  { id: P + 'sample-twin-duplex--drawing', model: 'duplex', look: 'paper', pos: [18, 7, 28], target: [0, 3.4, 0], fov: 34 },

  // sample project: commercial
  { id: P + 'sample-commercial-complex--front', model: 'commercial', look: 'clay', pos: [26, 7, 36], target: [0, 8, 0], fov: 36, sun: [-0.6, 0.9, 0.7] },
  { id: P + 'sample-commercial-complex--dusk', model: 'commercial', look: 'dusk', pos: [-24, 4, 34], target: [0, 8, 0], fov: 38, sun: [0.8, 0.35, 0.6] },
  { id: P + 'sample-commercial-complex--drawing', model: 'commercial', look: 'paper', pos: [26, 7, 36], target: [0, 8, 0], fov: 36 },

  // sample project: floor plan
  { id: P + 'sample-floor-plan--top', model: 'plan', look: 'clay', pos: [0, 34, 6], target: [0, 0, -0.4], fov: 32, sun: [-0.5, 1, 0.35] },
  { id: P + 'sample-floor-plan--angle', model: 'plan', look: 'clay', pos: [-14, 16, 18], target: [0, 0, -0.5], fov: 36, sun: [-0.5, 1, 0.35] },
  { id: P + 'sample-floor-plan--drawing', model: 'plan', look: 'paper', pos: [0, 34, 6], target: [0, 0, -0.4], fov: 32 },

  // sample project: layout
  { id: P + 'sample-residential-layout--aerial', model: 'layout', look: 'clay', pos: [55, 90, 95], target: [0, 0, 0], fov: 36, sun: [-0.5, 1, 0.3] },
  { id: P + 'sample-residential-layout--close', model: 'layout', look: 'clay', pos: [-10, 26, 50], target: [0, 0, 18], fov: 36, sun: [-0.5, 1, 0.3] },
  { id: P + 'sample-residential-layout--drawing', model: 'layout', look: 'paper', pos: [55, 90, 95], target: [0, 0, 0], fov: 36 },

  // sample project: construction
  { id: P + 'sample-rcc-construction--front', model: 'frame', look: 'clay', pos: [20, 9, 24], target: [0, 3.2, 0], fov: 34, sun: [-0.6, 0.9, 0.5] },
  { id: P + 'sample-rcc-construction--close', model: 'frame', look: 'clay', pos: [-14, 3, 14], target: [0, 3.6, 0], fov: 42, sun: [0.6, 0.8, 0.6] },
  { id: P + 'sample-rcc-construction--drawing', model: 'frame', look: 'paper', pos: [20, 9, 24], target: [0, 3.2, 0], fov: 34 },

  // sample project: approvals drawing set
  { id: P + 'sample-approval-drawings--envelope', model: 'envelope', look: 'clay', pos: [26, 22, 30], target: [0, 3, 0], fov: 32, sun: [-0.6, 1, 0.4] },
  { id: P + 'sample-approval-drawings--drawing', model: 'envelope', look: 'paper', pos: [0, 55, 0.01], target: [0, 0, 0], ortho: 34 },
]
