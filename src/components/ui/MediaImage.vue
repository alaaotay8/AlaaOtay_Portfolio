<script setup lang="ts">
import { computed } from 'vue'
import { image } from '@/content/media'

const props = withDefaults(
  defineProps<{
    imageKey: string
    alt: string
    eager?: boolean
    sizes?: string
    imgClass?: string
  }>(),
  { eager: false, sizes: '100vw', imgClass: '' }
)

const img = computed(() => image(props.imageKey))
</script>

<template>
  <img
    :src="img.src"
    :srcset="img.srcset"
    :width="img.width"
    :height="img.height"
    :alt="alt"
    :sizes="sizes"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
    :class="imgClass"
  />
</template>
