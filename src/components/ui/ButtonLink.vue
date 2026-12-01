<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

const props = withDefaults(
  defineProps<{
    href: string
    kind?: 'primary' | 'ghost' | 'light'
    download?: boolean
    size?: 'md' | 'lg'
  }>(),
  { kind: 'primary', download: false, size: 'md' }
)

const { t } = useI18n()
const isInternal = computed(() => props.href.startsWith('/') && !props.download && !/\.\w{2,4}$/.test(props.href))
const isExternal = computed(() => /^https?:\/\//.test(props.href))
const arrow = computed(() => (props.download ? '↓' : props.href.startsWith('#') ? '↓' : '→'))

const classes = computed(() => [
  'group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold',
  'transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out active:scale-[0.98]',
  props.size === 'lg' ? 'min-h-12 px-[1.375rem] text-[0.9375rem]' : 'min-h-10 px-[1.125rem] text-[0.875rem]',
  props.kind === 'primary' && 'bg-brand text-on-brand shadow-[0_1px_0_oklch(1_0_0/0.25)_inset] hover:bg-brand-deep',
  props.kind === 'ghost' && 'border border-line bg-surface text-ink hover:border-ink/40',
  props.kind === 'light' && 'bg-lemon text-on-lemon hover:bg-surface hover:text-ink'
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
    <span
      aria-hidden="true"
      class="transition-transform duration-200 ease-out"
      :class="arrow === '→' ? 'group-hover:translate-x-0.5' : 'group-hover:translate-y-0.5'"
      >{{ arrow }}</span
    >
  </a>
</template>
