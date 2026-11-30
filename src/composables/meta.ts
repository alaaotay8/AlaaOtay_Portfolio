const SITE = 'https://alaaotay.netlify.app'

function setMeta(selector: string, attr: 'content' | 'href', value: string): void {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

/** Update title, description, canonical and social tags for the current page. */
export function setPageMeta(title: string, description: string, path: string): void {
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
