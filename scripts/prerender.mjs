/**
 * Post-build: gives every public URL its own HTML so crawlers that don't run JavaScript
 * (most AI answer engines, link previews) see real content, not an empty <div id="app">.
 *
 * For each route it writes dist/<route>.html with the page's own title, description,
 * canonical, hreflang and JSON-LD, plus a text version of the page inside #app. Vue clears
 * #app when it mounts, so visitors only ever see the app; the text is screen-reader-only
 * until then. Also writes sitemap.xml (with French alternates), llms.txt and _redirects.
 *
 *   node scripts/prerender.mjs        (runs after `vite build`)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SITE = 'https://alaaotay.netlify.app'

const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom' })
const { getContent } = await vite.ssrLoadModule('/src/content/index.ts')
const { PROFILES, PROFILE_IDS, isProfileEnabled, profilePath } = await vite.ssrLoadModule('/src/content/profiles.ts')
const { LINKS } = await vite.ssrLoadModule('/src/content/links.ts')
const { INTRO_MEDIA, INTRO_PUBLISHED } = await vite.ssrLoadModule('/src/content/introMedia.ts')
await vite.close()

const c = getContent('en')
const template = readFileSync(join(DIST, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])
const metric = (m) => (m ? `${m.value} ${m.label}${m.note ? ` (${m.note})` : ''}` : '')
/** "€2,500 – €6,000 first version" → [2500, 6000] */
const priceRange = (p) => (p.match(/\d[\d,]*/g) ?? []).map((n) => Number(n.replace(/,/g, '')))

const enabledProfiles = PROFILE_IDS.filter(isProfileEnabled)
const caseSlugs = c.projects.filter((p) => c.caseStudies[p.slug]).map((p) => p.slug)
const servicesFor = (id) => PROFILES[id].services.flatMap((sid) => c.services.filter((s) => s.id === sid))
const projectsFor = (id) => PROFILES[id].ranking.map((slug) => c.projects.find((p) => p.slug === slug)).filter(Boolean)
const faqFor = (id) => PROFILES[id].faq.map((fid) => c.faq.find((f) => f.id === fid)).filter(Boolean)
const allPriced = c.services.filter((s) => s.price)

// ---------- JSON-LD ----------
const person = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: c.about.name,
  jobTitle: 'Full-stack, AI automation and GTM engineer',
  url: SITE,
  email: `mailto:${LINKS.email}`,
  image: `${SITE}/og.jpg`,
  worksFor: [
    { '@type': 'Organization', name: 'eSteps Health' },
    { '@type': 'Organization', name: 'Mitus AI', url: 'https://mitus.ai' }
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'ISIMM, University of Monastir' },
  address: { '@type': 'PostalAddress', addressLocality: 'Monastir', addressCountry: 'TN' },
  knowsLanguage: ['ar', 'en', 'fr'],
  sameAs: [LINKS.linkedin, LINKS.github],
  knowsAbout: ['MVP development', 'n8n automation', 'AI agents', 'RAG', 'GTM engineering', 'Outbound automation', 'Computer vision', 'FastAPI', 'Vue', 'React', 'PostgreSQL', 'Supabase']
}

const service = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#service`,
  name: 'Alaa Otay · MVPs, AI automation and GTM engines',
  url: `${SITE}/freelance`,
  provider: { '@id': `${SITE}/#person` },
  areaServed: 'Worldwide',
  availableLanguage: ['English', 'French', 'Arabic'],
  priceRange: `€${Math.min(...allPriced.map((s) => priceRange(s.price)[0]))} – €${Math.max(...allPriced.map((s) => priceRange(s.price).at(-1))).toLocaleString('en')}`,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Packages',
    itemListElement: allPriced.map((s) => {
      const [min, max] = priceRange(s.price)
      return {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.outcome },
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'EUR', minPrice: min, maxPrice: max ?? min }
      }
    })
  }
}

