# Portfolio redesign 2026 implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the "Editorial Control Room" portfolio with 3 audience profiles (freelance / startups / hire), 6 case studies, EN/FR, deployed to Netlify from `main`.

**Architecture:** Vue 3 SPA. Typed content modules per locale feed presentational section components. A profile layer (route → profile config) reorders sections, swaps hero copy, CTAs, metrics and project ranking. Motion is CSS + IntersectionObserver with reduced-motion fallbacks.

**Tech stack:** Vue 3.5, TypeScript, Vite 5, Tailwind 3, vue-router 4, vue-i18n 9, Vitest 3, Fontsource (Instrument Serif, Geist, Geist Mono), Pillow (image prep), Playwright (browser check).

Spec: `docs/superpowers/specs/2026-11-30-portfolio-redesign-design.md`

---

## File map

```
src/
  main.ts                         app bootstrap (router, i18n, reveal directive, fonts)
  App.vue                         shell: StatusBar, NavBar, RouterView, Footer, CommandPalette
  router/index.ts                 routes: / /freelance /startups /hire /work/:slug /cv, 404
  styles/tokens.css               color/type/space tokens (dark + light)
  styles/base.css                 base, texture, utilities, reveal + keyframes
  content/types.ts                content types (Profile, Project, CaseStudy, Service, ...)
  content/profiles.ts             profile ids, routes, section order, ranking, metric ids
  content/links.ts                email, socials, booking URL, CV paths
  content/en/*.ts, fr/*.ts        hero, projects, caseStudies, services, experience, faq, capabilities
  content/index.ts                useContent(): locale → content bundle
  composables/useProfile.ts       route → profile, switch with view transition, persist
  composables/useTheme.ts         dark/light, persisted, system default
  composables/useReveal.ts        v-reveal directive
  composables/useCountUp.ts       number count-up on view
  i18n/index.ts, en.ts, fr.ts     UI strings
  components/layout/              StatusBar, NavBar, SiteFooter, CommandPalette, LangSwitch, ThemeSwitch
  components/ui/                  MetricTile, Chip, SectionHeader, ButtonLink, ArchDiagram, VideoPlayer
  components/sections/            Hero, ProfileSwitcher, SelectedWork, WorkCard, FullCycle, Services,
                                  Process, ProductionStory, Experience, Faq, Contact, ContactForm
  views/HomeView.vue              renders sections in profile order
  views/CaseStudyView.vue         /work/:slug
  views/CvView.vue                printable résumé
  views/NotFoundView.vue
  assets/img/...                  processed WebP
public/ _redirects _headers robots.txt sitemap.xml og.jpg cv_en.pdf cv_fr.pdf
scripts/prep-images.py            Pillow conversion (source paths → WebP 1x/2x)
tests/unit/*.spec.ts              Vitest
```

## Tasks

### Task 1: Toolchain

- [ ] Remove `aos`, `@vueuse/motion`, old fonts. Add `@fontsource/instrument-serif`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, dev `vitest@^3`, `@vue/test-utils`, `jsdom`.
- [ ] Add scripts: `"test": "vitest run"`.
- [ ] `vite.config.ts`: add `test: { environment: 'jsdom' }`.
- [ ] Run `npm install` then `npm run type-check`. Expected: passes on the old code.
- [ ] Commit `chore: toolchain for redesign`.

### Task 2: Content types + profiles (TDD)

- [ ] Write `tests/unit/profiles.spec.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { PROFILES, resolveProfile, DEFAULT_PROFILE } from '@/content/profiles'

describe('resolveProfile', () => {
  it('maps profile routes to profile ids', () => {
    expect(resolveProfile('/freelance')).toBe('freelance')
    expect(resolveProfile('/startups')).toBe('startups')
    expect(resolveProfile('/hire')).toBe('hire')
  })
  it('falls back to default for other paths', () => {
    expect(resolveProfile('/')).toBe(DEFAULT_PROFILE)
    expect(resolveProfile('/work/mitus-ai')).toBe(DEFAULT_PROFILE)
  })
  it('every profile lists every home section exactly once', () => {
    const all = new Set(PROFILES.default.sections)
    for (const p of Object.values(PROFILES)) {
      expect(new Set(p.sections)).toEqual(all)
      expect(p.sections.length).toBe(all.size)
    }
  })
})
```

- [ ] Run `npm test`. Expected: FAIL, module not found.
- [ ] Implement `src/content/types.ts` and `src/content/profiles.ts`.
- [ ] Run `npm test`. Expected: PASS. Commit `feat: profile model`.

### Task 3: Content EN + FR (TDD)

