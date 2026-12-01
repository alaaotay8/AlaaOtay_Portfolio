import type { ProfileId } from './types'

export type AudienceId = Exclude<ProfileId, 'default'>
export type AudienceFlags = Readonly<Record<AudienceId, boolean>>

/**
 * Audience pages. Set one to `false` to take it off the site: its URL redirects to the
 * home page and it leaves the switcher, the landing doors and the sitemap.
 *
 * Turning `hire` off also removes every full-time and relocation mention from the
 * other pages (founding-engineer package, full-time FAQs, "full-time roles" wording).
 */
export const AUDIENCES: AudienceFlags = {
  freelance: true,
  startups: true,
  hire: false
}

/** Service and FAQ ids that only make sense while the site says "open to full-time roles". */
export const ROLE_ONLY_SERVICES: readonly string[] = ['founding', 'roles']
export const ROLE_ONLY_FAQ: readonly string[] = ['startupRole', 'relocation']

export function enabledAudiences(flags: AudienceFlags = AUDIENCES): AudienceId[] {
  return (Object.keys(flags) as AudienceId[]).filter((id) => flags[id])
}

export function isOpenToRoles(flags: AudienceFlags = AUDIENCES): boolean {
  return flags.hire
}
