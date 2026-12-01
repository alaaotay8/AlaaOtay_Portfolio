<script setup lang="ts">
import { watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { setPageMeta, setRobots } from '@/composables/meta'

const { t } = useI18n()
const route = useRoute()
watchEffect(() => {
  setPageMeta(`404 · ${t('notFound.title')} · Alaa Otay`, t('notFound.body'), route.path)
  setRobots(false)
})
</script>

<template>
  <section class="container-x grid min-h-[60vh] content-center py-section">
    <p class="eyebrow">404</p>
    <h1 class="display mt-4 text-step-4 text-ink">{{ t('notFound.title') }}</h1>
    <p class="mt-4 text-step-1 text-muted">{{ t('notFound.body') }}</p>
    <RouterLink to="/" class="link-underline mt-8 text-lg font-semibold text-brand">{{ t('notFound.home') }} →</RouterLink>
  </section>
</template>
