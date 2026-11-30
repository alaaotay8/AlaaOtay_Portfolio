/** Public contact points. Kept in one place so the site, CV page and JSON-LD agree. */
export const LINKS = {
  email: 'alaaotay8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alaa-otay8',
  github: 'https://github.com/alaaotay8',
  whatsapp: 'https://wa.me/21654056747',
  site: 'https://alaaotay.netlify.app',
  /** Set to a Cal.com / Calendly URL to replace the mailto booking fallback. */
  booking: '',
  cv: { en: '/cv_en.pdf', fr: '/cv_fr.pdf' }
} as const

export function bookingHref(subject: string): string {
  if (LINKS.booking) return LINKS.booking
  return `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}`
}

export function mailto(subject: string): string {
  return `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}`
}
