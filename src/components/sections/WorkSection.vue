<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import type { Project } from '@/content/types'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import MediaImage from '@/components/ui/MediaImage.vue'

defineProps<{ index: string }>()

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)

const copy = computed(() => content.value.profiles[id.value])
const ranked = computed<Project[]>(() =>
  PROFILES[id.value].ranking.flatMap((slug) => content.value.projects.filter((p) => p.slug === slug))
)
const feature = computed(() => ranked.value[0])
const rest = computed(() => ranked.value.slice(1))
const more = computed(() => content.value.projects.filter((p) => !PROFILES[id.value].ranking.includes(p.slug)))
</script>

<template>
  <section id="work" class="container-x pt-section" aria-labelledby="work-title">
    <SectionHeader id="work-title" :index="index" :label="t('section.work')" :title="copy.workTitle" :intro="copy.workIntro" />

    <!-- Feature -->
    <article v-if="feature" :key="`f-${feature.slug}`" class="group relative mt-16 grid gap-8 md:grid-cols-12 md:gap-10" v-reveal>
      <div class="order-2 flex flex-col md:order-1 md:col-span-5">
        <p class="label">01 · {{ feature.period }}</p>
        <h3 class="mt-4 font-display text-step-3 leading-[1.02]">
          <RouterLink :to="`/work/${feature.slug}`" class="after:absolute after:inset-0 after:content-['']">{{ feature.title }}</RouterLink>
        </h3>
        <p class="mt-2 font-mono text-xs text-faint">{{ feature.client }} · {{ feature.role }}</p>
        <p class="mt-6 max-w-[52ch] text-muted">{{ feature.summary }}</p>
        <p v-if="feature.metric" class="mt-8 flex items-baseline gap-4 border-t rule pt-5">
          <span class="font-display text-[2.75rem] leading-none text-signal">{{ feature.metric.value }}</span>
          <span class="text-sm text-ink/90">{{ feature.metric.label }}<br /><span class="font-mono text-xs text-faint">{{ feature.metric.note }}</span></span>
        </p>
        <span class="mt-8 inline-flex items-center gap-2 text-ember">
          {{ t('work.readCase') }} <span aria-hidden="true" class="transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
        </span>
      </div>
      <div class="order-1 md:order-2 md:col-span-7">
        <div v-if="feature.cover" class="overflow-hidden rounded-xl border rule bg-surface">
          <MediaImage
            :image-key="feature.cover.key"
            :alt="feature.cover.alt"
            sizes="(min-width: 768px) 58vw, 100vw"
            img-class="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
        <ul class="mt-4 flex flex-wrap gap-2" aria-label="Stack">
          <li v-for="s in feature.stack.slice(0, 7)" :key="s" class="chip">{{ s }}</li>
        </ul>
      </div>
    </article>

    <!-- Index of the other case studies -->
    <ol class="mt-20 border-t rule">
      <li v-for="(p, i) in rest" :key="p.slug" v-reveal="i * 50" class="group relative border-b rule">
        <article class="grid items-center gap-x-8 gap-y-4 py-8 md:grid-cols-12">
          <p class="label md:col-span-1">{{ String(i + 2).padStart(2, '0') }}</p>
          <div class="md:col-span-6">
            <h3 class="font-display text-step-2 leading-tight transition-colors duration-200 group-hover:text-ember">
              <RouterLink :to="`/work/${p.slug}`" class="after:absolute after:inset-0 after:content-['']">{{ p.title }}</RouterLink>
            </h3>
            <p class="mt-1 font-mono text-xs text-faint">{{ p.client }} · {{ p.period }}</p>
            <p class="mt-3 max-w-[60ch] text-[0.95rem] text-muted">{{ p.summary }}</p>
          </div>
          <div class="md:col-span-2">
            <template v-if="p.metric">
              <p class="font-display text-[2rem] leading-none" :class="p.metric.tone === 'signal' ? 'text-signal' : 'text-ink'">{{ p.metric.value }}</p>
              <p class="mt-1 text-xs text-muted">{{ p.metric.label }}</p>
            </template>
          </div>
          <div class="hidden overflow-hidden rounded-lg border rule md:col-span-3 md:block">
            <MediaImage
              v-if="p.cover"
              :image-key="p.cover.key"
              :alt="p.cover.alt"
              sizes="22vw"
              img-class="aspect-[16/10] w-full object-cover opacity-85 transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
            />
          </div>
        </article>
      </li>
    </ol>

    <!-- More work -->
    <div class="mt-20 grid gap-8 md:grid-cols-12">
      <div class="md:col-span-3">
        <h3 class="label text-ink">{{ t('work.more') }}</h3>
        <p class="mt-2 text-sm text-muted">{{ t('work.moreIntro') }}</p>
      </div>
      <ul class="divide-y divide-line/70 border-y rule md:col-span-9">
        <li v-for="p in more" :key="p.slug" class="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[1fr_auto]">
          <div>
            <h4 class="font-medium text-ink">{{ p.title }}</h4>
            <p class="font-mono text-xs text-faint">{{ p.client }} · {{ p.period }}</p>
            <p class="mt-2 max-w-[64ch] text-sm text-muted">{{ p.summary }}</p>
          </div>
          <ul v-if="p.links?.length" class="flex gap-4 font-mono text-xs sm:flex-col sm:items-end sm:gap-1">
            <li v-for="l in p.links" :key="l.href">
              <a :href="l.href" target="_blank" rel="noopener noreferrer" class="link-underline text-muted hover:text-ink">{{ l.label }} ↗</a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </section>
</template>
