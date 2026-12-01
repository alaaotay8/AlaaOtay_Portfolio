import { image } from '@/content/media'
import type { Project } from '@/content/types'

/** Frames follow the screenshot's own shape, kept between these ratios so text stays legible. */
export const MIN_FRAME_RATIO = 1.6
export const MAX_FRAME_RATIO = 2.2

/** Natural width/height of what a project frame shows (demo video, browser screenshot, or a default). */
export function projectRatio(p: Project): number {
  if (p.demo) return 16 / 9
  if ((p.visual ?? 'browser') === 'browser' && p.cover) {
    const { width, height } = image(p.cover.key)
    return width / height
  }
  return MIN_FRAME_RATIO
}

/** One CSS aspect-ratio for a set of frames shown side by side: the widest wins, clamped. */
export function frameAspect(...projects: (Project | undefined)[]): string {
  const ratios = projects.filter((p): p is Project => !!p).map(projectRatio)
  const r = ratios.length ? Math.max(...ratios) : MIN_FRAME_RATIO
  return `${Math.min(MAX_FRAME_RATIO, Math.max(MIN_FRAME_RATIO, r)).toFixed(3)} / 1`
}
