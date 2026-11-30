<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { bookingHref } from '@/content/links'
import { useProfile } from '@/composables/useProfile'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'

defineProps<{ index: string }>()

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)

const copy = computed(() => content.value.profiles[id.value])
const services = computed(() =>
  PROFILES[id.value].services.flatMap((sid) => content.value.services.filter((s) => s.id === sid))
)
</script>

<template>
  <section id="services" class="container-x pt-section" aria-labelledby="services-title">
    <SectionHeader id="services-title" :index="index" :label="t('section.services')" :title="copy.servicesTitle" :intro="copy.servicesIntro" />

    <ul class="mt-16 flex flex-wrap gap-px overflow-hidden rounded-2xl border rule bg-line/70">
      <li v-for="(s, i) in services" :key="s.id" v-reveal="i * 60" class="flex min-w-0 grow basis-[19rem] flex-col bg-bg p-7 sm:p-8">
        <p class="label">{{ s.forWho }}</p>
        <h3 class="mt-3 font-display text-[2rem] leading-[1.05]">{{ s.name }}</h3>
        <p class="mt-4 text-muted">{{ s.outcome }}</p>
        <h4 class="label mt-7 text-ink">{{ t('services.includes') }}</h4>
        <ul class="mt-3 space-y-2 text-[0.95rem]">
          <li v-for="inc in s.includes" :key="inc" class="flex gap-3">
            <span aria-hidden="true" class="mt-[0.55rem] h-[5px] w-[5px] shrink-0 rounded-full bg-ember"></span>{{ inc }}
          </li>
        </ul>
        <div class="min-h-8 flex-1" aria-hidden="true"></div>
        <dl class="grid grid-cols-2 gap-4 border-t rule pt-5 text-sm">
          <div>
            <dt class="label">{{ t('services.timeline') }}</dt>
            <dd class="mt-1 text-ink">{{ s.timeline }}</dd>
          </div>
          <div>
            <dt class="label">{{ t('services.price') }}</dt>
            <dd class="mt-1 text-ink">{{ s.price || t('services.priceFallback') }}</dd>
          </div>
          <div class="col-span-2">
            <dt class="label">{{ t('services.proof') }}</dt>
            <dd class="mt-1 text-signal">{{ s.proof }}</dd>
          </div>
        </dl>
      </li>
    </ul>

    <div v-if="id !== 'hire'" class="mt-10">
      <ButtonLink :href="bookingHref(copy.servicesTitle)" kind="ghost">{{ t('services.cta') }}</ButtonLink>
    </div>
  </section>
</template>
