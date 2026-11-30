<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import SectionHeader from '@/components/ui/SectionHeader.vue'

defineProps<{ index: string }>()

const { t } = useI18n()
const content = useContent()
</script>

<template>
  <section id="cycle" class="container-x pt-section" aria-labelledby="cycle-title">
    <SectionHeader id="cycle-title" :index="index" :label="t('section.cycle')" :title="t('cycle.title')" :intro="t('cycle.intro')" />

    <ol class="rail relative mt-16 md:ml-[25%]">
      <span class="rail-track" aria-hidden="true"><span class="rail-fill"></span></span>
      <li
        v-for="s in content.capabilities"
        :key="s.id"
        v-reveal
        class="relative grid gap-x-8 gap-y-3 border-b rule py-7 pl-10 last:border-b-0 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
      >
        <span class="node absolute left-0 top-[2.15rem] grid h-[15px] w-[15px] -translate-x-[7px] place-items-center rounded-full border border-line bg-bg" aria-hidden="true">
          <span class="h-[5px] w-[5px] rounded-full bg-ember"></span>
        </span>
        <div>
          <p class="label">{{ s.index }}</p>
          <h3 class="mt-1 text-[1.35rem] font-semibold tracking-[-0.01em] text-ink">{{ s.title }}</h3>
        </div>
        <div>
          <p class="max-w-[58ch] text-muted">{{ s.body }}</p>
          <ul class="mt-4 flex flex-wrap gap-1.5" :aria-label="s.title">
            <li v-for="tool in s.tools" :key="tool" class="chip">{{ tool }}</li>
          </ul>
          <RouterLink :to="s.proof.href" class="mt-4 inline-flex items-center gap-2 text-sm text-ink">
            <span class="label text-ember">{{ t('cycle.proof') }}</span>
            <span class="link-underline">{{ s.proof.label }}</span>
          </RouterLink>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.rail-track {
  position: absolute;
  left: 0;
  top: 2.6rem;
  bottom: 2.6rem;
  width: 1px;
  background: oklch(var(--c-line));
}

.rail-fill {
  position: absolute;
  inset: 0;
  background: oklch(var(--c-ember));
  transform-origin: top;
  transform: scaleY(1);
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .rail-fill {
      transform: scaleY(0);
      animation: fill-rail linear both;
      animation-timeline: view(block);
      animation-range: entry 20% cover 70%;
    }
  }
}

/* Without scroll-driven animation support the rail stays a quiet hairline. */
@supports not (animation-timeline: view()) {
  .rail-fill {
    opacity: 0.35;
  }
}
</style>
