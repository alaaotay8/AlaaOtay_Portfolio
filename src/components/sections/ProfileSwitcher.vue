<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { SELECTABLE_PROFILES } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import type { ProfileId } from '@/content/types'

const { t } = useI18n()
const router = useRouter()
const content = useContent()
const { id, switchTo } = useProfile(router)

function onChange(e: Event): void {
  const value = (e.target as HTMLInputElement).value as ProfileId
  switchTo(value)
}
</script>

<template>
  <fieldset class="flex flex-wrap items-center gap-x-4 gap-y-3">
    <legend class="label float-left mr-1">{{ t('switcher.label') }}</legend>
    <div class="flex rounded-full border border-line/90 bg-surface/70 p-1">
      <label
        v-for="p in SELECTABLE_PROFILES"
        :key="p"
        class="relative cursor-pointer rounded-full px-4 py-2 text-[0.9rem] transition-colors duration-200 sm:px-5"
        :class="id === p ? 'bg-ink text-bg' : 'text-muted hover:text-ink'"
      >
        <input
          type="radio"
          name="profile"
          class="peer sr-only"
          :value="p"
          :checked="id === p"
          @change="onChange"
        />
        <span class="pointer-events-none absolute inset-0 rounded-full peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ember" aria-hidden="true"></span>
        <span class="font-medium">{{ content.profiles[p].name }}</span>
        <span class="sr-only">: {{ content.profiles[p].hint }}</span>
      </label>
    </div>
    <button v-if="id !== 'default'" type="button" class="label link-underline normal-case tracking-normal" @click="switchTo('default')">
      {{ t('switcher.reset') }}
    </button>
    <p v-else class="hidden font-mono text-xs text-faint sm:block" aria-hidden="true">
      {{ content.profiles.freelance.hint }} · {{ content.profiles.startups.hint }} · {{ content.profiles.hire.hint }}
    </p>
  </fieldset>
</template>