- [ ] Write `tests/unit/content.spec.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { getContent } from '@/content'
import { PROFILES } from '@/content/profiles'

const en = getContent('en')
const fr = getContent('fr')

describe('content integrity', () => {
  it('every ranked project exists in both locales', () => {
    for (const p of Object.values(PROFILES)) {
      for (const slug of p.ranking) {
        expect(en.projects.find((x) => x.slug === slug), `en:${slug}`).toBeTruthy()
        expect(fr.projects.find((x) => x.slug === slug), `fr:${slug}`).toBeTruthy()
      }
    }
  })
  it('locales have the same projects, case studies, metrics and services', () => {
    expect(fr.projects.map((p) => p.slug)).toEqual(en.projects.map((p) => p.slug))
    expect(Object.keys(fr.caseStudies)).toEqual(Object.keys(en.caseStudies))
    expect(Object.keys(fr.metrics)).toEqual(Object.keys(en.metrics))
    expect(fr.services.map((s) => s.id)).toEqual(en.services.map((s) => s.id))
  })
  it('every profile metric id resolves', () => {
    for (const p of Object.values(PROFILES)) {
      for (const id of p.metrics) expect(en.metrics[id], id).toBeTruthy()
    }
  })
  it('every case-study project has a case study', () => {
    for (const p of en.projects.filter((x) => x.caseStudy)) {
      expect(en.caseStudies[p.slug], p.slug).toBeTruthy()
    }
  })
})
```

- [ ] Run, expect FAIL. Write `src/content/en/*`, `src/content/fr/*`, `src/content/index.ts`. Run, expect PASS. Commit `feat: 2026 content EN/FR`.

### Task 4: i18n UI strings parity (TDD)

- [ ] Test `tests/unit/i18n.spec.ts`: flatten keys of `en.ts` and `fr.ts`, expect equal sets.
- [ ] Implement `src/i18n/{index,en,fr}.ts`. Run, PASS. Commit.

### Task 5: Design tokens, base styles, composables

- [ ] `styles/tokens.css` (dark default on `:root`, light on `[data-theme=light]`), `styles/base.css`, Tailwind config mapping tokens.
- [ ] `useTheme`, `useProfile`, `useReveal` (directive), `useCountUp`.
- [ ] Test `tests/unit/useProfile.spec.ts` for `profileRoute(id)` round-trip with `resolveProfile`.
- [ ] Commit `feat: design system + composables`.

### Task 6: Layout shell

- [ ] StatusBar, NavBar (sections + profile-aware CTA), SiteFooter, LangSwitch, ThemeSwitch, CommandPalette (⌘K / Ctrl+K and visible button, focus trap, Esc closes).
- [ ] App.vue wiring, router with scroll behavior (hash anchors, top on route change).
- [ ] Commit.

### Task 7: Home sections

- [ ] Hero + ProfileSwitcher (radiogroup semantics, arrow keys), metric strip.
- [ ] SelectedWork + WorkCard, more-work list.
- [ ] FullCycle (10 stages, animated rail).
- [ ] Services (per profile mode), Process, ProductionStory, Experience (+ education, languages, certifications), Faq (details/summary), Contact + ContactForm (Web3Forms, honeypot, profile field, success/error states).
- [ ] HomeView renders `PROFILES[profile].sections`.
- [ ] Commit per 2–3 sections.

### Task 8: Case study page + ArchDiagram + VideoPlayer

- [ ] ArchDiagram: props `{ nodes: {id,label,sub?,x,y,tone?}[], edges: {from,to,label?}[] }`, viewBox from data, draw on view, packets with `offset-path`.
- [ ] CaseStudyView: sections per spec, prev/next case study, CTA per profile.
- [ ] Commit.

### Task 9: CV page

- [ ] CvView from content (experience, education, skills, selected work), print CSS (A4, no nav), "Download PDF" links to `public/cv_*.pdf`, "Print / Save as PDF" button.
- [ ] Commit.

### Task 10: Media

- [ ] `scripts/prep-images.py`: list of (source, dest, width) → WebP q=80 at 1x and 2x.
- [ ] Run it, import images in content via `new URL(..., import.meta.url)` or static imports.
- [ ] Videos: compress with Playwright's ffmpeg if it supports the codec, else poster-only with an external link.
- [ ] Commit.

### Task 11: SEO, Netlify, a11y

- [ ] `index.html` meta, OG, JSON-LD. Per-route `document.title`.
- [ ] `public/_redirects`: `/*  /index.html  200`. `public/_headers`: CSP allowing self, Web3Forms, data: images.
- [ ] `robots.txt`, `sitemap.xml`, `og.jpg` (1200×630 generated with Pillow).
- [ ] Commit.

### Task 12: Verify

- [ ] `npm test` all pass. `npm run build` passes (type-check + build).
- [ ] Playwright script `scripts/check.mjs`: for `/`, `/freelance`, `/startups`, `/hire`, `/work/mitus-ai`, `/cv` at 375/768/1440, dark + light: screenshot, assert `scrollWidth <= innerWidth`, collect console errors. Review screenshots.
- [ ] Fix issues. Code review pass (code-reviewer agent). Commit.

### Task 13: Ship

- [ ] Merge `redesign-2026` → `main`, push to `origin` (`alaaotay8/AlaaOtay_Portfolio`). Netlify builds from `main` with `npm run build`, publish `dist`.
- [ ] Check the live site after the Netlify build.
