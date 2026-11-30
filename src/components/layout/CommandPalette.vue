<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { LINKS } from '@/content/links'
import { SELECTABLE_PROFILES, profilePath } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import { useTheme } from '@/composables/useTheme'
import { copyText, useLocaleSwitch, usePalette } from '@/composables/useSite'

interface Command {
  id: string
  group: string
  label: string
  hint?: string
  run: () => void
}

const { t, locale } = useI18n()
const router = useRouter()
const content = useContent()
const { id: profileId, switchTo } = useProfile(router)
const { toggle: toggleTheme } = useTheme()
const { toggle: toggleLocale } = useLocaleSwitch()
const { open, hide, show } = usePalette()

const dialog = ref<HTMLDialogElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const query = ref('')
const activeIndex = ref(0)
const notice = ref('')

function go(hash: string): void {
  void router.push({ path: profilePath(profileId.value), hash })
}

const commands = computed<Command[]>(() => {
  const c = content.value
  const nav: Command[] = (['work', 'cycle', 'services', 'experience', 'faq', 'contact'] as const).map((k) => ({
    id: `nav-${k}`,
    group: t('palette.navigate'),
    label: t(`section.${k}`),
    run: () => go(`#${k}`)
  }))
  const profiles: Command[] = SELECTABLE_PROFILES.map((p) => ({
    id: `profile-${p}`,
    group: t('palette.profiles'),
    label: c.profiles[p].name,
    hint: c.profiles[p].hint,
    run: () => switchTo(p)
  }))
  const cases: Command[] = c.projects
    .filter((p) => p.caseStudy)
    .map((p) => ({
      id: `case-${p.slug}`,
      group: t('palette.cases'),
      label: p.title,
      hint: p.client,
      run: () => void router.push(`/work/${p.slug}`)
    }))
  const settings: Command[] = [
    { id: 'theme', group: t('palette.settings'), label: t('palette.theme'), run: toggleTheme },
    { id: 'lang', group: t('palette.settings'), label: t('palette.language'), run: toggleLocale },
    {
      id: 'cv',
      group: t('palette.settings'),
      label: t('palette.cv'),
      run: () => window.open(locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en, '_blank', 'noopener')
    },
    {
      id: 'email',
      group: t('palette.settings'),
      label: t('palette.copyEmail'),
      hint: LINKS.email,
      run: () => {
        void copyText(LINKS.email).then((ok) => (notice.value = ok ? t('contact.copied') : LINKS.email))
      }
    }
  ]
  return [...nav, ...profiles, ...cases, ...settings]
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return commands.value
  return commands.value.filter((c) => `${c.label} ${c.hint ?? ''} ${c.group}`.toLowerCase().includes(q))
})

const groups = computed(() => {
  const map = new Map<string, { cmd: Command; index: number }[]>()
  filtered.value.forEach((cmd, index) => {
    const list = map.get(cmd.group) ?? []
    map.set(cmd.group, [...list, { cmd, index }])
  })
  return [...map.entries()]
})

function select(cmd: Command | undefined): void {
  if (!cmd) return
  const keepOpen = cmd.id === 'email'
  cmd.run()
  if (!keepOpen) hide()
}

function onKey(e: KeyboardEvent): void {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % Math.max(filtered.value.length, 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + filtered.value.length) % Math.max(filtered.value.length, 1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    select(filtered.value[activeIndex.value])
  }
}

function onGlobalKey(e: KeyboardEvent): void {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (open.value) hide()
    else show()
  }
}

watch(query, () => (activeIndex.value = 0))
watch(activeIndex, async (i) => {
  await nextTick()
  dialog.value?.querySelector(`[data-index="${i}"]`)?.scrollIntoView({ block: 'nearest' })
})
watch(open, async (isOpen) => {
  const d = dialog.value
  if (!d) return
  if (isOpen && !d.open) {
    query.value = ''
    notice.value = ''
    d.showModal()
    await nextTick()
    input.value?.focus()
  } else if (!isOpen && d.open) {
    d.close()
  }
})

onMounted(() => window.addEventListener('keydown', onGlobalKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKey))
</script>

<template>
  <dialog
    ref="dialog"
    class="palette m-0 w-full max-w-none bg-transparent p-0 backdrop:bg-[oklch(0.1_0.01_70/0.6)]"
    :aria-label="t('palette.open')"
    @close="hide"
    @click.self="hide"
  >
    <div class="mx-auto mt-[12vh] w-[min(40rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_120px_-30px_rgb(0_0_0/0.7)]">
      <div class="flex items-center gap-3 border-b rule px-5">
        <span aria-hidden="true" class="font-mono text-ember">›</span>
        <input
          ref="input"
          v-model="query"
          type="text"
          role="combobox"
          :aria-label="t('palette.placeholder')"
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls="palette-list"
          :aria-activedescendant="filtered.length ? `cmd-${activeIndex}` : undefined"
          :placeholder="t('palette.placeholder')"
          class="h-14 w-full bg-transparent text-[1.05rem] text-ink placeholder:text-faint focus:outline-none"
          @keydown="onKey"
        />
      </div>
      <ul id="palette-list" role="listbox" class="max-h-[50vh] overflow-y-auto p-2">
        <template v-for="[group, items] in groups" :key="group">
          <li role="presentation" class="label px-3 pb-1 pt-3">{{ group }}</li>
          <li
            v-for="{ cmd, index } in items"
            :id="`cmd-${index}`"
            :key="cmd.id"
            role="option"
            :data-index="index"
            :aria-selected="index === activeIndex"
            class="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-lg px-3 text-[0.95rem]"
            :class="index === activeIndex ? 'bg-surface-2 text-ink' : 'text-muted'"
            @mousemove="activeIndex = index"
            @click="select(cmd)"
          >
            <span>{{ cmd.label }}</span>
            <span v-if="cmd.hint" class="truncate font-mono text-xs text-faint">{{ cmd.hint }}</span>
          </li>
        </template>
        <li v-if="!filtered.length" class="px-3 py-6 text-center text-muted">{{ t('palette.empty') }}</li>
      </ul>
      <p class="flex justify-between border-t rule px-5 py-3 font-mono text-[0.7rem] text-faint" aria-live="polite">
        <span>{{ notice || t('palette.hint') }}</span>
        <span aria-hidden="true">↑ ↓ ↵</span>
      </p>
    </div>
  </dialog>
</template>

<style scoped>
.palette[open] > div {
  animation: palette-in 220ms var(--ease-out);
}

@keyframes palette-in {
  from {
    opacity: 0;
    transform: translate3d(0, -8px, 0) scale(0.985);
  }
}
</style>
