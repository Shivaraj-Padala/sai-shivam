/**
 * Renders the sample architectural visuals used across the site.
 *
 *   node scripts/render-visuals.mjs            # all shots
 *   node scripts/render-visuals.mjs villa-a    # shots whose id contains "villa-a"
 *
 * Requires Playwright + Chromium. Outputs WebP files to public/images/.
 * These are ORIGINAL procedural renders — sample visuals only, to be
 * replaced with real project photography.
 */
import { createServer } from 'vite'
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const require = createRequire(import.meta.url)
let chromium
try {
  ;({ chromium } = require('playwright'))
} catch {
  // fall back to a globally installed Playwright
  const globalRoot = execSync('npm root -g').toString().trim()
  ;({ chromium } = require(path.join(globalRoot, 'playwright')))
}

const filter = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? ''
const preview = process.argv.includes('--preview')
const root = path.resolve(import.meta.dirname, '..')
const server = await createServer({ root, server: { port: 5199 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage()
page.on('pageerror', (e) => console.error('pageerror', e.message))

await page.goto('http://localhost:5199/render.html?id=__list')
await page.waitForFunction(() => window.__done)
const ids = (await page.evaluate(() => window.__shots)).filter((id) => id.includes(filter))
const outDir = path.join(root, preview ? 'scratch-renders' : 'public/images')

for (const id of ids) {
  const t = Date.now()
  await page.goto(`http://localhost:5199/render.html?id=${id}&scale=${preview ? 1 : 2}`)
  await page.waitForFunction(() => window.__done, null, { timeout: 600_000 })
  const err = await page.evaluate(() => window.__error)
  if (err) {
    console.error(id, err)
    continue
  }
  const dataUrl = await page.evaluate(() => document.getElementById('c').toDataURL('image/png'))
  const buf = Buffer.from(dataUrl.split(',')[1], 'base64')
  const [group] = id.split('--')
  const dir = path.join(outDir, group)
  await mkdir(dir, { recursive: true })
  const name = id.split('--')[1] ?? 'main'
  if (preview) {
    await sharp(buf).resize({ width: 1200 }).png().toFile(path.join(dir, `${name}.png`))
  } else {
    for (const w of [800, 1600]) {
      await sharp(buf).resize({ width: w }).webp({ quality: 80, effort: 6 }).toFile(path.join(dir, `${name}-${w}.webp`))
    }
  }
  console.log(`✓ ${id} (${((Date.now() - t) / 1000).toFixed(1)}s)`)
}
await browser.close()
await server.close()
