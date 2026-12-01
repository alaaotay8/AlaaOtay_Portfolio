<script setup lang="ts">
import avatarUrl from '@/assets/brand/avatar.webp'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProfile } from '@/composables/useProfile'
import { useTheme } from '@/composables/useTheme'
import { useLocaleSwitch } from '@/composables/useSite'
import { profilePath } from '@/content/profiles'
import { LINKS } from '@/content/links'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const { id, config } = useProfile(router)
const { theme, toggle: toggleTheme } = useTheme()
const { locale, toggle: toggleLocale } = useLocaleSwitch()

const scrolled = ref(false)
const menuOpen = ref(false)

const NAV_KEYS = ['work', 'services', 'cycle', 'experience', 'about'] as const

/** Only link to sections this profile actually renders; contact gets its own button. */
const links = computed(() =>
  NAV_KEYS.filter((key) => config.value.sections.includes(key))
    .slice(0, 4)
    .map((key) => ({ key, label: t(`nav.${key}`), to: { path: profilePath(id.value), hash: `#${key}` } }))
)
const contactTo = computed(() => ({ path: profilePath(id.value), hash: '#contact' }))
/** The PDF CV in the page's language, opened in a new tab: visitors skim it there and save it from the viewer. */
const cvHref = computed(() => (locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en))

function onScroll(): void {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  // Read scroll position on the next frame, not during mount, to avoid a forced layout.
  requestAnimationFrame(onScroll)
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => (menuOpen.value = false))
</script>

<template>
  <header
    class="site-chrome sticky top-0 z-40 border-b transition-colors duration-300"
    :class="scrolled || menuOpen ? 'border-line bg-bg' : 'border-transparent bg-bg/0'"
  >
    <nav class="container-x flex h-16 items-center gap-4" :aria-label="t('nav.home')">
      <RouterLink :to="profilePath(id)" class="group mr-auto flex items-center gap-3" :aria-label="`Alaa Otay, ${t('nav.home')}`">
        <span class="relative shrink-0">
          <img :src="avatarUrl" alt="" width="40" height="40" class="h-10 w-10 rounded-full bg-brand object-cover ring-2 ring-brand/25 transition-[box-shadow,transform] duration-300 ease-out group-hover:scale-105 group-hover:ring-brand/60" />
          <span class="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg bg-ok" aria-hidden="true"></span>
        </span>
        <span class="hidden leading-tight sm:block">
          <span class="block text-[0.9375rem] font-bold text-ink">Alaa Otay</span>
          <span class="block text-[0.75rem] text-muted">{{ t('nav.tagline') }}</span>
        </span>
      </RouterLink>

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="l in links" :key="l.key">
          <RouterLink :to="l.to" class="rounded-full px-3 py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink">{{ l.label }}</RouterLink>
        </li>
      </ul>


      <button
        type="button"
        class="grid h-10 min-w-10 place-items-center rounded-full border border-line px-2 text-[0.8125rem] font-bold text-muted transition-colors hover:border-ink/40 hover:text-ink"
        :aria-label="`${locale === 'fr' ? 'EN' : 'FR'}, ${t('lang.switch')}`"
        @click="toggleLocale"
      >
        {{ locale === 'fr' ? 'EN' : 'FR' }}
      </button>

      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink/40 hover:text-ink"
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

      <a
        :href="cvHref"
        target="_blank"
        rel="noopener"
        class="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-3 text-[0.875rem] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-surface-2"
        :aria-label="t('nav.cvOpen')"
        :title="t('nav.cvOpen')"
      >
        <svg viewBox="0 0 20 20" class="h-[18px] w-[18px]" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.75H5.5a1 1 0 0 0-1 1v12.5a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V6.75l-4-4z" /><path d="M11.5 2.75v4h4M7.5 10.5h5M7.5 13.5h5" /></svg>{{ t('nav.cv') }}
      </a>

      <RouterLink
        :to="contactTo"
        class="hidden h-10 items-center rounded-full bg-brand px-4 text-[0.9375rem] font-semibold text-on-brand transition-colors hover:bg-brand-deep sm:inline-flex"
        >{{ t('nav.contact') }}</RouterLink
      >

      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded-full border border-line text-muted lg:hidden"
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
      <ul class="grid gap-1 border-t border-line pt-4">
        <li v-for="l in links" :key="l.key">
          <RouterLink :to="l.to" class="heading flex min-h-12 items-center justify-between text-2xl text-ink" @click="menuOpen = false">
            {{ l.label }}<span aria-hidden="true" class="text-faint">→</span>
          </RouterLink>
        </li>
        <li>
          <a :href="cvHref" target="_blank" rel="noopener" class="heading flex min-h-12 items-center justify-between text-2xl text-ink" :aria-label="t('nav.cvOpen')" @click="menuOpen = false">
            {{ t('nav.cv') }} (PDF)<span aria-hidden="true" class="text-faint">↗</span>
          </a>
        </li>
        <li>
          <RouterLink :to="contactTo" class="heading flex min-h-12 items-center justify-between text-2xl text-brand" @click="menuOpen = false">
            {{ t('nav.contact') }}<span aria-hidden="true">→</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </header>
</template>
