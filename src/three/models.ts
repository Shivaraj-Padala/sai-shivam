/**
 * Procedural, original building models used for the site's sample visuals.
 * None of these represent a real client project.
 */
import * as THREE from 'three'
import { Builder, mulberry, type Materials } from './kit'

export type ModelName = 'villa' | 'townhouse' | 'commercial' | 'layout' | 'frame' | 'plan' | 'envelope' | 'duplex'

export function buildModel(name: ModelName, mats: Materials): THREE.Group {
  const b = new Builder(mats)
  switch (name) {
    case 'villa':
      villa(b)
      break
    case 'townhouse':
      townhouse(b)
      break
    case 'duplex':
      duplex(b)
      break
    case 'commercial':
      commercial(b)
      break
    case 'layout':
      layout(b)
      break
    case 'frame':
      frame(b)
      break
    case 'plan':
      plan(b)
      break
    case 'envelope':
      envelope(b)
      break
  }
  b.group.name = name
  return b.group
}

/* ------------------------------------------------------------------ */
/* Contemporary G+1 villa                                              */
/* ------------------------------------------------------------------ */
export function villa(b: Builder, opts: { site?: boolean } = {}) {
  const site = opts.site ?? true
  if (site) {
    // compound wall with gates
    b.blk('wallAlt', [-10, 0, 11.8], [-1.2, 1.3, 12])
    b.blk('wallAlt', [0.2, 0, 11.8], [2, 1.3, 12])
    b.blk('wallAlt', [7.2, 0, 11.8], [10, 1.3, 12])
    b.blk('dark', [2, 0, 11.86], [7.2, 1.1, 11.94])
    b.blk('wallAlt', [-10, 0, -12], [-9.8, 1.3, 11.8])
    b.blk('wallAlt', [9.8, 0, -12], [10, 1.3, 11.8])
    b.blk('paving', [2, 0, 4.4], [7.2, 0.04, 11.8])
    b.blk('lawn', [-9.8, 0, 5.2], [1.6, 0.03, 11.8])
    b.blk('paving', [-1.2, 0, 4.4], [0.2, 0.05, 11.8])
    b.blk('paving', [-9.8, 0, -12], [9.8, 0.02, 4.4])
  }
  // plinth
  b.blk('stone', [-8.4, 0, -9.4], [7.8, 0.45, 4.6])
  // entrance steps
  b.blk('stone', [-1.4, 0, 4.6], [0.4, 0.3, 5.0])
  b.blk('stone', [-1.4, 0, 5.0], [0.4, 0.15, 5.4])

  const g0 = 0.45
  const g1 = 3.6
  // ground floor
  b.room(-8, 4, -9, 4, g0, g1, {
    front: [
      { u0: -7.4, u1: -2.4, y0: g0, y1: 3.15, mullion: 1.25, fill: 'glassLit' },
      { u0: -1.2, u1: 0.2, y0: g0, y1: 3.0, fill: 'door' },
      { u0: 1.0, u1: 3.4, y0: 1.2, y1: 2.9, mullion: 1.2 },
    ],
    left: [{ u0: -6.4, u1: -2.0, y0: 1.0, y1: 3.0, mullion: 1.1, fill: 'glassLit' }],
    right: [{ u0: -5.6, u1: -3.0, y0: 1.2, y1: 2.9, mullion: 1.3 }],
  })
  // stone-clad feature wall beside the entrance
  b.blk('stone', [0.2, g0, 4.0], [1.0, g1, 4.35])
  // car porch support wall
  b.blk('stone', [7.2, g0, -3.0], [7.6, g1, 1.4])

  // first-floor slab + GF roof
  b.blk('slab', [-8.3, g1, -9.3], [4.3, 3.95, 4.3])
  b.blk('slab', [-4.2, g1, -8.2], [7.8, 3.95, 5.2])

  const f0 = 3.95
  const f1 = 7.1
  b.room(-4, 7.6, -8, 5, f0, f1, {
    front: [
      { u0: -3.5, u1: 0.9, y0: f0, y1: 6.9, mullion: 1.1, fill: 'glassLit' },
      { u0: 2.0, u1: 7.0, y0: 4.3, y1: 6.9, mullion: 1.0 },
    ],
    left: [
      { u0: -0.5, u1: 3.0, y0: f0, y1: 6.7, mullion: 1.2 },
      { u0: -6.4, u1: -3.6, y0: 4.8, y1: 6.6, mullion: 1.4, fill: 'glassLit' },
    ],
    right: [{ u0: -4.4, u1: 0.4, y0: 4.8, y1: 6.6, mullion: 1.2 }],
  })
  // bronze screen
  b.fins('x', 1.7, 7.4, f0 + 0.05, f1, 5.0, 0.28, 0.32, 0.06)
  b.blk('bronze', [1.6, f1 - 0.18, 5.0], [7.5, f1, 5.36])
  // picture frame + balcony
  b.blk('slab', [-4.5, 3.6, 5.0], [1.5, 3.95, 6.0])
  b.blk('slab', [-4.5, 7.1, 5.0], [1.5, 7.55, 6.0])
  b.blk('slab', [-4.5, 3.6, 5.0], [-4.0, 7.55, 6.0])
  b.blk('slab', [1.1, 3.6, 5.0], [1.5, 7.55, 6.0])
  b.railing('x', -4.0, 1.1, f0, 5.9)

  // roof
  b.blk('slab', [-4.4, f1, -8.4], [8.0, 7.45, 5.0])
  b.wall('x', -4.2, 7.8, 7.45, 8.3, 4.85, 5.0, [], 'wall')
  b.wall('x', -4.2, 7.8, 7.45, 8.3, -8.2, -8.05, [], 'wall')
  b.wall('z', -8.05, 4.85, 7.45, 8.3, -4.2, -4.05, [], 'wall')
  b.wall('z', -8.05, 4.85, 7.45, 8.3, 7.65, 7.8, [], 'wall')
  // stair headroom
  b.room(-3.6, -0.4, -7.6, -4.2, 7.45, 10.0, { front: [{ u0: -2.8, u1: -1.2, y0: 8.4, y1: 9.6 }] })
  b.blk('slab', [-3.9, 10.0, -7.9], [-0.1, 10.25, -3.9])
  // solar panel rack (common on Karnataka roofs)
  for (let i = 0; i < 3; i++) {
    const p = b.blk('steel', [1.2 + i * 2.0, 8.2, -6.6], [2.9 + i * 2.0, 8.26, -4.4])
    if (p) p.rotation.x = -0.3
  }

  // terrace on GF roof with pergola
  b.railing('z', -9.2, 4.2, f0, -8.15)
  b.railing('x', -8.2, -4.0, f0, 4.15)
  for (let z = -3; z <= 3.9; z += 0.45) b.blk('wood', [-8.1, 6.75, z], [-4.0, 6.9, z + 0.1])
  b.blk('dark', [-8.0, f0, 3.8], [-7.85, 6.75, 3.95])
  b.blk('dark', [-8.0, f0, -3.0], [-7.85, 6.75, -2.85])
  b.blk('dark', [-8.1, 6.6, -3.0], [-7.8, 6.75, 4.0])

  if (site) {
    b.tree(-11.5, 8.5, 6.5, 2.2, 3)
    b.tree(12.5, 7.5, 5, 1.6, 9)
    b.slimTree(9.0, -9, 7)
    b.slimTree(9.0, -5, 6.5)
    b.slimTree(9.0, -1, 7.2)
    for (let x = -9.2; x < 1; x += 1.4) b.shrub(x, 11.2, 0.45)
    b.shrub(-2.2, 5.0, 0.4)
    b.shrub(1.4, 5.0, 0.45)
  }
}