function jsonLd(page, extra = []) {
  const graph = [person, service, { '@type': 'WebPage', url: page.url, name: page.title, description: page.description, inLanguage: 'en', about: { '@id': `${SITE}/#person` } }, ...extra]
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`
}

const faqLd = (faq) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
})

const introCut = INTRO_MEDIA.landscape
const videoLd = {
  '@type': 'VideoObject',
  '@id': `${SITE}/#intro-video`,
  name: `${c.about.name} · ${c.intro.title}`,
  description: c.intro.lede,
  thumbnailUrl: `${SITE}${introCut.poster}`,
  contentUrl: `${SITE}${introCut.src}`,
  uploadDate: INTRO_PUBLISHED,
  duration: introCut.isoDuration,
  inLanguage: 'en',
  transcript: c.intro.transcript.join(' '),
  author: { '@id': `${SITE}/#person` }
}

function introHtml() {
  return `<section><h2>${esc(c.intro.title)}</h2><p>${esc(c.intro.lede)}</p><p><a href="${introCut.src}">Watch the intro film (${esc(introCut.length)})</a></p><h3>Transcript</h3><p>${esc(c.intro.transcript.join(' '))}</p></section>`
}

// ---------- static body ----------
function contactHtml() {
  return `<section><h2>Contact</h2><p><a href="mailto:${esc(LINKS.email)}">${esc(LINKS.email)}</a> · <a href="${esc(LINKS.booking)}">Book a free 30-minute call</a> · <a href="${esc(LINKS.linkedin)}">LinkedIn</a> · <a href="${esc(LINKS.github)}">GitHub</a></p></section>`
}

function profileBody(id) {
  const copy = c.profiles[id]
  const services = servicesFor(id)
    .map((s) => `<li><h3>${esc(s.name)}</h3><p>${esc([s.price, s.timeline].filter(Boolean).join(' · '))}</p><p>${esc(s.outcome)}</p><p>Proof: ${esc(s.proof)}</p></li>`)
    .join('')
  const work = projectsFor(id)
    .map((p) => `<li><a href="/work/${esc(p.slug)}">${esc(p.title)}</a>: ${esc(p.outcome)} ${esc(metric(p.metric))}</li>`)
    .join('')
  const faq = faqFor(id)
    .map((f) => `<dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd>`)
    .join('')
  return `<h1>${esc(copy.headline)}</h1><p>${esc(copy.lede)}</p><p>${esc(copy.note)}</p>${introHtml()}
<section><h2>${esc(copy.servicesTitle)}</h2><ul>${services}</ul></section>
<section><h2>${esc(copy.workTitle)}</h2><ul>${work}</ul></section>
<section><h2>FAQ</h2><dl>${faq}</dl></section>${contactHtml()}`
}

function caseBody(slug) {
  const p = c.projects.find((x) => x.slug === slug)
  const s = c.caseStudies[slug]
  const results = s.results.map((m) => `<li>${esc(metric(m))}</li>`).join('')
  return `<h1>${esc(p.title)}: ${esc(s.headline)}</h1><p>${esc(p.client)} · ${esc(p.period)}</p><p>${esc(s.context)}</p>
<section><h2>My role</h2><ul>${s.role.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
<section><h2>Results</h2><ul>${results}</ul></section><p>Stack: ${esc(p.stack.join(', '))}</p>${contactHtml()}`
}

function cvBody() {
  const jobs = c.experience
    .map((j) => `<li><h3>${esc(j.role)} · ${esc(j.company)}</h3><p>${esc(j.start)} – ${esc(j.end ?? 'present')} · ${esc(j.place)}</p><p>${esc(j.summary)}</p></li>`)
    .join('')
  return `<h1>${esc(c.about.name)} · CV</h1><section><h2>Experience</h2><ul>${jobs}</ul></section><p><a href="/cv_en.pdf">CV (PDF, English)</a> · <a href="/cv_fr.pdf">CV (PDF, français)</a></p>${contactHtml()}`
}

