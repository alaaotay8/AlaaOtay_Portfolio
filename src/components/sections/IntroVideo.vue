<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useContent } from '@/content'
import { INTRO_MEDIA } from '@/content/introMedia'
import SectionHeader from '@/components/ui/SectionHeader.vue'

/**
 * The narrated intro film. Phones get the 9:16 cut, wider screens the 16:9 cut.
 * One second after the film is half in view it starts playing muted (the captions are burned
 * in, so it reads without sound); "Tap for sound" restarts it from the top with sound.
 * Nothing downloads before that (preload="none"). No autoplay for reduced motion or data saver.
 */
const PORTRAIT_QUERY = '(max-width: 639px)'
const AUTOPLAY_DELAY_MS = 1000
const IN_VIEW_RATIO = 0.5

type Mode = 'idle' | 'preview' | 'watching'

const content = useContent()
const copy = computed(() => content.value.intro)

const portrait = ref(false)
const mode = ref<Mode>('idle')
const player = ref<HTMLVideoElement | null>(null)
const frame = ref<HTMLElement | null>(null)
let query: MediaQueryList | undefined
let observer: IntersectionObserver | undefined
let timer: ReturnType<typeof setTimeout> | undefined

const cut = computed(() => (portrait.value ? INTRO_MEDIA.portrait : INTRO_MEDIA.landscape))
const playLabel = computed(() => copy.value.play.replace('{length}', cut.value.length))

/** Follow the viewport until playback starts; after that the cut stays put. */
function syncOrientation(): void {
  if (mode.value === 'idle' && query) portrait.value = query.matches
}

function autoplayAllowed(): boolean {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
  return !saveData && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Muted preview. If the browser refuses (low-power mode and similar), the play button stays. */
async function startPreview(): Promise<void> {
  const el = player.value
  if (!el || mode.value !== 'idle') return
  el.muted = true
  mode.value = 'preview'
  try {
    await el.play()
  } catch {
    mode.value = 'idle'
  }
}

/** The visitor asked for the film: play it from the top, with sound and controls. */
async function watch(): Promise<void> {
  const el = player.value
  if (!el) return
  mode.value = 'watching'
  el.muted = false
  el.currentTime = 0
  try {
    await el.play()
  } catch {
    // Playback refused: the native controls are visible now, so the visitor can start it.
  }
}

function onVisibility([entry]: IntersectionObserverEntry[]): void {
  const el = player.value
  clearTimeout(timer)
  if (!entry.isIntersecting) {
    if (mode.value === 'preview') el?.pause()
    return
  }
  if (mode.value === 'idle') timer = setTimeout(startPreview, AUTOPLAY_DELAY_MS)
  else if (mode.value === 'preview' && el?.paused && !el.ended) el.play().catch(() => (mode.value = 'idle'))
}

onMounted(() => {
  query = window.matchMedia(PORTRAIT_QUERY)
  syncOrientation()
  query.addEventListener('change', syncOrientation)
  if (frame.value && autoplayAllowed()) {
    observer = new IntersectionObserver(onVisibility, { threshold: IN_VIEW_RATIO })
    observer.observe(frame.value)
  }
})

onBeforeUnmount(() => {
  query?.removeEventListener('change', syncOrientation)
  observer?.disconnect()
  clearTimeout(timer)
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
          class="shadow-lift relative mx-auto overflow-hidden rounded-xl2 border border-line bg-surface"
          :class="portrait ? 'aspect-[9/16] max-w-[21rem]' : 'aspect-video'"
        >
          <video
            ref="player"
            :key="cut.src"
            class="h-full w-full bg-surface object-cover"
            :poster="cut.poster"
            :controls="mode === 'watching'"
            :width="cut.width"
            :height="cut.height"
            preload="none"
            playsinline
            :aria-label="playLabel"
          >
            <source :src="cut.src" type="video/mp4" />
          </video>

          <button
            v-if="mode === 'idle'"
            type="button"
            class="play-hit group absolute inset-0 grid place-items-center"
            :aria-label="playLabel"
            @click="watch"
          >
            <span class="play-pill shadow-lift flex items-center gap-3 rounded-full bg-brand py-3 pl-4 pr-5 text-on-brand">
              <svg viewBox="0 0 24 24" class="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
              <span class="text-[1rem] font-semibold">{{ copy.playShort }}</span>
              <span class="data text-[0.875rem] tabular-nums text-on-brand/80">{{ cut.length }}</span>
            </span>
          </button>

          <button
            v-else-if="mode === 'preview'"
            type="button"
            class="sound-hit absolute inset-0 flex items-start justify-end p-3 sm:p-4"
            :aria-label="playLabel"
            @click="watch"
          >
            <span class="play-pill shadow-lift flex items-center gap-2 rounded-full bg-brand py-2 pl-3 pr-4 text-[0.875rem] font-semibold text-on-brand">
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
              {{ copy.soundOn }}
            </span>
          </button>
        </figure>
        <p v-if="copy.languageNote" class="mt-3 text-center text-[0.8125rem] text-faint">{{ copy.languageNote }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.play-hit {
  background: linear-gradient(to top, oklch(var(--c-text) / 0.18), transparent 45%);
}

.play-pill {
  transition: transform 220ms var(--ease-out), background-color 220ms var(--ease-out);
}

.play-hit:hover .play-pill,
.sound-hit:hover .play-pill {
  transform: scale(1.05);
}

.play-hit:focus-visible,
.sound-hit:focus-visible {
  outline: none;
}

.play-hit:focus-visible .play-pill,
.sound-hit:focus-visible .play-pill {
  outline: 2px solid oklch(var(--c-brand));
  outline-offset: 3px;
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
  .play-pill,
  .chev {
    transition: none;
  }
}
</style>
