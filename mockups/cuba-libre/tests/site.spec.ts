import { expect, test, type Page } from '@playwright/test'

const consoleProblems = (page: Page) => {
  const issues: string[] = []
  page.on('console', m => ['error', 'warning'].includes(m.type()) && !/GL Driver Message/.test(m.text()) && issues.push(`${m.type()}: ${m.text()}`))
  page.on('pageerror', e => issues.push(`pageerror: ${e.message}`))
  page.on('requestfailed', r => issues.push(`requestfailed: ${r.url()}`))
  return issues
}

async function scrollAll(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
      scrollTo(0, y)
      await new Promise(r => setTimeout(r, 100))
    }
    scrollTo(0, 0)
  })
}

test.describe('page', () => {
  test('charge sans erreur console, sans débordement horizontal', async ({ page }) => {
    const issues = consoleProblems(page)
    await page.goto('/', { waitUntil: 'networkidle' })
    await scrollAll(page)
    const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
    expect(sw).toBeLessThanOrEqual(cw)
    expect(issues).toEqual([])
    await expect(page.locator('h1')).toHaveText(/CUBA\s+LIBRE/)
  })

  test('noindex par défaut, robots.txt bloquant, données structurées vérifiées', async ({ page, request }) => {
    await page.goto('/')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toContain('Disallow: /')
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)
    expect(ld['@type']).toBe('Restaurant')
    expect(ld.name).toBe('CUBA LIBRE')
    expect(ld.address.streetAddress).toBe('Place du Tunnel 5')
    expect(ld.address.postalCode).toBe('1005')
    expect(ld.telephone).toBe('+41 21 218 89 75')
    expect(JSON.stringify(ld)).not.toMatch(/Boissonnet|1010/)
    expect(ld.aggregateRating).toBeUndefined()
  })

  test('liens : appel, itinéraire, TheFork, Instagram, carte OSM', async ({ page }) => {
    await page.goto('/')
    const tel = page.locator('a[href="tel:+41212188975"]')
    expect(await tel.count()).toBeGreaterThanOrEqual(3)
    const dir = page.locator('a[data-cta="directions"]').first()
    await expect(dir).toHaveAttribute('href', /google\.com\/maps\/dir\/\?api=1&destination=46\.5252874,6\.63513/)
    await expect(dir).toHaveAttribute('rel', /noopener/)
    await expect(page.locator('a[data-cta="thefork"]')).toHaveAttribute('href', 'https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303')
    await expect(page.locator('a[data-cta="instagram"]')).toHaveAttribute('href', 'https://www.instagram.com/cubalibre_lausanne/')
    await expect(page.locator('iframe[title*="OpenStreetMap"]')).toHaveAttribute('src', /openstreetmap\.org\/export\/embed\.html.*marker=46\.5252874/)
    const hrefs = await page.locator('a[href]').evaluateAll(els => els.map(e => (e as HTMLAnchorElement).getAttribute('href')!))
    expect(hrefs.filter(h => /^https?:/.test(h) && !h.includes('127.0.0.1'))).not.toContain('')
    const internal = hrefs.filter(h => h.startsWith('#') && h.length > 1)
    for (const h of new Set(internal)) await expect(page.locator(h)).toHaveCount(1)
  })

  test('aucune adresse du siège ni donnée inventée', async ({ page }) => {
    await page.goto('/')
    const text = await page.locator('body').innerText()
    expect(text).not.toMatch(/Boissonnet|lorem|ipsum/i)
  })
})

