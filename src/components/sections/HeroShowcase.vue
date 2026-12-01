<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import type { Project } from '@/content/types'
import { image } from '@/content/media'
import MediaImage from '@/components/ui/MediaImage.vue'
import PoseOverlay from './PoseOverlay.vue'

/**
 * Portrait on cobalt with a pose-tracking overlay, then a browser window that cycles
 * through live products and a production board, layered over the lower edge of the photo.
 */
const props = defineProps<{ projects: Project[] }>()

const ROTATE_MS = 4200
/** Window viewport ratio. Wider shots are letterboxed so their sides never get cut; taller ones crop from the bottom. */
const FRAME_RATIO = 2
const FIT_TOLERANCE = 0.05

function fitClass(p: Project): string {
  if (!p.cover) return ''
  const { width, height } = image(p.cover.key)
  return width / height > FRAME_RATIO + FIT_TOLERANCE ? 'object-contain object-center' : 'object-cover object-top'
}

const { t } = useI18n()
const content = useContent()
const active = ref(0)
const paused = ref(false)
/** Set when the visitor pauses the rotation or picks a row; rotation stays off until they resume. */
const stopped = ref(false)
const reduced = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const current = computed(() => props.projects[active.value] ?? props.projects[0])

function stop(): void {
  clearInterval(timer)
  timer = undefined
}

function start(): void {
  stop()
  if (reduced.value || props.projects.length < 2) return
  timer = setInterval(() => {
    if (document.visibilityState === 'visible')
      active.value = (active.value + 1) % props.projects.length
  }, ROTATE_MS)
}

const running = computed(
  () => !reduced.value && !paused.value && !stopped.value && props.projects.length > 1
)

function select(i: number): void {
  active.value = i
  stopped.value = true
}

function toggleRotation(): void {
  stopped.value = !stopped.value
}

watch(running, (on) => (on ? start() : stop()))

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  start()
})
onBeforeUnmount(stop)
watch(
  () => props.projects.map((p) => p.slug).join(),
  () => {
    active.value = 0
    if (running.value) start()
  }
)
</script>

