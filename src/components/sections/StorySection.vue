<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'

const { t } = useI18n()
const content = useContent()
</script>

<template>
  <section id="story" class="pt-section" aria-labelledby="story-title">
    <div class="container-x">
      <div class="on-night-surface relative overflow-hidden rounded-[1.75rem] bg-night px-6 py-12 text-night-ink sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div class="grid-texture-night pointer-events-none absolute inset-0" aria-hidden="true"></div>
        <div class="relative grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <p class="eyebrow !text-lemon" v-reveal>{{ content.story.kicker }}</p>
            <h2 id="story-title" class="display mt-3 text-step-3" v-reveal="60">{{ content.story.title }}</h2>
          </div>
          <p class="text-step-1 leading-snug text-night-ink/80 lg:col-span-6 lg:self-end" v-reveal="120">{{ content.story.lede }}</p>
        </div>

        <!-- Recovery pipeline: five stages, left to right -->
        <ol class="relative mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          <li v-for="(step, i) in content.story.timeline" :key="step.at" v-reveal="i * 80" class="relative flex flex-col gap-2 bg-night p-5 sm:last:col-span-2 lg:last:col-span-1">
            <span class="flex items-center gap-2 text-[0.875rem] font-bold">
              <span class="grid h-6 w-6 place-items-center rounded-full text-[0.75rem]" :class="i === content.story.timeline.length - 1 ? 'bg-lemon text-on-lemon' : 'bg-white/15'">{{ i + 1 }}</span>
              {{ step.at }}
            </span>
            <p class="text-[0.9375rem] leading-relaxed text-night-ink/75">{{ step.text }}</p>
          </li>
        </ol>

        <div class="relative mt-10 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-12">
          <dl class="grid grid-cols-3 gap-4 lg:col-span-6">
            <div v-for="r in content.story.results" :key="r.label" class="flex flex-col-reverse gap-2">
              <dt class="text-[0.875rem] leading-snug text-night-ink/75">{{ r.label }}</dt>
              <dd class="display text-[2.25rem] leading-none sm:text-[2.75rem]" :class="r.tone === 'signal' ? 'text-lemon' : 'text-night-ink'">{{ r.value }}</dd>
            </div>
          </dl>
          <figure class="lg:col-span-6">
            <figcaption class="text-[0.875rem] font-semibold text-night-ink/60">{{ t('story.lesson') }}</figcaption>
            <blockquote class="heading mt-2 text-step-1 leading-snug">{{ content.story.lesson }}</blockquote>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
