<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { image } from '@/content/media'

/**
 * Silent, looping product demo that plays only while on screen.
 * Nothing downloads until it scrolls into view; reduced-motion visitors start it themselves.
 */
const props = withDefaults(defineProps<{ src: string; poster: string; label: string; fit?: 'cover' | 'contain' }>(), { fit: 'cover' })

const VISIBLE_RATIO = 0.4

const { t } = useI18n()
const video = ref<HTMLVideoElement | null>(null)
const root = ref<HTMLElement | null>(null)
const playing = ref(false)
const userPaused = ref(false)
const loaded = ref(false)
const reduced = ref(false)
const failed = ref(false)
/** Poster loads only once the tile is near the viewport. */
const near = ref(false)
const posterSrc = computed(() => (near.value ? image(props.poster).src : undefined))
let observer: IntersectionObserver | undefined
let nearObserver: IntersectionObserver | undefined

async function play(): Promise<void> {
  const el = video.value
  if (!el) return
  if (!loaded.value) {
    el.src = props.src
    loaded.value = true
  }
  try {
    await el.play()
  } catch {
    // Autoplay refused or interrupted by pause(); the play/pause events keep the state right.
  }
}

function pause(): void {
  video.value?.pause()
}

function toggle(): void {
  if (playing.value) {
    userPaused.value = true
    pause()
  } else {
    userPaused.value = false
    void play()
  }
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!('IntersectionObserver' in window) || !root.value) {
    near.value = true
    return
  }
  nearObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      near.value = true
      nearObserver?.disconnect()
    },
    { rootMargin: '600px 0px' }
  )
  nearObserver.observe(root.value)
  if (reduced.value) return
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= VISIBLE_RATIO && !userPaused.value) void play()
      else if (entry.intersectionRatio < VISIBLE_RATIO && playing.value) pause()
    },
    { threshold: [0, VISIBLE_RATIO] }
  )
  observer.observe(root.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  nearObserver?.disconnect()
})
</script>

<template>
  <div ref="root" class="absolute inset-0 bg-night">
    <video
      ref="video"
      class="h-full w-full"
      :class="fit === 'contain' ? 'object-contain' : 'object-cover object-top'"
      :poster="posterSrc"
      muted
      loop
      playsinline
      preload="none"
      :aria-label="label"
      @play="playing = true"
      @pause="playing = false"
      @error="failed = true"
    ></video>

    <span v-if="!failed" class="data pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-night/85 px-2.5 py-1 text-night-ink">
      <span class="h-1.5 w-1.5 rounded-full" :class="playing ? 'bg-danger' : 'bg-night-ink/60'" aria-hidden="true"></span>{{ t('demo.live') }}
    </span>

    <button
      v-if="!failed"
      type="button"
      class="absolute bottom-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-night/85 text-night-ink transition-colors duration-200 hover:bg-lemon hover:text-on-lemon"
      :aria-label="playing ? t('demo.pause') : t('demo.play')"
      :aria-pressed="playing"
      @click.prevent.stop="toggle"
    >
      <svg v-if="playing" viewBox="0 0 16 16" class="h-4 w-4" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="1" /><rect x="9.5" y="3" width="3" height="10" rx="1" /></svg>
      <svg v-else viewBox="0 0 16 16" class="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M4.5 2.8v10.4L13 8Z" /></svg>
    </button>
  </div>
</template>
