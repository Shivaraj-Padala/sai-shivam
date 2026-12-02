import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './index.css'
import App from './App.tsx'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages are pre-rendered at build time (scripts/prerender.mjs). Hydrate when
// the HTML matches this URL; otherwise (e.g. a host serving index.html for
// unknown paths) render fresh on the client.
const norm = (p: string) => p.replace(/\/+$/, '') || '/'
const here = norm(location.pathname.slice(basename === '/' ? 0 : basename.length) || '/')
const pre = container.dataset.prerendered
if (container.hasChildNodes() && pre && (pre === '404' || norm(pre) === here)) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
