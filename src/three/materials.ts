import * as THREE from 'three'
import type { MaterialKey, Materials } from './kit'

export type Look = 'clay' | 'dusk' | 'paper'

type Spec = { c: string; r?: number; m?: number; e?: string; ei?: number; o?: number }

const CLAY: Record<MaterialKey, Spec> = {
  wall: { c: '#efebe4', r: 0.92 },
  wallAlt: { c: '#d8d1c6', r: 0.9 },
  stone: { c: '#b9afa1', r: 0.95 },
  slab: { c: '#f4f1ec', r: 0.9 },
  dark: { c: '#34322f', r: 0.55, m: 0.2 },
  bronze: { c: '#9a6b44', r: 0.42, m: 0.55 },
  wood: { c: '#a8794f', r: 0.7 },
  glass: { c: '#3b474c', r: 0.04, m: 0.35 },
  glassLit: { c: '#3b474c', r: 0.04, m: 0.35 },
  rail: { c: '#9fb3b6', r: 0.05, m: 0.1, o: 0.32 },
  ground: { c: '#e6dfd3', r: 1 },
  paving: { c: '#d9d2c6', r: 0.95 },
  lawn: { c: '#c2c2a6', r: 1 },
  road: { c: '#5a5752', r: 0.95 },
  canopy: { c: '#a4a88c', r: 0.95 },
  trunk: { c: '#7d6f60', r: 0.9 },
  water: { c: '#8fb0b0', r: 0.1, m: 0.1 },
  concrete: { c: '#bdb7ad', r: 0.95 },
  brick: { c: '#b9876a', r: 0.95 },
  steel: { c: '#6b6a67', r: 0.5, m: 0.6 },
  envelope: { c: '#b07a4f', r: 0.6, o: 0.16 },
  furniture: { c: '#cfc5b6', r: 0.85 },
  floorA: { c: '#e9e2d6', r: 0.85 },
  floorB: { c: '#d7c9b4', r: 0.85 },
}

const DUSK: Record<MaterialKey, Spec> = {
  ...CLAY,
  wall: { c: '#d9d3ca', r: 0.9 },
  wallAlt: { c: '#b8b0a4', r: 0.9 },
  slab: { c: '#e2ddd5', r: 0.9 },
  stone: { c: '#8c8378', r: 0.95 },
  dark: { c: '#1d1c1a', r: 0.5, m: 0.3 },
  glass: { c: '#12171a', r: 0.05, m: 0.5 },
  glassLit: { c: '#3a2a1c', r: 0.2, e: '#ffb36b', ei: 1.6 },
  rail: { c: '#4a5a60', r: 0.05, m: 0.2, o: 0.35 },
  ground: { c: '#2a2826', r: 1 },
  paving: { c: '#4a4641', r: 0.95 },
  lawn: { c: '#3d3f34', r: 1 },
  canopy: { c: '#5e634f', r: 0.95 },
  trunk: { c: '#4a4038', r: 0.9 },
  water: { c: '#3b5a60', r: 0.05, m: 0.3, e: '#4d8a92', ei: 0.35 },
}

const PAPER_C = '#f3efe7'

export function createMaterials(look: Look): Materials {
  const out = {} as Materials
  const table = look === 'dusk' ? DUSK : CLAY
  for (const key of Object.keys(table) as MaterialKey[]) {
    const s = table[key]
    if (look === 'paper') {
      out[key] = new THREE.MeshBasicMaterial({
        color: PAPER_C,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
        transparent: key === 'envelope',
        opacity: key === 'envelope' ? 0 : 1,
        depthWrite: key !== 'envelope',
      })
      continue
    }
    const mat = new THREE.MeshStandardMaterial({
      color: s.c,
      roughness: s.r ?? 0.9,
      metalness: s.m ?? 0,
    })
    if (s.e) {
      mat.emissive = new THREE.Color(s.e)
      mat.emissiveIntensity = s.ei ?? 1
    }
    if (s.o !== undefined) {
      mat.transparent = true
      mat.opacity = s.o
      mat.depthWrite = false
      mat.side = THREE.DoubleSide
    }
    if (key === 'glass' || key === 'glassLit') mat.envMapIntensity = 1.4
    out[key] = mat
  }
  return out
}
