import { existsSync } from 'node:fs'
import { defineConfig } from '@playwright/test'

const executablePath = [process.env.CHROME_PATH, '/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && existsSync(p))
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4321'
const use = { baseURL, locale: 'fr-CH', timezoneId: 'Europe/Zurich', launchOptions: { executablePath, args: ['--no-sandbox'] } }

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 3,
  reporter: [['list'], ['json', { outputFile: 'reports/playwright-results.json' }]],
  webServer: process.env.BASE_URL ? undefined : { command: 'npm run preview', url: baseURL, reuseExistingServer: true, timeout: 60_000 },
  projects: [
    { name: 'mobile-390', use: { ...use, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true } },
    { name: 'tablette-820', use: { ...use, viewport: { width: 820, height: 1180 } } },
    { name: 'desktop-1440', use: { ...use, viewport: { width: 1440, height: 900 } } }
  ]
})
