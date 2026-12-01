import { computed, nextTick, ref, type ComputedRef } from 'vue'
import type { Router } from 'vue-router'
import { PROFILES, DEFAULT_PROFILE, PROFILE_IDS, isProfileEnabled, profilePath } from '@/content/profiles'
import type { ProfileConfig, ProfileId } from '@/content/types'

const STORAGE_KEY = 'ao.profile'

function isProfileId(v: unknown): v is ProfileId {
  return typeof v === 'string' && (PROFILE_IDS as readonly string[]).includes(v) && isProfileEnabled(v as ProfileId)
}

function readStored(): ProfileId {
  try {
    const v = sessionStorage.getItem(STORAGE_KEY)
    return isProfileId(v) ? v : DEFAULT_PROFILE
  } catch {
    return DEFAULT_PROFILE
  }
}

/** Last profile the visitor chose; survives navigation to case studies within the session. */
const active = ref<ProfileId>(typeof window === 'undefined' ? DEFAULT_PROFILE : readStored())

export function setActiveProfile(id: ProfileId): void {
  active.value = id
  try {
    sessionStorage.setItem(STORAGE_KEY, id)
  } catch {
    /* storage unavailable */
  }
}

type DocWithVT = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown }

export function withViewTransition(update: () => Promise<void>): void {
  const doc = document as DocWithVT
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (doc.startViewTransition && !reduced) doc.startViewTransition(update)
  else void update()
}

export function useProfile(router: Router): {
  id: ComputedRef<ProfileId>
  config: ComputedRef<ProfileConfig>
  switchTo: (id: ProfileId) => void
} {
  const id = computed(() => active.value)
  const config = computed(() => PROFILES[active.value])

  function switchTo(next: ProfileId): void {
    if (next === active.value && router.currentRoute.value.path === profilePath(next)) return
    withViewTransition(async () => {
      setActiveProfile(next)
      await router.push({ path: profilePath(next), hash: router.currentRoute.value.hash })
      await nextTick()
    })
  }

  return { id, config, switchTo }
}
