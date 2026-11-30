<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES, profilePath } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import { setPageMeta, setRobots } from '@/composables/meta'
import { useProfileCtas } from '@/composables/useCtas'
import ArchDiagram from '@/components/ui/ArchDiagram.vue'
import ProofLedger from '@/components/ui/ProofLedger.vue'
import MediaImage from '@/components/ui/MediaImage.vue'
import VideoPlayer from '@/components/ui/VideoPlayer.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const content = useContent()
const { id: profileId } = useProfile(router)

const slug = computed(() => String(route.params.slug ?? ''))
const study = computed(() => content.value.caseStudies[slug.value])
const project = computed(() => content.value.projects.find((p) => p.slug === slug.value))
const home = computed(() => profilePath(profileId.value))

const nextProject = computed(() => {
  const order = PROFILES[profileId.value].ranking
  const i = order.indexOf(slug.value)
  const nextSlug = order[(i + 1) % order.length]
  return content.value.projects.find((p) => p.slug === nextSlug)
})

const ctas = useProfileCtas(profileId)
const primaryCta = computed(() => ctas.value.find((c) => !c.download) ?? ctas.value[0])

watchEffect(() => {
  if (study.value && project.value) {
    setPageMeta(`${project.value.title} · ${study.value.headline} · Alaa Otay`, study.value.context.slice(0, 155), route.path)
  } else {
    setPageMeta(`404 · ${t('caseStudy.notFound')}`, t('notFound.body'), route.path)
    setRobots(false)
  }
})
</script>

