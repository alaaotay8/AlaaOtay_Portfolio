/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { AUDIENCES } from './src/content/audiences'

/** Removes switched-off audience pages from the built sitemap (public/sitemap.xml lists them all). */
function sitemapAudiences(): Plugin {
  let outDir = 'dist'
  return {
    name: 'sitemap-audiences',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const file = resolve(outDir, 'sitemap.xml')
      if (!existsSync(file)) return
      const off = Object.entries(AUDIENCES)
        .filter(([, on]) => !on)
        .map(([id]) => id)
      const xml = readFileSync(file, 'utf8')
        .split('\n')
        .filter((line) => !off.some((id) => line.includes(`/${id}</loc>`)))
        .join('\n')
      writeFileSync(file, xml)
    }
  }
}

export default defineConfig({
  base: '/',
  plugins: [vue(), sitemapAudiences()],
  define: {
    // vue-i18n: compile messages to AST (no `new Function`), so a strict CSP without 'unsafe-eval' works.
    __INTLIFY_JIT_COMPILATION__: true,
    __VUE_I18N_LEGACY_API__: false,
    __VUE_I18N_FULL_INSTALL__: false,
    __INTLIFY_PROD_DEVTOOLS__: false
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.spec.ts']
  }
})
