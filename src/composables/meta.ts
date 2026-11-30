const SITE = 'https://alaaotay.netlify.app'

function setMeta(selector: string, attr: 'content' | 'href', value: string): void {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

/** index=false adds a noindex robots tag (soft-404 pages); true removes it. */
export function setRobots(index: boolean): void {
  let tag = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
  if (index) {
    tag?.remove()
    return
  }
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = 'robots'
    document.head.appendChild(tag)
  }
  tag.content = 'noindex'
}

/** Update title, description, canonical and social tags for the current page. */
export function setPageMeta(title: string, description: string, path: string): void {
  setRobots(true)
  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[property="og:title"]', 'content', title)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:url"]', 'content', `${SITE}${path}`)
  setMeta('link[rel="canonical"]', 'href', `${SITE}${path}`)
}

export function formatMonth(ym: string, locale: string): string {
  const [y, m] = ym.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, (m || 1) - 1, 1))
  )
}
