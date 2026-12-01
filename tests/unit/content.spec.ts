import { describe, it, expect } from 'vitest'
import { getContent } from '@/content'
import { PROFILES, PROFILE_IDS } from '@/content/profiles'
import { hasImage } from '@/content/media'
import type { ContentBundle, Media } from '@/content/types'

const en = getContent('en')
const fr = getContent('fr')
const locales: [string, ContentBundle][] = [
  ['en', en],
  ['fr', fr]
]

function allMedia(c: ContentBundle): Media[] {
  const covers = c.projects.flatMap((p) => (p.cover ? [p.cover] : []))
  const studies = Object.values(c.caseStudies).flatMap((s) => s.media)
  return [...covers, ...studies]
}

describe('content integrity', () => {
  it('every ranked project exists in both locales', () => {
    for (const p of Object.values(PROFILES)) {
      for (const slug of p.ranking) {
        expect(en.projects.find((x) => x.slug === slug), `en:${slug}`).toBeTruthy()
        expect(fr.projects.find((x) => x.slug === slug), `fr:${slug}`).toBeTruthy()
      }
    }
  })

  it('locales share the same ids everywhere', () => {
    expect(fr.projects.map((p) => p.slug)).toEqual(en.projects.map((p) => p.slug))
    expect(Object.keys(fr.caseStudies)).toEqual(Object.keys(en.caseStudies))
    expect(Object.keys(fr.metrics).sort()).toEqual(Object.keys(en.metrics).sort())
    expect(fr.services.map((s) => s.id)).toEqual(en.services.map((s) => s.id))
    expect(fr.faq.map((f) => f.id)).toEqual(en.faq.map((f) => f.id))
    expect(fr.trust.items.map((i) => i.id)).toEqual(en.trust.items.map((i) => i.id))
    expect(fr.clients.length).toBe(en.clients.length)
    expect(fr.capabilities.map((c) => c.id)).toEqual(en.capabilities.map((c) => c.id))
    expect(fr.experience.length).toBe(en.experience.length)
  })

  it('every profile reference resolves in both locales', () => {
    for (const [name, c] of locales) {
      for (const id of PROFILE_IDS) {
        const p = PROFILES[id]
        expect(c.profiles[id], `${name}:profile:${id}`).toBeTruthy()
        for (const m of p.metrics) expect(c.metrics[m], `${name}:metric:${m}`).toBeTruthy()
        for (const s of p.services)
          expect(c.services.find((x) => x.id === s), `${name}:service:${s}`).toBeTruthy()
        for (const f of p.faq) expect(c.faq.find((x) => x.id === f), `${name}:faq:${f}`).toBeTruthy()
        for (const tr of p.trust) expect(c.trust.items.find((x) => x.id === tr), `${name}:trust:${tr}`).toBeTruthy()
      }
    }
  })

  it('every case-study project has a case study and vice versa', () => {
    for (const [, c] of locales) {
      const flagged = c.projects.filter((p) => p.caseStudy).map((p) => p.slug).sort()
      expect(Object.keys(c.caseStudies).sort()).toEqual(flagged)
    }
  })

  it('every hero accent appears inside its headline', () => {
    for (const [name, c] of locales) {
      for (const id of PROFILE_IDS) {
        const copy = c.profiles[id]
        expect(copy.headline.includes(copy.accent), `${name}:${id}`).toBe(true)
      }
    }
  })

  it('every image key exists in the media registry', () => {
    for (const [name, c] of locales) {
      for (const m of allMedia(c)) {
        if (m.kind === 'image') expect(hasImage(m.key), `${name}:${m.key}`).toBe(true)
      }
    }
  })

  it('diagram edges reference existing nodes', () => {
    for (const s of Object.values(en.caseStudies)) {
      const ids = new Set(s.diagram.nodes.map((n) => n.id))
      for (const e of s.diagram.edges) {
        expect(ids.has(e.from), `${s.slug}:${e.from}`).toBe(true)
        expect(ids.has(e.to), `${s.slug}:${e.to}`).toBe(true)
      }
    }
  })

  it('every project has a plain-language outcome and every freelance package a timeline', () => {
    for (const [name, c] of locales) {
      for (const p of c.projects) expect(p.outcome.length, `${name}:${p.slug}`).toBeGreaterThan(20)
      for (const id of PROFILES.freelance.services) {
        expect(c.services.find((s) => s.id === id)?.timeline, `${name}:${id}`).toBeTruthy()
      }
    }
  })

  it('compare bars only show improvements', () => {
    for (const [name, c] of locales) {
      const all = [...Object.values(c.metrics), ...Object.values(c.caseStudies).flatMap((s) => s.results)]
      for (const m of all.filter((x) => x.compare)) {
        expect(m.compare!.after, `${name}:${m.label}`).toBeLessThan(m.compare!.before)
      }
    }
  })

  it('copy contains no em dashes', () => {
    const text = JSON.stringify([en, fr])
    expect(text.includes('—')).toBe(false)
  })
})
