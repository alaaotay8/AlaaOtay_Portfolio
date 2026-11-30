// Visual + layout smoke check. Usage: node scripts/check.mjs <baseUrl> <outDir>
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const base = process.argv[2] ?? 'http://localhost:4173'
const out = process.argv[3] ?? 'check-out'
mkdirSync(out, { recursive: true })

const pages = ['/', '/freelance', '/startups', '/hire', '/work/mitus-ai', '/work/conductores-unidos', '/cv', '/nope']
const viewports = [
  { name: 'm', width: 375, height: 812 },
  { name: 't', width: 768, height: 1024 },
  { name: 'd', width: 1440, height: 900 }
]
const themes = ['dark', 'light']
const problems = []

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {})
for (const theme of themes) {
  for (const vp of viewports) {
    const ctx = await browser.newContext({ viewport: vp, colorScheme: theme, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    page.on('console', (m) => m.type() === 'error' && problems.push(`[console] ${m.text()}`))
    page.on('pageerror', (e) => problems.push(`[pageerror] ${e.message}`))
    for (const path of pages) {
      await page.goto(base + path, { waitUntil: 'networkidle' })
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 40))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForLoadState('networkidle')
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      if (overflow > 1) problems.push(`[overflow ${overflow}px] ${theme} ${vp.name} ${path}`)
      const slug = path === '/' ? 'home' : path.replaceAll('/', '_')
      await page.screenshot({ path: `${out}/${theme}-${vp.name}${slug}.png`, fullPage: vp.name !== 't' })
    }
    await ctx.close()
  }
}
await browser.close()
console.log(problems.length ? problems.join('\n') : 'OK: no overflow, no console errors')
