<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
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
/** Grid cell and glow radius, matching .grid-texture and the glow element size (480px). */
const GRID_CELL = 56
const GLOW_RADIUS = 240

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

/* Cursor glow: a brand grid follows a mouse pointer; off for touch and reduced motion. */
const glowArea = ref<HTMLElement | null>(null)
const glow = ref<HTMLElement | null>(null)
const glowOn = ref(false)
const glowAllowed = ref(false)
let frame = 0

function moveGlow(e: PointerEvent): void {
  if (!glowAllowed.value || e.pointerType !== 'mouse' || !glowArea.value) return
  const box = glowArea.value.getBoundingClientRect()
  const x = e.clientX - box.left - GLOW_RADIUS
  const y = e.clientY - box.top - GLOW_RADIUS
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const el = glow.value
    if (!el) return
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    el.style.backgroundPosition = `${-(x % GRID_CELL) - 1}px ${-(y % GRID_CELL) - 1}px`
    glowOn.value = true
  })
}

function hideGlow(): void {
  glowOn.value = false
}

onMounted(() => {
  glowAllowed.value =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <section class="relative" aria-labelledby="hero-title" @pointermove="moveGlow" @pointerleave="hideGlow">
    <div class="grid-texture pointer-events-none absolute inset-x-0 -top-16 h-[46rem]" aria-hidden="true"></div>
    <div ref="glowArea" class="pointer-events-none absolute inset-x-0 -top-16 h-[46rem] overflow-hidden" aria-hidden="true">
      <div v-if="glowAllowed" ref="glow" class="grid-glow absolute left-0 top-0 h-[480px] w-[480px]" :class="glowOn && 'opacity-100'"></div>
    </div>

    <div class="container-x relative pt-5 sm:pt-6">
      <ProfileSwitcher v-if="id !== 'default'" class="mb-6 sm:mb-8" />

      <div class="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <!-- Copy -->
        <div class="lg:col-span-6">
          <ul class="flex flex-wrap gap-2">
            <li class="chip text-[0.8125rem] font-medium !text-ink"><span class="status-dot" aria-hidden="true"></span>{{ content.about.availability }}</li>
            <li class="chip data hidden sm:inline-flex">
              <span>{{ content.about.location.split(',')[0] }}</span><span aria-hidden="true" class="text-faint">/</span><span class="tabular-nums text-ink">{{ time }}</span><span class="sr-only">{{ t('status.local') }}</span>
            </li>
          </ul>

          <h1 id="hero-title" :key="`${id}-${locale}`" class="hero-title display mt-5 text-step-4 text-ink">
            {{ headline.before }}<span v-if="headline.accent" class="mark mark-draw">{{ headline.accent }}</span>{{ headline.after }}
          </h1>

          <p :key="`lede-${id}-${locale}`" class="hero-lede mt-5 max-w-[52ch] text-step-1 leading-[1.6] text-muted">{{ copy.lede }}</p>

          <div class="mt-7 flex flex-wrap gap-3">
            <ButtonLink v-for="c in ctas" :key="c.label" :href="c.href" :kind="c.kind" :download="c.download" size="lg">{{ c.label }}</ButtonLink>
          </div>

          <ul class="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.875rem] text-muted">
            <li v-for="n in noteItems" :key="n" class="flex items-center gap-2">
              <svg viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-ok" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
              {{ n }}
            </li>
          </ul>
        </div>

        <!-- Visual -->
        <div class="lg:col-span-6 lg:pl-2">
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
