<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { SELECTABLE_PROFILES, profilePath } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'

/** Three plain doors on the neutral landing: pick why you are here and the page reorders itself. */
const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { switchTo } = useProfile(router)
/** Static class names so Tailwind keeps them. */
const COLS: Record<number, string> = { 1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }
</script>

<template>
  <nav v-if="SELECTABLE_PROFILES.length" :aria-label="t('switcher.label')" class="grid gap-3" :class="COLS[SELECTABLE_PROFILES.length]">
    <p class="label sm:col-span-full">{{ t('switcher.label') }}</p>
    <RouterLink v-for="(p, i) in SELECTABLE_PROFILES" :key="p" v-slot="{ href }" :to="profilePath(p)" custom>
      <a
      :href="href"
      v-reveal="i * 70"
      class="door group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 text-left transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-soft"
      @click.prevent="switchTo(p)"
    >
      <span>
        <span class="block text-[1.0625rem] font-bold text-ink">{{ content.profiles[p].name }}</span>
        <span class="block text-[0.9375rem] text-muted">{{ content.profiles[p].hint }}</span>
      </span>
      <span
        aria-hidden="true"
        class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-on-brand"
        >→</span
      >
      </a>
    </RouterLink>
  </nav>
</template>