test.describe('contenu fourni et vérifié', () => {
  test('notes publiques : chiffres exacts, date et sources', async ({ page }) => {
    await page.goto('/')
    const avis = page.locator('#avis')
    await expect(avis).toContainText('9,2/10')
    await expect(avis).toContainText('539 avis')
    await expect(avis).toContainText('4,6/5')
    await expect(avis).toContainText('440 avis')
    await expect(avis).toContainText('Notes publiques relevées le 28 novembre 2026. Source : TheFork et Google Maps.')
    const body = await page.locator('body').innerText()
    expect(body).not.toMatch(/\b(9,[013-9]|4,[0-57-9])\s*\/\s*(10|5)\b/)
  })

  test('bar : 11 cocktails, 12 rhums, 9 bières, jus naturels, cohérents avec la carte', async ({ page }) => {
    await page.goto('/')
    const bar = page.locator('#bar')
    await expect(bar).toContainText('11 cocktails, 12 rhums au verre, 9 bières')
    await expect(bar).toContainText('mangue, maracuya ou guanábana')
    const nb = (cat: string) => page.locator(`.menu-cat[data-cat="${cat}"] .menu-item`).count()
    expect(await nb('cocktails')).toBe(11)
    expect(await nb('rones')).toBe(12)
    expect(await nb('bieres')).toBe(9)
    expect(await nb('jugos')).toBe(6)
    expect(await nb('principales')).toBe(13)
    await expect(page.locator('.menu-cat[data-cat="jugos"]')).toContainText(/Mango[\s\S]*Maracuya[\s\S]*Guanábana/)
  })

  test('lien du bar : ouvre la carte filtrée sur la catégorie', async ({ page }) => {
    await page.goto('/')
    await page.locator('[data-open-cat="rones"]').click()
    await expect(page.locator('.menu-cat:not(.hidden)')).toHaveCount(1)
    await expect(page.locator('.menu-cat:not(.hidden) .menu-item:not(.hidden)')).toHaveCount(12)
    await expect(page.locator('#carte')).toBeInViewport()
  })

  test('aucun terme non sourcé dans le texte', async ({ page }) => {
    await page.goto('/')
    const body = (await page.locator('body').innerText()).toLowerCase()
    for (const w of ['authentique', 'artisanal', 'fait maison', 'chef ', 'depuis 20', 'meilleur', 'incontournable']) expect(body).not.toContain(w)
  })
})

test.describe('menu', () => {
  test('filtre par catégorie', async ({ page }) => {
    await page.goto('/')
    await page.locator('[data-filter="cocktails"]').scrollIntoViewIfNeeded()
    await page.locator('[data-filter="cocktails"]').click()
    await expect(page.locator('.menu-cat:not(.hidden)')).toHaveCount(1)
    await expect(page.locator('.menu-cat:not(.hidden) .menu-item:not(.hidden)')).toHaveCount(11)
    await expect(page.locator('#menu-count')).toHaveText('11 articles affichés')
    await expect(page.locator('[data-filter="cocktails"]')).toHaveAttribute('aria-pressed', 'true')
    await page.locator('[data-filter="all"]').click()
    await expect(page.locator('.menu-cat:not(.hidden)')).toHaveCount(13)
  })

  test('recherche insensible aux accents', async ({ page }) => {
    await page.goto('/')
    await page.locator('#menu-search').fill('PIÑA')
    const names = await page.locator('.menu-item:not(.hidden) p:first-child').allInnerTexts()
    expect(names.length).toBeGreaterThanOrEqual(2)
    await page.locator('#menu-search').fill('mojito')
    const mojitos = await page.locator('.menu-item:not(.hidden)').count()
    expect(mojitos).toBeGreaterThanOrEqual(4)
    await page.locator('#menu-search').fill('zzzzzz')
    await expect(page.locator('#menu-empty')).toBeVisible()
    await page.locator('#menu-empty-reset').click()
    await expect(page.locator('#menu-empty')).toBeHidden()
    await expect(page.locator('#menu-search')).toHaveValue('')
  })

  test('prix max et prix affichés', async ({ page }) => {
    await page.goto('/')
    await page.locator('#menu-price').selectOption('10')
    const prices = await page.locator('.menu-item:not(.hidden)').evaluateAll(els => els.map(e => Number((e as HTMLElement).dataset.price)))
    expect(prices.length).toBeGreaterThan(10)
    expect(Math.max(...prices)).toBeLessThanOrEqual(10)
    await page.locator('#menu-price').selectOption('0')
    const row = page.locator('.menu-item', { hasText: 'Bandeja paisa' })
    await expect(row.locator('.price')).toHaveText(/35\s*CHF/)
    await expect(page.locator('.menu-item', { hasText: 'Cuba Libre' }).first().locator('.price')).toHaveText(/32,5\s*CHF/)
    await expect(page.locator('.menu-item', { hasText: 'Mojito XXL' }).locator('.price')).toHaveText(/60\s*CHF/)
  })

  test('combinaison catégorie + recherche + prix', async ({ page }) => {
    await page.goto('/')
    await page.locator('[data-filter="rones"]').click()
    await page.locator('#menu-price').selectOption('10')
    await page.locator('#menu-search').fill('habana')
    await expect(page.locator('.menu-item:not(.hidden)')).toHaveCount(3)
    await page.locator('#menu-reset').evaluate(b => (b as HTMLButtonElement).click())
    await expect(page.locator('.menu-cat:not(.hidden)')).toHaveCount(13)
  })
})

