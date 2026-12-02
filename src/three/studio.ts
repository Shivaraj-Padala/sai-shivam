/**
 * Offline "studio" renderer used by scripts/render-visuals.mjs to produce the
 * site's sample architectural imagery (clay renders + line drawings).
 * Not shipped in the production bundle.
 */
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { buildModel, type ModelName } from './models'
import { createMaterials, type Look } from './materials'
import { edgesOf } from './kit'

export interface Shot {
  id: string
  model: ModelName
  look: Look
  pos: [number, number, number]
  target: [number, number, number]
  fov?: number
  ortho?: number
  sun?: [number, number, number]
  bg?: [string, string]
  w?: number
  h?: number
}

function gradientTexture(top: string, bottom: string) {
  const c = document.createElement('canvas')
  c.width = 4
  c.height = 512
  const g = c.getContext('2d')!
  const grd = g.createLinearGradient(0, 0, 0, 512)
  grd.addColorStop(0, top)
  grd.addColorStop(1, bottom)
  g.fillStyle = grd
  g.fillRect(0, 0, 4, 512)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export async function renderShot(shot: Shot, canvas: HTMLCanvasElement, scale = 2) {
  const W = (shot.w ?? 1600) * scale
  const H = (shot.h ?? 1000) * scale
  canvas.width = W
  canvas.height = H
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
  renderer.setPixelRatio(1)
  renderer.setSize(W, H, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = shot.look === 'paper' ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = shot.look === 'dusk' ? 1.05 : 0.95
  renderer.shadowMap.enabled = shot.look !== 'paper'
  renderer.shadowMap.type = THREE.PCFShadowMap

  const scene = new THREE.Scene()
  const mats = createMaterials(shot.look)
  const model = buildModel(shot.model, mats)
  scene.add(model)

  const aspect = W / H
  let camera: THREE.Camera
  if (shot.ortho) {
    const s = shot.ortho
    camera = new THREE.OrthographicCamera((-s * aspect) / 2, (s * aspect) / 2, s / 2, -s / 2, 0.1, 1000)
  } else {
    camera = new THREE.PerspectiveCamera(shot.fov ?? 32, aspect, 0.1, 2000)
  }
  camera.position.set(...shot.pos)
  ;(camera as THREE.PerspectiveCamera).lookAt(new THREE.Vector3(...shot.target))

  if (shot.look === 'paper') {
    scene.background = new THREE.Color('#f3efe7')
    const lines = new THREE.LineSegments(edgesOf(model, { threshold: 30 }), new THREE.LineBasicMaterial({ color: '#2a2825' }))
    scene.add(lines)
    const grid = new THREE.GridHelper(600, 600, '#ddd6ca', '#e7e1d7')
    grid.position.y = 0.005
    scene.add(grid)
    model.traverse((o) => {
      if (o instanceof THREE.LineSegments && o !== lines) o.visible = false
    })
    renderer.render(scene, camera)
    return
  }

  const [top, bottom] = shot.bg ?? (shot.look === 'dusk' ? ['#0f0e0d', '#2b241e'] : ['#e7dfd2', '#f4efe7'])
  scene.background = gradientTexture(top, bottom)
  const camDist = new THREE.Vector3(...shot.pos).distanceTo(new THREE.Vector3(...shot.target))
  scene.fog = new THREE.Fog(new THREE.Color(bottom), camDist * 1.1, camDist * 4)

  // huge ground that fades into fog
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), mats.ground)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.01
  ground.receiveShadow = true
  scene.add(ground)

  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = shot.look === 'dusk' ? 0.16 : 0.32

  const sunDir = new THREE.Vector3(...(shot.sun ?? [-0.6, 1, 0.55])).normalize()
  const sun = new THREE.DirectionalLight(shot.look === 'dusk' ? '#ffc58f' : '#ffeedb', shot.look === 'dusk' ? 2.4 : 4.2)
  const box = new THREE.Box3().setFromObject(model)
  const size = box.getSize(new THREE.Vector3()).length()
  const center = box.getCenter(new THREE.Vector3())
  sun.position.copy(center).addScaledVector(sunDir, size)
  sun.target.position.copy(center)
  sun.castShadow = true
  sun.shadow.mapSize.set(4096, 4096)
  const half = size * 0.6
  Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 0.5, far: size * 2.5 })
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.02
  sun.shadow.radius = 3
  scene.add(sun, sun.target)
  scene.add(new THREE.HemisphereLight(shot.look === 'dusk' ? '#2c3440' : '#e9eef2', shot.look === 'dusk' ? '#1a1612' : '#b8a58e', shot.look === 'dusk' ? 0.4 : 0.75))
  if (shot.look === 'dusk') {
    const rim = new THREE.DirectionalLight('#7f9bb8', 0.5)
    rim.position.set(20, 15, -30)
    scene.add(rim)
  }

  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 })
  const composer = new EffectComposer(renderer, rt)
  composer.setPixelRatio(1)
  composer.setSize(W, H)
  composer.addPass(new RenderPass(scene, camera))
  const gtao = new GTAOPass(scene, camera, W, H)
  gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.4, thickness: 1.5, scale: 1.0, samples: 16 })
  gtao.blendIntensity = shot.look === 'dusk' ? 0.7 : 0.9
  composer.addPass(gtao)
  composer.addPass(new OutputPass())
  composer.render()
}
