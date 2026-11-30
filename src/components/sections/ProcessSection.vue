<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import SectionHeader from '@/components/ui/SectionHeader.vue'

defineProps<{ index: string }>()

const { t } = useI18n()
const content = useContent()
</script>

<template>
  <section id="process" class="container-x pt-section" aria-labelledby="process-title">
    <SectionHeader id="process-title" :index="index" :label="t('section.process')" :title="t('process.title')" :intro="t('process.intro')" />

    <ol class="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
      <span aria-hidden="true" class="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-line md:block"></span>
      <li v-for="(s, i) in content.process" :key="s.index" v-reveal="i * 90" class="relative">
        <span class="relative grid h-[2.3rem] w-[2.3rem] place-items-center rounded-full border border-ember bg-bg font-mono text-xs text-ember">{{ s.index }}</span>
        <h3 class="mt-6 font-display text-[2rem] leading-none">{{ s.title }}</h3>
        <p class="mt-4 text-muted">{{ s.body }}</p>
        <p class="mt-5 inline-flex items-center gap-2 rounded-md border border-dashed border-line px-3 py-2 font-mono text-xs text-ink">
          <span class="text-faint">{{ t('process.artifact') }}:</span> {{ s.artifact }}
        </p>
      </li>
    </ol>
  </section>
</template>
