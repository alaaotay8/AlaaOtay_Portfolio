<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { SELECTABLE_PROFILES } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import type { ProfileId } from '@/content/types'

/** Segmented control at the top of every page: pick an audience; on a profile page, go back to everything. */
const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id, switchTo } = useProfile(router)

function onChange(e: Event): void {
  switchTo((e.target as HTMLInputElement).value as ProfileId)
}
</script>

<template>
  <fieldset v-if="SELECTABLE_PROFILES.length" class="flex flex-wrap items-center gap-x-3 gap-y-2">
    <legend class="label float-left mr-1">{{ t('switcher.label') }}</legend>
    <div class="flex rounded-full border border-line bg-surface p-1">
      <label
        v-for="p in SELECTABLE_PROFILES"
        :key="p"
        class="relative cursor-pointer rounded-full px-3 py-1 text-[0.8125rem] font-semibold transition-colors duration-200 sm:px-4"
        :class="id === p ? 'bg-brand text-on-brand' : 'text-muted hover:text-ink'"
      >
        <input type="radio" name="profile" class="peer sr-only" :value="p" :checked="id === p" @change="onChange" />
        <span
          class="pointer-events-none absolute inset-0 rounded-full peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
          aria-hidden="true"
        ></span>
        {{ content.profiles[p].name }}
        <span class="sr-only">: {{ content.profiles[p].hint }}</span>
      </label>
    </div>
    <button v-if="id !== 'default'" type="button" class="text-[0.875rem] font-medium text-muted link-underline hover:text-ink" @click="switchTo('default')">
      {{ t('switcher.reset') }}
    </button>
  </fieldset>
</template>
