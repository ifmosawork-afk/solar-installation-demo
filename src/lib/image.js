/**
 * Netlify Image CDN helpers. Original photos live in /public/img; the CDN
 * resizes and converts them to WebP on demand so pages never ship the
 * full-resolution originals.
 */
const WIDTHS = [480, 768, 1080, 1440, 1920]

export function cdn(file, width, { quality = 75, format = 'webp' } = {}) {
  return `/.netlify/images?url=/img/${file}&w=${width}&fm=${format}&q=${quality}`
}

export function srcSet(file, maxWidth = 1920) {
  return WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${cdn(file, w)} ${w}w`)
    .join(', ')
}
