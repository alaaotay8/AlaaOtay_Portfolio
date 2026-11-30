<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Diagram, DiagramNode } from '@/content/types'

const props = defineProps<{ diagram: Diagram }>()

const NODE_W = 184
const NODE_H = 66
const PAD = 24

const reduced = ref(true)
onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

const byId = computed(() => new Map(props.diagram.nodes.map((n) => [n.id, n])))

function edgePath(a: DiagramNode, b: DiagramNode): string {
  const dx = b.x - a.x
  const dy = b.y - a.y
  if (Math.abs(dy) < 12) {
    const dir = Math.sign(dx) || 1
    const x1 = a.x + (dir * NODE_W) / 2
    const x2 = b.x - (dir * NODE_W) / 2
    return `M ${x1} ${a.y} L ${x2} ${b.y}`
  }
  const dir = Math.sign(dy)
  const y1 = a.y + (dir * NODE_H) / 2
  const y2 = b.y - (dir * NODE_H) / 2
  const mid = (y1 + y2) / 2
  return `M ${a.x} ${y1} C ${a.x} ${mid}, ${b.x} ${mid}, ${b.x} ${y2}`
}

const edges = computed(() =>
  props.diagram.edges.flatMap((e, i) => {
    const a = byId.value.get(e.from)
    const b = byId.value.get(e.to)
    if (!a || !b) return []
    return [{ key: `${e.from}-${e.to}`, d: edgePath(a, b), label: e.label, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, i }]
  })
)

const viewBox = computed(() => `${-PAD} ${-PAD} ${props.diagram.width + PAD * 2} ${props.diagram.height + PAD * 2}`)

function toneStroke(n: DiagramNode): string {
  if (n.tone === 'ember') return 'stroke-ember'
  if (n.tone === 'signal') return 'stroke-signal'
  return 'stroke-line'
}
</script>

<template>
  <figure class="diagram" v-reveal>
    <div class="overflow-x-auto overscroll-x-contain rounded-xl border rule bg-surface/60 [scrollbar-width:thin]">
      <svg
        :viewBox="viewBox"
        class="min-w-[760px] w-full h-auto"
        role="img"
        :aria-label="`${diagram.title}. ${diagram.caption}`"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L8,4 L0,8 z" class="fill-faint" />
          </marker>
        </defs>

        <g fill="none" stroke-width="1.5" class="stroke-faint">
          <path
            v-for="e in edges"
            :key="e.key"
            :d="e.d"
            pathLength="1"
            class="arch-edge"
            :style="{ '--i': e.i }"
            marker-end="url(#arrow)"
          />
        </g>

        <g v-if="!reduced">
          <circle v-for="e in edges" :key="`p-${e.key}`" r="3.5" class="fill-ember packet">
            <animateMotion :path="e.d" dur="2.6s" :begin="`${e.i * 0.35}s`" repeatCount="indefinite" />
          </circle>
        </g>

        <g v-for="e in edges.filter((x) => x.label)" :key="`l-${e.key}`">
          <text :x="e.mid.x" :y="e.mid.y - 8" text-anchor="middle" class="fill-muted font-mono text-[12px]">{{ e.label }}</text>
        </g>

        <g v-for="(n, i) in diagram.nodes" :key="n.id" class="arch-node" :style="{ '--i': i }">
          <rect
            :x="n.x - NODE_W / 2"
            :y="n.y - NODE_H / 2"
            :width="NODE_W"
            :height="NODE_H"
            rx="10"
            class="fill-bg"
            :class="toneStroke(n)"
            stroke-width="1.5"
          />
          <text :x="n.x" :y="n.sub ? n.y - 4 : n.y + 6" text-anchor="middle" class="fill-ink font-sans text-[16px] font-semibold">
            {{ n.label }}
          </text>
          <text v-if="n.sub" :x="n.x" :y="n.y + 17" text-anchor="middle" class="fill-muted font-mono text-[11.5px]">
            {{ n.sub }}
          </text>
        </g>
      </svg>
    </div>
    <figcaption class="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted">
      <span><span class="label mr-2 text-ink">{{ diagram.title }}</span>{{ diagram.caption }}</span>
      <span class="label md:hidden" aria-hidden="true">⇠ ⇢</span>
    </figcaption>
  </figure>
</template>

<style>
/* Global (not scoped): reveal state lives on the <figure> via v-reveal. */
.arch-edge {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.arch-node {
  opacity: 0;
}

.is-revealed .arch-edge {
  animation: draw 900ms var(--ease-out) forwards;
  animation-delay: calc(var(--i) * 110ms + 200ms);
}

.is-revealed .arch-node {
  animation: arch-node-in 500ms var(--ease-out) forwards;
  animation-delay: calc(var(--i) * 70ms);
}

html:not(.reveal-ready) .arch-edge {
  stroke-dashoffset: 0;
  animation: none;
}

html:not(.reveal-ready) .arch-node {
  opacity: 1;
  animation: none;
}

@keyframes arch-node-in {
  to {
    opacity: 1;
  }
}
</style>
