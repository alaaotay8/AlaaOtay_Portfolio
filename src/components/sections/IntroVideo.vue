<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useContent } from '@/content'
import { INTRO_MEDIA } from '@/content/introMedia'
import SectionHeader from '@/components/ui/SectionHeader.vue'

/**
 * The narrated intro film. Phones get the 9:16 cut, wider screens the 16:9 cut.
 * Half a second after the film is half in view it starts, with sound. Browsers only allow sound
 * once the visitor has tapped or clicked on the page; before that it starts muted (the captions
 * are burned in) and "Tap for sound" brings the sound in from the top. That corner pill stays
 * while the film plays and toggles sound both ways.
 * Our own slim control bar replaces the browser's: it hides while the film plays and comes back
 * on mouse move, tap or keyboard focus. The film pauses when scrolled away and resumes on return.
 * Nothing downloads before that (preload="none"). No autoplay for reduced motion or data saver.
 */
const PORTRAIT_QUERY = '(max-width: 639px)'
const AUTOPLAY_DELAY_MS = 500
const IN_VIEW_RATIO = 0.5
const OUT_OF_VIEW_RATIO = 0.25
const CONTROLS_HIDE_MS = 2500

type Mode = 'idle' | 'playing'

const content = useContent()
const copy = computed(() => content.value.intro)

const portrait = ref(false)
const mode = ref<Mode>('idle')
const muted = ref(false)
const paused = ref(true)
const current = ref(0)
const duration = ref(0)
/** The browser refused sound, so the visitor has not heard the opening yet. */
const soundBlocked = ref(false)
const controlsShown = ref(true)
const player = ref<HTMLVideoElement | null>(null)
const frame = ref<HTMLElement | null>(null)
let query: MediaQueryList | undefined
let observer: IntersectionObserver | undefined
let autoplayTimer: ReturnType<typeof setTimeout> | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined
/** Autoplay happens once per visit; after the film ends it waits for the play button. */
let autoplayed = false
/** Paused by us because it scrolled away, not by the visitor. */
let pausedByScroll = false

const cut = computed(() => (portrait.value ? INTRO_MEDIA.portrait : INTRO_MEDIA.landscape))
const playLabel = computed(() => copy.value.play.replace('{length}', cut.value.length))
const barVisible = computed(() => paused.value || controlsShown.value)
const progress = computed(() => (duration.value ? (current.value / duration.value) * 100 : 0))

function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** Follow the viewport until playback starts; after that the cut stays put. */
function syncOrientation(): void {
  if (mode.value === 'idle' && query) portrait.value = query.matches
}

function autoplayAllowed(): boolean {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
  return !saveData && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function revealControls(): void {
  controlsShown.value = true
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => (controlsShown.value = false), CONTROLS_HIDE_MS)
}

/** Play with sound; if the browser blocks sound, play muted; if it blocks both, keep the play button. */
async function start(): Promise<void> {
  const el = player.value
  if (!el) return
  el.muted = false
  try {
    await el.play()
    soundBlocked.value = false
    mode.value = 'playing'
    revealControls()
    return
  } catch {
    // Sound is blocked until the visitor interacts with the page. Fall through to a muted start.
  }
  el.muted = true
  try {
    await el.play()
    soundBlocked.value = true
    mode.value = 'playing'
    revealControls()
  } catch {
    mode.value = 'idle'
  }
}

/** Resume after a pause; a refusal leaves the play control showing, so nothing else to do. */
function resume(el: HTMLVideoElement): void {
  el.play().catch(() => {
    paused.value = true
  })
}

function togglePlay(): void {
  const el = player.value
  if (!el) return
  pausedByScroll = false
  if (el.paused) resume(el)
  else el.pause()
}

/** The first unmute after a blocked start goes back to the top so the narration is heard whole. */
function toggleSound(): void {
  const el = player.value
  if (!el) return
  const unmuting = el.muted
  if (unmuting && soundBlocked.value) {
    soundBlocked.value = false
    el.currentTime = 0
  }
  el.muted = !unmuting
  if (unmuting && el.paused) resume(el)
}