/* ------------------------------------------------------------------ */
/* G+2 house on a 30' x 40' urban plot                                  */
/* ------------------------------------------------------------------ */
function townhouse(b: Builder) {
  const W = 4.4
  // context neighbours (plain massing)
  b.blk('wallAlt', [-W - 9.5, 0, -7], [-W - 0.6, 7.2, 3.2])
  b.blk('wallAlt', [W + 0.6, 0, -7.5], [W + 9.5, 10.5, 2.6])
  // street
  b.blk('road', [-30, 0, 9.5], [30, 0.03, 17])
  b.blk('paving', [-30, 0, 7.6], [30, 0.15, 9.5])
  // plot
  b.blk('paving', [-W, 0, 3.2], [W, 0.06, 7.6])
  b.blk('wallAlt', [-W, 0, 7.4], [-1.2, 1.2, 7.6])
  b.blk('dark', [-1.2, 0, 7.45], [W, 1.05, 7.55])
  b.blk('stone', [-W, 0, -7], [W, 0.6, 3.2])

  const L = [0.6, 3.75, 6.9, 10.05]
  // ground floor: parking under + entrance
  b.room(-W + 0.1, W - 0.1, -7, 0.2, L[0], L[1], {
    front: [
      { u0: -3.8, u1: -1.0, y0: L[0], y1: 3.1, fill: 'door' },
      { u0: 0.2, u1: 3.6, y0: 1.4, y1: 3.0, mullion: 1.1, fill: 'glassLit' },
    ],
  })
  b.blk('dark', [3.8, L[0], 2.9], [4.05, L[1], 3.15])
  for (let i = 0; i < 3; i++) {
    const y0 = L[i + 1]
    const y1 = L[i + 1] + 3.15
    // floor slab projecting over parking
    b.blk('slab', [-W, y0 - 0.25, -7.1], [W, y0 + 0.05, i === 0 ? 3.2 : 2.6])
    if (i < 2) {
      b.room(-W + 0.1, W - 0.1, -7, 2.4, y0 + 0.05, y1, {
        front: [
          { u0: -3.9, u1: 0.8, y0: y0 + 0.05, y1: y1 - 0.4, mullion: 1.2, fill: i === 1 ? 'glassLit' : 'glass' },
          { u0: 2.6, u1: 4.0, y0: y0 + 0.9, y1: y1 - 0.5 },
        ],
      })
      b.railing('x', -4.2, 0.9, y0 + 0.05, 3.1)
      // sunshade over right window
      b.blk('slab', [2.4, y1 - 0.45, 2.4], [4.2, y1 - 0.35, 3.1])
    }
  }
  // roof slab
  b.blk('slab', [-W, 9.85, -7.1], [W, 10.15, 2.6])
  b.wall('x', -W, W, 10.15, 11.05, 2.45, 2.6, [], 'wall')
  b.room(-3.6, -0.4, -6.6, -3.2, 10.15, 12.7)
  b.blk('slab', [-3.8, 12.7, -6.8], [-0.2, 12.9, -3.0])
  // stone spine + bronze fins
  b.blk('stone', [1.0, 0.6, 2.4], [2.2, 12.2, 3.25])
  b.fins('x', 2.4, 4.3, 3.8, 9.85, 2.45, 0.24, 0.5, 0.05)
  b.blk('bronze', [2.3, 9.6, 2.45], [4.4, 9.85, 3.0])
  b.slimTree(-3.4, 6.3, 5)
  b.shrub(3.8, 6.8, 0.45)
  b.tree(-17, 8.6, 7, 2.2, 4)
  b.tree(15, 8.6, 6.5, 2, 8)
}

