import type { ProfileConfig, ProfileId } from './types'
import {
  ROLE_ONLY_FAQ,
  ROLE_ONLY_SERVICES,
  enabledAudiences,
  isOpenToRoles,
  type AudienceFlags
} from './audiences'

export const DEFAULT_PROFILE: ProfileId = 'default'

export const PROFILE_IDS: readonly ProfileId[] = ['default', 'freelance', 'startups', 'hire']

/** Profiles a visitor can pick (the default view is the neutral landing); only those switched on. */
export const SELECTABLE_PROFILES: readonly ProfileId[] = enabledAudiences()

export function isProfileEnabled(id: ProfileId): boolean {
  return id === DEFAULT_PROFILE || SELECTABLE_PROFILES.includes(id)
}

const CONFIGS: Readonly<Record<ProfileId, ProfileConfig>> = {
  default: {
    id: 'default',
    path: '/',
    sections: ['work', 'cycle', 'trust', 'services', 'story', 'about', 'experience', 'faq', 'contact'],
    ranking: [
      'mitus-ai',
      'ai-ops-control-plane',
      'gtm-engines',
      'esteps-care-platform',
      'automation-gtm-engines',
      'conductores-unidos',
      'agent-tooling-mcp'
    ],
    metrics: ['scan', 'tests', 'leadTime', 'workflows'],
    services: ['mvp', 'gtm', 'agents', 'fractional', 'rescue'],
    faq: ['freelanceAvailability', 'scope', 'stack', 'ownership', 'timezone', 'nda'],
    trust: ['ownership', 'releases', 'hardening', 'price', 'demo', 'reply']
  },
  freelance: {
    id: 'freelance',
    path: '/freelance',
    // Clients see the offer and prices first, then the proof.
    sections: ['services', 'work', 'trust', 'process', 'cycle', 'story', 'about', 'faq', 'contact'],
    // Four featured builds keep the packages close to the top; the rest stay listed below them.
    ranking: ['ai-ops-control-plane', 'conductores-unidos', 'gtm-engines', 'mitus-ai'],
    metrics: ['hoursSaved', 'leadTime', 'workflows', 'aiCost'],
    services: ['mvp', 'gtm', 'agents', 'rescue'],
    faq: ['freelanceAvailability', 'pricing', 'scope', 'ownership', 'stack', 'timezone', 'nda'],
    trust: ['price', 'demo', 'ownership', 'hardening', 'handover', 'reply']
  },
  startups: {
    id: 'startups',
    path: '/startups',
    sections: ['work', 'services', 'cycle', 'story', 'trust', 'about', 'faq', 'contact'],
    ranking: [
      'mitus-ai',
      'gtm-engines',
      'esteps-care-platform',
      'conductores-unidos',
      'automation-gtm-engines',
      'ai-ops-control-plane',
      'agent-tooling-mcp'
    ],
    metrics: ['scan', 'dataLoss', 'releases', 'commits'],
    services: ['mvp', 'fractional', 'gtm', 'founding'],
    faq: ['freelanceAvailability', 'startupRole', 'scope', 'stack', 'timezone', 'nda', 'ownership'],
    trust: ['releases', 'reviews', 'security', 'ownership', 'demo', 'handbook']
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
      'gtm-engines',
      'conductores-unidos',
      'agent-tooling-mcp'
    ],
    metrics: ['tests', 'scan', 'pullRequests', 'leadTime'],
    services: ['roles'],
    faq: ['relocation', 'timezone', 'stack', 'nda', 'startupRole'],
    trust: ['reviews', 'releases', 'tests', 'security', 'handbook', 'mentoring']
  }
}

/** Drops full-time packages and FAQs when the hiring page is off. */
export function withAudiences(
  configs: Readonly<Record<ProfileId, ProfileConfig>>,
  flags?: AudienceFlags
): Record<ProfileId, ProfileConfig> {
  const roles = isOpenToRoles(flags)
  return Object.fromEntries(
    Object.entries(configs).map(([id, c]) => [
      id,
      roles
        ? c
        : {
            ...c,
            services: c.services.filter((s) => !ROLE_ONLY_SERVICES.includes(s)),
            faq: c.faq.filter((f) => !ROLE_ONLY_FAQ.includes(f))
          }
    ])
  ) as Record<ProfileId, ProfileConfig>
}

export const PROFILES: Readonly<Record<ProfileId, ProfileConfig>> = withAudiences(CONFIGS)

function normalise(path: string): string {
  const trimmed = path.toLowerCase().replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function resolveProfile(path: string): ProfileId {
  const clean = normalise(path)
  const match = PROFILE_IDS.find((id) => PROFILES[id].path === clean && isProfileEnabled(id))
  return match ?? DEFAULT_PROFILE
}

export function profilePath(id: ProfileId): string {
  return PROFILES[id].path
}
