<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent } from '@/content'
import { PROFILES, profilePath } from '@/content/profiles'
import { useProfile } from '@/composables/useProfile'
import { setPageMeta, setRobots } from '@/composables/meta'
import { useProfileCtas } from '@/composables/useCtas'
import { bookingHref } from '@/content/links'
import ArchDiagram from '@/components/ui/ArchDiagram.vue'
import ResultGrid from '@/components/ui/ResultGrid.vue'
import ProjectVisual from '@/components/sections/ProjectVisual.vue'
import MediaImage from '@/components/ui/MediaImage.vue'
import VideoPlayer from '@/components/ui/VideoPlayer.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import DemoReel from '@/components/ui/DemoReel.vue'
import { PROJECT_VIDEOS } from '@/content/videos'
import { hasImage, image } from '@/content/media'
import { frameAspect } from '@/lib/frameAspect'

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

const reel = computed(() => PROJECT_VIDEOS[slug.value] ?? [])

/** Images at or above this ratio (diagrams, wide panels) run full width so their text stays readable. */
const WIDE_RATIO = 2

/**
 * Gallery layout per media index. Images keep their natural shape: the first image and wide
 * panels run full width, phone shots are height-capped, and a lone half-width tile goes full width.
 */
const gallery = computed(() => {
  const media = study.value?.media ?? []
  const images = media.map((m, i) => ({ m, i })).filter(({ m }) => m.kind === 'image')
  const layout: Record<number, { wide: boolean; tall: boolean }> = {}
  let halves: number[] = []
  images.forEach(({ m, i }, n) => {
    const size = m.kind === 'image' && hasImage(m.key) ? image(m.key) : null
    const ratio = size ? size.width / size.height : 1.6
    const wide = n === 0 || ratio >= WIDE_RATIO
    layout[i] = { wide, tall: !!size && size.height > size.width }
    if (wide) {
      // A half tile left alone before a full-width one would leave a gap: widen it.
      if (halves.length % 2 === 1) layout[halves[halves.length - 1]].wide = true
      halves = []
    } else halves.push(i)
  })
  if (halves.length % 2 === 1) layout[halves[halves.length - 1]].wide = true
  return layout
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
      <RouterLink :to="{ path: home, hash: '#work' }" class="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-muted hover:text-ink">← {{ t('caseStudy.back') }}</RouterLink>
      <div class="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-6">
          <p class="eyebrow">{{ study.kicker }}</p>
          <h1 class="display mt-4 text-step-4 text-ink">{{ study.headline }}</h1>
          <p class="mt-6 max-w-[52ch] text-step-1 leading-snug text-muted">{{ project.outcome }}</p>
        </div>
        <div class="lg:col-span-6">
          <ProjectVisual :project="project" :aspect="frameAspect(project)" sizes="(min-width: 1024px) 720px, 100vw" />
        </div>
      </div>
      <dl class="mt-12 grid gap-6 rounded-xl2 border border-line bg-surface p-6 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt class="label">{{ t('caseStudy.client') }}</dt>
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
    <section class="container-x mt-14" :aria-label="t('caseStudy.results')">
      <h2 class="heading mb-5 text-step-2 text-ink">{{ t('caseStudy.results') }}</h2>
      <ResultGrid :items="study.results" />
    </section>

    <!-- Product demos -->
    <section v-if="reel.length" class="container-x mt-20" :aria-label="t('demo.reel')">
      <div class="mb-6 grid gap-3 lg:grid-cols-12 lg:items-end">
        <h2 class="heading text-step-2 text-ink lg:col-span-7">{{ t('demo.reel') }}</h2>
        <p class="max-w-[52ch] text-[0.9375rem] text-muted lg:col-span-5">{{ t('demo.reelIntro') }}</p>
      </div>
      <DemoReel :videos="reel" />
    </section>

    <!-- Context / role / constraints -->
    <section class="container-x mt-24 grid gap-12 lg:grid-cols-12">
      <div class="space-y-10 lg:col-span-7">
        <div>
          <h2 class="heading text-step-1 text-ink">{{ t('caseStudy.context') }}</h2>
          <p class="mt-4 text-step-1 leading-[1.55] text-ink">{{ study.context }}</p>
        </div>
        <div>
          <h2 class="heading text-step-1 text-ink">{{ t('caseStudy.constraints') }}</h2>
          <ul class="mt-4 space-y-2 text-muted">
            <li v-for="c in study.constraints" :key="c" class="flex gap-3"><span aria-hidden="true" class="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-faint"></span>{{ c }}</li>
          </ul>
        </div>
      </div>
      <div class="lg:col-span-4 lg:col-start-9">
        <div class="rounded-xl2 border border-line bg-surface p-6">
          <h2 class="heading text-step-1 text-ink">{{ t('caseStudy.role') }}</h2>
          <ul class="mt-4 space-y-2 text-muted">
            <li v-for="r in study.role" :key="r" class="flex gap-3"><span aria-hidden="true" class="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>{{ r }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Architecture -->
    <section class="container-x mt-24">
      <h2 class="heading mb-5 text-step-2 text-ink">{{ t('caseStudy.architecture') }}</h2>
      <ArchDiagram :diagram="study.diagram" />
    </section>

    <!-- What I built -->
    <section class="container-x mt-24">
      <h2 class="heading text-step-1 text-ink">{{ t('caseStudy.built') }}</h2>
      <div class="mt-6 grid gap-px overflow-hidden rounded-xl2 border border-line bg-line md:grid-cols-2">
        <div
          v-for="(b, i) in study.build"
          :key="b.title"
          v-reveal="i * 60"
          class="bg-surface p-7"
          :class="study.build.length % 2 === 1 && i === study.build.length - 1 && 'md:col-span-2'"
        >
          <span class="grid h-8 w-8 place-items-center rounded-full bg-brand-soft text-[0.875rem] font-bold text-brand" aria-hidden="true">{{ i + 1 }}</span>
          <h3 class="heading mt-4 text-step-1 text-ink">{{ b.title }}</h3>
          <p class="mt-3 text-muted">{{ b.body }}</p>
        </div>
      </div>
    </section>

    <!-- Decisions + reliability -->
    <section class="container-x mt-24 grid gap-14 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <h2 class="heading text-step-1 text-ink">{{ t('caseStudy.decisions') }}</h2>
        <ol class="mt-6 border-t border-line">
          <li v-for="(d, i) in study.decisions" :key="d.title" v-reveal="i * 60" class="grid gap-2 border-b border-line py-6 sm:grid-cols-[3rem_1fr]">
            <span class="text-[0.875rem] font-bold text-brand">{{ i + 1 }}</span>
            <div>
              <h3 class="heading text-step-1 text-ink">{{ d.title }}</h3>
              <p class="mt-2 text-muted">{{ d.body }}</p>
            </div>
          </li>
        </ol>
      </div>
      <aside class="lg:col-span-4 lg:col-start-9">
        <div class="rounded-xl2 bg-night p-7 text-night-ink">
          <h2 class="heading text-step-1 text-lemon">{{ t('caseStudy.reliability') }}</h2>
          <ul class="mt-5 space-y-3 text-[0.95rem]">
            <li v-for="r in study.reliability" :key="r" class="flex gap-3">
              <span aria-hidden="true" class="text-ok">✓</span><span class="text-night-ink/85">{{ r }}</span>
            </li>
          </ul>
        </div>
      </aside>
    </section>

    <!-- Media -->
    <section class="container-x mt-24">
      <h2 class="heading mb-6 text-step-2 text-ink">{{ t('caseStudy.media') }}</h2>
      <div class="grid items-start gap-x-8 gap-y-14 md:grid-cols-2">
        <template v-for="(m, i) in study.media" :key="i">
          <div v-if="m.kind === 'video'" class="md:col-span-2">
            <VideoPlayer :src="m.src" :poster="m.poster" :caption="m.caption" />
          </div>
          <figure v-else v-reveal :class="gallery[i]?.wide && 'md:col-span-2'">
            <div class="overflow-hidden rounded-xl2 border border-line bg-surface p-1.5 shadow-soft">
              <MediaImage
                :image-key="m.key"
                :alt="m.alt"
                :sizes="gallery[i]?.wide ? '(min-width: 768px) 1200px, 100vw' : '(min-width: 768px) 600px, 100vw'"
                :img-class="
                  gallery[i]?.tall
                    ? 'mx-auto max-h-[560px] w-auto rounded-[calc(var(--radius)-0.375rem)]'
                    : 'w-full rounded-[calc(var(--radius)-0.375rem)]'
                "
              />
            </div>
            <figcaption v-if="m.caption" class="mt-3 text-sm text-muted">{{ m.caption }}</figcaption>
          </figure>
        </template>
      </div>
    </section>

    <!-- Next -->
    <section class="container-x mt-24 grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <h2 class="heading text-step-1 text-ink">{{ t('caseStudy.next') }}</h2>
        <p class="heading mt-4 text-step-2 text-ink">{{ study.next }}</p>
        <div v-if="primaryCta" class="mt-8">
          <ButtonLink :href="primaryCta.href" :kind="primaryCta.kind" :download="primaryCta.download">{{ primaryCta.label }}</ButtonLink>
        </div>
      </div>
      <RouterLink
        v-if="nextProject"
        :to="`/work/${nextProject.slug}`"
        class="group rounded-xl2 border border-line bg-surface p-7 transition-[border-color,box-shadow] hover:border-brand/50 hover:shadow-soft lg:col-span-5 lg:col-start-8"
      >
        <p class="label">{{ t('caseStudy.nextCase') }} →</p>
        <p class="heading mt-3 text-step-2 text-ink transition-colors group-hover:text-brand">{{ nextProject.title }}</p>
        <p class="mt-2 text-[0.9375rem] text-muted">{{ nextProject.outcome }}</p>
      </RouterLink>
    </section>

    <!-- Every case study ends on a way to start one: booking first, a message second. -->
    <section class="container-x mt-16" aria-labelledby="case-cta-title">
      <div class="on-brand-surface flex flex-col gap-6 rounded-xl2 bg-brand p-7 text-on-brand sm:p-9 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-[46ch]">
          <h2 id="case-cta-title" class="heading text-step-2">{{ t('caseStudy.ctaTitle') }}</h2>
          <p class="mt-3 text-on-brand/85">{{ t('caseStudy.ctaBody') }}</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <ButtonLink :href="bookingHref()" kind="light">{{ t('caseStudy.ctaBook') }}</ButtonLink>
          <ButtonLink :href="`${home}#contact`" kind="ghost" class="!border-on-brand/40 !bg-transparent !text-on-brand hover:!bg-on-brand/10">{{ t('caseStudy.ctaWrite') }}</ButtonLink>
        </div>
      </div>
    </section>
  </article>

  <section v-else class="container-x py-section">
    <p class="display text-step-3">{{ t('caseStudy.notFound') }}</p>
    <RouterLink :to="home" class="link-underline mt-6 inline-block">{{ t('notFound.home') }}</RouterLink>
  </section>
</template>