/* ------------------------------------------------------------------ */
/* Twin / duplex residence                                             */
/* ------------------------------------------------------------------ */
function duplex(b: Builder) {
  b.blk('paving', [-16, 0, -10], [16, 0.03, 9])
  b.blk('lawn', [-15, 0, 3.5], [15, 0.05, 8.6])
  const unit = (ox: number, mirror: boolean) => {
    const s = mirror ? -1 : 1
    const X = (x: number) => ox + s * x
    const xmin = (a: number, c: number) => Math.min(X(a), X(c))
    const xmax = (a: number, c: number) => Math.max(X(a), X(c))
    b.blk('stone', [xmin(-0.2, 9.2), 0, -8], [xmax(-0.2, 9.2), 0.45, 3.4])
    b.room(xmin(0, 9), xmax(0, 9), -7.5, 3, 0.45, 3.6, {
      front: [{ u0: xmin(0.8, 5.6), u1: xmax(0.8, 5.6), y0: 0.45, y1: 3.1, mullion: 1.2, fill: 'glassLit' }],
    })
    b.blk('slab', [xmin(-0.3, 9.3), 3.6, -7.8], [xmax(-0.3, 9.3), 3.95, 3.6])
    b.room(xmin(0, 7.5), xmax(0, 7.5), -7.5, 1.8, 3.95, 7.0, {
      front: [{ u0: xmin(1.0, 6.6), u1: xmax(1.0, 6.6), y0: 4.4, y1: 6.7, mullion: 1.1 }],
    })
    // sloped roof plane
    const roof = b.blk('slab', [xmin(-0.4, 7.9), 7.0, -8.2], [xmax(-0.4, 7.9), 7.25, 2.6])
    if (roof) {
      roof.rotation.z = s * 0.12
      roof.position.y += 0.45
    }
    b.blk('wood', [xmin(7.5, 7.7), 3.95, -7.5], [xmax(7.5, 7.7), 7.2, 1.8])
    b.railing('x', xmin(0.2, 8.8), xmax(0.2, 8.8), 3.95, 3.45)
    b.fins('x', xmin(5.9, 8.9), xmax(5.9, 8.9), 0.45, 3.6, 3.0, 0.3, 0.3, 0.06)
  }
  unit(0.3, false)
  unit(-0.3, true)
  b.blk('stone', [-0.3, 0.45, -7.5], [0.3, 7.6, 3.3])
  b.tree(-13, 6.5, 6, 2, 11)
  b.tree(13.5, 6.2, 5.5, 1.8, 12)
  b.shrub(-6, 8, 0.5)
  b.shrub(6, 8, 0.5)
}

