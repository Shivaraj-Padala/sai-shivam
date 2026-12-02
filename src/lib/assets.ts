const BASE = import.meta.env.BASE_URL

/** Absolute URL for a file in /public, respecting the deploy base path. */
export const asset = (path: string) => `${BASE}${path.replace(/^\//, '')}`

/** Responsive WebP sources for a rendered image key, e.g. "services/design". */
export function img(key: string) {
  const s = asset(`images/${key}-800.webp`)
  const l = asset(`images/${key}-1600.webp`)
  return { src: l, srcSet: `${s} 800w, ${l} 1600w` }
}
