<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import StageIcon from '@/components/ui/StageIcon.vue'

const { t } = useI18n()
const content = useContent()
</script>

<template>
  <section id="cycle" class="container-x pt-section" aria-labelledby="cycle-title">
    <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-4">
        <div class="lg:sticky lg:top-28">
          <SectionHeader id="cycle-title" compact :eyebrow="t('section.cycle')" :title="t('cycle.title')" :intro="t('cycle.intro')" />
          <!-- Hand-off diagram: many specialists vs one owner -->
          <div class="mt-8 hidden rounded-xl2 bg-brand-soft p-5 lg:block" aria-hidden="true">
            <p class="text-[0.8125rem] font-semibold text-muted">{{ t('cycle.usual') }}</p>
            <div class="mt-2 flex items-center gap-1">
              <span v-for="n in 6" :key="n" class="h-2 flex-1 rounded-full bg-line"></span>
            </div>
            <p class="mt-4 text-[0.8125rem] font-semibold text-brand">{{ t('cycle.mine') }}</p>
            <span class="mt-2 block h-2 rounded-full bg-brand"></span>
          </div>
        </div>
      </div>

      <ol class="grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-line bg-line lg:col-span-8">
        <li v-for="(s, i) in content.capabilities" :key="s.id" v-reveal="(i % 2) * 60" class="flex flex-col gap-3 bg-surface p-4 sm:p-7">
          <div class="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand sm:h-11 sm:w-11"><StageIcon :name="s.id" /></span>
            <h3 class="heading text-[1rem] text-ink sm:text-[1.1875rem]">{{ s.title }}</h3>
          </div>
          <p class="hidden text-[0.9375rem] leading-relaxed text-muted sm:block">{{ s.body }}</p>
          <RouterLink v-if="s.proof.href.startsWith('/')" :to="s.proof.href" class="mt-auto inline-flex items-center gap-1.5 pt-1 text-[0.875rem] font-semibold text-brand link-underline">
            {{ t('cycle.proof') }}: {{ s.proof.label }}
          </RouterLink>
          <a v-else :href="s.proof.href" class="mt-auto inline-flex items-center gap-1.5 pt-1 text-[0.875rem] font-semibold text-brand link-underline">
            {{ t('cycle.proof') }}: {{ s.proof.label }}
          </a>
        </li>
      </ol>
    </div>
  </section>
</template>
