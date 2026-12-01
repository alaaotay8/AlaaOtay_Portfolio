<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'

/** Who I have built for: a slow, pausable ticker. Screen readers get the list once. */
const { t } = useI18n()
const content = useContent()
</script>

<template>
  <div class="grid items-center gap-4 border-y border-line py-5 lg:grid-cols-[11rem_1fr] lg:gap-8">
    <p class="data text-muted">{{ t('hero.clients') }}</p>
    <div class="ticker relative overflow-hidden">
      <div class="track flex w-max">
        <ul v-for="copy in 2" :key="copy" class="flex shrink-0 items-center" :aria-hidden="copy === 2 || undefined">
          <li v-for="c in content.clients" :key="c.name" class="flex items-baseline gap-2 whitespace-nowrap pr-10">
            <span class="text-[1.0625rem] font-bold tracking-[-0.01em] text-ink">{{ c.name }}</span>
            <span class="data text-faint">{{ c.place }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ticker {
  mask-image: linear-gradient(90deg, transparent, #000 48px, #000 calc(100% - 48px), transparent);
}

.track {
  animation: ticker 48s linear infinite;
}

.ticker:hover .track {
  animation-play-state: paused;
}

@keyframes ticker {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .track {
    animation: none;
    width: auto;
    flex-wrap: wrap;
  }

  .track ul[aria-hidden] {
    display: none;
  }

  .track ul {
    flex-wrap: wrap;
    row-gap: 0.5rem;
  }
}
</style>
