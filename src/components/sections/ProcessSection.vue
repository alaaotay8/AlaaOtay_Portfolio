<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const { t } = useI18n()
const content = useContent()
</script>

<template>
  <section id="process" class="container-x pt-section" aria-labelledby="process-title">
    <SectionHeader id="process-title" layout="split" :eyebrow="t('section.process')" :title="t('process.title')" :intro="t('process.intro')" />

    <ol class="steps relative mt-12 grid gap-8 lg:mt-14 lg:grid-cols-4 lg:gap-6">
      <span class="track pointer-events-none absolute hidden lg:block" aria-hidden="true"></span>
      <li v-for="(s, i) in content.process" :key="s.index" v-reveal="i * 90" class="relative grid grid-cols-[2.75rem_1fr] gap-x-4 lg:block">
        <span
          class="relative z-10 grid h-11 w-11 place-items-center rounded-full text-[0.9375rem] font-bold"
          :class="i === 0 ? 'bg-brand text-on-brand' : 'border-2 border-brand bg-bg text-brand'"
          aria-hidden="true"
          >{{ i + 1 }}</span
        >
        <div class="lg:mt-5">
          <p class="text-[0.875rem] font-semibold text-brand">{{ s.when }}</p>
          <h3 class="heading mt-1 text-step-1 text-ink">{{ s.title }}</h3>
          <p class="mt-2 text-[0.9375rem] leading-relaxed text-muted">{{ s.body }}</p>
          <p class="mt-4 rounded-xl bg-surface-2 px-3.5 py-2.5 text-[0.875rem] leading-snug">
            <span class="block text-[0.8125rem] text-muted">{{ t('process.artifact') }}</span>
            <span class="font-semibold text-ink">{{ s.artifact }}</span>
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.steps::before {
  content: '';
  position: absolute;
  left: 1.375rem;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  background: oklch(var(--c-line));
}

.track {
  left: 1.375rem;
  right: 0;
  top: 1.3125rem;
  height: 2px;
  background: oklch(var(--c-line));
}

@media (min-width: 1024px) {
  .steps::before {
    display: none;
  }
}
</style>
