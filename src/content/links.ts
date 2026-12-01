/** Public contact points. Kept in one place so the site, CV page and JSON-LD agree. */
export const LINKS = {
  email: 'alaaotay8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alaa-otay8',
  github: 'https://github.com/alaaotay8',
  whatsapp: 'https://wa.me/21654056747',
  site: 'https://alaaotay.netlify.app',
  mitusYoutube: 'https://www.youtube.com/@MitusAi-c7v',
  /** Google Calendar booking page. Empty → booking buttons scroll to the contact form. */
  booking: 'https://calendar.app.google/5aK1NEvGWGvE6DFb9',
  cv: { en: '/cv_en.pdf', fr: '/cv_fr.pdf' }
} as const

/** Calendar booking when configured, otherwise the on-page contact form (works on every device). */
export function bookingHref(): string {
  return LINKS.booking || '#contact'
}

export function mailto(subject: string): string {
  return `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}`
}
