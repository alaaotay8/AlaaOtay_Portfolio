<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { LINKS } from '@/content/links'
import { useProfile } from '@/composables/useProfile'
import { copyText } from '@/composables/useSite'
import ContactForm from './ContactForm.vue'

defineProps<{ index: string }>()

const { t, locale } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)
const copy = computed(() => content.value.profiles[id.value])
const copied = ref(false)

const links = computed(() => [
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'GitHub', href: LINKS.github },
  { label: 'WhatsApp', href: LINKS.whatsapp },
  { label: 'CV (PDF)', href: locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en }
])

async function copyEmail(): Promise<void> {
  copied.value = await copyText(LINKS.email)
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <section id="contact" class="contact relative mt-section overflow-hidden bg-ember py-section text-on-ember" aria-labelledby="contact-title">
    <div class="container-x relative grid gap-14 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <p class="font-mono text-xs uppercase tracking-[0.08em] opacity-80">{{ index }} · {{ t('section.contact') }}</p>
        <h2 id="contact-title" class="mt-5 font-display text-step-3 leading-[1.02]" v-reveal>{{ copy.contactTitle }}</h2>
        <p class="mt-6 max-w-[46ch] text-step-1 leading-snug opacity-90" v-reveal="80">{{ copy.contactIntro }}</p>

        <div class="mt-12" v-reveal="140">
          <p class="font-mono text-xs uppercase tracking-[0.08em] opacity-80">{{ t('contact.email') }}</p>
          <div class="mt-2 flex flex-wrap items-center gap-3">
            <a :href="`mailto:${LINKS.email}`" class="break-all font-display text-[clamp(1.6rem,1rem+2.6vw,2.75rem)] leading-tight underline decoration-1 underline-offset-[0.18em]">{{ LINKS.email }}</a>
            <button
              type="button"
              class="min-h-10 rounded-full border border-current px-4 font-mono text-xs uppercase tracking-[0.06em] transition-colors hover:bg-on-ember hover:text-ember"
              @click="copyEmail"
            >
              <span aria-live="polite">{{ copied ? t('contact.copied') : t('contact.copy') }}</span>
            </button>
          </div>
          <p class="mt-3 flex items-center gap-2 font-mono text-xs opacity-80"><span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true"></span>{{ t('contact.reply') }}</p>
        </div>

        <ul class="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[1.05rem]">
          <li v-for="l in links" :key="l.label">
            <a :href="l.href" target="_blank" rel="noopener noreferrer" class="underline decoration-1 underline-offset-4 opacity-90 transition-opacity hover:opacity-100">{{ l.label }} ↗</a>
          </li>
        </ul>
      </div>

      <div class="lg:col-span-6">
        <div class="rounded-3xl bg-bg p-6 text-ink shadow-[0_30px_80px_-30px_oklch(0.2_0.05_40/0.6)] sm:p-9">
          <p class="label mb-6">{{ t('contact.or') }}</p>
          <ContactForm :profile="id" />
        </div>
      </div>
    </div>
  </section>
</template>