<template>
  <div
    class="relative"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <figure class="portrait group/portrait relative overflow-hidden rounded-[1.75rem] bg-brand">
      <MediaImage
        image-key="portrait-cobalt"
        :alt="content.about.portraitAlt"
        eager
        sizes="(min-width: 1024px) 700px, 100vw"
        img-class="block aspect-[4/3] w-full object-cover object-[50%_18%]"
      />
      <PoseOverlay />
      <figcaption class="shadow-soft absolute left-4 top-4 rounded-xl bg-surface/95 px-3.5 py-2">
        <span class="block text-[0.9375rem] font-bold leading-tight text-ink">{{
          content.about.name
        }}</span>
        <span class="data block leading-tight text-muted">{{
          content.about.role.split(' · ')[1] ?? content.about.role
        }}</span>
      </figcaption>
    </figure>

    <!-- Window and board ride over the lower edge of the photo, below the face -->
    <div
      class="relative z-10 -mt-14 grid items-start gap-3 px-3 sm:-mt-20 sm:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] sm:gap-4 sm:px-5"
    >
      <RouterLink
        v-if="current"
        :to="`/work/${current.slug}`"
        class="float-frame shadow-lift group relative hidden flex-col overflow-hidden rounded-xl2 border border-line bg-surface sm:flex"
        :aria-label="`${current.title}: ${t('work.readCase')}`"
      >
        <div
          class="relative flex items-center gap-3 border-b border-line bg-surface-2/80 px-3 py-2.5"
        >
          <span aria-hidden="true" class="flex gap-1.5"
            ><span class="h-2.5 w-2.5 rounded-full bg-line"></span
            ><span class="h-2.5 w-2.5 rounded-full bg-line"></span
          ></span>
          <span
            class="data flex min-w-0 items-center gap-1.5 truncate rounded-md bg-surface px-2.5 py-1 text-muted"
          >
            <svg
              viewBox="0 0 12 12"
              aria-hidden="true"
              class="h-3 w-3 shrink-0 fill-none stroke-current"
              stroke-width="1.4"
            >
              <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
              <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
            </svg>
            <Transition name="label" mode="out-in"
              ><span :key="current.slug" class="truncate">{{
                current.frameLabel
              }}</span></Transition
            >
          </span>
          <span
            v-if="running"
            :key="`p-${active}`"
            class="progress absolute bottom-0 left-0 h-[2px] bg-brand"
            :style="{ animationDuration: `${ROTATE_MS}ms` }"
            aria-hidden="true"
          ></span>
        </div>
        <div class="relative aspect-[2/1] overflow-hidden bg-night">
          <template v-for="(p, i) in projects" :key="p.slug">
            <MediaImage
              v-if="p.cover"
              :image-key="p.cover.key"
              :alt="i === active ? p.cover.alt : ''"
              :eager="i === 0"
              sizes="(min-width: 1024px) 460px, 80vw"
              :img-class="`absolute inset-0 h-full w-full ${fitClass(p)} transition-opacity duration-700 ease-out ${i === active ? 'opacity-100' : 'opacity-0'}`"
            />
          </template>
          <!-- A capture sweep each time the window changes product -->
          <span
            v-if="!reduced"
            :key="`s-${active}`"
            class="capture pointer-events-none absolute inset-0"
            aria-hidden="true"
          ></span>
        </div>
      </RouterLink>

      <!-- Production board -->
      <div
        class="board on-night-surface shadow-lift relative flex flex-col rounded-2xl bg-night p-4 text-night-ink sm:mt-8"
      >
        <div class="mb-3 flex items-center justify-between gap-2">
          <p
            class="data flex min-w-0 items-center gap-2 truncate uppercase text-night-ink/70"
          >
            <span class="status-dot" aria-hidden="true"></span>{{ t('hero.board') }}
          </p>
          <button
            v-if="!reduced && projects.length > 1"
            type="button"
            class="grid h-7 w-7 shrink-0 place-items-center rounded-full text-night-ink/70 transition-colors hover:bg-white/10 hover:text-night-ink"
            :aria-label="stopped ? t('hero.resume') : t('hero.pause')"
            :aria-pressed="stopped"
            @click="toggleRotation"
          >
            <svg
              v-if="stopped"
              viewBox="0 0 16 16"
              class="h-3.5 w-3.5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4.5 2.8v10.4L13 8Z" />
            </svg>
            <svg
              v-else
              viewBox="0 0 16 16"
              class="h-3.5 w-3.5"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="3.5" y="3" width="3" height="10" rx="1" />
              <rect x="9.5" y="3" width="3" height="10" rx="1" />
            </svg>
          </button>
        </div>
        <ul class="grid grid-cols-[minmax(0,1fr)] gap-1">
          <li v-for="(p, i) in projects" :key="p.slug">
            <button
              type="button"
              class="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors duration-300"
              :class="i === active ? 'bg-white/10' : 'hover:bg-white/5'"
              :aria-pressed="i === active"
              @click="select(i)"
            >
              <span class="live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-ok" aria-hidden="true"></span>
              <span class="sr-only">{{ t('hero.show') }}: </span>
              <span
                class="data min-w-0 truncate"
                :class="i === active ? 'text-night-ink' : 'text-night-ink/65'"
                :title="p.frameLabel ?? p.title"
                >{{ p.frameLabel ?? p.title }}</span
              >
            </button>
          </li>
        </ul>
        <Transition name="label" mode="out-in">
          <p
            v-if="current?.metric"
            :key="current.slug"
            class="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-t border-white/10 px-2.5 pt-3"
          >
            <span class="display shrink-0 text-[1.75rem] leading-none text-lemon">{{
              current.metric.value
            }}</span>
            <span class="text-[0.8125rem] leading-snug text-night-ink/80">{{
              current.metric.label
            }}</span>
          </p>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.float-frame {
  animation: float-in 900ms var(--ease-out) 280ms both;
}

.board {
  animation: float-in 900ms var(--ease-out) 480ms both;
}

.progress {
  width: 100%;
  transform-origin: left;
  animation-name: grow-x;
  animation-timing-function: linear;
  animation-fill-mode: both;
}

/* A thin band of light crosses the screenshot, like a frame being captured. */
.capture {
  background: linear-gradient(
    180deg,
    transparent 0%,
    oklch(var(--c-brand) / 0) 70%,
    oklch(var(--c-brand) / 0.28) 96%,
    oklch(var(--c-lemon) / 0.9) 100%
  );
  transform: translate3d(0, -100%, 0);
  animation: capture 900ms var(--ease-out) both;
}

@keyframes capture {
  to {
    transform: translate3d(0, 100%, 0);
  }
}

.label-enter-active,
.label-leave-active {
  transition:
    opacity 220ms var(--ease-out),
    transform 220ms var(--ease-out);
}

.label-enter-from {
  opacity: 0;
  transform: translate3d(0, 4px, 0);
}

.label-leave-to {
  opacity: 0;
  transform: translate3d(0, -4px, 0);
}
</style>
