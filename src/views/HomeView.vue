<script setup lang="ts">
import { computed, watchEffect, type Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useContent } from '@/content'
import { useProfile } from '@/composables/useProfile'
import { setPageMeta } from '@/composables/meta'
import type { SectionId } from '@/content/types'
import HeroSection from '@/components/sections/HeroSection.vue'
import WorkSection from '@/components/sections/WorkSection.vue'
import CycleSection from '@/components/sections/CycleSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import ProcessSection from '@/components/sections/ProcessSection.vue'
import StorySection from '@/components/sections/StorySection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import FaqSection from '@/components/sections/FaqSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import TrustSection from '@/components/sections/TrustSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import MobileCta from '@/components/sections/MobileCta.vue'
import IntroVideo from '@/components/sections/IntroVideo.vue'

const SECTION_COMPONENTS: Readonly<Record<SectionId, Component>> = {
  work: WorkSection,
  cycle: CycleSection,
  services: ServicesSection,
  process: ProcessSection,
  story: StorySection,
  experience: ExperienceSection,
  faq: FaqSection,
  about: AboutSection,
  trust: TrustSection,
  contact: ContactSection
}

const route = useRoute()
const router = useRouter()
const content = useContent()
const { id, config } = useProfile(router)

const sections = computed(() =>
  config.value.sections.map((s) => ({ id: s, component: SECTION_COMPONENTS[s] }))
)

watchEffect(() => {
  const copy = content.value.profiles[id.value]
  setPageMeta(copy.seoTitle, copy.seoDescription, route.path)
})
</script>

<template>
  <div>
    <HeroSection />
    <IntroVideo />
    <component :is="s.component" v-for="s in sections" :key="s.id" />
    <MobileCta />
  </div>
</template>