/* ------------------------------------------------------------------ */
/* G+3 commercial building                                             */
/* ------------------------------------------------------------------ */
function commercial(b: Builder) {
  const X0 = -10
  const X1 = 10
  // road + footpath
  b.blk('road', [-40, 0, 11], [40, 0.03, 21])
  for (let x = -38; x < 40; x += 5) b.blk('slab', [x, 0.03, 15.9], [x + 2.4, 0.04, 16.1])
  b.blk('paving', [-40, 0, 8.5], [40, 0.18, 11])
  b.blk('paving', [-14, 0, -12], [14, 0.05, 8.5])
  b.blk('stone', [X0 - 0.3, 0, -9.3], [X1 + 0.3, 0.6, 6.3])
  const fh = 3.6
  // ground floor retail
  b.room(X0, X1, -9, 6, 0.6, 0.6 + 4.2, {
    front: [
      { u0: -9.4, u1: -3.6, y0: 0.6, y1: 4.0, mullion: 1.45, fill: 'glassLit' },
      { u0: -3.0, u1: 3.0, y0: 0.6, y1: 4.0, mullion: 1.5, fill: 'glassLit' },
      { u0: 3.6, u1: 9.4, y0: 0.6, y1: 4.0, mullion: 1.45, fill: 'glassLit' },
    ],
    right: [{ u0: -7, u1: 3, y0: 1.2, y1: 4.0, mullion: 1.25 }],
  }, 'wallAlt')
  // signage band + canopy
  b.blk('dark', [X0 - 0.2, 4.0, 6.0], [X1 + 0.2, 4.8, 6.35])
  b.blk('slab', [X0 - 0.4, 4.8, -9.4], [X1 + 0.4, 5.15, 7.4])
  let y = 5.15
  for (let i = 0; i < 3; i++) {
    b.room(X0 + 0.3, X1 - 0.3, -8.7, 5.7, y, y + fh - 0.3, {
      front: [{ u0: X0 + 0.5, u1: X1 - 0.5, y0: y, y1: y + fh - 0.3, mullion: 1.6 }],
      right: [{ u0: -8, u1: 4.6, y0: y + 0.9, y1: y + fh - 0.6, mullion: 1.6 }],
      left: [{ u0: -8, u1: 4.6, y0: y + 0.9, y1: y + fh - 0.6, mullion: 1.6 }],
    })
    b.blk('slab', [X0, y + fh - 0.3, -9], [X1, y + fh, 6.2])
    y += fh
  }
  // vertical bronze fins across the curtain wall
  b.fins('x', X0 + 0.2, X1 - 0.2, 5.15, y, 5.75, 0.8, 0.55, 0.12)
  // slab edge bands
  for (let k = 0; k <= 3; k++) b.blk('wall', [X0 - 0.1, 5.15 + k * fh - 0.3, 5.75], [X1 + 0.1, 5.15 + k * fh, 6.45])
  // parapet + services block
  b.blk('wall', [X0 - 0.1, y, 5.9], [X1 + 0.1, y + 1.1, 6.45])
  b.blk('wall', [X0 - 0.1, y, -9.1], [X1 + 0.1, y + 1.1, -8.9])
  b.room(-6, 0, -8, -3, y, y + 3.0)
  b.blk('slab', [-6.3, y + 3.0, -8.3], [0.3, y + 3.25, -2.7])
  b.blk('steel', [3, y, -7], [6, y + 1.2, -4])
  // side stone volume (stair core)
  b.blk('stone', [X1 - 0.2, 0.6, -9], [X1 + 1.8, y + 1.8, -2.5])
  for (const x of [-30, -18, -6, 6, 18, 30]) b.tree(x, 9.8, 6.5, 1.9, x + 50)
}

