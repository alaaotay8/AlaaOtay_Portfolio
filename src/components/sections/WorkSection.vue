<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { orderMoreWork } from '@/content/moreWork'
import { useProfile } from '@/composables/useProfile'
import type { Project } from '@/content/types'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import ProjectVisual from './ProjectVisual.vue'
import { frameAspect } from '@/lib/frameAspect'

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)

const copy = computed(() => content.value.profiles[id.value])
const ranked = computed<Project[]>(() =>
  PROFILES[id.value].ranking.flatMap((slug) => content.value.projects.filter((p) => p.slug === slug))
)
const feature = computed(() => ranked.value[0])
const featureAspect = computed(() => frameAspect(feature.value))

/** Remaining ranked projects: pairs, with every third one wide. A pair shares one frame shape. */
const rest = computed(() => {
  const list = ranked.value.slice(1)
  return list.map((p, i) => {
    const wide = i % 3 === 2
    const g = Math.floor(i / 3) * 3
    return { p, wide, aspect: wide ? frameAspect(p) : frameAspect(list[g], list[g + 1]) }
  })
})
const more = computed(() => orderMoreWork(content.value.projects, PROFILES[id.value].ranking))
/** More work stays open but short: two rows of three (three items on a phone) until the visitor asks for the rest. */
const MORE_VISIBLE = 6
const MORE_VISIBLE_PHONE = 3
const showAllMore = ref(false)
const moreShown = computed(() => (showAllMore.value ? more.value : more.value.slice(0, MORE_VISIBLE)))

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
          <div v-if="feature.challenge" class="hidden sm:block">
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
        <p class="data mt-5 hidden text-faint sm:block">{{ t('work.built') }}</p>
        <ul class="mt-2 hidden flex-wrap gap-1.5 sm:flex" :aria-label="t('work.built')">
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
            <div v-if="p.challenge" class="hidden gap-x-3 sm:grid sm:grid-cols-[5.5rem_1fr]">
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

    <!-- More work: open, compact, two rows until expanded -->
    <div v-if="more.length" class="mt-16 lg:mt-20" v-reveal>
      <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 class="heading text-step-1 text-ink">{{ t('work.more') }} <span class="text-muted">({{ more.length }})</span></h3>
        <p class="text-[0.9375rem] text-muted">{{ t('work.moreIntro') }}</p>
      </div>
      <ul id="more-work" class="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(p, i) in moreShown" :key="p.slug" class="group relative border-t border-line pt-4" :class="!showAllMore && i >= MORE_VISIBLE_PHONE && 'max-sm:hidden'">
          <p class="data text-faint">{{ p.client }} · <span class="whitespace-nowrap">{{ p.period }}</span></p>
          <h4 class="mt-1.5 font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-brand">
            <RouterLink v-if="p.caseStudy" :to="`/work/${p.slug}`" class="after:absolute after:inset-0 after:content-['']"
              >{{ p.title }} <span aria-hidden="true">→</span></RouterLink
            >
            <a v-else-if="p.links?.[0]" :href="p.links[0].href" target="_blank" rel="noopener noreferrer" class="after:absolute after:inset-0 after:content-['']"
              >{{ p.title }} <span aria-hidden="true">↗</span><span class="sr-only">({{ t('a11y.external') }})</span></a
            >
            <template v-else>{{ p.title }}</template>
          </h4>
          <p class="mt-1 line-clamp-2 text-[0.9375rem] leading-relaxed text-muted">{{ p.outcome }}</p>
        </li>
      </ul>
      <button
        v-if="more.length > MORE_VISIBLE"
        type="button"
        class="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand link-underline"
        aria-controls="more-work"
        :aria-expanded="showAllMore"
        @click="showAllMore = !showAllMore"
      >
        {{ showAllMore ? t('work.showLess') : t('work.showAll', { n: more.length }) }}
      </button>
    </div>
  </section>
</template>
