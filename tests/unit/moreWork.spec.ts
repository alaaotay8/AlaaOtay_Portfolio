import { describe, it, expect } from 'vitest'
import { getContent } from '@/content'
import { MORE_WORK_ORDER, orderMoreWork } from '@/content/moreWork'

const JUNIOR = ['comptahub', 'career-profile-generator', 'student-performance', 'restaurant-management']

describe('more work order', () => {
  it('lists every project exactly once, in both languages', () => {
    for (const locale of ['en', 'fr'] as const) {
      const slugs = getContent(locale).projects.map((p) => p.slug)
      expect([...MORE_WORK_ORDER].sort()).toEqual([...slugs].sort())
    }
  })

  it('puts paid client builds before internships and student projects', () => {
    const at = (slug: string): number => MORE_WORK_ORDER.indexOf(slug)
    for (const client of ['solar-outbound', 'la-visione']) {
      for (const junior of JUNIOR) expect(at(client), `${client} before ${junior}`).toBeLessThan(at(junior))
    }
  })

  it('leaves out the projects a profile already features and orders the rest', () => {
    const projects = getContent('en').projects
    const out = orderMoreWork(projects, ['mitus-ai'])
    expect(out.map((p) => p.slug)).not.toContain('mitus-ai')
    expect(out).toHaveLength(projects.length - 1)
    expect(out.map((p) => p.slug)).toEqual(MORE_WORK_ORDER.filter((s) => s !== 'mitus-ai'))
  })

  it('keeps a project missing from the order, at the end', () => {
    const projects = getContent('en').projects
    const out = orderMoreWork([{ ...projects[0], slug: 'brand-new' }, ...projects], [])
    expect(out.at(-1)?.slug).toBe('brand-new')
  })

  it('does not reorder the array it is given', () => {
    const projects = getContent('en').projects
    const before = projects.map((p) => p.slug)
    orderMoreWork(projects, [])
    expect(projects.map((p) => p.slug)).toEqual(before)
  })
})
