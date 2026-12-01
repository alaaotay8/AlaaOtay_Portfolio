import type { Project } from './types'

/**
 * Order of the "More work" index, strongest first: the main builds (for profiles that feature
 * fewer of them), then paid client work, then internships, then student and personal projects.
 * Every project slug appears once; a unit test keeps this list in step with the content.
 */
export const MORE_WORK_ORDER: readonly string[] = [
  'mitus-ai',
  'ai-ops-control-plane',
  'gtm-engines',
  'esteps-care-platform',
  'automation-gtm-engines',
  'conductores-unidos',
  'agent-tooling-mcp',
  // Paid client builds
  'solar-outbound',
  'tabaq',
  'esteps-websites',
  'la-visione',
  // Internships
  'comptahub',
  'restaurant-management',
  // Student and personal projects
  'career-profile-generator',
  'student-performance'
]

const UNLISTED = Number.MAX_SAFE_INTEGER

function rank(slug: string): number {
  const i = MORE_WORK_ORDER.indexOf(slug)
  return i === -1 ? UNLISTED : i
}

/**
 * Projects a profile does not feature, in MORE_WORK_ORDER. A project missing from the order
 * goes last instead of disappearing. Returns a new array; the input is left as it is.
 */
export function orderMoreWork(projects: readonly Project[], featured: readonly string[]): Project[] {
  return projects.filter((p) => !featured.includes(p.slug)).sort((a, b) => rank(a.slug) - rank(b.slug))
}
