<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

const props = withDefaults(
  defineProps<{
    href: string
    kind?: 'primary' | 'ghost' | 'ink'
    download?: boolean
    size?: 'md' | 'lg'
  }>(),
  { kind: 'primary', download: false, size: 'md' }
)

const { t } = useI18n()
const isInternal = computed(() => props.href.startsWith('/') && !props.download && !/\.\w{2,4}$/.test(props.href))
const isExternal = computed(() => /^https?:\/\//.test(props.href))

const classes = computed(() => [
  'group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[0.005em]',
  'transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.98]',
  props.size === 'lg' ? 'min-h-[3.25rem] px-6 text-[1.0625rem]' : 'min-h-11 px-5 text-[0.9375rem]',
  props.kind === 'primary' && 'bg-ember text-on-ember hover:bg-ink hover:text-bg',
  props.kind === 'ghost' && 'border border-line text-ink hover:border-ink',
  props.kind === 'ink' && 'bg-console text-console-ink hover:bg-bg hover:text-ink'
])
</script>

<template>
  <RouterLink v-if="isInternal" :to="href" :class="classes">
    <slot />
    <span aria-hidden="true" class="transition-transform duration-200 ease-out group-hover:translate-x-0.5">→</span>
  </RouterLink>
  <a
    v-else
    :href="href"
    :class="classes"
    :download="download || undefined"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
  >
    <slot />
    <span v-if="isExternal" class="sr-only">({{ t('a11y.external') }})</span>
    <span aria-hidden="true" class="transition-transform duration-200 ease-out group-hover:translate-x-0.5">{{
      download ? '↓' : href.startsWith('#') ? '↓' : '→'
    }}</span>
  </a>
</template>
