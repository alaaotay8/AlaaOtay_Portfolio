<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import type { Project } from '@/content/types'
import MediaImage from '@/components/ui/MediaImage.vue'

/**
 * Portrait on cobalt, a browser window that cycles through live products,
 * and a production board whose active row follows the window.
 */
const props = defineProps<{ projects: Project[] }>()

const ROTATE_MS = 4200

const { t } = useI18n()
const content = useContent()
const active = ref(0)
const paused = ref(false)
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
    if (!paused.value && document.visibilityState === 'visible') active.value = (active.value + 1) % props.projects.length
  }, ROTATE_MS)
}

function select(i: number): void {
  active.value = i
  start()
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  start()
})
onBeforeUnmount(stop)
watch(
  () => props.projects.map((p) => p.slug).join(),
  () => {
    active.value = 0
    start()
  }
)
</script>

<template>
  <div class="relative" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <figure class="relative overflow-hidden rounded-[1.75rem] bg-brand">
      <MediaImage
        image-key="portrait-cobalt"
        :alt="content.about.portraitAlt"
        eager
        sizes="(min-width: 1024px) 600px, 100vw"
        img-class="aspect-square w-full object-cover object-[50%_14%] sm:aspect-[4/3] lg:aspect-[6/5.4] lg:-translate-x-[7%] lg:scale-[1.14]"
      />
      <figcaption class="absolute left-4 top-4 rounded-xl bg-surface/95 px-3.5 py-2 shadow-soft">
        <span class="block text-[0.9375rem] font-bold leading-tight text-ink">{{ content.about.name }}</span>
        <span class="data block leading-tight text-muted">{{ content.about.role.split(' · ')[1] ?? content.about.role }}</span>
      </figcaption>
    </figure>

    <!-- Product window: cycles through the projects on the board -->
    <RouterLink
      v-if="current"
      :to="`/work/${current.slug}`"
      class="float-frame group relative z-10 -mt-28 ml-6 mr-20 hidden overflow-hidden rounded-xl2 border border-line bg-surface shadow-lift sm:block lg:absolute lg:-bottom-10 lg:-left-10 lg:m-0 lg:w-[68%]"
      :aria-label="`${current.title}: ${t('work.readCase')}`"
    >
      <div class="relative flex items-center gap-3 border-b border-line bg-surface-2/80 px-3 py-2.5">
        <span aria-hidden="true" class="flex gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-line"></span><span class="h-2.5 w-2.5 rounded-full bg-line"></span></span>
        <span class="data flex min-w-0 items-center gap-1.5 truncate rounded-md bg-surface px-2.5 py-1 text-muted">
          <svg viewBox="0 0 12 12" aria-hidden="true" class="h-3 w-3 shrink-0 fill-none stroke-current" stroke-width="1.4"><rect x="2.5" y="5.5" width="7" height="5" rx="1" /><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" /></svg>
          <Transition name="label" mode="out-in"><span :key="current.slug" class="truncate">{{ current.frameLabel }}</span></Transition>
        </span>
        <span v-if="!reduced && projects.length > 1" :key="`p-${active}`" class="progress absolute bottom-0 left-0 h-[2px] bg-brand" :class="paused && 'is-paused'" :style="{ animationDuration: `${ROTATE_MS}ms` }" aria-hidden="true"></span>
      </div>
      <div class="relative aspect-[16/10] bg-night">
        <template v-for="(p, i) in projects" :key="p.slug">
          <MediaImage
            v-if="p.cover"
            :image-key="p.cover.key"
            :alt="i === active ? p.cover.alt : ''"
            :eager="i === 0"
            sizes="(min-width: 1024px) 420px, 80vw"
            img-class="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-out"
            :class="i === active ? 'opacity-100' : 'opacity-0'"
          />
        </template>
      </div>
    </RouterLink>

    <!-- Production board -->
    <div class="board on-night-surface relative z-20 mx-4 -mt-10 rounded-2xl bg-night p-4 text-night-ink shadow-lift sm:absolute sm:right-[-0.75rem] sm:top-[22%] sm:m-0 sm:w-64 lg:-right-6">
      <p class="data mb-3 flex items-center gap-2 uppercase tracking-[0.06em] text-night-ink/70">
        <span class="status-dot" aria-hidden="true"></span>{{ t('hero.board') }}
      </p>
      <ul class="grid gap-1">
        <li v-for="(p, i) in projects" :key="p.slug">
          <button
            type="button"
            class="flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-300"
            :class="i === active ? 'bg-white/10' : 'hover:bg-white/5'"
            :aria-pressed="i === active"
            :aria-label="`${t('hero.show')}: ${p.title}`"
            @click="select(i)"
          >
            <span class="data truncate" :class="i === active ? 'text-night-ink' : 'text-night-ink/65'">{{ p.frameLabel ?? p.title }}</span>
            <span class="shrink-0 text-[0.9375rem] font-bold tabular-nums transition-colors duration-300" :class="i === active ? 'text-lemon' : 'text-night-ink/80'">{{ p.metric?.value }}</span>
          </button>
        </li>
      </ul>
      <Transition name="label" mode="out-in">
        <p v-if="current?.metric" :key="current.slug" class="mt-2 border-t border-white/10 px-2.5 pt-3 text-[0.8125rem] leading-snug text-night-ink/75">{{ current.metric.label }}</p>
      </Transition>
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

.progress.is-paused {
  animation-play-state: paused;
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
