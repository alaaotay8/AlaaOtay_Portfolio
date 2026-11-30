<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProfile } from '@/composables/useProfile'
import { useTheme } from '@/composables/useTheme'
import { useLocaleSwitch, usePalette } from '@/composables/useSite'
import { profilePath } from '@/content/profiles'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const { id } = useProfile(router)
const { theme, toggle: toggleTheme } = useTheme()
const { locale, toggle: toggleLocale } = useLocaleSwitch()
const palette = usePalette()

const scrolled = ref(false)
const menuOpen = ref(false)
const isMac = ref(false)

const links = computed(() =>
  (['work', 'cycle', 'services', 'experience', 'contact'] as const).map((key) => ({
    key,
    label: t(`nav.${key}`),
    to: { path: profilePath(id.value), hash: `#${key}` }
  }))
)

function onScroll(): void {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  isMac.value = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => (menuOpen.value = false))
</script>

<template>
  <header
    class="site-chrome sticky top-0 z-40 border-b transition-colors duration-300"
    :class="scrolled || menuOpen ? 'border-line/70 bg-bg/95' : 'border-transparent bg-bg/0'"
  >
    <nav class="container-x flex h-16 items-center gap-4" :aria-label="t('nav.home')">
      <RouterLink :to="profilePath(id)" class="group mr-auto flex items-center gap-3" :aria-label="`Alaa Otay, ${t('nav.home')}`">
        <span class="grid h-9 w-9 place-items-center rounded-full border border-line font-display text-[1.05rem] leading-none transition-colors group-hover:border-ember group-hover:text-ember">AO</span>
        <span class="hidden text-[0.95rem] font-medium sm:inline">Alaa Otay</span>
      </RouterLink>

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="l in links" :key="l.key">
          <RouterLink :to="l.to" class="rounded-full px-3 py-2 text-[0.9rem] text-muted transition-colors hover:text-ink">{{ l.label }}</RouterLink>
        </li>
      </ul>

      <button
        type="button"
        class="hidden min-h-10 items-center gap-3 rounded-full border border-line/80 pl-4 pr-2 text-[0.85rem] text-muted transition-colors hover:border-ink hover:text-ink md:flex"
        @click="palette.show()"
      >
        {{ t('palette.open') }}
        <kbd class="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-[0.7rem]">{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
      </button>

      <button
        type="button"
        class="grid h-10 min-w-10 place-items-center rounded-full border border-line/80 px-2 font-mono text-[0.75rem] text-muted transition-colors hover:border-ink hover:text-ink"
        :aria-label="t('lang.switch')"
        @click="toggleLocale"
      >
        {{ locale === 'fr' ? 'EN' : 'FR' }}
      </button>

      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded-full border border-line/80 text-muted transition-colors hover:border-ink hover:text-ink"
        :aria-label="theme === 'dark' ? t('theme.toLight') : t('theme.toDark')"
        @click="toggleTheme"
      >
        <svg v-if="theme === 'dark'" viewBox="0 0 20 20" class="h-[18px] w-[18px]" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="10" cy="10" r="3.5" />
          <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4" stroke-linecap="round" />
        </svg>
        <svg v-else viewBox="0 0 20 20" class="h-[18px] w-[18px]" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z" stroke-linejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded-full border border-line/80 text-muted lg:hidden"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? t('a11y.close') : t('a11y.menu')"
        @click="menuOpen = !menuOpen"
      >
        <svg viewBox="0 0 20 20" class="h-[18px] w-[18px]" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
          <path v-if="!menuOpen" d="M3 7h14M3 13h14" />
          <path v-else d="M5 5l10 10M15 5 5 15" />
        </svg>
      </button>
    </nav>

    <div v-show="menuOpen" id="mobile-menu" class="container-x pb-6 lg:hidden" @keydown.esc="menuOpen = false">
      <ul class="grid gap-1 border-t rule pt-4">
        <li v-for="l in links" :key="l.key">
          <RouterLink :to="l.to" class="flex min-h-12 items-center justify-between font-display text-2xl" @click="menuOpen = false">
            {{ l.label }}<span aria-hidden="true" class="text-faint">→</span>
          </RouterLink>
        </li>
        <li>
          <button type="button" class="mt-3 flex min-h-12 w-full items-center justify-between rounded-full border border-line px-5 text-muted" @click="(menuOpen = false), palette.show()">
            {{ t('palette.open') }} <span aria-hidden="true">⌕</span>
          </button>
        </li>
      </ul>
    </div>
  </header>
</template>
