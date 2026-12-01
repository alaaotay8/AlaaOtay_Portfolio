import { computed, type ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ContentBundle, Locale, ProfileCopy, ProfileId } from './types'
import { isOpenToRoles } from './audiences'
import { en } from './en'
import { fr } from './fr'

/** Content as visitors see it: with the hiring page off, no copy mentions full-time roles. */
export function applyAudiences(bundle: ContentBundle, openToRoles: boolean): ContentBundle {
  if (openToRoles) return bundle
  const profiles = Object.fromEntries(
    Object.entries(bundle.profiles).map(([id, copy]) => [id, { ...copy, ...copy.withoutRoles }])
  ) as Record<ProfileId, ProfileCopy>
  return {
    ...bundle,
    profiles,
    about: { ...bundle.about, availability: bundle.about.availabilityWithoutRoles }
  }
}

const OPEN_TO_ROLES = isOpenToRoles()
const BUNDLES: Readonly<Record<Locale, ContentBundle>> = {
  en: applyAudiences(en, OPEN_TO_ROLES),
  fr: applyAudiences(fr, OPEN_TO_ROLES)
}

export function getContent(locale: Locale): ContentBundle {
  return BUNDLES[locale] ?? BUNDLES.en
}

/** Reactive content for the active i18n locale. */
export function useContent(): ComputedRef<ContentBundle> {
  const { locale } = useI18n()
  return computed(() => getContent(locale.value as Locale))
}
