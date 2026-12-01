/**
 * Renders public/og.jpg (1200×630), the link-preview image.
 *
 *   node scripts/og.mjs
 *
 * Uses the site's own font and portrait, so the preview matches the page. Re-run it when the
 * availability line or the headline changes; the image is static and is not built by Vite.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const b64 = (p) => readFileSync(join(ROOT, p)).toString('base64')

const COPY = {
  status: 'Open to freelance and startup projects',
  headline: ['One engineer,', 'from the first', 'diagram '],
  accent: ['to', 'production.'],
  name: 'Alaa Otay',
  role: 'Full-stack & AI engineer, CTO at Mitus AI',
  offer: 'MVPs, AI automation, GTM engines, fractional CTO',
  place: 'Monastir, Tunisia · UTC+1',
  stat: { value: '115×', label: 'faster player scans at Mitus\u00A0AI' }
}

const font = b64('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')
const portrait = b64('src/assets/media/portrait-cobalt.webp')

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; }
body { font-family: Archivo, sans-serif; background: oklch(0.975 0.005 255); color: oklch(0.2 0.03 266); display: grid; grid-template-columns: 1fr 470px; gap: 40px; padding: 40px 40px 40px 72px; }
.left { display: flex; flex-direction: column; padding-top: 24px; }
.chip { align-self: flex-start; display: flex; align-items: center; gap: 10px; border: 1.5px solid oklch(0.885 0.01 258); background: oklch(0.995 0.002 255); border-radius: 999px; padding: 8px 16px; font-size: 19px; font-weight: 500; }
.dot { width: 11px; height: 11px; border-radius: 50%; background: oklch(0.52 0.14 152); }
h1 { margin-top: 34px; font-size: 78px; line-height: 1.02; letter-spacing: -0.032em; font-weight: 720; font-variation-settings: 'wdth' 106; }
.mark { background: linear-gradient(transparent 52%, oklch(0.93 0.175 108) 52%, oklch(0.93 0.175 108) 90%, transparent 90%); box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.foot { margin-top: auto; font-size: 22px; line-height: 1.45; color: oklch(0.45 0.022 266); }
.foot b { color: oklch(0.2 0.03 266); font-weight: 650; }
.card { position: relative; border-radius: 28px; overflow: hidden; background: oklch(0.47 0.225 266); }
.card img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%; }
.name { position: absolute; right: 18px; top: 18px; background: oklch(0.995 0.002 255); border-radius: 12px; padding: 9px 14px; text-align: right; }
.name b { display: block; font-size: 19px; font-weight: 700; }
.name span { font-size: 14px; color: oklch(0.45 0.022 266); }
.stat { position: absolute; left: 20px; bottom: 20px; width: 230px; background: oklch(0.2 0.035 266); color: oklch(0.95 0.008 266); border-radius: 16px; padding: 16px 18px; }
.stat b { display: block; font-size: 40px; font-weight: 760; color: oklch(0.93 0.175 108); font-variation-settings: 'wdth' 106; letter-spacing: -0.02em; }
.stat span { font-size: 15px; font-weight: 600; line-height: 1.3; }
</style></head><body>
<div class="left">
  <p class="chip"><span class="dot"></span>${COPY.status}</p>
  <h1>${COPY.headline.join('<br>')}<span class="mark">${COPY.accent[0]}</span><br><span class="mark">${COPY.accent[1]}</span></h1>
  <p class="foot"><b>${COPY.name}</b> · ${COPY.role}<br>${COPY.offer}</p>
</div>
<div class="card">
  <img src="data:image/webp;base64,${portrait}" alt="">
  <div class="name"><b>${COPY.name}</b><span>${COPY.place}</span></div>
  <div class="stat"><b>${COPY.stat.value}</b><span>${COPY.stat.label}</span></div>
</div>
</body></html>`

const chrome = execFileSync('bash', ['-c', 'ls -d ~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome 2>/dev/null | tail -1']).toString().trim()
const browser = await chromium.launch(chrome ? { executablePath: chrome } : {})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: join(ROOT, 'public/og.jpg'), type: 'jpeg', quality: 88 })
await browser.close()
console.log('wrote public/og.jpg')
