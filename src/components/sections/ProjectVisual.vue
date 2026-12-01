<script setup lang="ts">
import type { Project } from '@/content/types'
import DeviceFrame from '@/components/ui/DeviceFrame.vue'
import DemoVideo from '@/components/ui/DemoVideo.vue'

/** The framed visual for a project tile: browser, phone or a terminal session. */
withDefaults(defineProps<{ project: Project; sizes?: string; aspect?: string }>(), {
  sizes: '(min-width: 1024px) 640px, 100vw',
  aspect: '16 / 10'
})

</script>

<template>
  <DeviceFrame v-if="project.demo" kind="browser" :label="project.frameLabel" :aspect="aspect">
    <DemoVideo :src="project.demo.src" :poster="project.demo.poster" :fit="project.demo.fit" :label="project.cover?.alt ?? project.title" />
  </DeviceFrame>
  <DeviceFrame
    v-else-if="project.visual === 'terminal' && project.terminal"
    kind="terminal"
    :label="project.frameLabel"
    :aspect="aspect"
    role="img"
    :aria-label="project.cover?.alt ?? project.title"
  >
    <ul v-reveal class="term grid gap-1.5 font-mono text-[0.78rem] leading-relaxed [font-variation-settings:'wdth'_87.5] sm:text-[0.84rem]" aria-hidden="true">
      <li v-for="(l, i) in project.terminal" :key="i" :style="{ '--i': i }" :class="l.kind === 'cmd' && i > 0 && 'mt-2'">
        <template v-if="l.kind === 'cmd'"
          ><span class="text-lemon">$</span> {{ l.text }}<span v-if="i === project.terminal.length - 1" class="caret ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-night-ink/80"></span
        ></template>

        <template v-else-if="l.kind === 'ok'"><span class="text-ok">✓</span> <span class="text-night-ink/80">{{ l.text }}</span></template>
        <template v-else><span class="text-night-ink/70">{{ l.text }}</span></template>
      </li>
    </ul>
  </DeviceFrame>
  <DeviceFrame
    v-else-if="project.cover"
    :kind="project.visual ?? 'browser'"
    :label="project.frameLabel"
    :image-key="project.cover.key"
    :alt="project.cover.alt"
    :sizes="sizes"
    :aspect="aspect"
  />
</template>

<style scoped>
/* Lines print one after another once the terminal scrolls into view. */
:global(.reveal-ready) .term li {
  opacity: 0;
}

:global(.reveal-ready) .term.is-revealed li {
  animation: rise 360ms var(--ease-out) both;
  animation-delay: calc(var(--i) * 260ms + 200ms);
}

.caret {
  animation: blink 1.1s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