// ---------- pages ----------
const pages = [
  ...enabledProfiles.map((id) => {
    const copy = c.profiles[id]
    const path = profilePath(id)
    return { path, title: copy.seoTitle, description: copy.seoDescription, body: profileBody(id), extra: [faqLd(faqFor(id)), videoLd] }
  }),
  ...caseSlugs.map((slug) => {
    const p = c.projects.find((x) => x.slug === slug)
    const s = c.caseStudies[slug]
    return {
      path: `/work/${slug}`,
      title: `${p.title} · ${s.headline} · Alaa Otay`,
      description: s.context.slice(0, 155),
      body: caseBody(slug),
      extra: [{ '@type': 'Article', headline: `${p.title}: ${s.headline}`, author: { '@id': `${SITE}/#person` }, about: p.title, url: `${SITE}/work/${slug}` }]
    }
  }),
  { path: '/cv', title: `${c.about.name} · CV`, description: c.profiles.default.seoDescription, body: cvBody(), extra: [] }
]

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: pattern not found in index.html: ${pattern}`)
  return html.replace(pattern, replacement)
}

for (const page of pages) {
  const url = `${SITE}${page.path === '/' ? '/' : page.path}`
  const full = { ...page, url }
  let html = template
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
  html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(page.description)}$2`)
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`)
  html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(page.description)}$2`)
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  html = setTag(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => jsonLd(full, page.extra))
  const alternates = [`<link rel="alternate" hreflang="en" href="${url}" />`, `<link rel="alternate" hreflang="fr" href="${url}?lang=fr" />`, `<link rel="alternate" hreflang="x-default" href="${url}" />`].join('\n    ')
  html = html.replace('</head>', `    ${alternates}\n  </head>`)
  html = setTag(html, /<div id="app"><\/div>/, `<div id="app"><div class="sr-only" data-prerender>${page.body}</div></div>`)
  // <route>.html, not <route>/index.html: Netlify serves /freelance from freelance.html without a
  // trailing-slash redirect, so the URL stays equal to the canonical.
  const out = page.path === '/' ? join(DIST, 'index.html') : join(DIST, `${page.path.slice(1)}.html`)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

// ---------- sitemap, redirects, llms.txt ----------
const today = new Date().toISOString().slice(0, 10)
const urls = pages
  .map((p) => {
    const loc = `${SITE}${p.path}`
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${loc}"/><xhtml:link rel="alternate" hreflang="fr" href="${loc}?lang=fr"/></url>`
  })
  .join('\n')
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`)

const off = PROFILE_IDS.filter((id) => !isProfileEnabled(id)).map((id) => `${PROFILES[id].path}  /  301`)
const rewrites = pages.filter((p) => p.path !== '/').map((p) => `${p.path}  ${p.path}.html  200`)
writeFileSync(join(DIST, '_redirects'), [...off, ...rewrites, '/*  /index.html  200', ''].join('\n'))

const freelance = isProfileEnabled('freelance') ? 'freelance' : 'default'
const llms = `# ${c.about.name}

> Full-stack, AI automation and GTM engineer in Monastir, Tunisia (UTC+1). Builds MVPs, n8n and AI automations and outbound GTM engines, and works as a fractional CTO. Day job: full-time and remote at eSteps Health and Mitus AI (CTO). Client projects run on weekday evenings and weekends, one at a time. Site in English and French (add ?lang=fr).

## Intro film

- [Watch the intro film (${introCut.length})](${SITE}${introCut.src}): ${c.intro.lede}
- Transcript: ${c.intro.transcript.join(' ')}

## Services and typical budgets (EUR)

${servicesFor(freelance).concat(servicesFor('startups').filter((s) => !servicesFor(freelance).includes(s))).filter((s) => s.price).map((s) => `- ${s.name}: ${s.price} · ${s.timeline}. ${s.outcome}`).join('\n')}

## Selected work

${caseSlugs.map((slug) => { const p = c.projects.find((x) => x.slug === slug); return `- [${p.title}](${SITE}/work/${slug}): ${p.outcome}${p.metric ? ` ${metric(p.metric)}.` : ''}` }).join('\n')}

## FAQ

${faqFor(freelance).map((f) => `- ${f.q} ${f.a}`).join('\n')}

## Contact

- Email: ${LINKS.email}
- Book a free 30-minute call: ${LINKS.booking}
- LinkedIn: ${LINKS.linkedin}
- GitHub: ${LINKS.github}
- CV: ${SITE}/cv_en.pdf (English), ${SITE}/cv_fr.pdf (French)
`
writeFileSync(join(DIST, 'llms.txt'), llms)

console.log(`prerender: ${pages.length} pages, sitemap, _redirects, llms.txt`)
