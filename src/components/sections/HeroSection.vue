<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { useProfileCtas } from '@/composables/useCtas'
import { useProfile } from '@/composables/useProfile'
import { useClock } from '@/composables/useClock'
import type { Project } from '@/content/types'
import ProfileSwitcher from './ProfileSwitcher.vue'
import ProfileDoors from './ProfileDoors.vue'
import HeroShowcase from './HeroShowcase.vue'
import ClientStrip from './ClientStrip.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import ResultGrid from '@/components/ui/ResultGrid.vue'

const SHOWCASE_SIZE = 3

const { t, locale } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)
const time = useClock(locale)

const copy = computed(() => content.value.profiles[id.value])
const ctas = useProfileCtas(id)
const metrics = computed(() => PROFILES[id.value].metrics.map((m) => content.value.metrics[m]))

/** Headline split around the accent phrase, which gets the highlighter. */
const headline = computed(() => {
  const { headline: h, accent } = copy.value
  const at = accent ? h.lastIndexOf(accent) : -1
  if (at < 0) return { before: h, accent: '', after: '' }
  return { before: h.slice(0, at), accent, after: h.slice(at + accent.length) }
})

const noteItems = computed(() => copy.value.note.split(' · ').filter(Boolean))

/** The audience's top browser-framed projects with a metric, cycled in the hero window. */
const showcase = computed<Project[]>(() =>
  PROFILES[id.value].ranking
    .map((slug) => content.value.projects.find((p) => p.slug === slug))
    .filter((p): p is Project => !!p?.cover && !!p.metric && (p.visual ?? 'browser') === 'browser')
    .slice(0, SHOWCASE_SIZE)
)
</script>

<template>
  <section class="relative" aria-labelledby="hero-title">
    <div class="grid-texture pointer-events-none absolute inset-x-0 -top-16 h-[46rem]" aria-hidden="true"></div>

    <div class="container-x relative pt-6 sm:pt-10">
      <ProfileSwitcher v-if="id !== 'default'" class="mb-8 sm:mb-12" />

      <div class="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
        <!-- Copy -->
        <div class="lg:col-span-6 lg:pt-4">
          <ul class="flex flex-wrap gap-2">
            <li class="chip text-[0.875rem] font-medium !text-ink"><span class="status-dot" aria-hidden="true"></span>{{ content.about.availability }}</li>
            <li class="chip data hidden sm:inline-flex">
              <span>{{ content.about.location.split(',')[0] }}</span><span aria-hidden="true" class="text-faint">/</span><span class="tabular-nums text-ink">{{ time }}</span><span>{{ t('status.local') }}</span>
            </li>
          </ul>

          <h1 id="hero-title" :key="`${id}-${locale}`" class="hero-title display mt-7 text-step-4 text-ink">
            {{ headline.before }}<span v-if="headline.accent" class="mark">{{ headline.accent }}</span>{{ headline.after }}
          </h1>

          <p :key="`lede-${id}-${locale}`" class="hero-lede mt-6 max-w-[48ch] text-step-1 leading-[1.55] text-muted">{{ copy.lede }}</p>

          <div class="mt-8 flex flex-wrap gap-3">
            <ButtonLink v-for="c in ctas" :key="c.label" :href="c.href" :kind="c.kind" :download="c.download" size="lg">{{ c.label }}</ButtonLink>
          </div>

          <ul class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem] text-muted">
            <li v-for="n in noteItems" :key="n" class="flex items-center gap-2">
              <svg viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-ok" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
              {{ n }}
            </li>
          </ul>
        </div>

        <!-- Visual -->
        <div class="lg:col-span-6 lg:pl-6">
          <HeroShowcase :projects="showcase" />
        </div>
      </div>

      <ProfileDoors v-if="id === 'default'" class="mt-14 lg:mt-16" />

      <ClientStrip :class="id === 'default' ? 'mt-12' : 'mt-16 lg:mt-24'" />

      <div class="mt-10">
        <h2 class="eyebrow mb-4">{{ t('status.proof') }}</h2>
        <ResultGrid :key="id" :items="metrics" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-title {
  animation: rise 800ms var(--ease-out) both;
}

.hero-lede {
  animation: rise 900ms var(--ease-out) 160ms both;
}
</style>
