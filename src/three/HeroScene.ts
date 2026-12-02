/**
 * Live hero visual: a procedural villa that draws itself as linework,
 * rises as solid mass through a clipping plane, then lights up.
 * Loaded lazily, client-only.
 */
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { villa } from './models'
import { Builder, edgesOf, mergeByMaterial } from './kit'
import { createMaterials } from './materials'

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

export interface HeroSceneOptions {
  reduced: boolean
  quality: 'high' | 'low'
  /** shift model horizontally in the frame (-1..1 of half width) */
  offsetX?: () => number
}

export class HeroScene {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(30, 1, 0.5, 400)
  private pivot = new THREE.Group()
  private lines!: THREE.LineSegments
  private lineMat = new THREE.LineBasicMaterial({ color: '#d4aa83', transparent: true, opacity: 0.9 })
  private clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), -0.2)
  private lit?: THREE.MeshStandardMaterial
  private radius = 14
  private center = new THREE.Vector3()
  private raf = 0
  private t0 = 0
  private running = false
  private scroll = 0
  private pointer = new THREE.Vector2()
  private smooth = new THREE.Vector2()
  private ready = false
  private pmrem?: THREE.PMREMGenerator

  private canvas: HTMLCanvasElement
  private opts: HeroSceneOptions

  constructor(canvas: HTMLCanvasElement, opts: HeroSceneOptions) {
    this.canvas = canvas
    this.opts = opts
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: opts.quality === 'high', powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.quality === 'high' ? 1.75 : 1.25))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.renderer.localClippingEnabled = true
  }

  async init() {
    const mats = createMaterials('dusk')
    for (const m of Object.values(mats)) {
      m.clippingPlanes = [this.clip]
      m.clipShadows = true
    }
    this.lit = mats.glassLit as THREE.MeshStandardMaterial
    this.lit.emissiveIntensity = 0

    const b = new Builder(mats)
    villa(b)
    const source = b.group
    const box = new THREE.Box3().setFromObject(source)
    box.getCenter(this.center)
    this.radius = box.getSize(new THREE.Vector3()).length() / 2

    this.lines = new THREE.LineSegments(edgesOf(source, { threshold: 30, jitter: 1.2 }), this.lineMat)
    this.lines.geometry.setDrawRange(0, 0)
    const merged = await mergeByMaterial(source)

    // centre on pivot so rotation feels natural
    const offset = new THREE.Vector3(-this.center.x, 0, -this.center.z)
    merged.position.copy(offset)
    this.lines.position.copy(offset)
    this.pivot.add(merged, this.lines)
    this.pivot.rotation.y = -0.12
    this.scene.add(this.pivot)

    // shadow catcher
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: 0.45 }))
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    this.scene.add(ground)

    this.pmrem = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = this.pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.18

    const sun = new THREE.DirectionalLight('#ffc994', 2.6)
    sun.position.set(-26, 16, 22)
    sun.castShadow = true
    const sm = this.opts.quality === 'high' ? 2048 : 1024
    sun.shadow.mapSize.set(sm, sm)
    Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 90 })
    sun.shadow.bias = -0.0005
    sun.shadow.normalBias = 0.03
    this.scene.add(sun)
    this.scene.add(new THREE.HemisphereLight('#3a4452', '#1a1612', 0.55))
    const rim = new THREE.DirectionalLight('#8aa4c0', 0.7)
    rim.position.set(24, 12, -30)
    this.scene.add(rim)

    this.resize()
    this.ready = true
    if (this.opts.reduced) this.t0 = performance.now() - 10_000
  }

  setScroll(p: number) {
    this.scroll = clamp01(p)
    if (!this.running && this.ready) this.render()
  }

  setPointer(x: number, y: number) {
    this.pointer.set(x, y)
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    if (this.ready && !this.running) this.render()
  }

  start() {
    if (this.running || !this.ready) return
    this.running = true
    if (!this.t0) this.t0 = performance.now()
    const loop = () => {
      if (!this.running) return
      this.render()
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  private render() {
    const t = (performance.now() - (this.t0 || performance.now())) / 1000
    // build sequence
    const total = this.lines.geometry.attributes.position.count
    this.lines.geometry.setDrawRange(0, Math.floor(total * ease(clamp01(t / 2.6))))
    this.clip.constant = -0.2 + 11 * ease(clamp01((t - 1.3) / 2.6))
    this.lineMat.opacity = 0.9 - 0.78 * ease(clamp01((t - 3.2) / 1.2))
    if (this.lit) this.lit.emissiveIntensity = 1.7 * ease(clamp01((t - 3.6) / 1.4))

    // interaction
    const k = this.opts.reduced ? 1 : 0.05
    this.smooth.lerp(this.pointer, k)
    this.pivot.rotation.y = -0.12 + this.smooth.x * 0.16 + this.scroll * 0.55

    // framing
    const dir = new THREE.Vector3(0.62, 0.26, 0.74).normalize()
    const vfov = THREE.MathUtils.degToRad(this.camera.fov)
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * this.camera.aspect)
    const fit = this.radius / Math.sin(Math.min(vfov, hfov) / 2)
    const wide = this.camera.aspect > 1.2
    const dist = fit * (wide ? 1.1 : 0.8) * (1 + this.scroll * 0.18)
    const target = new THREE.Vector3(0, (wide ? 2.6 : 3.4) + this.scroll * 1.5, 0)
    this.camera.position.copy(target).addScaledVector(dir, dist)
    this.camera.position.y += this.smooth.y * 1.2 + this.scroll * 3
    this.camera.lookAt(target)
    const ox = this.opts.offsetX?.() ?? 0
    if (ox) {
      const w = this.canvas.clientWidth
      const h = this.canvas.clientHeight
      this.camera.setViewOffset(w, h, -ox * w * 0.5, 0, w, h)
    } else this.camera.clearViewOffset()

    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.stop()
    this.scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
        o.geometry.dispose()
        const m = o.material as THREE.Material | THREE.Material[]
        ;(Array.isArray(m) ? m : [m]).forEach((x) => x.dispose())
      }
    })
    this.scene.environment?.dispose()
    this.pmrem?.dispose()
    this.renderer.dispose()
  }
}