/* ------------------------------------------------------------------ */
/* Residential land layout (aerial)                                    */
/* ------------------------------------------------------------------ */
function layout(b: Builder) {
  const rnd = mulberry(42)
  b.blk('ground', [-80, 0, -80], [80, 0.01, 80])
  // main road (12m) and internal roads (9m)
  b.blk('road', [-80, 0, -6], [80, 0.06, 6])
  b.blk('slab', [-80, 0.06, -0.15], [80, 0.07, 0.15])
  const crossX = [-48, -12, 24, 60]
  for (const x of crossX) b.blk('road', [x - 4.5, 0, -80], [x + 4.5, 0.05, 80])
  for (const z of [-42, 42]) b.blk('road', [-80, 0, z - 4.5], [80, 0.05, z + 4.5])
  const plotW = 9.1
  const plotD = 12.2
  // blocks between roads
  const xs = [-80, ...crossX.flatMap((x) => [x - 4.5, x + 4.5]), 80]
  const zBlocks: [number, number][] = [
    [-37.5, -6],
    [6, 37.5],
  ]
  for (let i = 0; i < xs.length - 1; i += 2) {
    const xa = xs[i] + 1.2
    const xb = xs[i + 1] - 1.2
    for (const [za, zb] of zBlocks) {
      if (i === 4 && za > 0) {
        // central park
        b.blk('lawn', [xa, 0, za + 0.6], [xb, 0.08, zb - 0.6])
        const zm = (za + zb) / 2
        const xm = (xa + xb) / 2
        b.blk('paving', [xa, 0.08, zm - 0.6], [xb, 0.1, zm + 0.6])
        b.blk('paving', [xm - 0.6, 0.08, za + 0.6], [xm + 0.6, 0.1, zb - 0.6])
        for (let k = 0; k < 22; k++) {
          const x = xa + 2 + rnd() * (xb - xa - 4)
          const z = za + 2.5 + rnd() * (zb - za - 5)
          if (Math.abs(z - zm) < 2.2 || Math.abs(x - xm) < 2.2) continue
          b.tree(x, z, 5 + rnd() * 3, 1.5 + rnd(), 100 + k)
        }
        continue
      }
      for (let r = 0; r < 2; r++) {
        const z0 = r === 0 ? za + 0.6 : zb - 0.6 - plotD
        for (let x = xa; x + plotW <= xb; x += plotW) {
          // plot boundary kerbs
          b.blk('paving', [x, 0, z0], [x + plotW, 0.06, z0 + plotD])
          b.blk('wallAlt', [x, 0.06, z0], [x + 0.12, 0.22, z0 + plotD])
          b.blk('wallAlt', [x, 0.06, z0], [x + plotW, 0.22, z0 + 0.12])
          b.blk('wallAlt', [x, 0.06, z0 + plotD - 0.12], [x + plotW, 0.22, z0 + plotD])
          const roll = rnd()
          if (roll < 0.3) {
            const h = roll < 0.1 ? 6.6 : 3.4
            const front = r === 0 ? z0 + 1.2 : z0 + 2.2
            b.blk('wall', [x + 1.1, 0, front], [x + plotW - 1.1, h, front + plotD - 3.4])
            b.blk('slab', [x + 0.9, h, front - 0.2], [x + plotW - 0.9, h + 0.25, front + plotD - 3.2])
          } else if (roll < 0.36) {
            b.shrub(x + plotW / 2, z0 + plotD / 2, 1.2)
          }
        }
        b.blk('wallAlt', [xb - 0.12, 0.06, z0], [xb, 0.22, z0 + plotD])
      }
    }
  }
  // avenue trees along main road
  for (let x = -76; x < 80; x += 8) {
    if (crossX.some((c) => Math.abs(c - x) < 6)) continue
    b.tree(x, -7.6, 6, 1.6, x + 300)
    b.tree(x + 4, 7.6, 6, 1.6, x + 400)
  }
}

/* ------------------------------------------------------------------ */
/* RCC frame under construction                                        */
/* ------------------------------------------------------------------ */
function pole(b: Builder, a: THREE.Vector3, c: THREE.Vector3, r = 0.03, mat: keyof Materials = 'steel') {
  const len = a.distanceTo(c)
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 6), b.mats[mat])
  m.position.copy(a).add(c).multiplyScalar(0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), c.clone().sub(a).normalize())
  m.castShadow = true
  b.group.add(m)
}

