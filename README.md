# Alaa Otay · portfolio

![Portfolio preview](public/og.jpg)

Live: **https://alaaotay.netlify.app** · one site, three readers:

| Link | For | What changes |
|---|---|---|
| [`/freelance`](https://alaaotay.netlify.app/freelance) | Freelance clients | Packages, process, automation proof, "book a call" |
| [`/startups`](https://alaaotay.netlify.app/startups) | Founders and CTOs | Shipped products, ownership, fractional CTO / founding engineer |
| [`/hire`](https://alaaotay.netlify.app/hire) | Recruiters and hiring managers | Case studies, experience, CV first |
| [`/cv`](https://alaaotay.netlify.app/cv) | Anyone | Printable CV generated from the same content as the site |

Each profile swaps the headline, the proof ledger, the project order, the services, the FAQ and the main call to action. Send the matching link in a proposal or an application.

## Stack

Vue 3 (`<script setup>`), TypeScript, Vite, Tailwind CSS, vue-router, vue-i18n (EN/FR), Vitest, Playwright. Fonts are self-hosted (Gloock, Geist, Geist Mono). No trackers, no external scripts.

## Structure

```
src/
  content/          typed content: profiles.ts (per-audience config), en/ and fr/ bundles, media registry, links
  components/
    layout/         nav, footer, command palette (Ctrl/Cmd + K)
    sections/       hero, work, full cycle, services, process, production story, experience, FAQ, contact
    ui/             proof ledger, architecture diagram (SVG from data), video player, buttons
  views/            home, case study (/work/:slug), CV, 404
  i18n/             UI strings (EN/FR)
  lib/figure.ts     number parsing for count-up animations
tests/unit/         profile routing, content integrity (EN/FR parity, ids, media keys), i18n parity, figures
scripts/check.mjs   Playwright smoke check: 8 pages × 3 viewports × 2 themes, overflow + console errors
public/_headers     CSP and security headers for Netlify
```

## Editing content

- Projects, case studies, metrics: `src/content/en/*.ts` and the mirror in `src/content/fr/*.ts`. Ids must match; `npm test` fails if they drift.
- Which projects and metrics each audience sees first: `src/content/profiles.ts`.
- Contact points and the booking link: `src/content/links.ts` (set `booking` to a Cal.com or Calendly URL to replace the email fallback).
- Images: drop a WebP into `src/assets/media/` and add its size to `src/content/media.ts`.

## Commands

```bash
npm install
npm run dev          # local dev server
npm test             # unit tests
npm run build        # type-check + production build (what Netlify runs)
npm run preview      # serve dist/ on :4173
node scripts/check.mjs http://localhost:4173 check-out   # browser smoke check
```

## Licence

Code: MIT. Content, images and case-study text: © Alaa Otay, all rights reserved.
