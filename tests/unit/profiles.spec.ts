import { describe, it, expect } from 'vitest'
import { PROFILES, PROFILE_IDS, DEFAULT_PROFILE, isProfileEnabled, resolveProfile, profilePath } from '@/content/profiles'

describe('resolveProfile', () => {
  it('maps profile routes to profile ids', () => {
    expect(resolveProfile('/freelance')).toBe('freelance')
    expect(resolveProfile('/startups')).toBe('startups')
    expect(resolveProfile('/hire')).toBe(isProfileEnabled('hire') ? 'hire' : DEFAULT_PROFILE)
  })

  it('ignores trailing slashes and case', () => {
    expect(resolveProfile('/Freelance/')).toBe('freelance')
  })

  it('falls back to the default profile for other paths', () => {
    expect(resolveProfile('/')).toBe(DEFAULT_PROFILE)
    expect(resolveProfile('/work/mitus-ai')).toBe(DEFAULT_PROFILE)
    expect(resolveProfile('/nope')).toBe(DEFAULT_PROFILE)
  })

  it('round-trips with profilePath', () => {
    for (const id of PROFILE_IDS) expect(resolveProfile(profilePath(id))).toBe(isProfileEnabled(id) ? id : DEFAULT_PROFILE)
  })
})

describe('PROFILES', () => {
  // Clients open on the packages (offer and prices first); every other audience opens on the work.
  it('every profile lists known sections once, opening with its lead section and ending with contact', () => {
    const known = ['work', 'cycle', 'services', 'process', 'story', 'experience', 'faq', 'about', 'trust', 'contact']
    for (const p of Object.values(PROFILES)) {
      expect(new Set(p.sections).size, p.id).toBe(p.sections.length)
      for (const s of p.sections) expect(known, `${p.id}:${s}`).toContain(s)
      expect(p.sections[0], p.id).toBe(p.id === 'freelance' ? 'services' : 'work')
      expect(p.sections[p.sections.length - 1], p.id).toBe('contact')
    }
  })

  it('the freelance profile shows packages and process', () => {
    expect(PROFILES.freelance.sections).toContain('services')
    expect(PROFILES.freelance.sections).toContain('process')
  })

  // Clients see 4 featured builds so the packages stay near the top; other audiences see 6 or more.
  it('every profile features enough projects with no duplicates', () => {
    for (const p of Object.values(PROFILES)) {
      expect(p.ranking.length).toBeGreaterThanOrEqual(p.id === 'freelance' ? 4 : 6)
      expect(new Set(p.ranking).size).toBe(p.ranking.length)
    }
  })

  it('every profile shows exactly 4 hero metrics', () => {
    for (const p of Object.values(PROFILES)) expect(p.metrics).toHaveLength(4)
  })
})