function frame(b: Builder) {
  b.blk('ground', [-20, 0, -16], [20, 0.02, 16])
  b.blk('concrete', [-7.6, 0, -5.6], [7.6, 0.5, 5.6])
  const xs = [-7, -2.4, 2.4, 7]
  const zs = [-5, 0, 5]
  const levels = [0.5, 3.6, 6.7]
  for (const x of xs)
    for (const z of zs) {
      b.blk('concrete', [x - 0.15, 0.5, z - 0.23], [x + 0.15, levels[2], z + 0.23])
      // starter bars on top
      for (const [dx, dz] of [[-0.08, -0.15], [0.08, -0.15], [-0.08, 0.15], [0.08, 0.15]] as const)
        b.blk('steel', [x + dx - 0.012, levels[2], z + dz - 0.012], [x + dx + 0.012, levels[2] + 1.1, z + dz + 0.012])
    }
  // slabs + beams
  for (const y of levels.slice(1)) {
    b.blk('concrete', [-7.4, y - 0.15, -5.4], [7.4, y, 5.4])
    for (const z of zs) b.blk('concrete', [-7.2, y - 0.6, z - 0.12], [7.2, y - 0.15, z + 0.12])
    for (const x of xs) b.blk('concrete', [x - 0.12, y - 0.6, -5.2], [x + 0.12, y - 0.15, 5.2])
  }
  // partial column cages on the top floor
  // brick infill (ground floor, back + left)
  for (let i = 0; i < 3; i++) {
    b.blk('brick', [xs[i] + 0.15, 0.5, -5.12], [xs[i + 1] - 0.15, i === 1 ? 2.2 : 3.0, -4.88])
  }
  b.blk('brick', [-7.12, 0.5, -4.77], [-6.88, 2.6, -0.23])
  b.blk('brick', [-7.12, 0.5, 0.23], [-6.88, 1.4, 4.77])
  b.blk('brick', [-2.4 - 0.12, 3.6, -4.77], [-2.4 + 0.12, 5.0, -0.23])
  // staircase
  for (let s = 0; s < 10; s++) b.blk('concrete', [4.0, 0.5 + s * 0.31, -4.8 + s * 0.28], [5.4, 0.5 + (s + 1) * 0.31, -4.52 + s * 0.28])
  // scaffolding along the front
  const sz = 6.3
  for (let x = -7.6; x <= 7.7; x += 1.9) {
    pole(b, new THREE.Vector3(x, 0, sz), new THREE.Vector3(x, 8.4, sz))
    pole(b, new THREE.Vector3(x, 0, sz + 1.1), new THREE.Vector3(x, 8.4, sz + 1.1))
  }
  for (let y = 1.0; y <= 8.4; y += 1.85) {
    pole(b, new THREE.Vector3(-7.6, y, sz), new THREE.Vector3(7.6, y, sz))
    pole(b, new THREE.Vector3(-7.6, y, sz + 1.1), new THREE.Vector3(7.6, y, sz + 1.1))
    b.blk('wood', [-7.6, y, sz - 0.05], [7.6, y + 0.05, sz + 1.15])
  }
  for (let x = -7.6; x < 7; x += 3.8) pole(b, new THREE.Vector3(x, 0, sz + 1.1), new THREE.Vector3(x + 3.8, 7.4, sz + 1.1), 0.025)
  // site materials
  const sand = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.4, 24), b.mats.concrete)
  sand.position.set(-12, 0.7, 7)
  sand.castShadow = true
  sand.receiveShadow = true
  b.group.add(sand)
  for (let i = 0; i < 4; i++) b.blk('brick', [10 + i * 1.3, 0, 6], [11 + i * 1.3, 1.0 + (i % 2) * 0.3, 8])
  b.blk('steel', [-13, 0, -10], [-6, 0.25, -9])
  b.tree(-15, -11, 7, 2.4, 21)
  b.tree(15, -12, 6.5, 2.1, 22)
}

