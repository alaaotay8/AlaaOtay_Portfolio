<script setup lang="ts">
import { computed } from 'vue'
import type { Metric } from '@/content/types'
import CountUp from './CountUp.vue'
import CompareBars from './CompareBars.vue'

/** Results as a ruled grid: number first, plain label, source, and a before/after bar where a baseline exists. */
const props = defineProps<{ items: Metric[] }>()

/** Below 10% the "after" bar becomes a sliver; the note already states the numbers. */
const MIN_BAR_RATIO = 0.1

/** Five results: two wide tiles on top, three below, so no cell is left empty. */
function spanFor(i: number): string {
  if (props.items.length !== 5) return ''
  return i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
}

const cols = computed(() => {
  const n = props.items.length
  if (n === 5) return 'grid-cols-2 lg:grid-cols-6'
  if (n === 4) return 'grid-cols-2 lg:grid-cols-4'
  if (n === 3) return 'sm:grid-cols-3'
  return 'sm:grid-cols-2 lg:grid-cols-3'
})
</script>

<template>
  <ul class="grid overflow-hidden rounded-xl2 border border-line bg-line [gap:1px]" :class="cols">
    <li v-for="(m, i) in items" :key="m.label" v-reveal="i * 60" class="flex flex-col gap-2 bg-surface p-5 sm:p-7" :class="spanFor(i)">
      <p class="display text-[2rem] leading-none text-brand sm:text-[2.6rem]">
        <CountUp :value="m.value" />
      </p>
      <p class="text-[0.9375rem] font-semibold leading-snug text-ink sm:text-base">{{ m.label }}</p>
      <p v-if="m.note" class="data text-muted">{{ m.note }}</p>
      <CompareBars v-if="m.compare && m.compare.after / m.compare.before >= MIN_BAR_RATIO" :compare="m.compare" class="mt-auto pt-3" />
    </li>
  </ul>
</template>
