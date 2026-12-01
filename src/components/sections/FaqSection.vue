<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)
const items = computed(() => PROFILES[id.value].faq.flatMap((fid) => content.value.faq.filter((f) => f.id === fid)))
</script>

<template>
  <section id="faq" class="container-x pt-section" aria-labelledby="faq-title">
    <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-4">
        <SectionHeader id="faq-title" compact :eyebrow="t('section.faq')" :title="t('faq.title')" />
      </div>
      <div class="divide-y divide-line rounded-xl2 border border-line bg-surface lg:col-span-8">
        <details v-for="f in items" :key="f.id" class="group">
          <summary
            class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 text-[1.0625rem] font-semibold text-ink sm:px-7 [&::-webkit-details-marker]:hidden"
          >
            {{ f.q }}
            <span
              aria-hidden="true"
              class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition-transform duration-300 ease-out group-open:rotate-45"
              >+</span
            >
          </summary>
          <p class="max-w-[64ch] px-5 pb-6 text-muted sm:px-7 sm:pr-16">{{ f.a }}</p>
        </details>
      </div>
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
