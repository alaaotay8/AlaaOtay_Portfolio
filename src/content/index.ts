import { computed, type ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ContentBundle, Locale } from './types'
import { en } from './en'
import { fr } from './fr'

const BUNDLES: Readonly<Record<Locale, ContentBundle>> = { en, fr }

export function getContent(locale: Locale): ContentBundle {
  return BUNDLES[locale] ?? BUNDLES.en
}

/** Reactive content for the active i18n locale. */
export function useContent(): ComputedRef<ContentBundle> {
  const { locale } = useI18n()
  return computed(() => getContent(locale.value as Locale))
}
