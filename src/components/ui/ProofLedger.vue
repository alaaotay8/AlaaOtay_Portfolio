<script setup lang="ts">
import type { Metric } from '@/content/types'
import CountUp from './CountUp.vue'

/** Logbook-style ledger: value, what it measures, and the baseline or source. */
withDefaults(defineProps<{ items: Metric[]; dense?: boolean }>(), { dense: false })
</script>

<template>
  <ol class="border-t rule">
    <li
      v-for="(m, i) in items"
      :key="m.label"
      v-reveal="i * 70"
      class="grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-b rule sm:grid-cols-[3rem_minmax(7rem,11rem)_1fr_auto]"
      :class="dense ? 'py-3' : 'py-4 sm:py-5'"
    >
      <span class="label hidden sm:block">{{ String(i + 1).padStart(2, '0') }}</span>
      <span
        class="font-display leading-none"
        :class="[
          dense ? 'text-[1.75rem]' : 'text-[2.25rem] sm:text-[2.75rem]',
          m.tone === 'signal' ? 'text-signal' : m.tone === 'ember' ? 'text-ember' : 'text-ink'
        ]"
      >
        <CountUp :value="m.value" />
      </span>
      <span class="text-ink/90 leading-snug">{{ m.label }}</span>
      <span v-if="m.note" class="col-start-2 font-mono text-xs text-faint sm:col-start-auto sm:text-right">{{ m.note }}</span>
    </li>
  </ol>
</template>
