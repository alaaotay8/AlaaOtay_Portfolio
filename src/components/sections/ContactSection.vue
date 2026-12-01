<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { LINKS } from '@/content/links'
import { useProfile } from '@/composables/useProfile'
import { copyText } from '@/composables/useSite'
import ContactForm from './ContactForm.vue'
import MediaImage from '@/components/ui/MediaImage.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'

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
  { label: t('contact.cvPdf'), href: locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en }
])

async function copyEmail(): Promise<void> {
  copied.value = await copyText(LINKS.email)
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <section id="contact" class="pt-section" aria-labelledby="contact-title">
    <div class="container-x">
      <div class="on-brand-surface overflow-hidden rounded-[1.75rem] bg-brand text-on-brand">
        <div class="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          <div class="lg:col-span-5">
            <div class="flex items-center gap-3">
              <MediaImage image-key="portrait-cobalt" alt="" sizes="56px" img-class="h-14 w-14 rounded-full object-cover object-top ring-2 ring-on-brand/30" />
              <div>
                <p class="font-bold leading-tight">{{ content.about.name }}</p>
                <p class="text-[0.875rem] text-on-brand/80">{{ t('contact.reply') }}</p>
              </div>
            </div>
            <h2 id="contact-title" class="display mt-8 text-step-3" v-reveal>{{ copy.contactTitle }}</h2>
            <p class="mt-5 max-w-[46ch] text-step-1 leading-snug text-on-brand/85" v-reveal="80">{{ copy.contactIntro }}</p>
            <div v-if="LINKS.booking" class="mt-8" v-reveal="110">
              <ButtonLink :href="LINKS.booking" kind="light" size="lg">{{ t('contact.book') }}</ButtonLink>
            </div>

            <div class="mt-10" v-reveal="140">
              <p class="text-[0.875rem] font-semibold text-on-brand">{{ t('contact.email') }}</p>
              <div class="mt-2 flex flex-wrap items-center gap-3">
                <a :href="`mailto:${LINKS.email}`" class="heading break-all text-[clamp(1.35rem,1rem+1.6vw,2rem)] underline decoration-on-brand/40 decoration-2 underline-offset-[0.2em] hover:decoration-lemon">{{ LINKS.email }}</a>
                <button
                  type="button"
                  class="min-h-10 rounded-full bg-on-brand px-4 text-[0.875rem] font-semibold text-brand transition-colors hover:bg-lemon hover:text-on-lemon"
                  @click="copyEmail"
                >
                  <span aria-live="polite">{{ copied ? t('contact.copied') : t('contact.copy') }}</span>
                </button>
              </div>
            </div>

            <ul class="mt-10 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <li v-for="l in links" :key="l.label">
                <a
                  :href="l.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-on-brand/40 sm:w-auto px-4 text-[0.9375rem] font-medium transition-colors hover:border-lemon hover:bg-lemon hover:text-on-lemon"
                  >{{ l.label }} <span aria-hidden="true">↗</span><span class="sr-only">({{ t('a11y.external') }})</span></a
                >
              </li>
            </ul>
          </div>

          <div class="lg:col-span-7">
            <div class="rounded-2xl bg-surface p-5 text-ink shadow-lift sm:p-8">
              <p class="heading mb-6 text-step-1">{{ t('contact.or') }}</p>
              <ContactForm :profile="id" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
