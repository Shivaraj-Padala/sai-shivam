/**
 * Static pre-rendering: renders every route to its own index.html so pages
 * load instantly, are crawlable, and work on static hosts (GitHub Pages).
 * Also writes 404.html, sitemap.xml and robots.txt.
 *
 * Env:
 *   BASE_PATH  deploy sub-path, e.g. "/sai-shivam/" (default "/")
 *   SITE_URL   public origin, e.g. "https://user.github.io" or "https://sai-shivam.in"
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/')
const origin = (process.env.SITE_URL || 'https://example.com').replace(/\/$/, '')
const siteUrl = origin + base

const { render, allPaths, getMeta, structuredData } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const basename = base.replace(/\/$/, '') || '/'

const routes = [...allPaths(), '/404']
for (const route of routes) {
  const is404 = route === '/404'
  const location = (base.replace(/\/$/, '') + (is404 ? '/__not-found' : route)) || '/'
  const html = render(location, basename)
  const meta = getMeta(is404 ? '/__not-found' : route)
  const canonical = siteUrl + (route === '/' ? '' : route.replace(/^\//, '') + '/')
  const image = meta.image ? siteUrl + meta.image : undefined
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    is404 ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Sai-Shivam" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    image && `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    route === '/' || route === '/contact' ? `<script type="application/ld+json">${JSON.stringify(structuredData(siteUrl)).replace(/</g, '\\u003c')}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ')

  const out = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('<!--head-meta-->', head)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-prerendered="${is404 ? '404' : esc(route)}">${html}</div>`)
  const file = is404 ? path.join(dist, '404.html') : path.join(dist, route, 'index.html')
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, out)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths()
  .map((r) => `  <url><loc>${siteUrl}${r === '/' ? '' : r.replace(/^\//, '') + '/'}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`)
await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Pre-rendered ${routes.length} pages → dist/ (base ${base}, site ${siteUrl})`)
