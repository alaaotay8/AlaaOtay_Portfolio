/** Image registry: key → hashed URL + intrinsic size (for width/height attributes, no layout shift). */
const urls = import.meta.glob<string>('../assets/media/*.webp', {
  eager: true,
  import: 'default',
  query: '?url'
})

const SIZES: Readonly<Record<string, readonly [number, number]>> = {
  comptahub: [1600, 1169],
  'cu-arch': [685, 1079],
  'cu-clean': [1280, 720],
  'cu-map': [1171, 751],
  'esteps-app': [750, 1500],
  'esteps-dashboard': [1280, 405],
  'esteps-flow': [1600, 532],
  'esteps-gait': [1554, 485],
  'esteps-overview': [1554, 693],
  'esteps-redesign-overview': [1600, 844],
  'esteps-redesign-patient': [1600, 847],
  'esteps-roster': [1333, 589],
  'esteps-insole': [1600, 800],
  'legacy-career_profile_generator': [1200, 594],
  'legacy-restaurant_management': [1200, 674],
  'legacy-student_performance_predictor': [1200, 628],
  'mitus-agent': [1280, 800],
  'mitus-guide-ar': [1568, 672],
  'mitus-hero': [1024, 558],
  'mitus-joint': [1600, 672],
  'mitus-readiness': [1568, 672],
  'mitus-rehab-board': [1600, 900],
  'mitus-rehab-reco': [1600, 900],
  'mitus-report': [1283, 700],
  'n8n-chatbot': [1600, 757],
  'n8n-outreach': [1600, 728],
  'gtm-runs': [1400, 940],
  'gtm-exposure': [1200, 1120],
  'gtm-sequence': [1200, 1020],
  'ops-briefing': [1116, 452],
  'ops-insights': [1600, 728],
  'ops-systems': [1600, 761],
  portrait: [900, 1088],
  'portrait-cobalt': [900, 1088],
  'tooling-cover': [1600, 900],
  'yt-SQ85SHEatj4': [1280, 720],
  'yt-caHPrUBAVRM': [1280, 720],
  'yt-c7mS52kFMow': [1280, 720],
  'yt-lL5zrB8PZpA': [1280, 720]
}

/** Smaller copies (`small/<key>-<width>.webp`) so phones don't download desktop-sized images. */
const smallUrls = import.meta.glob<string>('../assets/media/small/*.webp', {
  eager: true,
  import: 'default',
  query: '?url'
})
const SMALL_WIDTHS = [480, 640, 960] as const

export interface ResolvedImage {
  src: string
  width: number
  height: number
  /** Present when smaller copies exist; pair it with a `sizes` hint. */
  srcset?: string
}

function srcsetFor(key: string, src: string, width: number): string | undefined {
  const small = SMALL_WIDTHS.filter((w) => w < width)
    .map((w) => ({ w, url: smallUrls[`../assets/media/small/${key}-${w}.webp`] }))
    .filter((s): s is { w: (typeof SMALL_WIDTHS)[number]; url: string } => Boolean(s.url))
  if (!small.length) return undefined
  return [...small.map((s) => `${s.url} ${s.w}w`), `${src} ${width}w`].join(', ')
}

export function hasImage(key: string): boolean {
  return key in SIZES && `../assets/media/${key}.webp` in urls
}

export function image(key: string): ResolvedImage {
  const size = SIZES[key]
  const src = urls[`../assets/media/${key}.webp`]
  if (!size || !src) throw new Error(`Unknown image key: ${key}`)
  return { src, width: size[0], height: size[1], srcset: srcsetFor(key, src, size[0]) }
}
