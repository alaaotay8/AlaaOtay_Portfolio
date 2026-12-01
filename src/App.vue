<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SiteNav from '@/components/layout/SiteNav.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import CommandPalette from '@/components/layout/CommandPalette.vue'

const { t } = useI18n()
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand"
    >{{ t('a11y.skip') }}</a
  >
  <SiteNav />
  <main id="main" tabindex="-1" class="focus:outline-none">
    <RouterView />
  </main>
  <SiteFooter />
  <CommandPalette />
</template>
