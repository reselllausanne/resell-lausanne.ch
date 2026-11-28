#!/usr/bin/env node
// Captures de chaque section (mobile 390, tablette 820, desktop 1440) + vérifs : console, débordement horizontal.
// Usage : BASE_URL=http://127.0.0.1:4321 SHOTS_OUT=reports/screenshots npm run screenshots
// Les captures contiennent des photos de tiers : elles ne sont PAS committées.
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4321/'
const OUT = process.env.SHOTS_OUT || 'reports/screenshots'
const CHROME = [process.env.CHROME_PATH, '/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && existsSync(p))
const VIEWPORTS = [
  { name: 'mobile-390', width: 390, height: 844, dpr: 2 },
  { name: 'tablette-820', width: 820, height: 1180, dpr: 1 },
  { name: 'desktop-1440', width: 1440, height: 900, dpr: 1 }
]
const SECTIONS = [
  ['01-hero', '#top'],
  ['02-lieu', '#concept'],
  ['03-carte', '#carte'],
  ['04-galerie', '#galerie'],
  ['05-infos', '#infos']
]
await mkdir(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] })
const summary = []
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr, locale: 'fr-CH', timezoneId: 'Europe/Zurich' })
  const page = await ctx.newPage()
  const consoleIssues = []
  // Les « GL Driver Message » viennent du GPU logiciel de Chrome headless (iframe OSM), pas du site.
  page.on('console', m => ['error', 'warning'].includes(m.type()) && !/GL Driver Message/.test(m.text()) && consoleIssues.push(`${m.type()}: ${m.text()}`))
  page.on('pageerror', e => consoleIssues.push(`pageerror: ${e.message}`))
  page.on('requestfailed', r => consoleIssues.push(`requestfailed: ${r.url()}`))
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
      scrollTo(0, y)
      await new Promise(r => setTimeout(r, 120))
    }
    scrollTo(0, 0)
  })
  await page.waitForTimeout(800)
  const overflow = await page.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth }))
  const bad = await page.evaluate(() => {
    const out = []
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect()
      if (r.width && (r.right > innerWidth + 1 || r.left < -1) && !el.closest('dialog') && getComputedStyle(el).position !== 'fixed') {
        if (el.closest('.chips') || el.closest('#top')) continue
        out.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)} right=${Math.round(r.right)}`)
      }
    }
    return out.slice(0, 8)
  })
  for (const [name, sel] of SECTIONS) {
    const el = await page.$(sel)
    await el.scrollIntoViewIfNeeded()
    await page.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'start' }), sel)
    await page.waitForTimeout(900)
    await page.screenshot({ path: `${OUT}/${vp.name}-${name}-ecran.png` })
    // Section entière : en-tête fixe et lien d'évitement masqués pour ne pas polluer la capture
    await page.addStyleTag({ content: '#site-header, .skip-link { visibility: hidden !important }' })
    await el.screenshot({ path: `${OUT}/${vp.name}-${name}.png`, animations: 'disabled' })
    await page.evaluate(() => document.querySelectorAll('style').forEach(st => st.textContent.includes('visibility: hidden !important') && st.remove()))
  }
  await page.screenshot({ path: `${OUT}/${vp.name}-00-page-complete.png`, fullPage: true, animations: 'disabled' })
  summary.push({ viewport: vp.name, horizontalOverflow: overflow.scrollW > overflow.clientW, ...overflow, offenders: bad, consoleIssues })
  console.log(vp.name, JSON.stringify({ overflow, bad, consoleIssues }))
  await ctx.close()
}
await browser.close()
await writeFile(`${OUT}/summary.json`, JSON.stringify(summary, null, 2))
const fail = summary.some(s => s.horizontalOverflow || s.consoleIssues.length)
console.log(fail ? 'ECHEC : débordement ou erreurs console' : 'OK : aucun débordement, console propre')
process.exit(fail ? 1 : 0)
