/** Public product demos on the official Mitus AI YouTube channel (titles as published). */
export interface YouTubeVideo {
  id: string
  title: string
  /** Who the demo is for (i18n key under demo.audience). */
  audience: 'coach' | 'clinician' | 'model3d'
  duration: string
}

export const MITUS_VIDEOS: readonly YouTubeVideo[] = [
  { id: 'lL5zrB8PZpA', title: 'Platform demo: running a session from a coach account', audience: 'coach', duration: '3:25' },
  { id: 'caHPrUBAVRM', title: 'From a 6-second clip to a knee report', audience: 'clinician', duration: '1:41' },
  { id: 'SQ85SHEatj4', title: 'Is he landing evenly? A drop-jump check', audience: 'coach', duration: '1:43' },
  { id: 'c7mS52kFMow', title: 'From assessment video to an interactive body model', audience: 'model3d', duration: '1:07' }
]

/** Demo reels per project slug. */
export const PROJECT_VIDEOS: Readonly<Record<string, readonly YouTubeVideo[]>> = {
  'mitus-ai': MITUS_VIDEOS.filter((v) => v.id !== 'SQ85SHEatj4')
}

/** The two demos shown on the home page: the full platform and the clinician flow. */
export const FEATURED_VIDEOS: readonly YouTubeVideo[] = MITUS_VIDEOS.slice(0, 2)
