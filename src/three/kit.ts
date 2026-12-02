/**
 * Procedural architectural modelling kit.
 *
 * Units are metres, Y is up, ground is y = 0. Everything is built from
 * axis-aligned boxes so the models stay light enough to run live in the
 * browser and also feed the offline render pipeline (scripts/render-visuals).
 */
import * as THREE from 'three'

export type MaterialKey =
  | 'wall'
  | 'wallAlt'
  | 'stone'
  | 'slab'
  | 'dark'
  | 'bronze'
  | 'wood'
  | 'glass'
  | 'glassLit'
  | 'rail'
  | 'ground'
  | 'paving'
  | 'lawn'
  | 'road'
  | 'canopy'
  | 'trunk'
  | 'water'
  | 'concrete'
  | 'brick'
  | 'steel'
  | 'envelope'
  | 'furniture'
  | 'floorA'
  | 'floorB'

export type Materials = Record<MaterialKey, THREE.Material>

export type Vec3 = [number, number, number]

export interface Opening {
  /** start along the wall */
  u0: number
  /** end along the wall */
  u1: number
  /** sill height (absolute y) */
  y0: number
  /** head height (absolute y) */
  y1: number
  /** what fills the hole */
  fill?: 'glass' | 'glassLit' | 'door' | 'void'
  /** add mullions every n metres */
  mullion?: number
}

const unitBox = new THREE.BoxGeometry(1, 1, 1)

export class Builder {
  readonly group = new THREE.Group()
  readonly mats: Materials
  constructor(mats: Materials) {
    this.mats = mats
  }

  /** Axis-aligned block spanning min → max corners. */
  blk(mat: MaterialKey, min: Vec3, max: Vec3, parent: THREE.Object3D = this.group) {
    const sx = Math.abs(max[0] - min[0])
    const sy = Math.abs(max[1] - min[1])
    const sz = Math.abs(max[2] - min[2])
    if (sx < 1e-4 || sy < 1e-4 || sz < 1e-4) return null
    const m = new THREE.Mesh(unitBox, this.mats[mat])
    m.scale.set(sx, sy, sz)
    m.position.set((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2)
    m.castShadow = mat !== 'glass' && mat !== 'glassLit' && mat !== 'envelope' && mat !== 'water' && mat !== 'rail'
    m.receiveShadow = mat !== 'envelope' && mat !== 'rail'
    m.userData.mat = mat
    parent.add(m)
    return m
  }

  /**
   * A wall with rectangular openings.
   * axis 'x': wall runs along X at depth w0..w1 (Z).
   * axis 'z': wall runs along Z at depth w0..w1 (X).
   */
  wall(
    axis: 'x' | 'z',
    u0: number,
    u1: number,
    y0: number,
    y1: number,
    w0: number,
    w1: number,
    openings: Opening[] = [],
    mat: MaterialKey = 'wall',
    glassSide: 'outer-min' | 'outer-max' = 'outer-max',
  ) {
    const ops = openings
      .map((o) => ({ ...o, u0: Math.max(o.u0, u0), u1: Math.min(o.u1, u1), y0: Math.max(o.y0, y0), y1: Math.min(o.y1, y1) }))
      .filter((o) => o.u1 > o.u0 && o.y1 > o.y0)
    const cuts = Array.from(new Set([u0, u1, ...ops.flatMap((o) => [o.u0, o.u1])])).sort((a, b) => a - b)
    const put = (a: number, b: number, ya: number, yb: number, m: MaterialKey, wa = w0, wb = w1) => {
      if (axis === 'x') this.blk(m, [a, ya, wa], [b, yb, wb])
      else this.blk(m, [wa, ya, a], [wb, yb, b])
    }
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts[i]
      const b = cuts[i + 1]
      const covering = ops.filter((o) => o.u0 <= a + 1e-6 && o.u1 >= b - 1e-6).sort((p, q) => p.y0 - q.y0)
      let y = y0
      for (const o of covering) {
        if (o.y0 > y) put(a, b, y, o.y0, mat)
        y = Math.max(y, o.y1)
      }
      if (y < y1) put(a, b, y, y1, mat)
    }
    // fills
    const t = Math.abs(w1 - w0)
    const inset = Math.min(0.12, t * 0.5)
    for (const o of ops) {
      const fill = o.fill ?? 'glass'
      if (fill === 'void') continue
      // glass sits recessed from the outer face
      const outer = glassSide === 'outer-max' ? Math.max(w0, w1) : Math.min(w0, w1)
      const dir = glassSide === 'outer-max' ? -1 : 1
      const ga = outer + dir * inset
      const gb = ga + dir * 0.04
      const fm: MaterialKey = fill === 'door' ? 'wood' : fill
      put(o.u0, o.u1, o.y0, o.y1, fm, Math.min(ga, gb), Math.max(ga, gb))
      // frame
      const f = 0.05
      const fa = Math.min(ga, gb) - 0.01
      const fb = Math.max(ga, gb) + 0.01
      put(o.u0, o.u1, o.y0, o.y0 + f, 'dark', fa, fb)
      put(o.u0, o.u1, o.y1 - f, o.y1, 'dark', fa, fb)
      put(o.u0, o.u0 + f, o.y0, o.y1, 'dark', fa, fb)
      put(o.u1 - f, o.u1, o.y0, o.y1, 'dark', fa, fb)
      if (o.mullion && fill !== 'door') {
        const n = Math.max(1, Math.round((o.u1 - o.u0) / o.mullion))
        for (let k = 1; k < n; k++) {
          const u = o.u0 + ((o.u1 - o.u0) * k) / n
          put(u - f / 2, u + f / 2, o.y0, o.y1, 'dark', fa, fb)
        }
      }
    }
  }

