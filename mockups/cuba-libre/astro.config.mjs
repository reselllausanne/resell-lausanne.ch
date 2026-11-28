// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'

export default defineConfig({
  site: process.env.SITE_URL || 'http://127.0.0.1:4321/',
  integrations: [react()],
  output: 'static',
  outDir: process.env.OUT_DIR || 'dist',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  vite: { plugins: [tailwindcss()] }
})
