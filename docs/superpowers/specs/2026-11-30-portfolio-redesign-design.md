# Portfolio redesign 2026: design spec

Date: 2026-11-30 · Branch: `redesign-2026` · Deploy: GitHub `alaaotay8/AlaaOtay_Portfolio` → Netlify (`alaaotay.netlify.app`)

## Goal

Replace the Dec 2025 site with a 2026 portfolio that sells one engineer who takes a product from architecture to production (front, design, backend, security, DevOps, AI agents, ML/computer vision, data pipelines, n8n/GTM automation, ops) to three audiences:

| Profile | Route | Visitor wants | Primary CTA |
|---|---|---|---|
| Freelance client | `/freelance` | Outcome, scope, price signal, trust, fast reply | Book a free scoping call |
| Startup founder / CTO | `/startups` | Shipped products, ownership, speed, product sense, AI done right | Email / talk about a role |
| Big company / recruiter | `/hire` | Role + level, measured impact, scale, CV, eligibility | Download CV / contact |

`/` shows a balanced default and the profile switcher.

## Decisions (agreed with Alaa, 30 Nov 2026)

- **Employer work:** named and public-safe. eSteps Health and Mitus AI are named, with outcomes, numbers, public URLs and product screenshots. No code, internal docs or prices. Client names are anonymised: WAM → "US marketing agency", Jane Mautin → "creator / influencer", Robosan → "Italian MedTech", Sidra → "hospital research lab (Qatar)", Conductores Unidos client → "driver cooperative in Mexico".
- **Title:** CTO, Mitus AI (eSteps Health).
- **Profiles:** one site, a profile switcher, and a direct URL per profile.
- **Languages:** EN + FR.
- **Visual direction:** A + B hybrid, "Editorial Control Room".
- **No invented facts.** Every metric comes from `Portfolio-Kit-2026/01-Work-Inventory.md`. Wording can be strong; numbers stay real. Conflicting claims flagged in the kit are not used (INNOVIT rank, "100+ users", meeting counts).

## Visual system: "Editorial Control Room"

- **Dark (default):** ink `#0A0D11`, surfaces `#10151B`/`#151C24`, hairlines `#1F2A35`, text warm paper `#ECE6DA`, muted `#8B96A3`.
- **Light (paper):** `#F3EEE4`, surface `#FBF8F2`, text `#17150F`, muted `#6B665C`.
- **Accents (semantic):** `signal` lime `#C4F36A` (dark) / `#3F7A0E` (light) = live, measured, passing. `ember` `#FF6A3D` / `#C8421B` = emphasis, CTA, editorial italics.
- **Type:** Instrument Serif (display; italics carry emphasis) · Geist (UI/body) · Geist Mono (labels, metrics, status chips). Self-hosted via Fontsource.
- **Texture:** 24px hairline grid in dark mode, paper grain in light. Both very low contrast.
- **Signature details:** console-style status bar (availability, timezone, "systems live"), mono section indices (`02 / SELECTED WORK`), metric tiles with baseline → result, ⌘K command palette with a visible button, architecture diagrams as inline SVG that draw on scroll with packets moving along edges.
- **Avoid:** bento overload, custom cursors, skill-percentage bars, logo marquees, gradient blobs, Spotify widgets.

## Information architecture

Home sections (all profiles have all sections; order, copy and emphasis change per profile):

1. **Hero:** status bar, profile switcher, editorial headline per profile, one-line role, 2 CTAs per profile, 4-metric proof strip per profile.
2. **Selected work:** 6 case-study cards ranked per profile, then a compact "more work" list.
3. **Full cycle (capabilities):** the architecture → production pipeline in 10 stages, each with tools and a link to proof.
4. **Services / engagement:** freelance packages, startup engagement models (fractional CTO, founding engineer, MVP sprint), enterprise role targets. Price field per package is optional; empty → "fixed quote after a free scoping call".
5. **Process:** Scope → Build with weekly demos → Harden (tests, security, monitoring) → Handover (you own accounts, code, docs).
6. **Production story:** the 5-month silent data-pipeline outage, recovered with zero data loss.
7. **Experience timeline:** eSteps / Mitus (CTO) → Novalize → 5DS → ISIMM Coding Night → Yes2Dev. Education (Software Engineering degree, ISIMM, thesis defended Jul 2026), languages, certifications.
8. **FAQ** (mostly freelance).
9. **Contact:** email (copy), LinkedIn, GitHub, WhatsApp, form (Web3Forms, honeypot, profile field), CV download.