  /** Rectangular closed room shell with per-side openings. */
  room(
    x0: number,
    x1: number,
    z0: number,
    z1: number,
    y0: number,
    y1: number,
    sides: { front?: Opening[]; back?: Opening[]; left?: Opening[]; right?: Opening[] } = {},
    mat: MaterialKey = 'wall',
    t = 0.23,
  ) {
    // front = +z, back = -z, left = -x, right = +x
    this.wall('x', x0, x1, y0, y1, z1 - t, z1, sides.front, mat, 'outer-max')
    this.wall('x', x0, x1, y0, y1, z0, z0 + t, sides.back, mat, 'outer-min')
    this.wall('z', z0 + t, z1 - t, y0, y1, x0, x0 + t, sides.left, mat, 'outer-min')
    this.wall('z', z0 + t, z1 - t, y0, y1, x1 - t, x1, sides.right, mat, 'outer-max')
  }

  /** Row of vertical fins / louvers. */
  fins(axis: 'x' | 'z', u0: number, u1: number, y0: number, y1: number, w: number, spacing: number, depth = 0.25, thick = 0.07, mat: MaterialKey = 'bronze') {
    const n = Math.floor((u1 - u0) / spacing)
    for (let i = 0; i <= n; i++) {
      const u = u0 + i * spacing
      if (axis === 'x') this.blk(mat, [u - thick / 2, y0, w], [u + thick / 2, y1, w + depth])
      else this.blk(mat, [w, y0, u - thick / 2], [w + depth, y1, u + thick / 2])
    }
  }

  /** Glass railing with a slim top rail. */
  railing(axis: 'x' | 'z', u0: number, u1: number, y: number, w: number, h = 1.05) {
    if (axis === 'x') {
      this.blk('rail', [u0, y, w - 0.02], [u1, y + h, w + 0.02])
      this.blk('dark', [u0, y + h, w - 0.03], [u1, y + h + 0.04, w + 0.03])
    } else {
      this.blk('rail', [w - 0.02, y, u0], [w + 0.02, y + h, u1])
      this.blk('dark', [w - 0.03, y + h, u0], [w + 0.03, y + h + 0.04, u1])
    }
  }

