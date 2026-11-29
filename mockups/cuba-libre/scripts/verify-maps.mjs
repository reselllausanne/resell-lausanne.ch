#!/usr/bin/env node
// Vérification 1 « zéro site » : fiche Google Maps rendue (Chrome headless, fr-CH).
// Critère : aucun lien `a[data-item-id="authority"]` ET texte « Ajouter un site Web » présent.
// Usage : node scripts/verify-maps.mjs > verification/maps-$(date -u +%F).json
// Lecture seule. Ne stocke aucune capture (elles contiennent des photos de tiers).
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'

const URL_MAPS = 'https://www.google.com/maps/place/CUBA+LIBRE/@46.5252874,6.63513,17z/data=!3m1!4b1!4m6!3m5!1s0x478c2f531eb4b7ff:0x2ef1c4d335579da4!8m2!3d46.5252874!4d6.63513!16s%2Fg%2F11rgfx41tt?hl=fr&gl=ch'
const CHROME = [process.env.CHROME_PATH, '/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && existsSync(p))
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] })
const ctx = await browser.newContext({ locale: 'fr-CH', timezoneId: 'Europe/Zurich', viewport: { width: 1440, height: 1000 } })
const page = await ctx.newPage()
await page.goto(URL_MAPS, { waitUntil: 'domcontentloaded' })
await page.waitForTimeout(2500)
for (const t of ['Tout accepter', 'Accept all']) {
  const b = page.getByRole('button', { name: t })
  if (await b.count()) { await b.first().click(); break }
}
await page.waitForTimeout(6000)
const text = await page.evaluate(() => document.body.innerText)
const externalLinks = await page.evaluate(() => [...document.querySelectorAll('#QA0Szd a[href^="http"], [role="main"] a[href^="http"]')].map(a => a.href).filter(h => !/google\.(com|ch)/.test(h)).map(h => h.split('?')[0]).slice(0, 10))
const hoursTable = await page.evaluate(() => [...document.querySelectorAll('table')].map(t => t.innerText.replace(/\s+/g, ' ').trim()))
const out = {
  checkedAt: new Date().toISOString(),
  url: page.url(),
  authorityLinkCount: await page.locator('a[data-item-id="authority"]').count(),
  addWebsiteTextPresent: /Ajouter un site Web/.test(text),
  reservationLinkText: (text.match(/thefork\.ch/) || [])[0] || null,
  phone: (text.match(/0\d{2} \d{3} \d{2} \d{2}/) || [])[0] || null,
  address: (text.match(/Pl\. du Tunnel 5, 1005 Lausanne/) || [])[0] || null,
  plusCode: (text.match(/[A-Z0-9]{4}\+[A-Z0-9]{2} Lausanne/) || [])[0] || null,
  limitedView: /affichage limité/.test(text),
  hoursTablesRead: hoursTable,
  externalLinks: [...new Set(externalLinks)],
  verdict: (await page.locator('a[data-item-id="authority"]').count()) === 0 && /Ajouter un site Web/.test(text) ? 'AUCUN SITE sur la fiche Maps' : 'SITE PRÉSENT ou lecture incomplète : à vérifier à la main'
}
console.log(JSON.stringify(out, null, 2))
await browser.close()
