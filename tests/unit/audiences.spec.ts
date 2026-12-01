import { describe, expect, it } from 'vitest'
import { applyAudiences } from '@/content'
import { en } from '@/content/en'
import { fr } from '@/content/fr'
import { PROFILES, withAudiences } from '@/content/profiles'
import { enabledAudiences, isOpenToRoles, ROLE_ONLY_FAQ, ROLE_ONLY_SERVICES } from '@/content/audiences'

const NO_HIRE = { freelance: true, startups: true, hire: false } as const
const ROLE_WORDS = /full-time|temps plein|relocat|founding engineer|ingénieur fondateur|talk about a role|parler d’un poste/i

describe('audience switches', () => {
  it('lists only the switched-on audiences', () => {
    expect(enabledAudiences(NO_HIRE)).toEqual(['freelance', 'startups'])
    expect(enabledAudiences({ freelance: false, startups: false, hire: false })).toEqual([])
    expect(isOpenToRoles(NO_HIRE)).toBe(false)
  })

  it('drops full-time packages and FAQs when hiring is off', () => {
    const configs = withAudiences(PROFILES, NO_HIRE)
    for (const c of Object.values(configs)) {
      expect(c.services.some((s) => ROLE_ONLY_SERVICES.includes(s))).toBe(false)
      expect(c.faq.some((f) => ROLE_ONLY_FAQ.includes(f))).toBe(false)
    }
  })

  it.each([
    ['en', en],
    ['fr', fr]
  ])('%s copy never mentions full-time roles on the remaining pages when hiring is off', (_, bundle) => {
    const out = applyAudiences(bundle, false)
    for (const id of ['default', 'freelance', 'startups'] as const) {
      const copy = { ...out.profiles[id], withoutRoles: undefined }
      expect(JSON.stringify(copy)).not.toMatch(ROLE_WORDS)
    }
    expect(out.about.availability).not.toMatch(ROLE_WORDS)
  })

  it('leaves content untouched while hiring is on', () => {
    expect(applyAudiences(en, true)).toBe(en)
  })
})