Section order per profile:

- freelance: hero, work, services, process, full-cycle, production-story, faq, experience, contact
- startups: hero, work, full-cycle, production-story, services, experience, process, faq, contact
- hire: hero, work, experience, full-cycle, production-story, services (roles), process, faq, contact

Other routes:

- `/work/:slug`: case-study page. Structure: context → my role → constraints → architecture diagram → key decisions and trade-offs → results (baseline → after) → media → stack → what I'd do next.
- `/cv`: printable HTML résumé generated from the same content (always current), plus the PDF files.

### Case studies (deep pages)

1. `mitus-ai`: CTO; Rehab "Record once", Ask MITUS assistant, GPU CV engine, release ownership.
2. `ai-ops-control-plane`: ES-OPS-09 thesis.
3. `esteps-care-platform`: smart insole → app → MQTT → cloud → doctor dashboard.
4. `automation-gtm-engines`: 140 n8n workflows / 17 systems, RAG chatbot, outbound engines, client automations (anonymised).
5. `conductores-unidos`: real-time ride-hailing (own product).
6. `agent-tooling-mcp`: Claude Code toolkit (49 skills, router, spend guard) + MCP servers.

Cards only: ComptaHub (5DS), Tabaq nutrition AI prototype, La Visione (freelance site + spec, Italian study-abroad agency), Solar outbound agent (n8n, US installer), Career Profile Generator, Student Performance Predictor, Restaurant Management System.

## Architecture

- Vue 3 `<script setup>` + TS + Vite + Tailwind 3 + vue-router + vue-i18n (UI strings). Drop `aos` and `@vueuse/motion`.
- `src/content/`: typed content per locale (`en/`, `fr/`) for profiles, projects, case studies, services, experience, FAQ. `useContent()` returns the active locale's content.
- `src/content/profiles.ts`: profile ids, section order, project ranking, metric selection, CTAs.
- `useProfile()`: resolves the profile from the route (`/freelance` | `/startups` | `/hire` | default), remembers the last choice, switches with the View Transitions API when available.
- `useTheme()`: dark default, light option, respects `prefers-color-scheme` on first visit, persisted.
- `v-reveal` directive: IntersectionObserver-based reveal. Disabled under `prefers-reduced-motion`.
- `ArchDiagram` component: renders nodes and edges from data as SVG. Edges draw on view, packets move along edges with CSS `offset-path`.
- Command palette: sections, profiles, case studies, language, theme, CV, copy email.
- Netlify: `public/_redirects` (SPA fallback) and `public/_headers` (CSP, security headers, long cache on hashed assets).
- SEO: per-route title and description, OG image, JSON-LD `Person` + `ProfilePage`, `sitemap.xml`, `robots.txt`.

## Media

- Images converted to WebP at 1x/2x widths with Pillow, stored in `src/assets/img/work/<slug>/`.
- Video: only short, compressed clips that we own or employer-public (Mitus rehab demo, Conductores demo excerpt). `preload="none"`, poster image, click to play. No client demo videos, no match footage, no OpenCap subjects.
- Headshot: `Personal Linkedin content/Alaa_otay_esteps_pro.png` compressed to WebP, falling back to the current `profile.webp`.

## Error handling

- Contact form: inline success and error states, network failure message, honeypot, 5-minute client cooldown (kept).
- Unknown routes and case-study slugs redirect to home (`/work/unknown` → 404 section with links).
- Missing translation falls back to EN.
- Video load failure keeps the poster and shows a link.

## Testing

- Vitest: profile resolution, content integrity (every ranked slug exists in both locales, EN/FR key parity, every metric has a value and label), i18n message parity.
- `vue-tsc` type check and `vite build` must pass.
- Browser check with Playwright (Chromium) at 375, 768, 1440 px in dark and light: no horizontal overflow, no console errors, profile switch works, case-study pages render.

## Out of scope

- CMS, blog, analytics, backend. Booking-link integration (config constant, falls back to mailto).
