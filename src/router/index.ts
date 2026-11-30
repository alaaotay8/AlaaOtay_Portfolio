import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { resolveProfile } from '@/content/profiles'
import { setActiveProfile } from '@/composables/useProfile'

function isHome(route: RouteLocationNormalized): boolean {
  return route.name === 'home'
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // One record for all profiles so the home view is reused (no remount) when switching.
    { path: '/:profile(freelance|startups|hire)?', name: 'home', component: HomeView },
    { path: '/work/:slug', name: 'case', component: () => import('@/views/CaseStudyView.vue') },
    { path: '/cv', name: 'cv', component: () => import('@/views/CvView.vue') },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 72 }
    if (isHome(to) && isHome(from) && to.path !== from.path) return false
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (isHome(to)) setActiveProfile(resolveProfile(to.path))
})

export default router
