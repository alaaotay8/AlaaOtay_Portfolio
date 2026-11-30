import type { Directive } from 'vue'

let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
  }
  return observer
}

/** Call once at startup: enables hidden-until-revealed styles only when reveal can work. */
export function enableReveal(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduced && getObserver()) document.documentElement.classList.add('reveal-ready')
}

/** v-reveal or v-reveal="120" (delay in ms). */
export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.setAttribute('data-reveal', '')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    const obs = getObserver()
    if (obs) obs.observe(el)
    else el.classList.add('is-revealed')
  },
  unmounted(el) {
    observer?.unobserve(el)
  }
}
