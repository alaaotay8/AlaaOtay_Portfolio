import type { ProfileConfig, ProfileId } from './types'

export const DEFAULT_PROFILE: ProfileId = 'default'

export const PROFILE_IDS: readonly ProfileId[] = ['default', 'freelance', 'startups', 'hire']

/** Profiles a visitor can pick (the default view is the neutral landing). */
export const SELECTABLE_PROFILES: readonly ProfileId[] = ['freelance', 'startups', 'hire']

export const PROFILES: Readonly<Record<ProfileId, ProfileConfig>> = {
  default: {
    id: 'default',
    path: '/',
    sections: ['work', 'cycle', 'story', 'services', 'process', 'experience', 'faq', 'contact'],
    ranking: [
      'mitus-ai',
      'ai-ops-control-plane',
      'automation-gtm-engines',
      'esteps-care-platform',
      'conductores-unidos',
      'agent-tooling-mcp'
    ],
    metrics: ['scan', 'tests', 'leadTime', 'workflows'],
    services: ['automation', 'agents', 'mvp', 'rescue', 'fractional'],
    faq: ['freelanceAvailability', 'scope', 'stack', 'ownership', 'timezone', 'nda']
  },
  freelance: {
    id: 'freelance',
    path: '/freelance',
    sections: ['work', 'services', 'process', 'cycle', 'story', 'faq', 'experience', 'contact'],
    ranking: [
      'automation-gtm-engines',
      'ai-ops-control-plane',
      'conductores-unidos',
      'mitus-ai',
      'agent-tooling-mcp',
      'esteps-care-platform'
    ],
    metrics: ['hoursSaved', 'leadTime', 'aiCost', 'bounces'],
    services: ['automation', 'agents', 'mvp', 'rescue', 'gtm'],
    faq: ['freelanceAvailability', 'pricing', 'scope', 'ownership', 'stack', 'timezone', 'nda']
  },
  startups: {
    id: 'startups',
    path: '/startups',
    sections: ['work', 'cycle', 'story', 'services', 'experience', 'process', 'faq', 'contact'],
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
    faq: ['startupRole', 'scope', 'stack', 'timezone', 'nda', 'ownership']
  },
  hire: {
    id: 'hire',
    path: '/hire',
    sections: ['work', 'experience', 'cycle', 'story', 'services', 'process', 'faq', 'contact'],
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
    faq: ['relocation', 'timezone', 'stack', 'nda', 'startupRole']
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
