import { createI18n } from 'vue-i18n'
import en from './en'
import fr from './fr'
import type { Locale } from '@/content/types'

const STORAGE_KEY = 'ao.locale'
export const LOCALES: readonly Locale[] = ['en', 'fr']

function readStored(): Locale | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'en' || v === 'fr' ? v : null
  } catch {
    return null
  }
}

/** `?lang=fr` or `?lang=en` in a shared link wins over the stored preference. */
function readQuery(): Locale | null {
  if (typeof location === 'undefined') return null
  const v = new URLSearchParams(location.search).get('lang')
  return v === 'en' || v === 'fr' ? v : null
}

export function initialLocale(): Locale {
  const fromLink = readQuery()
  if (fromLink) {
    persistLocale(fromLink)
    return fromLink
  }
  const stored = readStored()
  if (stored) return stored
  const nav = typeof navigator !== 'undefined' ? navigator.language.toLowerCase() : 'en'
  return nav.startsWith('fr') ? 'fr' : 'en'
}

export function persistLocale(locale: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    /* storage unavailable: preference lasts for this visit only */
  }
  document.documentElement.lang = locale
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages: { en, fr }
})
