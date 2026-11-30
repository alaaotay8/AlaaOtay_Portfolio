<script setup lang="ts">
defineProps<{
  index: string
  label: string
  title: string
  intro?: string
  id?: string
}>()
</script>

<template>
  <header class="grid gap-x-10 gap-y-5 md:grid-cols-12 md:items-start">
    <p class="label flex items-center gap-3 md:col-span-3 md:pt-[1.1rem]" v-reveal>
      <span class="text-ember">{{ index }}</span>
      <span aria-hidden="true" class="h-px w-6 bg-line"></span>
      <span>{{ label }}</span>
    </p>
    <div class="md:col-span-9">
      <h2 :id="id" class="font-display text-step-3 text-ink" v-reveal="60">{{ title }}</h2>
      <p v-if="intro" class="mt-5 max-w-[58ch] text-step-1 text-muted leading-snug" v-reveal="120">{{ intro }}</p>
    </div>
  </header>
</template>
