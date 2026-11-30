<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { image } from '@/content/media'

/** Click-to-load video: nothing is downloaded until the visitor asks for it. */
const props = defineProps<{ src: string; poster: string; caption: string }>()

const { t } = useI18n()
const playing = ref(false)
const failed = ref(false)
const poster = computed(() => image(props.poster))
</script>

<template>
  <figure>
    <div class="relative overflow-hidden rounded-xl border rule bg-console" :style="{ aspectRatio: `${poster.width} / ${poster.height}` }">
      <video
        v-if="playing && !failed"
        :src="src"
        :poster="poster.src"
        class="absolute inset-0 h-full w-full object-contain"
        controls
        autoplay
        playsinline
        preload="metadata"
        @error="failed = true"
      />
      <button
        v-else
        type="button"
        class="group absolute inset-0 grid place-items-center"
        :aria-label="`${t('caseStudy.play')}: ${caption}`"
        @click="playing = true"
      >
        <img :src="poster.src" :width="poster.width" :height="poster.height" alt="" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-60" />
        <span
          class="relative flex items-center gap-3 rounded-full bg-ember py-3 pl-4 pr-5 font-medium text-on-ember shadow-[0_12px_40px_-12px_oklch(var(--c-ember)/0.8)] transition-transform duration-200 ease-out group-hover:scale-[1.04]"
        >
          <svg viewBox="0 0 16 16" class="h-4 w-4" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
          {{ t('caseStudy.play') }}
        </span>
      </button>
      <p v-if="failed" class="absolute inset-x-0 bottom-0 bg-console/90 p-3 text-sm text-console-ink">
        {{ t('caseStudy.videoError') }} <a :href="src" class="link-underline">MP4</a>
      </p>
    </div>
    <figcaption class="mt-3 text-sm text-muted">{{ caption }}</figcaption>
  </figure>
</template>
