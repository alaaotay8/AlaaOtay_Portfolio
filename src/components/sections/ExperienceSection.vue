<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { LINKS } from '@/content/links'
import { formatMonth } from '@/composables/meta'
import type { Job, Project } from '@/content/types'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import MediaImage from '@/components/ui/MediaImage.vue'

const { t, locale } = useI18n()
const content = useContent()
const cvHref = computed(() => (locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en))

function range(start: string, end: string | null): string {
  return `${formatMonth(start, locale.value)} → ${end ? formatMonth(end, locale.value) : t('experience.present')}`
}

function projectsOf(job: Job): Project[] {
  return (job.projects ?? []).flatMap((slug) => content.value.projects.filter((p) => p.slug === slug))
}
</script>

<template>
  <section id="experience" class="container-x pt-section" aria-labelledby="experience-title">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <SectionHeader id="experience-title" :eyebrow="t('section.experience')" :title="t('experience.title')" />
      <div class="flex flex-wrap items-center gap-3">
        <ButtonLink :href="cvHref" kind="primary" download>{{ t('experience.downloadCv') }}</ButtonLink>
        <RouterLink to="/cv" class="link-underline text-[0.9375rem] font-medium text-muted hover:text-ink">{{ t('experience.viewCv') }}</RouterLink>
      </div>
    </div>

    <ol class="mt-12 border-t border-line">
      <li v-for="(job, i) in content.experience" :key="job.company + job.start" v-reveal="Math.min(i, 3) * 50" class="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 border-b border-line py-10 lg:grid-cols-12">
        <!-- When and where -->
        <div class="lg:col-span-3">
          <p class="data flex items-center gap-2 text-brand">
            <span v-if="!job.end" class="status-dot" aria-hidden="true"></span>{{ range(job.start, job.end) }}
          </p>
          <p class="heading mt-3 text-step-1 text-ink">{{ job.company }}</p>
          <p class="mt-1 text-[0.9375rem] text-muted">{{ job.place }}</p>
        </div>

        <!-- What I did -->
        <div class="lg:col-span-6">
          <h3 class="heading text-step-1 text-ink">{{ job.role }}</h3>
          <p class="mt-3 max-w-[64ch] text-ink/90">{{ job.summary }}</p>
          <ul class="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-muted">
            <li v-for="h in job.highlights" :key="h" class="flex gap-3">
              <span aria-hidden="true" class="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>{{ h }}
            </li>
          </ul>
          <ul class="mt-5 flex flex-wrap gap-1.5" :aria-label="t('work.built')">
            <li v-for="s in job.stack" :key="s" class="tag">{{ s }}</li>
          </ul>
        </div>

        <!-- Projects from this role -->
        <div v-if="projectsOf(job).length" class="lg:col-span-3">
          <p class="data text-faint">{{ t('experience.projects') }}</p>
          <ul class="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <li v-for="p in projectsOf(job)" :key="p.slug">
              <component
                :is="p.caseStudy ? RouterLink : 'a'"
                v-bind="p.caseStudy ? { to: `/work/${p.slug}` } : { href: p.links?.[0]?.href ?? '#work', ...(p.links?.[0] ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }"
                class="group flex items-center gap-3 rounded-xl border border-line bg-surface p-2 transition-[border-color,box-shadow] duration-200 hover:border-brand/50 hover:shadow-soft"
              >
                <span class="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-brand-soft">
                  <MediaImage v-if="p.cover" :image-key="p.cover.key" alt="" sizes="64px" img-class="h-full w-full object-cover object-top" />
                  <span v-else class="data grid h-full w-full place-items-center text-brand" aria-hidden="true">{{ p.title.slice(0, 2) }}</span>
                </span>
                <span class="min-w-0">
                  <span class="block truncate text-[0.9375rem] font-semibold text-ink group-hover:text-brand">{{ p.title }}</span>
                  <span class="data block truncate text-muted">{{ p.caseStudy ? t('work.readCase') : p.period }}</span>
                </span>
              </component>
            </li>
          </ul>
        </div>
      </li>
    </ol>

    <!-- Education, languages, certifications -->
    <div class="mt-12 grid gap-10 md:grid-cols-3">
      <div>
        <h3 class="eyebrow">{{ t('experience.education') }}</h3>
        <ul class="mt-4 space-y-5">
          <li v-for="e in content.education" :key="e.degree">
            <p class="font-semibold leading-snug text-ink">{{ e.degree }}</p>
            <p class="mt-1 text-[0.9375rem] text-muted">{{ e.school }} · {{ e.end.slice(0, 4) }}</p>
            <p class="mt-1 text-[0.875rem] text-faint">{{ e.detail }}</p>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="eyebrow">{{ t('experience.languages') }}</h3>
        <ul class="mt-4 divide-y divide-line border-y border-line text-[0.9375rem]">
          <li v-for="l in content.about.languages" :key="l.name" class="flex justify-between py-2.5">
            <span class="text-ink">{{ l.name }}</span><span class="text-muted">{{ l.level }}</span>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="eyebrow">{{ t('experience.certifications') }}</h3>
        <ul class="mt-4 space-y-3 text-[0.9375rem]">
          <li v-for="c in content.about.certifications" :key="c.title">
            <span class="text-ink">{{ c.title }}</span>
            <span class="text-muted"> · {{ c.issuer }}, {{ c.date.slice(0, 4) }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
