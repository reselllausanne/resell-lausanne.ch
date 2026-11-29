#!/usr/bin/env node
// Audit navigateur : aucune image cassée, lazy-load déclenché, tailles affichées vs naturelles,
// visionneuse, og:image, favicons. Usage : BASE_URL=http://127.0.0.1:4321 npm run audit:images
// Nécessite Chrome (CHROME_PATH ou chemins usuels) et playwright-core.
import { existsSync } from 'node:fs'
import { writeFile, mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4321/'
const OUT = process.env.AUDIT_OUT
const CHROME = [process.env.CHROME_PATH, '/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && existsSync(p))
const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844, dpr: 2 },
  { name: 'tablette', width: 820, height: 1180, dpr: 2 },
  { name: 'desktop', width: 1440, height: 900, dpr: 1 }
]
// Rapport pixels écran / pixels source au-delà duquel l'image est agrandie (donc floue)
const UPSCALE_WARN = 1.15
const UPSCALE_FAIL = 1.6

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] })
const problems = []
const report = {}

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr, locale: 'fr-CH' })
  const page = await ctx.newPage()
  const failedReq = []
  page.on('response', r => {
    const t = r.request().resourceType()
    if ((t === 'image' || /\.(jpe?g|png|webp|avif|svg|ico)(\?|$)/i.test(r.url())) && r.status() >= 400) failedReq.push(`${r.status()} ${r.url()}`)
  })
  page.on('requestfailed', r => r.resourceType() === 'image' && failedReq.push(`FAILED ${r.url()}`))
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.locator('#gallery-more').click().catch(() => {})

  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y)
      await new Promise(r => setTimeout(r, 160))
    }
    scrollTo(0, 0)
  })
  await page.waitForTimeout(1200)

  // Chaque image : on la fait défiler en vue (lazy-load), on attend son chargement, puis on mesure
  // la largeur réelle du fichier (naturalWidth d'un <img> avec srcset est exprimée en px CSS, donc trompeuse).
  const imgs = await page.evaluate(async dpr => {
    const out = []
    for (const el of document.querySelectorAll('img')) {
      if (el.closest('.hidden') || el.closest('dialog:not([open])')) continue
      el.scrollIntoView({ block: 'center' })
      const t0 = performance.now()
      while ((!el.complete || el.naturalWidth === 0) && performance.now() - t0 < 6000) await new Promise(r => setTimeout(r, 100))
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      const src = el.currentSrc || el.src
      const file = await new Promise(res => {
        const i = new Image()
        i.onload = () => res({ w: i.naturalWidth, h: i.naturalHeight })
        i.onerror = () => res({ w: 0, h: 0 })
        i.src = src
      })
      let scale = 0
      if (file.w && r.width && r.height) scale = cs.objectFit === 'cover' ? Math.max(r.width / file.w, r.height / file.h) : r.width / file.w
      out.push({
        src: src.replace(location.origin, ''),
        loading: el.loading,
        complete: el.complete,
        nw: file.w,
        nh: file.h,
        cssW: Math.round(r.width),
        cssH: Math.round(r.height),
        upscale: +(scale * dpr).toFixed(2),
        hidden: r.width === 0 && r.height === 0,
        alt: el.getAttribute('alt')
      })
    }
    scrollTo(0, 0)
    return out
  }, vp.dpr)

  const rows = imgs.filter(i => !i.hidden && !i.src.startsWith("data:"))
  for (const i of rows) {
    if (!i.complete || i.nw === 0) problems.push(`[${vp.name}] image non chargée : ${i.src}`)
    else if (i.upscale > UPSCALE_FAIL) problems.push(`[${vp.name}] agrandie x${i.upscale} (floue) : ${i.src} (${i.nw}px -> ${i.cssW}x${i.cssH} css)`)
    else if (i.upscale > UPSCALE_WARN) problems.push(`[${vp.name}] (avertissement) agrandie x${i.upscale} : ${i.src}`)
    if (i.alt === null) problems.push(`[${vp.name}] alt manquant : ${i.src}`)
  }

  // Visionneuse : chaque photo de la galerie
  const buttons = await page.$$('.gallery-item button')
  let lbOk = 0
  for (let k = 0; k < buttons.length; k++) {
    await buttons[k].scrollIntoViewIfNeeded()
    await buttons[k].click()
    await page.waitForFunction(() => {
      const im = document.getElementById('lb-img')
      return im && im.complete && im.naturalWidth > 1 && im.style.filter !== 'blur(8px)'
    }, null, { timeout: 8000 }).catch(() => problems.push(`[${vp.name}] visionneuse: image ${k + 1} non chargée`))
    const lb = await page.$eval('#lb-img', el => {
      const r = el.getBoundingClientRect()
      return { nw: el.naturalWidth, fileW: el.naturalWidth, cssW: r.width, src: el.currentSrc.replace(location.origin, '') }
    })
    if (lb.nw > 1 && lb.cssW > lb.nw * 1.02) problems.push(`[${vp.name}] visionneuse agrandit ${lb.src} (${lb.fileW}px -> ${Math.round(lb.cssW)} css)`)
    lbOk++
    await page.keyboard.press('Escape')
  }

  // Méta : og:image, icônes
  const metas = await page.evaluate(() => ({
    og: document.querySelector('meta[property="og:image"]')?.content || null,
    icons: [...document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]')].map(l => l.href)
  }))
  if (vp.name === 'desktop') {
    if (!metas.og) problems.push('og:image absente')
    else {
      const res = await ctx.request.get(metas.og)
      if (!res.ok() || !(res.headers()['content-type'] || '').startsWith('image/')) problems.push(`og:image KO (${res.status()}) ${metas.og}`)
    }
    if (!metas.icons.length) problems.push('aucune icône (favicon)')
    for (const u of metas.icons) {
      const res = await ctx.request.get(u)
      if (!res.ok()) problems.push(`icône KO (${res.status()}) ${u}`)
    }
  }
  for (const f of failedReq) problems.push(`[${vp.name}] requête image en erreur : ${f}`)

  report[vp.name] = {
    images: rows.length,
    lazy: rows.filter(i => i.loading === 'lazy').length,
    maxUpscale: Math.max(0, ...rows.map(i => i.upscale)),
    lightboxChecked: lbOk,
    failedRequests: failedReq.length,
    og: metas.og,
    icons: metas.icons
  }
  console.log(`${vp.name.padEnd(9)} ${rows.length} images visibles, ${lbOk} visionneuse, max agrandissement x${report[vp.name].maxUpscale}, requêtes en erreur: ${failedReq.length}`)
  await ctx.close()
}
await browser.close()

if (OUT) {
  await mkdir(new URL('.', 'file://' + OUT), { recursive: true }).catch(() => {})
  await writeFile(OUT, JSON.stringify({ base: BASE, report, problems }, null, 2))
}
const fails = problems.filter(p => !p.includes('(avertissement)'))
problems.forEach(p => console.log(' -', p))
console.log(fails.length ? `ECHEC : ${fails.length} problème(s)` : `OK : aucune image cassée ni agrandie (${problems.length} avertissement(s))`)
process.exit(fails.length ? 1 : 0)
