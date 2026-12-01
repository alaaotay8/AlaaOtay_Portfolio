<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import type { Project } from '@/content/types'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import ProjectVisual from './ProjectVisual.vue'
import DemoReel from '@/components/ui/DemoReel.vue'
import { FEATURED_VIDEOS } from '@/content/videos'
import { image } from '@/content/media'

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)

const copy = computed(() => content.value.profiles[id.value])
const ranked = computed<Project[]>(() =>
  PROFILES[id.value].ranking.flatMap((slug) => content.value.projects.filter((p) => p.slug === slug))
)
const feature = computed(() => ranked.value[0])
/** Frames follow the screenshot's own shape, kept between these ratios so text stays legible. */
const MIN_RATIO = 1.6
const MAX_RATIO = 2.2

function ratioOf(p: Project): number {
  if (p.demo) return 16 / 9
  if ((p.visual ?? 'browser') === 'browser' && p.cover) {
    const { width, height } = image(p.cover.key)
    return width / height
  }
  return MIN_RATIO
}

function aspectFor(...ps: (Project | undefined)[]): string {
  const r = Math.max(...ps.filter((x): x is Project => !!x).map(ratioOf))
  return `${Math.min(MAX_RATIO, Math.max(MIN_RATIO, r)).toFixed(3)} / 1`
}

const featureAspect = computed(() => aspectFor(feature.value))

/** Remaining ranked projects: pairs, with every third one wide. A pair shares one frame shape. */
const rest = computed(() => {
  const list = ranked.value.slice(1)
  return list.map((p, i) => {
    const wide = i % 3 === 2
    const g = Math.floor(i / 3) * 3
    return { p, wide, aspect: wide ? aspectFor(p) : aspectFor(list[g], list[g + 1]) }
  })
})
const more = computed(() => content.value.projects.filter((p) => !PROFILES[id.value].ranking.includes(p.slug)))

</script>

