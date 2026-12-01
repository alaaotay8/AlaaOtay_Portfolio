import type { ProfileConfig, ProfileId } from './types'

export const DEFAULT_PROFILE: ProfileId = 'default'

export const PROFILE_IDS: readonly ProfileId[] = ['default', 'freelance', 'startups', 'hire']

/** Profiles a visitor can pick (the default view is the neutral landing). */
export const SELECTABLE_PROFILES: readonly ProfileId[] = ['freelance', 'startups', 'hire']

export const PROFILES: Readonly<Record<ProfileId, ProfileConfig>> = {
  default: {
    id: 'default',
    path: '/',
    sections: ['work', 'cycle', 'trust', 'services', 'story', 'about', 'experience', 'faq', 'contact'],
    ranking: [
      'mitus-ai',
      'ai-ops-control-plane',
      'automation-gtm-engines',
      'esteps-care-platform',
      'conductores-unidos',
      'agent-tooling-mcp'
    ],
    metrics: ['scan', 'tests', 'leadTime', 'workflows'],
    services: ['automation', 'agents', 'mvp', 'fractional', 'rescue'],
    faq: ['freelanceAvailability', 'scope', 'stack', 'ownership', 'timezone', 'nda'],
    trust: ['ownership', 'releases', 'hardening', 'price', 'alerts', 'reply']
  },
  freelance: {
    id: 'freelance',
    path: '/freelance',
    sections: ['work', 'services', 'trust', 'process', 'cycle', 'story', 'about', 'faq', 'contact'],
    ranking: [
      'automation-gtm-engines',
      'ai-ops-control-plane',
      'conductores-unidos',
      'mitus-ai',
      'agent-tooling-mcp',
      'esteps-care-platform'
    ],
    metrics: ['leadTime', 'hoursSaved', 'bounces', 'aiCost'],
    services: ['automation', 'agents', 'mvp', 'rescue', 'gtm'],
    faq: ['freelanceAvailability', 'pricing', 'scope', 'ownership', 'stack', 'timezone', 'nda'],
    trust: ['price', 'demo', 'ownership', 'hardening', 'handover', 'reply']
  },
  startups: {
    id: 'startups',
    path: '/startups',
    sections: ['work', 'cycle', 'story', 'trust', 'services', 'about', 'faq', 'contact'],
    ranking: [
      'mitus-ai',
      'esteps-care-platform',
      'conductores-unidos',
      'automation-gtm-engines',
      'ai-ops-control-plane',
      'agent-tooling-mcp'
    ],
    metrics: ['scan', 'commits', 'releases', 'workflows'],
    services: ['fractional', 'founding', 'mvp', 'gtm'],
    faq: ['startupRole', 'scope', 'stack', 'timezone', 'nda', 'ownership'],
    trust: ['releases', 'alerts', 'security', 'ownership', 'demo', 'handbook']
  },
  hire: {
    id: 'hire',
    path: '/hire',
    sections: ['work', 'experience', 'cycle', 'trust', 'story', 'services', 'faq', 'contact'],
    ranking: [
      'mitus-ai',
      'esteps-care-platform',
      'ai-ops-control-plane',
      'automation-gtm-engines',
      'conductores-unidos',
      'agent-tooling-mcp'
    ],
    metrics: ['tests', 'scan', 'pullRequests', 'leadTime'],
    services: ['roles'],
    faq: ['relocation', 'timezone', 'stack', 'nda', 'startupRole'],
    trust: ['reviews', 'releases', 'tests', 'security', 'handbook', 'mentoring']
  }
}

function normalise(path: string): string {
  const trimmed = path.toLowerCase().replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function resolveProfile(path: string): ProfileId {
  const clean = normalise(path)
  const match = PROFILE_IDS.find((id) => PROFILES[id].path === clean)
  return match ?? DEFAULT_PROFILE
}

export function profilePath(id: ProfileId): string {
  return PROFILES[id].path
}
