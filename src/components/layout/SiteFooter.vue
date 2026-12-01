<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { LINKS } from '@/content/links'

const { t } = useI18n()
const year = new Date().getFullYear()
const socials = [
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'GitHub', href: LINKS.github },
  { label: 'WhatsApp', href: LINKS.whatsapp }
]
</script>

<template>
  <footer class="site-chrome mt-section border-t border-line">
    <div class="container-x flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <p class="max-w-[52ch]">{{ t('footer.built') }}</p>
      <ul class="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.875rem]">
        <li v-for="s in socials" :key="s.label">
          <a :href="s.href" target="_blank" rel="noopener noreferrer" class="link-underline hover:text-ink">{{ s.label }}</a>
        </li>
        <li>
          <a :href="`mailto:${LINKS.email}`" class="link-underline hover:text-ink">{{ LINKS.email }}</a>
        </li>
        <li class="text-faint">© {{ year }}</li>
      </ul>
    </div>
  </footer>
</template>
