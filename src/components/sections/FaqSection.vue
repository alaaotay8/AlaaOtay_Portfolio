<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import SectionHeader from '@/components/ui/SectionHeader.vue'

defineProps<{ index: string }>()

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)
const items = computed(() => PROFILES[id.value].faq.flatMap((fid) => content.value.faq.filter((f) => f.id === fid)))
</script>

<template>
  <section id="faq" class="container-x pt-section" aria-labelledby="faq-title">
    <SectionHeader id="faq-title" :index="index" :label="t('section.faq')" :title="t('faq.title')" />
    <div class="mt-14 border-t rule md:ml-[25%]">
      <details v-for="f in items" :key="f.id" class="group border-b rule">
        <summary class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.1rem] font-medium marker:hidden [&::-webkit-details-marker]:hidden">
          {{ f.q }}
          <span aria-hidden="true" class="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line font-mono text-ember transition-transform duration-300 ease-out group-open:rotate-45">+</span>
        </summary>
        <p class="max-w-[64ch] pb-7 pr-12 text-muted">{{ f.a }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
details[open] > p {
  animation: answer-in 380ms var(--ease-out);
}

@keyframes answer-in {
  from {
    opacity: 0;
    transform: translate3d(0, -6px, 0);
  }
}
</style>
