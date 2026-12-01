import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { getContent } from '@/content'
import { INTRO_MEDIA } from '@/content/introMedia'

describe('intro film', () => {
  it('ships both cuts and their posters in public/', () => {
    for (const cut of Object.values(INTRO_MEDIA)) {
      expect(existsSync(join('public', cut.src)), cut.src).toBe(true)
      expect(existsSync(join('public', cut.poster)), cut.poster).toBe(true)
    }
  })

  it('has the same transcript length in English and French', () => {
    const en = getContent('en').intro
    const fr = getContent('fr').intro
    expect(en.transcript.length).toBeGreaterThan(0)
    expect(fr.transcript).toHaveLength(en.transcript.length)
  })

  it('puts the running time into the play label', () => {
    for (const locale of ['en', 'fr'] as const) expect(getContent(locale).intro.play).toContain('{length}')
  })
})