/* ------------------------------------------------------------------ */
/* Floor plan cutaway                                                  */
/* ------------------------------------------------------------------ */
function plan(b: Builder) {
  const H = 1.35
  const t = 0.23
  b.blk('ground', [-20, 0, -20], [20, 0.01, 20])
  b.blk('lawn', [-9, 0, 8.6], [9, 0.04, 12])
  b.blk('stone', [-7.8, 0, -9.3], [7.8, 0.45, 8.6])
  const y0 = 0.45
  const floor = (x0: number, z0: number, x1: number, z1: number, m: 'floorA' | 'floorB') => b.blk(m, [x0, y0, z0], [x1, y0 + 0.02, z1])
  // rooms
  floor(-7.5, -1, 1.5, 8.3, 'floorA') // living + dining
  floor(1.5, 2.5, 7.5, 8.3, 'floorB') // bedroom 1
  floor(1.5, -9, 7.5, 2.5, 'floorB') // bedroom 2
  floor(-7.5, -9, -2.5, -1, 'floorA') // kitchen
  floor(-2.5, -9, 1.5, -1, 'floorB') // stair / utility
  const cap = (x0: number, z0: number, x1: number, z1: number, open: Array<[number, number]> = [], axis: 'x' | 'z' = 'x') => {
    const ops = open.map(([a, c]) => ({ u0: a, u1: c, y0, y1: y0 + H, fill: 'void' as const }))
    if (axis === 'x') b.wall('x', x0, x1, y0, y0 + H, z0, z1, ops, 'wall')
    else b.wall('z', z0, z1, y0, y0 + H, x0, x1, ops, 'wall')
    // poché cap
    if (axis === 'x') {
      const cuts = [x0, ...open.flat(), x1].sort((p, q) => p - q)
      for (let i = 0; i < cuts.length; i += 2) b.blk('dark', [cuts[i], y0 + H, z0], [cuts[i + 1], y0 + H + 0.02, z1])
    } else {
      const cuts = [z0, ...open.flat(), z1].sort((p, q) => p - q)
      for (let i = 0; i < cuts.length; i += 2) b.blk('dark', [x0, y0 + H, cuts[i]], [x1, y0 + H + 0.02, cuts[i + 1]])
    }
  }
  // outer walls (window gaps)
  cap(-7.5, 8.3 - t, 7.5, 8.3, [[-6.5, -2.5], [3, 6]])
  cap(-7.5, -9, 7.5, -9 + t, [[-6, -4], [3, 5.5]])
  cap(-7.5, -9, -7.5 + t, 8.3, [[-6.5, -3.5], [1, 5.5]], 'z')
  cap(7.5 - t, -9, 7.5, 8.3, [[-6, -3], [4, 6.5]], 'z')
  // inner walls with door gaps
  cap(1.5, -9, 1.5 + t, 8.3, [[-0.4, 0.6], [3.2, 4.2]], 'z')
  cap(1.5, 2.5, 7.5, 2.5 + t, [[4.8, 5.8]])
  cap(-7.5, -1 - t, 1.5, -1, [[-5.2, -3.6], [-1.6, -0.4]])
  cap(-2.5, -9, -2.5 + t, -1, [], 'z')
  // furniture
  b.blk('furniture', [3.0, y0, 5.2], [5.0, y0 + 0.5, 7.4]) // bed
  b.blk('wood', [3.0, y0, 7.4], [5.0, y0 + 0.95, 7.6])
  b.blk('wood', [6.6, y0, 3.0], [7.2, y0 + 2.0, 5.6]) // wardrobe
  b.blk('furniture', [3.0, y0, -3.6], [5.0, y0 + 0.5, -1.4])
  b.blk('wood', [3.0, y0, -1.4], [5.0, y0 + 0.95, -1.2])
  b.blk('wood', [6.6, y0, -8.4], [7.2, y0 + 2.0, -5.8])
  // living: L sofa + coffee table + rug
  b.blk('floorB', [-6.6, y0 + 0.02, 3.4], [-1.6, y0 + 0.03, 7.4])
  b.blk('furniture', [-7.0, y0, 3.6], [-6.2, y0 + 0.75, 7.6])
  b.blk('furniture', [-7.0, y0, 6.8], [-3.0, y0 + 0.75, 7.6])
  b.blk('wood', [-5.0, y0, 4.4], [-3.4, y0 + 0.4, 5.6])
  // dining
  b.blk('wood', [-5.6, y0, 0.2], [-3.0, y0 + 0.75, 1.6])
  for (const x of [-5.2, -4.3, -3.4]) {
    b.blk('furniture', [x - 0.22, y0, -0.35], [x + 0.22, y0 + 0.45, 0.05])
    b.blk('furniture', [x - 0.22, y0, 1.75], [x + 0.22, y0 + 0.45, 2.15])
  }
  // kitchen counters
  b.blk('stone', [-7.27, y0, -8.77], [-6.6, y0 + 0.9, -2.0])
  b.blk('stone', [-7.27, y0, -8.77], [-3.2, y0 + 0.9, -8.1])
  // stair
  for (let s = 0; s < 8; s++) b.blk('slab', [-2.2, y0 + s * 0.16, -8.6 + s * 0.28], [0.0, y0 + (s + 1) * 0.16, -8.3 + s * 0.28])
  // planters
  b.shrub(-8.3, 9.8, 0.6)
  b.shrub(8.2, 10.2, 0.7)
  b.tree(-11, -2, 6, 2.0, 31)
  b.tree(11.5, -6, 6.5, 2.1, 32)
}

