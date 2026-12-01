<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    intro?: string
    id?: string
    /** 'split' puts the intro beside the title on wide screens. */
    layout?: 'stack' | 'split'
    /** Smaller title for headers that sit in a narrow column. */
    compact?: boolean
  }>(),
  { intro: '', id: undefined, layout: 'stack', compact: false }
)
</script>

<template>
  <header :class="layout === 'split' ? 'grid gap-6 lg:grid-cols-12 lg:items-end' : 'max-w-3xl'">
    <div :class="layout === 'split' ? 'lg:col-span-7' : ''">
      <p class="eyebrow" v-reveal>{{ eyebrow }}</p>
      <h2 :id="id" class="display mt-3 text-ink" :class="compact ? 'text-step-2 lg:text-[2.5rem]' : 'text-step-3'" v-reveal="60">{{ title }}</h2>
    </div>
    <p
      v-if="intro"
      class="max-w-[56ch] leading-snug text-muted"
      :class="[compact ? 'text-step-0' : 'text-step-1', layout === 'split' ? 'lg:col-span-5 lg:pb-2' : 'mt-5']"
      v-reveal="120"
    >
      {{ intro }}
    </p>
  </header>
</template>
