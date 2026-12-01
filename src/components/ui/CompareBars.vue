<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { MetricCompare } from '@/content/types'

/** Before/after as two horizontal bars on the same scale. The "after" bar grows in when revealed. */
const props = withDefaults(defineProps<{ compare: MetricCompare; onDark?: boolean }>(), { onDark: false })
const { t } = useI18n()
const afterPct = computed(() => Math.max(2, Math.round((props.compare.after / props.compare.before) * 100)))
</script>

<template>
  <div class="compare grid gap-1.5" v-reveal aria-hidden="true">
    <div class="grid grid-cols-[3.25rem_1fr] items-center gap-2">
      <span class="text-[0.75rem] font-medium" :class="onDark ? 'text-night-ink/70' : 'text-faint'">{{ t('compare.before') }}</span>
      <span class="h-2 rounded-full" :class="onDark ? 'bg-white/25' : 'bg-line'"></span>
    </div>
    <div class="grid grid-cols-[3.25rem_1fr] items-center gap-2">
      <span class="text-[0.75rem] font-semibold" :class="onDark ? 'text-night-ink' : 'text-ink'">{{ t('compare.after') }}</span>
      <span class="relative h-2">
        <span class="bar absolute inset-y-0 left-0 rounded-full" :class="onDark ? 'bg-lemon' : 'bg-brand'" :style="{ width: `${afterPct}%` }"></span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.bar {
  transform-origin: left;
}

:global(.reveal-ready) .compare .bar {
  transform: scaleX(0);
}

:global(.reveal-ready) .compare.is-revealed .bar {
  animation: grow-x 900ms var(--ease-out) 250ms forwards;
}
</style>