  /** Stylised architectural-model tree. */
  tree(x: number, z: number, h = 6, r = 1.8, seed = 1) {
    const g = new THREE.Group()
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, h * 0.55, 8), this.mats.trunk)
    trunk.position.y = h * 0.275
    trunk.castShadow = true
    g.add(trunk)
    const rnd = mulberry(seed)
    const blobs = 3 + Math.floor(rnd() * 3)
    for (let i = 0; i < blobs; i++) {
      const rr = r * (0.55 + rnd() * 0.45)
      const s = new THREE.Mesh(new THREE.IcosahedronGeometry(rr, 1), this.mats.canopy)
      s.position.set((rnd() - 0.5) * r * 0.9, h * 0.62 + rnd() * h * 0.28, (rnd() - 0.5) * r * 0.9)
      s.castShadow = true
      s.receiveShadow = true
      g.add(s)
    }
    g.position.set(x, 0, z)
    g.userData.isTree = true
    this.group.add(g)
    return g
  }

  /** Slim columnar tree (ashoka-like) for compact plots. */
  slimTree(x: number, z: number, h = 7) {
    const g = new THREE.Group()
    const s = new THREE.Mesh(new THREE.ConeGeometry(0.75, h, 10), this.mats.canopy)
    s.position.y = h / 2 + 0.6
    s.castShadow = true
    g.add(s)
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.8, 6), this.mats.trunk)
    trunk.position.y = 0.4
    g.add(trunk)
    g.position.set(x, 0, z)
    g.userData.isTree = true
    this.group.add(g)
    return g
  }

  shrub(x: number, z: number, r = 0.5) {
    const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), this.mats.canopy)
    s.position.set(x, r * 0.7, z)
    s.scale.y = 0.75
    s.castShadow = true
    s.receiveShadow = true
    this.group.add(s)
    return s
  }
}

export function mulberry(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Collect all edges of meshes into one LineSegments geometry, sorted bottom-up. */
export function edgesOf(root: THREE.Object3D, opts: { threshold?: number; skipTrees?: boolean; jitter?: number } = {}) {
  const { threshold = 25, skipTrees = false, jitter = 0.6 } = opts
  root.updateMatrixWorld(true)
  const segs: { y: number; p: number[] }[] = []
  const cache = new Map<THREE.BufferGeometry, THREE.EdgesGeometry>()
  const v = new THREE.Vector3()
  const rnd = mulberry(7)
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return
    if (skipTrees) {
      let p: THREE.Object3D | null = o
      while (p) {
        if (p.userData.isTree) return
        p = p.parent
      }
    }
    if (o.userData.mat === 'envelope') return
    let eg = cache.get(o.geometry)
    if (!eg) {
      eg = new THREE.EdgesGeometry(o.geometry, threshold)
      cache.set(o.geometry, eg)
    }
    const pos = eg.attributes.position
    for (let i = 0; i < pos.count; i += 2) {
      const pts: number[] = []
      let ys = 0
      for (let k = 0; k < 2; k++) {
        v.fromBufferAttribute(pos, i + k).applyMatrix4(o.matrixWorld)
        pts.push(v.x, v.y, v.z)
        ys += v.y
      }
      segs.push({ y: ys / 2 + rnd() * jitter, p: pts })
    }
  })
  segs.sort((a, b) => a.y - b.y)
  const arr = new Float32Array(segs.length * 6)
  segs.forEach((s, i) => arr.set(s.p, i * 6))
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(arr, 3))
  return g
}

/** Bounding box helper for framing cameras. */
export function boundsOf(root: THREE.Object3D) {
  return new THREE.Box3().setFromObject(root)
}

/**
 * Bake every mesh into one merged mesh per material (fewer draw calls for
 * the live hero). Returns a new group; the source is left untouched.
 */
export async function mergeByMaterial(root: THREE.Object3D) {
  const { mergeGeometries } = await import('three/addons/utils/BufferGeometryUtils.js')
  root.updateMatrixWorld(true)
  const buckets = new Map<THREE.Material, THREE.BufferGeometry[]>()
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return
    const mat = o.material as THREE.Material
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
    g = g.applyMatrix4(o.matrixWorld)
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name)
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((g.attributes.position.count) * 2), 2))
    const list = buckets.get(mat) ?? []
    list.push(g)
    buckets.set(mat, list)
  })
  const out = new THREE.Group()
  for (const [mat, geos] of buckets) {
    const merged = mergeGeometries(geos, false)
    geos.forEach((g) => g.dispose())
    if (!merged) continue
    const m = new THREE.Mesh(merged, mat)
    const transparent = (mat as THREE.MeshStandardMaterial).transparent
    m.castShadow = !transparent
    m.receiveShadow = !transparent
    out.add(m)
  }
  return out
}