test.describe('galerie et visionneuse', () => {
  test('« voir tout », filtre et visionneuse (images chargées, navigation, Échap)', async ({ page }) => {
    await page.goto('/')
    const initial = await page.locator('.gallery-item:not(.hidden)').count()
    expect(initial).toBe(12)
    await page.locator('#gallery-more').scrollIntoViewIfNeeded()
    await page.locator('#gallery-more').click()
    const all = await page.locator('.gallery-item:not(.hidden)').count()
    expect(all).toBeGreaterThan(initial)

    await page.locator('[data-gfilter="bar"]').click()
    await expect(page.locator('.gallery-item:not(.hidden)')).toHaveCount(2)
    await page.locator('[data-gfilter="all"]').click()

    await page.locator('.gallery-item:not(.hidden) button').first().scrollIntoViewIfNeeded()
    await page.locator('.gallery-item:not(.hidden) button').first().click()
    const dlg = page.locator('#lightbox')
    await expect(dlg).toBeVisible()
    const loaded = () => page.waitForFunction(() => {
      const im = document.getElementById('lb-img') as HTMLImageElement
      return im.complete && im.naturalWidth > 300 && im.style.filter === 'none'
    })
    await loaded()
    const first = await page.locator('#lb-caption').innerText()
    await page.locator('#lb-next').click()
    await loaded()
    expect(await page.locator('#lb-caption').innerText()).not.toBe(first)
    await page.keyboard.press('ArrowLeft')
    await loaded()
    expect(await page.locator('#lb-caption').innerText()).toBe(first)
    await page.keyboard.press('Escape')
    await expect(dlg).toBeHidden()
  })
})

test.describe('navigation', () => {
  test('menu mobile : ouverture, lien, fermeture', async ({ page }, info) => {
    test.skip(!info.project.name.startsWith('mobile') && !info.project.name.startsWith('tablette'), 'menu burger : mobile et tablette')
    await page.goto('/')
    const toggle = page.locator('#nav-toggle')
    await expect(toggle).toBeVisible()
    await expect(page.locator('#mobile-nav')).toBeHidden()
    await toggle.click()
    await expect(page.locator('#mobile-nav')).toBeVisible()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await page.locator('#mobile-nav a[href="#carte"]').click()
    await expect(page.locator('#mobile-nav')).toBeHidden()
    await expect(page.locator('#carte')).toBeInViewport()
    await toggle.click()
    await page.keyboard.press('Escape')
    await expect(page.locator('#mobile-nav')).toBeHidden()
  })

  test('navigation desktop : ancres', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop-1440', 'desktop seulement')
    await page.goto('/')
    await page.locator('nav[aria-label="Navigation principale"] a[href="#infos"]').click()
    await expect(page.locator('#infos')).toBeInViewport()
  })
})

