<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { LINKS } from '@/content/links'
import type { YouTubeVideo } from '@/content/videos'
import MediaImage from './MediaImage.vue'

/**
 * A stage plus playlist of YouTube demos. Thumbnails are self-hosted;
 * the youtube-nocookie player is only created when the visitor presses play.
 */
const props = defineProps<{ videos: readonly YouTubeVideo[] }>()

const { t } = useI18n()
const active = ref(0)
const started = ref(false)
const current = computed(() => props.videos[active.value])
const embed = computed(() => `https://www.youtube-nocookie.com/embed/${current.value.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`)

function pick(i: number): void {
  active.value = i
  started.value = false
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-12 lg:gap-5">
    <!-- Stage -->
    <div class="relative self-start overflow-hidden rounded-xl2 border border-line bg-night shadow-soft lg:col-span-8">
      <div class="relative aspect-video">
        <iframe
          v-if="started"
          :key="current.id"
          :src="embed"
          :title="current.title"
          class="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
          loading="lazy"
        ></iframe>
        <button v-else type="button" class="group absolute inset-0 text-left" :aria-label="`${t('demo.watch')}: ${current.title}`" @click="started = true">
          <MediaImage :image-key="`yt-${current.id}`" alt="" sizes="(min-width: 1024px) 800px, 100vw" img-class="h-full w-full object-cover" />
          <span class="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" aria-hidden="true"></span>
          <span
            class="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-on-brand shadow-lift transition-transform duration-300 ease-out group-hover:scale-110"
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" class="ml-0.5 h-6 w-6" fill="currentColor"><path d="M4.5 2.8v10.4L13 8Z" /></svg>
          </span>
          <span class="absolute inset-x-5 bottom-4 hidden items-end justify-between gap-4 text-night-ink sm:flex">
            <span class="heading text-step-1" lang="en">{{ current.title }}</span>
            <span class="data shrink-0 rounded-full bg-night/80 px-2.5 py-1">{{ current.duration }}</span>
          </span>
        </button>
      </div>
    </div>

    <!-- Playlist -->
    <div class="flex flex-col gap-3 lg:col-span-4">
      <ol class="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        <li v-for="(v, i) in videos" :key="v.id">
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-[border-color,background-color] duration-200"
            :class="i === active ? 'border-brand/60 bg-brand-soft' : 'border-line bg-surface hover:border-ink/30'"
            :aria-pressed="i === active"
            @click="pick(i)"
          >
            <span class="relative w-28 shrink-0 overflow-hidden rounded-lg">
              <MediaImage :image-key="`yt-${v.id}`" alt="" sizes="112px" img-class="aspect-video w-full object-cover" />
              <span class="data absolute bottom-1 right-1 rounded bg-night/85 px-1 text-[0.6875rem] text-night-ink">{{ v.duration }}</span>
            </span>
            <span class="min-w-0">
              <span class="data block text-brand">{{ t(`demo.audience.${v.audience}`) }}</span>
              <span class="block text-[0.875rem] font-semibold leading-snug text-ink" lang="en">{{ v.title }}</span>
            </span>
          </button>
        </li>
      </ol>
      <a :href="LINKS.mitusYoutube" target="_blank" rel="noopener noreferrer" class="mt-auto inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand link-underline">
        {{ t('demo.channel') }} <span aria-hidden="true">↗</span><span class="sr-only">({{ t('a11y.external') }})</span>
      </a>
    </div>
  </div>
</template>
