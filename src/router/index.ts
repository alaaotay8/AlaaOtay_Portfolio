import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { PROFILES, PROFILE_IDS, SELECTABLE_PROFILES, isProfileEnabled, resolveProfile } from '@/content/profiles'
import { setActiveProfile } from '@/composables/useProfile'

/** Only switched-on audience pages get a URL; switched-off ones send visitors home. */
const profileParam = SELECTABLE_PROFILES.length ? `/:profile(${SELECTABLE_PROFILES.join('|')})?` : '/'
const disabledRedirects = PROFILE_IDS.filter((id) => !isProfileEnabled(id)).map((id) => ({
  path: PROFILES[id].path,
  redirect: '/'
}))

function isHome(route: RouteLocationNormalized): boolean {
  return route.name === 'home'
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // One record for all profiles so the home view is reused (no remount) when switching.
    { path: profileParam, name: 'home', component: HomeView },
    ...disabledRedirects,
    { path: '/work/:slug', name: 'case', component: () => import('@/views/CaseStudyView.vue') },
    { path: '/cv', name: 'cv', component: () => import('@/views/CvView.vue') },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 72 }
    if (isHome(to) && isHome(from) && to.path !== from.path) return false
    // First load already starts at the top; scrolling there anyway forces a layout before first paint.
    if (!from.matched.length) return false
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (isHome(to)) setActiveProfile(resolveProfile(to.path))
})

export default router
