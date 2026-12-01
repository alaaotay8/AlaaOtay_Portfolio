import { afterEach, describe, expect, it } from 'vitest'
import { initialLocale } from '@/i18n'

describe('initialLocale', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
    localStorage.clear()
  })

  it('uses ?lang=fr from a shared link over the stored choice', () => {
    localStorage.setItem('ao.locale', 'en')
    window.history.replaceState(null, '', '/freelance?lang=fr')
    expect(initialLocale()).toBe('fr')
    expect(localStorage.getItem('ao.locale')).toBe('fr')
  })

  it('ignores an unknown ?lang value and falls back to the stored choice', () => {
    localStorage.setItem('ao.locale', 'fr')
    window.history.replaceState(null, '', '/?lang=de')
    expect(initialLocale()).toBe('fr')
  })
})
