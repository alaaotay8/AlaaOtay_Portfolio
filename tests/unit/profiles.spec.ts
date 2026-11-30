import { describe, it, expect } from 'vitest'
import { PROFILES, PROFILE_IDS, DEFAULT_PROFILE, resolveProfile, profilePath } from '@/content/profiles'

describe('resolveProfile', () => {
  it('maps profile routes to profile ids', () => {
    expect(resolveProfile('/freelance')).toBe('freelance')
    expect(resolveProfile('/startups')).toBe('startups')
    expect(resolveProfile('/hire')).toBe('hire')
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
    for (const id of PROFILE_IDS) expect(resolveProfile(profilePath(id))).toBe(id)
  })
})

describe('PROFILES', () => {
  it('every profile lists every home section exactly once', () => {
    const all = [...PROFILES.default.sections].sort()
    for (const p of Object.values(PROFILES)) {
      expect([...p.sections].sort()).toEqual(all)
    }
  })

  it('every profile ranks at least 6 projects with no duplicates', () => {
    for (const p of Object.values(PROFILES)) {
      expect(p.ranking.length).toBeGreaterThanOrEqual(6)
      expect(new Set(p.ranking).size).toBe(p.ranking.length)
    }
  })

  it('every profile shows exactly 4 hero metrics', () => {
    for (const p of Object.values(PROFILES)) expect(p.metrics).toHaveLength(4)
  })
})
