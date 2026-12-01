<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ProfileId } from '@/content/types'
import { isOpenToRoles } from '@/content/audiences'

const props = defineProps<{ profile: ProfileId }>()

/** Web3Forms access keys are public by design (they only allow sending to the owner's inbox). */
const WEB3FORMS_KEY = '08076f04-e97e-4df2-8b6b-60c5c0041be1'
const ENDPOINT = 'https://api.web3forms.com/submit'
const COOLDOWN_MS = 5 * 60 * 1000
const STORAGE_KEY = 'ao.lastMessage'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'invalid'

const { t } = useI18n()
const name = ref('')
const email = ref('')
/** Without the hiring page the form never offers a job topic. */
const TOPICS = isOpenToRoles() ? (['project', 'role', 'other'] as const) : (['project', 'other'] as const)
const topic = ref<'project' | 'role' | 'other'>(
  isOpenToRoles() && (props.profile === 'hire' || props.profile === 'startups') ? 'role' : 'project'
)
const message = ref('')
const botcheck = ref(false)
const status = ref<Status>('idle')
const remaining = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

function lastSent(): number {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0
  } catch {
    return 0
  }
}

function tick(): void {
  remaining.value = Math.max(0, lastSent() + COOLDOWN_MS - Date.now())
}

const cooldownLabel = computed(() => {
  const s = Math.ceil(remaining.value / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
})

const valid = computed(() => name.value.trim().length > 1 && EMAIL_RE.test(email.value.trim()) && message.value.trim().length > 9)

async function submit(): Promise<void> {
  tick()
  if (remaining.value > 0 || status.value === 'sending') return
  if (!valid.value) {
    status.value = 'invalid'
    return
  }
  if (botcheck.value) {
    status.value = 'sent'
    return
  }
  status.value = 'sending'
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Portfolio · ${topic.value} · ${props.profile}`,
        from_name: 'alaaotay.netlify.app',
        name: name.value.trim().slice(0, 120),
        email: email.value.trim().slice(0, 200),
        message: message.value.trim().slice(0, 5000),
        topic: topic.value,
        profile: props.profile
      })
    })
    const data: unknown = await res.json().catch(() => null)
    const ok = res.ok && typeof data === 'object' && data !== null && (data as { success?: unknown }).success === true
    if (!ok) throw new Error(`Form endpoint responded ${res.status}`)
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()))
    } catch {
      /* storage unavailable: no cooldown */
    }
    name.value = ''
    email.value = ''
    message.value = ''
    status.value = 'sent'
    tick()
  } catch {
    status.value = 'error'
  }
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <form class="grid gap-5" novalidate @submit.prevent="submit">
    <div class="grid gap-5 sm:grid-cols-2">
      <label class="grid gap-2">
        <span class="label">{{ t('contact.name') }}</span>
        <input v-model="name" name="name" autocomplete="name" required maxlength="120" :placeholder="t('contact.namePh')" class="field" />
      </label>
      <label class="grid gap-2">
        <span class="label">{{ t('contact.emailLabel') }}</span>
        <input v-model="email" name="email" type="email" autocomplete="email" required maxlength="200" :placeholder="t('contact.emailPh')" class="field" />
      </label>
    </div>

    <fieldset class="grid gap-2">
      <legend class="label mb-2">{{ t('contact.about') }}</legend>
      <div class="flex flex-wrap gap-2">
        <label v-for="opt in TOPICS" :key="opt" class="cursor-pointer">
          <input v-model="topic" type="radio" name="topic" :value="opt" class="peer sr-only" />
          <span class="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-muted transition-colors peer-checked:border-brand peer-checked:bg-brand-soft peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-brand">{{
            t(`contact.topics.${opt}`)
          }}</span>
        </label>
      </div>
    </fieldset>

    <label class="grid gap-2">
      <span class="label">{{ t('contact.message') }}</span>
      <textarea v-model="message" name="message" rows="5" required maxlength="5000" :placeholder="t('contact.messagePh')" class="field resize-y"></textarea>
    </label>

    <!-- Honeypot: hidden from people, filled by bots. -->
    <input v-model="botcheck" type="checkbox" name="botcheck" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true" />

    <div class="flex flex-wrap items-center gap-4">
      <button
        type="submit"
        class="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand px-6 font-semibold text-on-brand transition-[background-color,opacity,transform] hover:bg-brand-deep duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="status === 'sending' || remaining > 0"
      >
        <span v-if="status === 'sending'" class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true"></span>
        {{ status === 'sending' ? t('contact.sending') : t('contact.send') }}
      </button>
      <p class="text-sm" role="status" aria-live="polite">
        <span v-if="status === 'sent'" class="text-ok">{{ t('contact.sent') }}</span>
        <span v-else-if="status === 'error'" class="text-danger">{{ t('contact.error') }}</span>
        <span v-else-if="status === 'invalid'" class="text-danger">{{ t('contact.invalid') }}</span>
        <span v-else-if="remaining > 0" class="text-muted">{{ t('contact.cooldown', { time: cooldownLabel }) }}</span>
      </p>
    </div>
  </form>
</template>

<style scoped>
.field {
  width: 100%;
  min-height: 3rem;
  border-radius: 0.75rem;
  border: 1px solid oklch(var(--c-line));
  background: oklch(var(--c-surface));
  padding: 0.75rem 1rem;
  color: oklch(var(--c-text));
  transition: border-color var(--dur-fast) var(--ease-out);
}

.field::placeholder {
  color: oklch(var(--c-faint));
}

.field:hover {
  border-color: oklch(var(--c-muted));
}

.field:focus-visible {
  outline: none;
  border-color: oklch(var(--c-brand));
  box-shadow: 0 0 0 3px oklch(var(--c-brand) / 0.25);
}
</style>