/* ------------------------------------------------------------------ */
/* Plot with setback lines + permissible envelope                      */
/* ------------------------------------------------------------------ */
function envelope(b: Builder) {
  const P = { x0: -8, x1: 8, z0: -11, z1: 11 }
  const S = { front: 3, rear: 2, side: 1.5 }
  b.blk('ground', [-30, 0, -30], [30, 0.01, 30])
  b.blk('road', [-30, 0, 12.5], [30, 0.04, 20])
  b.blk('paving', [P.x0, 0, P.z0], [P.x1, 0.04, P.z1])
  // plot boundary
  const k = 0.12
  b.blk('dark', [P.x0, 0.04, P.z0], [P.x1, 0.07, P.z0 + k])
  b.blk('dark', [P.x0, 0.04, P.z1 - k], [P.x1, 0.07, P.z1])
  b.blk('dark', [P.x0, 0.04, P.z0], [P.x0 + k, 0.07, P.z1])
  b.blk('dark', [P.x1 - k, 0.04, P.z0], [P.x1, 0.07, P.z1])
  // setback line (dashed)
  const e = { x0: P.x0 + S.side, x1: P.x1 - S.side, z0: P.z0 + S.rear, z1: P.z1 - S.front }
  const dash = (a: [number, number], c: [number, number]) => {
    const len = Math.hypot(c[0] - a[0], c[1] - a[1])
    const n = Math.floor(len / 0.8)
    for (let i = 0; i < n; i += 2) {
      const t0 = i / n
      const t1 = (i + 1) / n
      const p0 = [a[0] + (c[0] - a[0]) * t0, a[1] + (c[1] - a[1]) * t0]
      const p1 = [a[0] + (c[0] - a[0]) * t1, a[1] + (c[1] - a[1]) * t1]
      b.blk('bronze', [Math.min(p0[0], p1[0]) - 0.04, 0.04, Math.min(p0[1], p1[1]) - 0.04], [Math.max(p0[0], p1[0]) + 0.04, 0.07, Math.max(p0[1], p1[1]) + 0.04])
    }
  }
  dash([e.x0, e.z0], [e.x1, e.z0])
  dash([e.x0, e.z1], [e.x1, e.z1])
  dash([e.x0, e.z0], [e.x0, e.z1])
  dash([e.x1, e.z0], [e.x1, e.z1])
  // envelope volume
  const env = b.blk('envelope', [e.x0, 0.05, e.z0], [e.x1, 11.5, e.z1])
  if (env) {
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(env.geometry), new THREE.LineBasicMaterial({ color: '#9a6b44' }))
    lines.position.copy(env.position)
    lines.scale.copy(env.scale)
    b.group.add(lines)
  }
  // building inside the envelope
  b.blk('stone', [e.x0 + 0.3, 0, e.z0 + 0.5], [e.x1 - 0.3, 0.45, e.z1 - 0.3])
  b.room(e.x0 + 0.5, e.x1 - 0.5, e.z0 + 0.8, e.z1 - 0.8, 0.45, 3.6, {
    front: [{ u0: e.x0 + 1.2, u1: e.x0 + 6.5, y0: 0.45, y1: 3.1, mullion: 1.3 }, { u0: e.x1 - 3.4, u1: e.x1 - 1.6, y0: 0.45, y1: 3.0, fill: 'door' }],
  })
  b.blk('slab', [e.x0 + 0.3, 3.6, e.z0 + 0.6], [e.x1 - 0.3, 3.95, e.z1 - 0.2])
  b.room(e.x0 + 0.5, e.x1 - 0.5, e.z0 + 0.8, e.z1 - 1.5, 3.95, 7.1, {
    front: [{ u0: e.x0 + 1.0, u1: e.x1 - 1.0, y0: 4.4, y1: 6.8, mullion: 1.3 }],
  })
  b.blk('slab', [e.x0 + 0.3, 7.1, e.z0 + 0.6], [e.x1 - 0.3, 7.45, e.z1 - 1.3])
  b.room(e.x0 + 1.0, e.x0 + 4.5, e.z0 + 1.0, e.z0 + 4.5, 7.45, 10.0)
  b.blk('slab', [e.x0 + 0.8, 10.0, e.z0 + 0.8], [e.x0 + 4.7, 10.2, e.z0 + 4.7])
  // dimension markers (front setback)
  b.blk('dark', [P.x1 + 1.2, 0.04, e.z1], [P.x1 + 1.28, 0.06, P.z1])
  b.blk('dark', [P.x1 + 0.9, 0.04, e.z1 - 0.04], [P.x1 + 1.6, 0.06, e.z1 + 0.04])
  b.blk('dark', [P.x1 + 0.9, 0.04, P.z1 - 0.04], [P.x1 + 1.6, 0.06, P.z1 + 0.04])
  b.blk('dark', [e.x1, 0.04, P.z0 - 1.28], [P.x1, 0.06, P.z0 - 1.2])
  b.blk('dark', [e.x1 - 0.04, 0.04, P.z0 - 1.6], [e.x1 + 0.04, 0.06, P.z0 - 0.9])
  b.blk('dark', [P.x1 - 0.04, 0.04, P.z0 - 1.6], [P.x1 + 0.04, 0.06, P.z0 - 0.9])
  b.tree(-11.5, 6, 6, 2, 51)
  b.tree(11.5, -7, 6.5, 2.1, 52)
  b.slimTree(-10.5, -8, 6.5)
}
