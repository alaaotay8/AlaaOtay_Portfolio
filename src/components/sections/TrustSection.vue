<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import StageIcon from '@/components/ui/StageIcon.vue'

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)

const items = computed(() =>
  PROFILES[id.value].trust.flatMap((tid) => content.value.trust.items.filter((i) => i.id === tid))
)
</script>

<template>
  <section id="trust" class="container-x pt-section" aria-labelledby="trust-title">
    <SectionHeader id="trust-title" layout="split" :eyebrow="t('section.trust')" :title="content.trust.title" :intro="content.trust.intro" />

    <div class="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
      <!-- Promises -->
      <ul class="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
        <li v-for="(item, i) in items" :key="item.id" v-reveal="(i % 2) * 70" class="flex gap-4 border-t border-line py-6">
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><StageIcon :name="item.icon" /></span>
          <div>
            <h3 class="heading text-[1.125rem] text-ink">{{ item.title }}</h3>
            <p class="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{{ item.body }}</p>
          </div>
        </li>
      </ul>

      <!-- Verify -->
      <aside class="on-night-surface relative self-start overflow-hidden rounded-xl2 bg-night p-6 text-night-ink sm:p-7 lg:col-span-5" v-reveal="120">
        <div class="grid-texture-night pointer-events-none absolute inset-0" aria-hidden="true"></div>
        <div class="relative">
          <h3 class="heading flex items-center gap-2.5 text-step-1">
            <svg viewBox="0 0 24 24" class="h-5 w-5 text-lemon" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5M8.5 11l2 2 3.5-4" /></svg>
            {{ content.trust.verifyTitle }}
          </h3>
          <ul class="mt-5 divide-y divide-white/10 border-y border-white/10">
            <li v-for="v in content.trust.verify" :key="v.href">
              <a :href="v.href" target="_blank" rel="noopener noreferrer" class="group flex items-center justify-between gap-4 py-3">
                <span class="min-w-0">
                  <span class="block text-[0.9375rem] font-semibold">{{ v.label }}</span>
                  <span class="data block truncate text-night-ink/60">{{ v.meta }}</span>
                </span>
                <span aria-hidden="true" class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 transition-colors duration-200 group-hover:bg-lemon group-hover:text-on-lemon">↗</span>
                <span class="sr-only">({{ t('a11y.external') }})</span>
              </a>
            </li>
          </ul>
          <p class="mt-5 text-[0.9375rem] leading-relaxed text-night-ink/80">{{ content.trust.verifyNote }}</p>
        </div>
      </aside>
    </div>
  </section>
</template>
