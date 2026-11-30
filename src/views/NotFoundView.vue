<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { onMounted } from 'vue'

const { t } = useI18n()
onMounted(() => {
  document.title = `404 · Alaa Otay`
})
</script>

<template>
  <section class="container-x grid min-h-[60vh] content-center py-section">
    <p class="label text-ember">404</p>
    <h1 class="mt-4 font-display text-step-4">{{ t('notFound.title') }}</h1>
    <p class="mt-4 text-step-1 text-muted">{{ t('notFound.body') }}</p>
    <RouterLink to="/" class="link-underline mt-8 text-lg">{{ t('notFound.home') }} →</RouterLink>
  </section>
</template>
