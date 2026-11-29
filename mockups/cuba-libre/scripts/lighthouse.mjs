#!/usr/bin/env node
// Lighthouse mobile + desktop sur le build servi (BASE_URL, défaut http://127.0.0.1:4321/).
// Écrit reports/lighthouse/<label>-<mobile|desktop>.json (NON committés : ils embarquent des captures
// qui contiennent des photos de tiers) et reports/lighthouse/summary-<label>.json (scores seuls).
// Usage : BASE_URL=http://127.0.0.1:4322/ LABEL=indexable npm run lighthouse
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import lighthouse from 'lighthouse'
import * as chromeLauncher from 'chrome-launcher'
import { ReportGenerator } from 'lighthouse/report/generator/report-generator.js'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4321/'
const LABEL = process.env.LABEL || 'noindex'
const RUNS = Number(process.env.RUNS || 1)
const CHROME = [process.env.CHROME_PATH, '/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && existsSync(p))
const OUT = new URL('../reports/lighthouse/', import.meta.url).pathname
await mkdir(OUT, { recursive: true })

const summary = { base: BASE, label: LABEL, date: new Date().toISOString(), runs: RUNS, results: {} }
for (const form of ['mobile', 'desktop']) {
  const all = []
  for (let r = 0; r < RUNS; r++) {
    const chrome = await chromeLauncher.launch({ chromePath: CHROME, chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'] })
    const config = form === 'desktop' ? { extends: 'lighthouse:default', settings: { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 } } } : undefined
    const res = await lighthouse(BASE, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], locale: 'fr' }, config)
    await chrome.kill()
    const lhr = res.lhr
    const scores = Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)]))
    const metric = id => lhr.audits[id]?.displayValue
    const failing = Object.values(lhr.audits)
      .filter(a => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'manual')
      .map(a => `${a.id} (${a.score})`)
    all.push({ scores, metrics: { FCP: metric('first-contentful-paint'), LCP: metric('largest-contentful-paint'), TBT: metric('total-blocking-time'), CLS: metric('cumulative-layout-shift'), SI: metric('speed-index') }, failing })
    await writeFile(`${OUT}${LABEL}-${form}-${r + 1}.json`, JSON.stringify(lhr))
    await writeFile(`${OUT}${LABEL}-${form}-${r + 1}.html`, ReportGenerator.generateReportHtml(lhr))
    console.log(LABEL, form, `run ${r + 1}`, JSON.stringify(scores), JSON.stringify(all.at(-1).metrics))
  }
  summary.results[form] = all
}
await writeFile(`${OUT}summary-${LABEL}.json`, JSON.stringify(summary, null, 2))
