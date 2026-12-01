/** The intro film's files in public/video, one cut per orientation. */
export interface IntroCut {
  src: string
  poster: string
  /** Running time as shown on the play button (m:ss). */
  length: string
  /** ISO 8601 duration, for structured data. */
  isoDuration: string
  width: number
  height: number
}

export const INTRO_MEDIA: Readonly<Record<'landscape' | 'portrait', IntroCut>> = {
  landscape: { src: '/video/intro-16x9.mp4', poster: '/video/intro-16x9-poster.jpg', length: '1:14', isoDuration: 'PT1M14S', width: 1280, height: 720 },
  portrait: { src: '/video/intro-9x16.mp4', poster: '/video/intro-9x16-poster.jpg', length: '0:47', isoDuration: 'PT47S', width: 720, height: 1280 }
}

/** Date the film was published, for structured data. */
export const INTRO_PUBLISHED = '2026-12-01'
