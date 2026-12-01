<script setup lang="ts">
import { isProfileEnabled } from '@/content/profiles'
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { LINKS } from '@/content/links'
import { formatMonth, setPageMeta } from '@/composables/meta'

const { t, locale } = useI18n()
const content = useContent()

const selected = computed(() =>
  PROFILES.hire.ranking.flatMap((slug) => content.value.projects.filter((p) => p.slug === slug)).slice(0, 5)
)
const skills = computed(() => content.value.capabilities.map((c) => ({ title: c.title, tools: c.tools.join(', ') })))
const pdf = computed(() => (locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en))

function range(start: string, end: string | null): string {
  return `${formatMonth(start, locale.value)} → ${end ? formatMonth(end, locale.value) : t('experience.present')}`
}

function print(): void {
  window.print()
}

onMounted(() => setPageMeta(`${t('cv.title')} · Alaa Otay`, content.value.profiles.hire.seoDescription, '/cv'))
</script>

<template>
  <div class="container-x py-12 print:p-0">
    <div class="no-print mb-10 flex flex-wrap items-center gap-3">
      <RouterLink :to="isProfileEnabled('hire') ? '/hire' : '/'" class="label mr-auto hover:text-ink">← {{ t('nav.home') }}</RouterLink>
      <button type="button" class="min-h-11 rounded-full border border-line px-5 text-sm hover:border-ink" @click="print">{{ t('cv.print') }}</button>
      <a :href="pdf" download class="inline-flex min-h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-on-brand hover:bg-brand-deep">{{ t('cv.pdf') }} ↓</a>
    </div>

    <article class="cv mx-auto max-w-[52rem] rounded-2xl border border-line bg-surface p-7 sm:p-12 print:max-w-none print:rounded-none print:border-0 print:bg-transparent print:p-0">
      <header class="border-b border-line pb-6">
        <h1 class="display text-[2.8rem] leading-none text-ink">{{ content.about.name }}</h1>
        <p class="mt-2 text-lg text-ink">{{ content.about.role }}</p>
        <p class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-muted">
          <span>{{ content.about.location }} ({{ content.about.timezone }})</span>
          <a :href="`mailto:${LINKS.email}`">{{ LINKS.email }}</a>
          <a :href="LINKS.linkedin">linkedin.com/in/alaa-otay8</a>
          <a :href="LINKS.github">github.com/alaaotay8</a>
          <a :href="LINKS.site">alaaotay.netlify.app</a>
        </p>
      </header>

      <section class="mt-7">
        <h2 class="label !text-brand">{{ t('cv.summary') }}</h2>
        <p class="mt-2 text-[0.95rem] text-ink/90">{{ content.profiles.hire.lede }}</p>
      </section>

      <section class="mt-7">
        <h2 class="label !text-brand">{{ t('experience.title') }}</h2>
        <div v-for="job in content.experience" :key="job.company + job.start" class="cv-block mt-4">
          <div class="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 class="font-semibold">{{ job.role }} · {{ job.company }}</h3>
            <span class="text-[0.8125rem] text-muted">{{ range(job.start, job.end) }}</span>
          </div>
          <ul class="mt-1.5 list-disc space-y-0.5 pl-5 text-[0.9rem] text-ink/85">
            <li v-for="h in job.highlights" :key="h">{{ h }}</li>
          </ul>
        </div>
      </section>

      <section class="mt-7">
        <h2 class="label !text-brand">{{ t('cv.selected') }}</h2>
        <div v-for="p in selected" :key="p.slug" class="cv-block mt-3 text-[0.9rem]">
          <h3 class="font-semibold">
            {{ p.title }} <span class="font-normal text-muted">· {{ [...p.client.split(' · ').filter((c) => c !== p.title), p.period].join(' · ') }}</span>
          </h3>
          <p class="text-ink/85">{{ p.summary }}<template v-if="p.metric">{{ ' ' }}<strong class="font-semibold">{{ p.metric.value }} {{ p.metric.label }}.</strong></template></p>
        </div>
      </section>

      <section class="mt-7">
        <h2 class="label !text-brand">{{ t('cv.skills') }}</h2>
        <dl class="mt-3 grid gap-x-6 gap-y-1.5 text-[0.88rem] sm:grid-cols-[11rem_1fr]">
          <template v-for="s in skills" :key="s.title">
            <dt class="font-semibold">{{ s.title }}</dt>
            <dd class="text-ink/85">{{ s.tools }}</dd>
          </template>
        </dl>
      </section>

      <section class="mt-7 grid gap-7 sm:grid-cols-2">
        <div>
          <h2 class="label !text-brand">{{ t('experience.education') }}</h2>
          <div v-for="e in content.education" :key="e.degree" class="mt-3 text-[0.9rem]">
            <h3 class="font-semibold">{{ e.degree }}</h3>
            <p class="text-muted">{{ e.school }} · {{ e.start.slice(0, 4) }} → {{ e.end.slice(0, 4) }}</p>
            <p class="text-ink/85">{{ e.detail }}</p>
          </div>
        </div>
        <div>
          <h2 class="label !text-brand">{{ t('experience.languages') }}</h2>
          <p class="mt-3 text-[0.9rem]">{{ content.about.languages.map((l) => `${l.name} (${l.level})`).join(' · ') }}</p>
          <h2 class="label mt-6 !text-brand">{{ t('experience.certifications') }}</h2>
          <ul class="mt-3 space-y-1 text-[0.9rem]">
            <li v-for="c in content.about.certifications" :key="c.title">{{ c.title }} · {{ c.issuer }}, {{ c.date.slice(0, 4) }}</li>
          </ul>
        </div>
      </section>
    </article>
  </div>
</template>

<style scoped>
@media print {
  .cv-block {
    break-inside: avoid;
  }
}
</style>