function toggleFullscreen(): void {
  if (document.fullscreenElement) {
    void document.exitFullscreen()
    return
  }
  if (frame.value?.requestFullscreen) {
    frame.value.requestFullscreen().catch(() => {
      // Refused (iframe policy and similar): the film keeps playing inline.
    })
    return
  }
  // iPhone Safari only allows the video element itself to go full screen.
  ;(player.value as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.()
}

/** Click on the picture: on touch the first tap only brings the bar back; otherwise play or pause. */
function onSurfaceClick(): void {
  if (!barVisible.value) {
    revealControls()
    return
  }
  togglePlay()
  revealControls()
}

function onPointerMove(e: PointerEvent): void {
  if (mode.value === 'playing' && e.pointerType === 'mouse') revealControls()
}

function onSeek(e: Event): void {
  const el = player.value
  if (!el) return
  el.currentTime = Number((e.target as HTMLInputElement).value)
  revealControls()
}

function onTimeUpdate(): void {
  if (player.value) current.value = player.value.currentTime
}

function onMeta(): void {
  if (player.value && Number.isFinite(player.value.duration)) duration.value = player.value.duration
}

function onVolumeChange(): void {
  if (player.value) muted.value = player.value.muted
}

/** Back to the poster and the play button; autoplay does not repeat. */
function onEnded(): void {
  mode.value = 'idle'
  soundBlocked.value = false
  current.value = 0
  player.value?.load()
}

function onVisibility([entry]: IntersectionObserverEntry[]): void {
  const el = player.value
  clearTimeout(autoplayTimer)
  if (!el) return
  const ratio = entry.isIntersecting ? entry.intersectionRatio : 0

  if (ratio < OUT_OF_VIEW_RATIO) {
    if (mode.value === 'playing' && !el.paused) {
      pausedByScroll = true
      el.pause()
    }
    return
  }
  if (ratio < IN_VIEW_RATIO) return

  if (pausedByScroll) {
    pausedByScroll = false
    resume(el)
  } else if (mode.value === 'idle' && !autoplayed && autoplayAllowed()) {
    autoplayTimer = setTimeout(() => {
      autoplayed = true
      void start()
    }, AUTOPLAY_DELAY_MS)
  }
}

onMounted(() => {
  query = window.matchMedia(PORTRAIT_QUERY)
  syncOrientation()
  query.addEventListener('change', syncOrientation)
  if (frame.value) {
    observer = new IntersectionObserver(onVisibility, { threshold: [OUT_OF_VIEW_RATIO, IN_VIEW_RATIO] })
    observer.observe(frame.value)
  }
})

onBeforeUnmount(() => {
  query?.removeEventListener('change', syncOrientation)
  observer?.disconnect()
  clearTimeout(autoplayTimer)
  clearTimeout(hideTimer)
})
</script>

<template>
  <section id="intro" class="container-x pt-section" aria-labelledby="intro-title">
    <div class="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div class="lg:col-span-5">
        <SectionHeader id="intro-title" compact :eyebrow="copy.eyebrow" :title="copy.title" :intro="copy.lede" />

        <details class="transcript mt-7 border-t border-line pt-4" v-reveal="160">
          <summary class="flex cursor-pointer list-none items-center gap-2 text-[0.9375rem] font-semibold text-brand">
            <svg viewBox="0 0 16 16" class="chev h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5l4.5 4.5L6 12.5" /></svg>
            {{ copy.transcriptLabel }}
          </summary>
          <ol class="mt-4 space-y-2.5 text-[0.9375rem] leading-relaxed text-muted">
            <li v-for="line in copy.transcript" :key="line">{{ line }}</li>
          </ol>
        </details>
      </div>

      <div class="lg:col-span-7" v-reveal="80">
        <figure
          ref="frame"
          class="film shadow-lift relative mx-auto overflow-hidden rounded-xl2 border border-line bg-surface"
          :class="[portrait ? 'aspect-[9/16] max-w-[21rem]' : 'aspect-video', mode === 'playing' && !barVisible && 'cursor-none']"
          @pointermove="onPointerMove"
        >
          <video
            ref="player"
            :key="cut.src"
            class="h-full w-full bg-surface object-cover"
            :poster="cut.poster"
            :width="cut.width"
            :height="cut.height"
            preload="none"
            playsinline
            :aria-label="playLabel"
            @click="onSurfaceClick"
            @play="paused = false"
            @pause="paused = true"
            @timeupdate="onTimeUpdate"
            @loadedmetadata="onMeta"
            @volumechange="onVolumeChange"
            @ended="onEnded"
          >
            <source :src="cut.src" type="video/mp4" />
          </video>

          <button
            v-if="mode === 'idle'"
            type="button"
            class="play-hit group absolute inset-0 grid place-items-center"
            :aria-label="playLabel"
            @click="start"
          >
            <span class="pill shadow-lift flex items-center gap-3 rounded-full bg-brand py-3 pl-4 pr-5 text-on-brand">
              <svg viewBox="0 0 24 24" class="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
              <span class="text-[1rem] font-semibold">{{ copy.playShort }}</span>
              <span class="data text-[0.875rem] tabular-nums text-on-brand/80">{{ cut.length }}</span>
            </span>
          </button>

          <template v-else>
            <button
              type="button"
              class="pill sound-pill shadow-lift absolute right-3 top-3 flex items-center gap-1.5 rounded-full py-1.5 pl-2.5 pr-3 text-[0.8125rem] font-semibold"
              :class="muted ? 'bg-brand text-on-brand' : 'is-chrome'"
              @click="toggleSound"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5z" />
                <template v-if="muted"><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></template>
                <template v-else><path d="m16 9 5 6" /><path d="m21 9-5 6" /></template>
              </svg>
              {{ muted ? copy.soundOn : copy.mute }}
            </button>

            <div class="bar absolute inset-x-2.5 bottom-2.5 flex h-9 items-center gap-0.5 rounded-full px-1 sm:inset-x-3 sm:bottom-3" :class="barVisible && 'is-shown'" @focusin="revealControls">
              <button type="button" class="ctl" :aria-label="paused ? copy.playShort : copy.pause" @click="togglePlay">
                <svg v-if="paused" viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
                <svg v-else viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              </button>
              <span class="data time shrink-0 px-1.5 text-[0.6875rem] tabular-nums">{{ clock(current) }} / {{ clock(duration) || cut.length }}</span>
              <input
                type="range"
                class="seek mx-1.5 min-w-0 flex-1"
                min="0"
                :max="duration || 0"
                step="0.1"
                :value="current"
                :aria-label="copy.seek"
                :aria-valuetext="`${clock(current)} / ${clock(duration)}`"
                :style="{ '--fill': `${progress}%` }"
                @input="onSeek"
              />
              <button type="button" class="ctl" :aria-label="copy.fullscreen" @click="toggleFullscreen">
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" /></svg>
              </button>
            </div>
          </template>
        </figure>
        <p v-if="copy.languageNote" class="mt-3 text-center text-[0.8125rem] text-faint">{{ copy.languageNote }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The film's own frames are light in both themes, so its chrome is one fixed dark tint. */
.film {
  --chrome-bg: oklch(0.17 0.03 266 / 0.82);
  --chrome-fg: oklch(0.97 0.006 266);
  --chrome-track: oklch(0.97 0.006 266 / 0.25);
  --chrome-accent: oklch(0.72 0.15 266);
}

.film:fullscreen {
  border-radius: 0;
  border: 0;
  background: oklch(0.13 0.02 266);
}

.film:fullscreen video {
  object-fit: contain;
  background: transparent;
}

.play-hit {
  background: linear-gradient(to top, oklch(var(--c-text) / 0.18), transparent 45%);
}

.pill {
  transition: transform 220ms var(--ease-out);
}

.play-hit:hover .pill,
.sound-pill:hover {
  transform: scale(1.04);
}

.play-hit:focus-visible,
.sound-pill:focus-visible {
  outline: none;
}

.play-hit:focus-visible .pill,
.sound-pill:focus-visible {
  outline: 2px solid oklch(var(--c-brand));
  outline-offset: 3px;
}

.is-chrome {
  background: var(--chrome-bg);
  color: var(--chrome-fg);
  backdrop-filter: blur(8px);
}

.bar {
  background: var(--chrome-bg);
  color: var(--chrome-fg);
  backdrop-filter: blur(8px);
  opacity: 0;
  transform: translateY(6px);
  pointer-events: none;
  transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out);
}

.bar.is-shown,
.bar:focus-within {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

.ctl {
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  flex-shrink: 0;
  border-radius: 9999px;
  transition: background-color 160ms var(--ease-out);
}

.ctl:hover {
  background: oklch(0.97 0.006 266 / 0.14);
}

.ctl:focus-visible,
.seek:focus-visible {
  outline: 2px solid var(--chrome-accent);
  outline-offset: 1px;
}

.time {
  opacity: 0.85;
}

.seek {
  appearance: none;
  height: 1rem;
  background: transparent;
  cursor: pointer;
}

.seek::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 9999px;
  background: linear-gradient(to right, var(--chrome-accent) var(--fill), var(--chrome-track) var(--fill));
}

.seek::-moz-range-track {
  height: 3px;
  border-radius: 9999px;
  background: linear-gradient(to right, var(--chrome-accent) var(--fill), var(--chrome-track) var(--fill));
}

.seek::-webkit-slider-thumb {
  appearance: none;
  width: 10px;
  height: 10px;
  margin-top: -3.5px;
  border-radius: 9999px;
  background: var(--chrome-fg);
  border: 0;
}

.seek::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background: var(--chrome-fg);
  border: 0;
}

.transcript summary::-webkit-details-marker {
  display: none;
}

.chev {
  transition: transform 200ms var(--ease-out);
}

.transcript[open] .chev {
  transform: rotate(90deg);
}

@media (prefers-reduced-motion: reduce) {
  .pill,
  .chev,
  .bar {
    transition: none;
  }
}
</style>