<template>
  <section id="work" class="container-x pt-section" aria-labelledby="work-title">
    <SectionHeader id="work-title" layout="split" :eyebrow="t('section.work')" :title="copy.workTitle" :intro="copy.workIntro" />

    <!-- Feature -->
    <article v-if="feature" :key="`f-${feature.slug}`" class="group relative mt-12 grid items-center gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12" v-reveal>
      <div class="lg:col-span-7">
        <ProjectVisual :project="feature" :aspect="featureAspect" sizes="(min-width: 1024px) 760px, 100vw" />
      </div>
      <div class="lg:col-span-5">
        <p class="data text-muted">{{ feature.client }} · <span class="whitespace-nowrap">{{ feature.period }}</span></p>
        <h3 class="heading mt-3 text-step-3 text-ink">
          <RouterLink v-if="feature.caseStudy" :to="`/work/${feature.slug}`" class="after:absolute after:inset-0 after:content-['']">{{ feature.title }}</RouterLink>
          <template v-else>{{ feature.title }}</template>
        </h3>
        <dl class="mt-5 grid gap-4">
          <div v-if="feature.challenge">
            <dt class="data text-faint">{{ t('work.problem') }}</dt>
            <dd class="mt-1 text-muted">{{ feature.challenge }}</dd>
          </div>
          <div>
            <dt class="data text-brand">{{ t('work.result') }}</dt>
            <dd class="mt-1 text-step-1 leading-snug text-ink">{{ feature.outcome }}</dd>
          </div>
        </dl>
        <div v-if="feature.metric" class="mt-6 flex items-baseline gap-3 border-t border-line pt-5">
          <span class="display text-[2.25rem] leading-none text-brand">{{ feature.metric.value }}</span>
          <span class="text-[0.9375rem] font-medium text-muted">{{ feature.metric.label }}<template v-if="feature.metric.note"> · {{ feature.metric.note }}</template></span>
        </div>
        <p class="data mt-5 text-faint">{{ t('work.built') }}</p>
        <ul class="mt-2 flex flex-wrap gap-1.5" :aria-label="t('work.built')">
          <li v-for="s in feature.stack.slice(0, 6)" :key="s" class="tag">{{ s }}</li>
        </ul>
        <p v-if="feature.caseStudy" class="mt-6 inline-flex items-center gap-2 font-semibold text-brand">
          {{ t('work.readCase') }}<span aria-hidden="true" class="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </p>
      </div>
    </article>

    <!-- The rest: pairs, with every third project wide -->
    <div class="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-20">
      <article
        v-for="({ p, wide, aspect }, i) in rest"
        :key="p.slug"
        v-reveal="(i % 2) * 80"
        class="group relative grid content-start gap-6"
        :class="wide && 'md:col-span-2 md:grid-cols-12 md:items-center md:gap-10'"
      >
        <div :class="wide && 'md:order-2 md:col-span-7'">
          <ProjectVisual :project="p" :aspect="aspect" :sizes="wide ? '(min-width: 1024px) 760px, 100vw' : '(min-width: 768px) 50vw, 100vw'" />
        </div>
        <div :class="wide && 'md:order-1 md:col-span-5'">
          <p class="data text-muted">{{ p.client }} · <span class="whitespace-nowrap">{{ p.period }}</span></p>
          <h3 class="heading mt-2 text-step-2 text-ink">
            <RouterLink v-if="p.caseStudy" :to="`/work/${p.slug}`" class="after:absolute after:inset-0 after:content-['']">{{ p.title }}</RouterLink>
            <template v-else>{{ p.title }}</template>
          </h3>
          <dl class="mt-3 grid max-w-[54ch] gap-3 text-[0.9375rem] leading-relaxed">
            <div v-if="p.challenge" class="grid gap-x-3 sm:grid-cols-[5.5rem_1fr]">
              <dt class="data pt-0.5 text-faint">{{ t('work.problem') }}</dt>
              <dd class="text-muted">{{ p.challenge }}</dd>
            </div>
            <div class="grid gap-x-3 sm:grid-cols-[5.5rem_1fr]">
              <dt class="data pt-0.5 text-brand">{{ t('work.result') }}</dt>
              <dd class="text-ink">{{ p.outcome }}</dd>
            </div>
          </dl>
          <p v-if="p.metric" class="mt-4 flex items-baseline gap-2">
            <span class="heading text-[1.5rem] leading-none text-brand">{{ p.metric.value }}</span>
            <span class="text-[0.9375rem] text-muted">{{ p.metric.label }}</span>
          </p>
          <p v-if="p.caseStudy" class="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand">
            {{ t('work.readCase') }}<span aria-hidden="true" class="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </p>
        </div>
      </article>
    </div>

    <!-- Product demos -->
    <div class="mt-20 lg:mt-24" v-reveal>
      <div class="mb-6 grid gap-3 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <p class="eyebrow">{{ t('demo.label') }}</p>
          <h3 class="heading mt-2 text-step-2 text-ink">{{ t('demo.reel') }}</h3>
        </div>
        <p class="max-w-[52ch] text-[0.9375rem] text-muted lg:col-span-5">{{ t('demo.reelIntro') }}</p>
      </div>
      <DemoReel :videos="FEATURED_VIDEOS" />
    </div>

    <!-- More work, collapsed -->
    <details v-if="more.length" class="more group/more mt-16 rounded-xl2 border border-line bg-surface lg:mt-20">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 sm:px-7">
        <span>
          <span class="heading block text-step-1 text-ink">{{ t('work.more') }} <span class="text-muted">({{ more.length }})</span></span>
          <span class="block text-[0.9375rem] text-muted">{{ t('work.moreIntro') }}</span>
        </span>
        <span aria-hidden="true" class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition-transform duration-200 group-open/more:rotate-45">+</span>
      </summary>
      <ul class="divide-y divide-line border-t border-line">
        <li v-for="p in more" :key="p.slug" class="grid gap-2 px-5 py-5 sm:px-7 md:grid-cols-12 md:gap-6">
          <div class="md:col-span-4">
            <p class="font-semibold text-ink">{{ p.title }}</p>
            <p class="data text-muted">{{ p.client }} · <span class="whitespace-nowrap">{{ p.period }}</span></p>
          </div>
          <p class="text-[0.9375rem] text-muted md:col-span-6">{{ p.outcome }}</p>
          <div class="md:col-span-2 md:text-right">
            <RouterLink v-if="p.caseStudy" :to="`/work/${p.slug}`" class="text-[0.9375rem] font-semibold text-brand link-underline">{{ t('work.readCase') }}</RouterLink>
            <a v-else-if="p.links?.[0]" :href="p.links[0].href" target="_blank" rel="noopener noreferrer" class="text-[0.9375rem] font-semibold text-brand link-underline"
              >{{ p.links[0].label }} <span aria-hidden="true">↗</span><span class="sr-only">({{ t('a11y.external') }})</span></a
            >
          </div>
        </li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.more summary::-webkit-details-marker {
  display: none;
}
</style>
