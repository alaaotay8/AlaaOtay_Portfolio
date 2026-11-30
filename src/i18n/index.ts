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

export function initialLocale(): Locale {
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
