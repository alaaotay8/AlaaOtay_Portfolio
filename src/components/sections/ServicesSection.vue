<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES, profilePath } from '@/content/profiles'
import { bookingHref, LINKS } from '@/content/links'
import { useProfile } from '@/composables/useProfile'
import { hasImage } from '@/content/media'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import MediaImage from '@/components/ui/MediaImage.vue'

const { t, locale } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)

const copy = computed(() => content.value.profiles[id.value])
const services = computed(() =>
  PROFILES[id.value].services.flatMap((sid) => content.value.services.filter((s) => s.id === sid))
)
const featured = computed(() => services.value.slice(0, 3))
const others = computed(() => services.value.slice(3))
const ctaHref = computed(() => {
  if (id.value === 'hire') return LINKS.cv[locale.value === 'fr' ? 'fr' : 'en']
  const href = bookingHref()
  return href.startsWith('#') ? `${profilePath(id.value)}${href}` : href
})
</script>

<template>
  <section id="services" class="container-x pt-section" aria-labelledby="services-title">
    <SectionHeader id="services-title" layout="split" :eyebrow="t('section.services')" :title="copy.servicesTitle" :intro="copy.servicesIntro" />

    <ul class="mt-12 grid gap-5 lg:mt-14" :class="featured.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : featured.length === 2 ? 'md:grid-cols-2' : ''">
      <li
        v-for="(s, i) in featured"
        :key="s.id"
        v-reveal="i * 70"
        class="flex flex-col overflow-hidden rounded-xl2 border"
        :class="[
          i === 0 ? 'on-brand-surface border-brand bg-brand text-on-brand' : 'border-line bg-surface text-ink',
          featured.length === 1 && 'md:grid md:grid-cols-2',
          featured.length >= 3 && i === 2 && 'md:col-span-2 lg:col-span-1'
        ]"
      >
        <div v-if="s.image && hasImage(s.image)" class="p-2" :class="featured.length === 1 && 'md:order-2'">
          <MediaImage
            :image-key="s.image"
            alt=""
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
            img-class="aspect-[16/9] w-full rounded-[calc(var(--radius)-0.375rem)] object-cover object-top"
            :class="featured.length === 1 && 'md:h-full'"
          />
        </div>
        <div class="flex flex-1 flex-col p-6 pt-4 sm:p-7 sm:pt-5">
          <p class="text-[0.875rem] font-medium md:min-h-[2lh]" :class="i === 0 ? 'text-on-brand/80' : 'text-muted'">{{ s.forWho }}</p>
          <h3 class="heading mt-2 text-step-2 md:min-h-[2lh]">{{ s.name }}</h3>
          <p class="mt-3 flex flex-wrap items-baseline gap-x-3">
            <span class="display text-[1.75rem] leading-none" :class="i === 0 ? 'text-lemon dark:text-on-brand' : 'text-brand'">{{ s.price || t('services.priceFallback') }}</span>
            <span class="text-[0.9375rem]" :class="i === 0 ? 'text-on-brand/80' : 'text-muted'">{{ s.timeline }}</span>
          </p>
          <p class="mt-4 text-[0.9375rem] leading-relaxed" :class="i === 0 ? 'text-on-brand/90' : 'text-muted'">{{ s.outcome }}</p>
          <h4 class="sr-only">{{ t('services.includes') }}</h4>
          <ul class="mt-5 space-y-2 text-[0.9375rem]">
            <li v-for="inc in s.includes" :key="inc" class="flex gap-2.5">
              <svg viewBox="0 0 16 16" class="mt-1 h-4 w-4 shrink-0" :class="i === 0 ? 'text-lemon dark:text-on-brand' : 'text-ok'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
              {{ inc }}
            </li>
          </ul>
          <p class="mt-6 border-t pt-4 text-[0.875rem]" :class="i === 0 ? 'border-on-brand/20 text-on-brand/85' : 'border-line text-muted'">
            <span class="font-semibold" :class="i === 0 ? 'text-on-brand' : 'text-ink'">{{ t('services.proof') }}:</span> {{ s.proof }}
          </p>
          <div class="flex-1" aria-hidden="true"></div>
          <div v-if="id !== 'hire'" class="mt-6">
            <ButtonLink :href="ctaHref" :kind="i === 0 ? 'light' : 'ghost'">{{ t('services.cta') }}</ButtonLink>
          </div>
        </div>
      </li>
    </ul>

    <div v-if="others.length" class="mt-8">
      <h3 class="eyebrow mb-3">{{ t('services.also') }}</h3>
      <ul class="divide-y divide-line rounded-xl2 border border-line bg-surface">
        <li v-for="s in others" :key="s.id" class="grid gap-1 px-5 py-4 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-7">
          <p class="font-semibold text-ink sm:col-span-3">{{ s.name }}</p>
          <p class="text-[0.9375rem] text-muted sm:col-span-6">{{ s.outcome }}</p>
          <p class="text-[0.9375rem] sm:col-span-3 sm:text-right">
            <span class="font-bold text-brand">{{ s.price || t('services.priceFallback') }}</span>
            <span class="text-muted"> · {{ s.timeline }}</span>
          </p>
        </li>
      </ul>
    </div>

    <p v-if="id !== 'hire'" class="mt-6 text-[0.9375rem] text-muted">{{ t('services.note') }}</p>
  </section>
</template>
