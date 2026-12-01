import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { persistLocale } from '@/i18n'
import type { Locale } from '@/content/types'
import { withViewTransition } from './useProfile'

const paletteOpen = ref(false)

export function usePalette(): { open: typeof paletteOpen; show: () => void; hide: () => void } {
  return {
    open: paletteOpen,
    show: () => {
      paletteOpen.value = true
    },
    hide: () => {
      paletteOpen.value = false
    }
  }
}

/** A `?lang=` from a shared link would override the visitor's own choice on reload, so drop it once they switch. */
function dropLangQuery(): void {
  const url = new URL(location.href)
  if (!url.searchParams.has('lang')) return
  url.searchParams.delete('lang')
  history.replaceState(history.state, '', url)
}

export function useLocaleSwitch(): { locale: ReturnType<typeof useI18n>['locale']; toggle: () => void; set: (l: Locale) => void } {
  const { locale } = useI18n({ useScope: 'global' })
  function set(next: Locale): void {
    withViewTransition(async () => {
      locale.value = next
      persistLocale(next)
      dropLangQuery()
    })
  }
  function toggle(): void {
    set(locale.value === 'fr' ? 'en' : 'fr')
  }
  return { locale, toggle, set }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