test.describe('horaires', () => {
  const at = (iso: string) => async ({ page }: { page: Page }) => {
    await page.clock.install({ time: new Date(iso) })
    await page.goto('/')
    return page
  }
  test('samedi 13:00 : ouvert, jour courant surligné', async ({ page }) => {
    await at('2026-11-28T12:00:00Z')({ page })
    await expect(page.locator('#open-text').first()).toHaveText('Ouvert · jusqu’à 00h')
    await expect(page.locator('#hours-table tr[data-today="true"] th')).toHaveText('Samedi')
    await expect(page.locator('#hours-table tr[data-today="true"]')).toHaveCount(1)
  })
  test('lundi : fermé, prochaine ouverture mercredi', async ({ page }) => {
    await at('2026-11-30T11:00:00Z')({ page })
    await expect(page.locator('#open-text').first()).toHaveText('Fermé · ouvre mercredi à 12h')
    await expect(page.locator('#hours-table tr[data-today="true"] th')).toHaveText('Lundi')
  })
  test('mercredi 15:30 : fermé entre les services, rouvre à 18h30', async ({ page }) => {
    await at('2026-12-02T14:30:00Z')({ page })
    await expect(page.locator('#open-text').first()).toHaveText('Fermé · ouvre à 18h30')
  })
  test('mardi soir : fermé, rouvre demain à 12h', async ({ page }) => {
    await at('2026-12-01T20:00:00Z')({ page })
    await expect(page.locator('#open-text').first()).toHaveText('Fermé · ouvre demain à 12h')
  })
})

test.describe('animations et accessibilité', () => {
  test('prefers-reduced-motion : contenu visible d’emblée, parallaxe inactive', async ({ browser }, info) => {
    const ctx = await browser.newContext({ ...info.project.use, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    await page.goto('/')
    await expect(page.locator('#concept h2')).toHaveCSS('opacity', '1')
    await expect(page.locator('#concept h2')).toHaveCSS('transform', 'none')
    await page.evaluate(() => scrollTo(0, 600))
    await page.waitForTimeout(300)
    expect(await page.locator('[data-parallax]').first().evaluate(e => (e as HTMLElement).style.transform)).toBe('')
    expect(await page.locator('.neon-text').evaluate(e => getComputedStyle(e).animationName)).toBe('none')
    await ctx.close()
  })

  test('animations actives sans reduce : révélation au scroll et parallaxe', async ({ page }) => {
    await page.goto('/')
    await page.locator('#concept h2').scrollIntoViewIfNeeded()
    await expect(page.locator('#concept h2')).toHaveClass(/is-visible/)
    await page.evaluate(() => scrollTo(0, 500))
    await page.waitForTimeout(400)
    expect(await page.locator('[data-parallax]').first().evaluate(e => (e as HTMLElement).style.transform)).toMatch(/translate3d/)
  })

  test('lien d’évitement et titres', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    await expect(page.locator('.skip-link')).toBeFocused()
    expect(await page.locator('h1').count()).toBe(1)
  })
})

test.describe('images', () => {
  test('aucune image cassée après défilement complet ; lazy-load sous le pli', async ({ page }) => {
    const failed: string[] = []
    page.on('response', r => r.request().resourceType() === 'image' && r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`))
    await page.goto('/', { waitUntil: 'networkidle' })
    const before = await page.locator('img[loading="lazy"]').evaluateAll(els => (els as HTMLImageElement[]).filter(e => !e.closest('.hidden') && !e.complete).length)
    expect(before).toBeGreaterThan(0)
    await page.locator('#gallery-more').scrollIntoViewIfNeeded()
    await page.locator('#gallery-more').click()
    // Chaque image est amenée à l'écran (déclenche le lazy-load), puis on attend son chargement
    const imgs = await page.evaluate(async () => {
      const out: { src: string; ok: boolean; alt: string | null }[] = []
      for (const el of Array.from(document.querySelectorAll('img'))) {
        if (el.closest('.hidden') || el.closest('dialog')) continue
        el.scrollIntoView({ block: 'center' })
        const t0 = performance.now()
        while ((!el.complete || el.naturalWidth === 0) && performance.now() - t0 < 8000) await new Promise(r => setTimeout(r, 80))
        out.push({ src: el.currentSrc, ok: el.complete && el.naturalWidth > 0, alt: el.getAttribute('alt') })
      }
      return out
    })
    expect(imgs.length).toBeGreaterThan(20)
    expect(imgs.filter(i => !i.ok)).toEqual([])
    expect(imgs.filter(i => i.alt === null)).toEqual([])
    expect(failed).toEqual([])
  })
})
