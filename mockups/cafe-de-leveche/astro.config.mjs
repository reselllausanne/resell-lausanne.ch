// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'

export default defineConfig({
  site: process.env.SITE_URL || 'http://127.0.0.1:4321/',
  integrations: [react()],
  output: 'static',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  image: { layout: 'constrained' },
  vite: { plugins: [tailwindcss()] }
})
