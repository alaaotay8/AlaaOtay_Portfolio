import { readonly, ref, type Ref } from 'vue'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'ao.theme'
const THEME_COLORS: Readonly<Record<Theme, string>> = { dark: '#121726', light: '#f4f5f8' }

function currentFromDom(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

const theme = ref<Theme>(currentFromDom())

function apply(next: Theme): void {
  document.documentElement.dataset.theme = next
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next])
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* storage unavailable: theme lasts for this visit only */
  }
}

export function useTheme(): { theme: Readonly<Ref<Theme>>; toggle: () => void } {
  function toggle(): void {
    const next: Theme = theme.value === 'dark' ? 'light' : 'dark'
    const run = (): void => {
      theme.value = next
      apply(next)
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (doc.startViewTransition && !reduced) doc.startViewTransition(run)
    else run()
  }
  return { theme: readonly(theme), toggle }
}
