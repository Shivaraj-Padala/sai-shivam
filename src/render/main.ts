import { renderShot } from '../three/studio'
import { SHOTS } from './shots'

declare global {
  interface Window {
    __done?: boolean
    __error?: string
    __shots?: string[]
  }
}

const params = new URLSearchParams(location.search)
const id = params.get('id')
const scale = Number(params.get('scale') ?? 2)
window.__shots = SHOTS.map((s) => s.id)
const shot = SHOTS.find((s) => s.id === id)
if (!shot) {
  window.__error = `unknown shot ${id}`
  window.__done = true
} else {
  renderShot(shot, document.getElementById('c') as HTMLCanvasElement, scale)
    .then(() => (window.__done = true))
    .catch((e) => {
      window.__error = String(e?.stack ?? e)
      window.__done = true
    })
}
