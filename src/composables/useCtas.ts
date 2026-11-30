import { computed, type ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { LINKS } from '@/content/links'
import { profilePath } from '@/content/profiles'
import type { Cta, ProfileId } from '@/content/types'

/** Profile CTAs with the CV in the active locale and in-page anchors resolved against the profile home. */
export function useProfileCtas(profile: ComputedRef<ProfileId>): ComputedRef<Cta[]> {
  const { locale } = useI18n()
  const content = useContent()
  return computed(() =>
    content.value.profiles[profile.value].ctas.map((c) => {
      if (c.download) return { ...c, href: locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en }
      if (c.href.startsWith('#')) return { ...c, href: `${profilePath(profile.value)}${c.href}` }
      return c
    })
  )
}
