<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { LINKS } from '@/content/links'
import { formatMonth } from '@/composables/meta'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'


const { t, locale } = useI18n()
const content = useContent()
const cvHref = computed(() => (locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en))

function range(start: string, end: string | null): string {
  return `${formatMonth(start, locale.value)} → ${end ? formatMonth(end, locale.value) : t('experience.present')}`
}
</script>

<template>
  <section id="experience" class="container-x pt-section" aria-labelledby="experience-title">
    <SectionHeader id="experience-title" :eyebrow="t('section.experience')" :title="t('experience.title')" />

    <div class="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
      <ol class="lg:col-span-8">
        <li v-for="(job, i) in content.experience" :key="job.company + job.start" v-reveal="i * 50" class="grid gap-x-8 gap-y-2 border-t border-line py-8 sm:grid-cols-[10rem_1fr]">
          <p class="text-[0.875rem] font-semibold leading-7 text-brand">{{ range(job.start, job.end) }}</p>
          <div>
            <h3 class="heading text-step-1 text-ink">{{ job.role }}</h3>
            <p class="mt-1 text-muted">{{ job.company }} · {{ job.place }}</p>
            <p class="mt-4 max-w-[62ch] text-ink/90">{{ job.summary }}</p>
            <ul class="mt-4 space-y-2 text-[0.95rem] text-muted">
              <li v-for="h in job.highlights" :key="h" class="flex gap-3">
                <span aria-hidden="true" class="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>{{ h }}
              </li>
            </ul>
            <ul class="mt-4 flex flex-wrap gap-1.5">
              <li v-for="s in job.stack" :key="s" class="tag">{{ s }}</li>
            </ul>
          </div>
        </li>
      </ol>

      <aside class="space-y-12 lg:col-span-4 lg:pt-8">
        <div>
          <h3 class="heading text-[1.0625rem] text-ink">{{ t('experience.education') }}</h3>
          <ul class="mt-4 space-y-6">
            <li v-for="e in content.education" :key="e.degree">
              <p class="font-medium leading-snug">{{ e.degree }}</p>
              <p class="mt-1 text-sm text-muted">{{ e.school }} · {{ e.end.slice(0, 4) }}</p>
              <p class="mt-1 text-sm text-faint">{{ e.detail }}</p>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="heading text-[1.0625rem] text-ink">{{ t('experience.languages') }}</h3>
          <ul class="mt-4 divide-y divide-line border-y border-line text-sm">
            <li v-for="l in content.about.languages" :key="l.name" class="flex justify-between py-2.5">
              <span>{{ l.name }}</span><span class="text-muted">{{ l.level }}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="heading text-[1.0625rem] text-ink">{{ t('experience.certifications') }}</h3>
          <ul class="mt-4 space-y-3 text-sm">
            <li v-for="c in content.about.certifications" :key="c.title">
              <span class="text-ink">{{ c.title }}</span>
              <span class="text-muted"> · {{ c.issuer }}, {{ c.date.slice(0, 4) }}</span>
            </li>
          </ul>
        </div>
        <div class="flex flex-wrap gap-3">
          <ButtonLink :href="cvHref" kind="primary" download>{{ t('experience.downloadCv') }}</ButtonLink>
          <RouterLink to="/cv" class="link-underline self-center text-sm text-muted hover:text-ink">{{ t('experience.viewCv') }}</RouterLink>
        </div>
      </aside>
    </div>
  </section>
</template>
