<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProfile } from '@/composables/useProfile'
import { useProfileCtas } from '@/composables/useCtas'
import ButtonLink from '@/components/ui/ButtonLink.vue'

/**
 * Phones only: once the hero is out of view, the profile's main action stays one tap away.
 * Hides again when the contact section is on screen, so it never covers the form.
 */
const SHOW_AFTER_PX = 640

const { t } = useI18n()
const router = useRouter()
const { id } = useProfile(router)
const ctas = useProfileCtas(id)
const primary = computed(() => ctas.value[0])

const pastHero = ref(false)
const contactVisible = ref(false)
let observer: IntersectionObserver | undefined

function onScroll(): void {
  pastHero.value = window.scrollY > SHOW_AFTER_PX
}

onMounted(() => {
  // Next frame, not during mount: reading scrollY here forced a layout on first render.
  requestAnimationFrame(onScroll)
  window.addEventListener('scroll', onScroll, { passive: true })
  const contact = document.getElementById('contact')
  if (contact) {
    observer = new IntersectionObserver(([e]) => (contactVisible.value = e.isIntersecting), { threshold: 0.05 })
    observer.observe(contact)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})

const shown = computed(() => pastHero.value && !contactVisible.value && !!primary.value)
</script>

<template>
  <Teleport to="body">
  <div
    class="mobile-cta fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden"
    :class="shown ? 'is-shown' : 'pointer-events-none'"
    :aria-hidden="!shown"
  >
    <div class="flex items-center justify-end gap-3">
      <!-- The note only fits beside the button on wider phones; the button already says "free call". -->
      <p class="hidden min-w-0 flex-1 text-[0.8125rem] leading-snug text-muted min-[430px]:block">
        <span class="status-dot mr-1.5 inline-block align-middle" aria-hidden="true"></span>{{ t('mobileCta.note') }}
      </p>
      <ButtonLink v-if="primary" class="w-full justify-center min-[430px]:w-auto" :href="primary.href" :kind="primary.kind === 'ghost' ? 'primary' : primary.kind" :download="primary.download" :tabindex="shown ? 0 : -1">{{
        primary.label
      }}</ButtonLink>
    </div>
  </div>
  </Teleport>
</template>

<style scoped>
.mobile-cta {
  transform: translate3d(0, 110%, 0);
  transition: transform 320ms var(--ease-out);
}

.mobile-cta.is-shown {
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .mobile-cta {
    transition: none;
  }
}
</style>
