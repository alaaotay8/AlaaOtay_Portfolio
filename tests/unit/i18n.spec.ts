import { describe, it, expect } from 'vitest'
import en from '@/i18n/en'
import fr from '@/i18n/fr'

function keys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? keys(v as Record<string, unknown>, `${prefix}${k}.`) : [`${prefix}${k}`]
  )
}

describe('UI messages', () => {
  it('EN and FR define the same keys', () => {
    expect(keys(fr).sort()).toEqual(keys(en).sort())
  })

  it('no empty strings', () => {
    for (const [name, msgs] of [['en', en], ['fr', fr]] as const) {
      const text = JSON.stringify(msgs)
      expect(text.includes('""'), name).toBe(false)
    }
  })

  it('no em dashes', () => {
    expect(JSON.stringify([en, fr]).includes('—')).toBe(false)
  })
})
