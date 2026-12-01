<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import MediaImage from '@/components/ui/MediaImage.vue'

const { t } = useI18n()
const content = useContent()
</script>

<template>
  <section id="about" class="container-x pt-section" aria-labelledby="about-title">
    <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <figure class="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" v-reveal>
        <MediaImage
          image-key="portrait"
          :alt="content.about.portraitAlt"
          sizes="(min-width: 1024px) 460px, 90vw"
          img-class="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-top"
        />
        <figcaption class="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 shadow-lift sm:left-8 sm:right-auto">
          <span class="status-dot" aria-hidden="true"></span>
          <span class="text-[0.9375rem] font-semibold text-ink">{{ content.about.availability }}</span>
        </figcaption>
      </figure>

      <div class="lg:col-span-7">
        <p class="eyebrow" v-reveal>{{ t('section.about') }}</p>
        <h2 id="about-title" class="heading mt-3 text-step-2 text-ink" v-reveal="60">{{ content.about.intro }}</h2>
        <div class="mt-6 space-y-4 text-step-0 leading-relaxed text-muted" v-reveal="120">
          <p v-for="(b, i) in content.about.bio" :key="i" class="max-w-[62ch]">{{ b }}</p>
        </div>

        <dl class="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-4">
          <div v-for="f in content.about.facts" :key="f.label" class="flex flex-col-reverse gap-2 bg-surface p-4">
            <dt class="text-[0.8125rem] leading-snug text-muted">{{ f.label }}</dt>
            <dd class="display text-[1.75rem] leading-none text-brand">{{ f.value }}</dd>
          </div>
        </dl>

        <p class="mt-6 text-[0.9375rem] text-muted">
          <span class="font-semibold text-ink">{{ t('experience.languages') }}:</span>
          {{ content.about.languages.map((l) => `${l.name} (${l.level})`).join(', ') }}
        </p>
      </div>
    </div>
  </section>
</template>
