import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { allPaths, getMeta, structuredData } from './seo'

export { allPaths, getMeta, structuredData }

export function render(url: string, basename: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} basename={basename}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