<template>
  <article v-if="study && project" :key="slug" class="pb-section">
    <!-- Header -->
    <header class="container-x pt-10 sm:pt-14">
      <RouterLink :to="{ path: home, hash: '#work' }" class="label inline-flex items-center gap-2 hover:text-ink">← {{ t('caseStudy.back') }}</RouterLink>
      <p class="label mt-10 text-ember">{{ study.kicker }}</p>
      <h1 class="mt-4 max-w-[18ch] font-display text-step-4 leading-[0.98]">{{ study.headline }}</h1>
      <dl class="mt-10 grid gap-6 border-y rule py-6 text-sm sm:grid-cols-4">
        <div>
          <dt class="label">{{ project.title }}</dt>
          <dd class="mt-1 text-ink">{{ project.client }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('work.role') }}</dt>
          <dd class="mt-1 text-ink">{{ project.role }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('work.period') }}</dt>
          <dd class="mt-1 text-ink">{{ project.period }}</dd>
        </div>
        <div v-if="project.links?.length">
          <dt class="label">{{ t('caseStudy.links') }}</dt>
          <dd class="mt-1 flex flex-wrap gap-x-4 gap-y-1">
            <a v-for="l in project.links" :key="l.href" :href="l.href" target="_blank" rel="noopener noreferrer" class="link-underline text-ink">{{ l.label }} ↗</a>
          </dd>
        </div>
      </dl>
    </header>

    <!-- Results first: the answer before the story -->
    <section class="container-x mt-16" :aria-label="t('caseStudy.results')">
      <h2 class="label mb-4 text-ink">{{ t('caseStudy.results') }}</h2>
      <ProofLedger :items="study.results" />
    </section>

    <!-- Context / role / constraints -->
    <section class="container-x mt-24 grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <h2 class="label text-ink">{{ t('caseStudy.context') }}</h2>
        <p class="mt-4 text-step-1 leading-[1.55] text-ink/90">{{ study.context }}</p>
      </div>
      <div class="space-y-10 lg:col-span-4 lg:col-start-9">
        <div>
          <h2 class="label text-ink">{{ t('caseStudy.role') }}</h2>
          <ul class="mt-4 space-y-2 text-muted">
            <li v-for="r in study.role" :key="r" class="flex gap-3"><span aria-hidden="true" class="mt-[0.7rem] h-px w-3 shrink-0 bg-ember"></span>{{ r }}</li>
          </ul>
        </div>
        <div>
          <h2 class="label text-ink">{{ t('caseStudy.constraints') }}</h2>
          <ul class="mt-4 space-y-2 text-muted">
            <li v-for="c in study.constraints" :key="c" class="flex gap-3"><span aria-hidden="true" class="mt-[0.7rem] h-px w-3 shrink-0 bg-line"></span>{{ c }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Architecture -->
    <section class="container-x mt-24">
      <h2 class="label mb-5 text-ink">{{ t('caseStudy.architecture') }}</h2>
      <ArchDiagram :diagram="study.diagram" />
    </section>

    <!-- What I built -->
    <section class="container-x mt-24">
      <h2 class="label text-ink">{{ t('caseStudy.built') }}</h2>
      <div class="mt-6 grid gap-px overflow-hidden rounded-2xl border rule bg-line/70 md:grid-cols-2">
        <div v-for="(b, i) in study.build" :key="b.title" v-reveal="i * 60" class="bg-bg p-7">
          <p class="label">{{ String(i + 1).padStart(2, '0') }}</p>
          <h3 class="mt-3 text-[1.3rem] font-semibold tracking-[-0.01em]">{{ b.title }}</h3>
          <p class="mt-3 text-muted">{{ b.body }}</p>
        </div>
      </div>
    </section>

    <!-- Decisions + reliability -->
    <section class="container-x mt-24 grid gap-14 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <h2 class="label text-ink">{{ t('caseStudy.decisions') }}</h2>
        <ol class="mt-6 border-t rule">
          <li v-for="(d, i) in study.decisions" :key="d.title" v-reveal="i * 60" class="grid gap-2 border-b rule py-6 sm:grid-cols-[3rem_1fr]">
            <span class="font-mono text-xs text-ember">D{{ i + 1 }}</span>
            <div>
              <h3 class="font-display text-[1.65rem] leading-tight">{{ d.title }}</h3>
              <p class="mt-2 text-muted">{{ d.body }}</p>
            </div>
          </li>
        </ol>
      </div>
      <aside class="lg:col-span-4 lg:col-start-9">
        <div class="rounded-2xl border border-signal/40 bg-surface p-7">
          <h2 class="label text-signal">{{ t('caseStudy.reliability') }}</h2>
          <ul class="mt-5 space-y-3 text-[0.95rem]">
            <li v-for="r in study.reliability" :key="r" class="flex gap-3">
              <span aria-hidden="true" class="font-mono text-signal">✓</span><span class="text-ink/90">{{ r }}</span>
            </li>
          </ul>
        </div>
      </aside>
    </section>

    <!-- Media -->
    <section class="container-x mt-24">
      <h2 class="label mb-6 text-ink">{{ t('caseStudy.media') }}</h2>
      <div class="grid gap-x-8 gap-y-14 md:grid-cols-2">
        <template v-for="(m, i) in study.media" :key="i">
          <div v-if="m.kind === 'video'" class="md:col-span-2">
            <VideoPlayer :src="m.src" :poster="m.poster" :caption="m.caption" />
          </div>
          <figure v-else v-reveal :class="i === 0 || (study.media[0]?.kind === 'video' && i === 1) ? 'md:col-span-2' : ''">
            <div class="overflow-hidden rounded-xl border rule bg-surface">
              <MediaImage :image-key="m.key" :alt="m.alt" sizes="(min-width: 768px) 60vw, 100vw" img-class="w-full" />
            </div>
            <figcaption v-if="m.caption" class="mt-3 text-sm text-muted">{{ m.caption }}</figcaption>
          </figure>
        </template>
      </div>
    </section>

    <!-- Next -->
    <section class="container-x mt-24 grid gap-10 border-t rule pt-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <h2 class="label text-ink">{{ t('caseStudy.next') }}</h2>
        <p class="mt-4 font-display text-[1.75rem] leading-[1.2]">{{ study.next }}</p>
        <div v-if="primaryCta" class="mt-8">
          <ButtonLink :href="primaryCta.href" :kind="primaryCta.kind" :download="primaryCta.download">{{ primaryCta.label }}</ButtonLink>
        </div>
      </div>
      <RouterLink
        v-if="nextProject"
        :to="`/work/${nextProject.slug}`"
        class="group rounded-2xl border rule p-7 transition-colors hover:border-ember lg:col-span-5 lg:col-start-8"
      >
        <p class="label">{{ t('caseStudy.nextCase') }} →</p>
        <p class="mt-3 font-display text-step-2 transition-colors group-hover:text-ember">{{ nextProject.title }}</p>
        <p class="mt-2 text-sm text-muted">{{ nextProject.summary }}</p>
      </RouterLink>
    </section>
  </article>

  <section v-else class="container-x py-section">
    <p class="font-display text-step-3">{{ t('caseStudy.notFound') }}</p>
    <RouterLink :to="home" class="link-underline mt-6 inline-block">{{ t('notFound.home') }}</RouterLink>
  </section>
</template>
