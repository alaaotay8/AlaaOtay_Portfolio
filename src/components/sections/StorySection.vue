<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import CountUp from '@/components/ui/CountUp.vue'

defineProps<{ index: string }>()

const { t } = useI18n()
const content = useContent()
</script>

<template>
  <section id="story" class="pt-section" aria-labelledby="story-title">
    <div class="container-x">
      <!-- Art-directed: a console log, dark in both themes. -->
      <div class="relative overflow-hidden rounded-3xl bg-console px-6 py-12 text-console-ink sm:px-12 sm:py-16 lg:px-16">
        <div aria-hidden="true" class="console-grid pointer-events-none absolute inset-0"></div>
        <div class="relative grid gap-12 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <p class="font-mono text-xs uppercase tracking-[0.08em] text-[oklch(0.72_0.012_80)]">
              <span class="text-[oklch(0.7_0.185_40)]">{{ index }}</span> · {{ content.story.kicker }}
            </p>
            <h2 id="story-title" class="mt-5 font-display text-step-3 leading-[1.02]" v-reveal>{{ content.story.title }}</h2>
            <p class="mt-6 max-w-[48ch] text-[1.05rem] leading-relaxed text-[oklch(0.8_0.012_80)]" v-reveal="80">{{ content.story.lede }}</p>
          </div>

          <ol class="font-mono text-[0.85rem] lg:col-span-7">
            <li
              v-for="(step, i) in content.story.timeline"
              :key="step.at"
              v-reveal="i * 120"
              class="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-white/10 py-4 first:pt-0"
            >
              <span class="uppercase tracking-[0.06em]" :class="i === content.story.timeline.length - 1 ? 'text-[oklch(0.89_0.17_125)]' : 'text-[oklch(0.7_0.185_40)]'">
                [{{ step.at }}]
              </span>
              <span class="leading-relaxed text-[oklch(0.86_0.012_80)]">{{ step.text }}</span>
            </li>
          </ol>
        </div>

        <div class="relative mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
          <dl class="grid grid-cols-3 gap-6 md:col-span-7">
            <div v-for="m in content.story.results" :key="m.label">
              <dt class="sr-only">{{ m.label }}</dt>
              <dd class="font-display text-[2.6rem] leading-none sm:text-[3.4rem]" :class="m.tone === 'signal' ? 'text-[oklch(0.89_0.17_125)]' : ''">
                <CountUp :value="m.value" />
              </dd>
              <dd class="mt-2 text-sm text-[oklch(0.72_0.012_80)]" aria-hidden="true">{{ m.label }}</dd>
            </div>
          </dl>
          <blockquote class="md:col-span-5">
            <p class="font-mono text-xs uppercase tracking-[0.08em] text-[oklch(0.72_0.012_80)]">{{ t('story.lesson') }}</p>
            <p class="mt-3 font-display text-[1.6rem] leading-[1.2]">“{{ content.story.lesson }}”</p>
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.console-grid {
  opacity: 0.06;
  background-image:
    linear-gradient(white 1px, transparent 1px),
    linear-gradient(90deg, white 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 80% 80% at 80% 20%, black, transparent 75%);
}
</style>
