<script setup lang="ts">
import type { ProjectVisual } from '@/content/types'
import MediaImage from './MediaImage.vue'

/** Frames a screenshot as a browser window or a phone so it reads as a real product, not a loose image. */
withDefaults(
  defineProps<{
    kind?: ProjectVisual
    label?: string
    imageKey?: string
    alt?: string
    sizes?: string
    eager?: boolean
    /** Fixed aspect for the viewport area (browser only); omit to show the full image. */
    aspect?: string
  }>(),
  { kind: 'browser', label: '', imageKey: '', alt: '', sizes: '100vw', eager: false, aspect: '' }
)
</script>

<template>
  <!-- Phone: centred on a soft brand panel -->
  <div v-if="kind === 'phone'" class="relative overflow-hidden rounded-xl2 bg-brand-soft" :style="{ aspectRatio: aspect || '4 / 5' }">
    <!-- Absolutely placed so the panel keeps the tile's aspect and the phone scales to fit it -->
    <div class="absolute bottom-[7%] left-1/2 top-[7%] -translate-x-1/2 rounded-[2rem] border-[5px] border-night bg-night shadow-lift" style="aspect-ratio: 9 / 18.5">
      <span aria-hidden="true" class="absolute left-1/2 top-1.5 z-10 h-[4%] w-[34%] -translate-x-1/2 rounded-full bg-night"></span>
      <MediaImage
        v-if="imageKey"
        :image-key="imageKey"
        :alt="alt"
        :sizes="sizes"
        :eager="eager"
        img-class="h-full w-full rounded-[1.6rem] object-cover object-top"
      />
    </div>
  </div>

  <!-- Terminal: dark window with code content in the slot -->
  <div v-else-if="kind === 'terminal'" class="overflow-hidden rounded-xl2 border border-night/20 bg-night text-night-ink shadow-soft" :style="aspect ? { aspectRatio: aspect } : undefined">
    <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-[0.8125rem] text-night-ink/70">
      <span aria-hidden="true" class="h-2.5 w-2.5 rounded-full bg-white/20"></span>
      <span aria-hidden="true" class="h-2.5 w-2.5 rounded-full bg-white/20"></span>
      <span class="ml-2">{{ label }}</span>
    </div>
    <div class="p-5 sm:p-6">
      <slot />
    </div>
  </div>

  <!-- Browser window -->
  <div v-else class="overflow-hidden rounded-xl2 border border-line bg-surface shadow-soft">
    <div class="flex items-center gap-3 border-b border-line bg-surface-2/70 px-3 py-2.5">
      <span aria-hidden="true" class="flex gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
        <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
      </span>
      <span v-if="label" class="flex min-w-0 items-center gap-1.5 truncate rounded-md bg-surface px-2.5 py-1 text-[0.75rem] font-medium text-muted">
        <svg viewBox="0 0 12 12" aria-hidden="true" class="h-3 w-3 shrink-0 fill-none stroke-current" stroke-width="1.4"><rect x="2.5" y="5.5" width="7" height="5" rx="1" /><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" /></svg>
        <span class="truncate">{{ label }}</span>
      </span>
    </div>
    <div class="relative bg-surface-2" :style="aspect ? { aspectRatio: aspect } : undefined">
      <MediaImage
        v-if="imageKey"
        :image-key="imageKey"
        :alt="alt"
        :sizes="sizes"
        :eager="eager"
        :img-class="aspect ? 'absolute inset-0 h-full w-full object-cover object-top' : 'w-full'"
      />
      <slot />
    </div>
  </div>
</template>
