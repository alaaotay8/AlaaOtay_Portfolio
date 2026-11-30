<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES } from '@/content/profiles'
import { LINKS } from '@/content/links'
import { useProfile } from '@/composables/useProfile'
import { useClock } from '@/composables/useClock'
import ProfileSwitcher from './ProfileSwitcher.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import ProofLedger from '@/components/ui/ProofLedger.vue'
import MediaImage from '@/components/ui/MediaImage.vue'

const { t, locale } = useI18n()
const router = useRouter()
const content = useContent()
const { id } = useProfile(router)
const time = useClock(locale)

const copy = computed(() => content.value.profiles[id.value])
const ctas = computed(() =>
  copy.value.ctas.map((c) => (c.download ? { ...c, href: locale.value === 'fr' ? LINKS.cv.fr : LINKS.cv.en } : c))
)
const metrics = computed(() => PROFILES[id.value].metrics.map((m) => content.value.metrics[m]))

/** Headline split into words; words belonging to the accent phrase are coloured. */
const words = computed(() => {
  const { headline, accent } = copy.value
  const at = headline.lastIndexOf(accent)
  const before = at >= 0 ? headline.slice(0, at) : headline
  const tail = at >= 0 ? accent : ''
  const plain = before.split(/\s+/).filter(Boolean).map((w) => ({ w, accent: false }))
  const lit = tail.split(/\s+/).filter(Boolean).map((w) => ({ w, accent: true }))
  return [...plain, ...lit]
})
</script>

<template>
  <section class="container-x relative pt-8 sm:pt-12" aria-labelledby="hero-title">
    <!-- Status line: console header -->
    <div class="flex flex-wrap items-center gap-x-5 gap-y-2 border-b rule pb-4 font-mono text-[0.75rem] text-muted">
      <span class="flex items-center gap-2 text-ink"><span class="live-dot" aria-hidden="true"></span>{{ content.about.availability }}</span>
      <span>{{ content.about.location }}</span>
      <span class="tabular-nums">{{ content.about.timezone }} · {{ time }} {{ t('status.local') }}</span>
      <span class="hidden items-center gap-2 md:ml-auto md:flex"><span aria-hidden="true" class="text-signal">▲</span>{{ t('status.prod') }}</span>
    </div>

    <div class="mt-8 sm:mt-10">
      <ProfileSwitcher />
    </div>

    <div class="mt-12 grid gap-12 md:grid-cols-12 md:gap-10 lg:mt-16">
      <div class="md:col-span-8 lg:col-span-8">
        <p class="label mb-6 flex items-center gap-3">
          <MediaImage image-key="portrait" alt="" img-class="h-10 w-10 rounded-full object-cover object-top md:hidden" sizes="40px" eager />
          <span>{{ copy.eyebrow }}</span>
        </p>
        <h1 id="hero-title" :key="`${id}-${locale}`" class="font-display text-step-4 text-ink">
          <template v-for="(part, i) in words" :key="i">
            <span class="word inline-block" :class="part.accent && 'text-ember'" :style="{ animationDelay: `${i * 55}ms` }">{{ part.w }}</span>{{ ' ' }}
          </template>
        </h1>
        <p :key="`lede-${id}-${locale}`" class="lede mt-8 max-w-[56ch] text-step-1 leading-[1.5] text-muted">{{ copy.lede }}</p>
        <div class="mt-10 flex flex-wrap gap-3">
          <ButtonLink v-for="c in ctas" :key="c.label" :href="c.href" :kind="c.kind" :download="c.download" size="lg">{{ c.label }}</ButtonLink>
        </div>
      </div>

      <figure class="relative hidden md:col-span-4 md:block">
        <div class="portrait relative">
          <MediaImage
            image-key="portrait"
            :alt="content.about.portraitAlt"
            eager
            sizes="(min-width: 1280px) 400px, 33vw"
            img-class="aspect-[5/6] w-full object-cover object-top grayscale-[0.1]"
          />
          <span class="tick left-0 top-0" aria-hidden="true"></span>
          <span class="tick right-0 top-0 rotate-90" aria-hidden="true"></span>
          <span class="tick bottom-0 right-0 rotate-180" aria-hidden="true"></span>
          <span class="tick bottom-0 left-0 -rotate-90" aria-hidden="true"></span>
        </div>
        <figcaption class="label mt-3 flex justify-between">
          <span>Fig. 01</span><span>{{ content.about.name }} · {{ content.about.role.split('·')[1]?.trim() }}</span>
        </figcaption>
      </figure>
    </div>

    <div class="mt-16 lg:mt-20">
      <p class="label mb-4 flex items-center gap-3"><span class="text-ember">00</span><span aria-hidden="true" class="h-px w-6 bg-line"></span>{{ t('status.proof') }}</p>
      <ProofLedger :key="id" :items="metrics" />
    </div>
  </section>
</template>

<style scoped>
.word {
  animation: rise 820ms var(--ease-out) both;
}

.lede {
  animation: rise 900ms var(--ease-out) 260ms both;
}

.portrait {
  padding: 10px;
}

.tick {
  position: absolute;
  width: 14px;
  height: 14px;
  border-top: 1.5px solid oklch(var(--c-ember));
  border-left: 1.5px solid oklch(var(--c-ember));
}
</style>
