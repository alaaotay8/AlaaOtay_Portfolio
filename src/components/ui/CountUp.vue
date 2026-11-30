<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { formatFigure, isAnimatable, parseFigure } from '@/lib/figure'

/** Counts the numeric part of a figure up from zero once it scrolls into view. Final text is always the exact source string. */
const props = defineProps<{ value: string }>()

const el = ref<HTMLElement | null>(null)
const display = ref(props.value)
let observer: IntersectionObserver | null = null
let frame = 0
const DURATION = 1100

function run(): void {
  const fig = parseFigure(props.value)
  if (!fig || !isAnimatable(props.value)) return
  const start = performance.now()
  const tick = (now: number): void => {
    const t = Math.min(1, (now - start) / DURATION)
    display.value = t < 1 ? formatFigure(fig.target * (1 - Math.pow(1 - t, 4)), fig) : props.value
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const fig = parseFigure(props.value)
  if (reduced || !fig || !isAnimatable(props.value) || typeof IntersectionObserver === 'undefined' || !el.value) return
  display.value = formatFigure(0, fig)
  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      observer?.disconnect()
      observer = null
      run()
    },
    { threshold: 0.4 }
  )
  observer.observe(el.value)
})

watch(
  () => props.value,
  (v) => {
    cancelAnimationFrame(frame)
    const fig = parseFigure(v)
    // Still waiting to scroll into view: keep the zero seed so the count-up does not flash.
    display.value = observer && fig && isAnimatable(v) ? formatFigure(0, fig) : v
  }
)

onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <span ref="el" class="tabular-nums"><span class="sr-only">{{ value }}</span><span aria-hidden="true">{{ display }}</span></span>
</template>
