#!/usr/bin/env node
// Télécharge les photos publiques listées dans src/data/photos.json (sources : Google Maps, TheFork).
// Elles ne sont PAS committées (droits des tiers non validés) : `npm run photos` les récupère.
// Chaque image est redressée (EXIF), limitée à 2600 px de côté max (jamais agrandie) et enregistrée en JPEG.
import { mkdir, access, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const OUT = new URL('../src/assets/photos/', import.meta.url)
const photos = JSON.parse(await readFile(new URL('../src/data/photos.json', import.meta.url), 'utf8'))
const MAX = 2600
const force = process.argv.includes('--force')

const sourceUrl = p => (p.origin === 'google-maps' ? `${p.url}=w2400` : p.url)

await mkdir(OUT, { recursive: true })
let ok = 0
let failed = 0
for (const p of photos) {
  const dest = new URL(p.file, OUT)
  if (!force) {
    try {
      await access(dest)
      ok++
      continue
    } catch {}
  }
  let done = false
  for (let attempt = 1; attempt <= 3 && !done; attempt++) {
    try {
      const res = await fetch(sourceUrl(p), { headers: { 'user-agent': 'Mozilla/5.0 (mockup-fetch; demo non officielle)' } })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      let img = sharp(await sharp(buf).rotate().toBuffer())
      if (p.crop) {
        // Recadrage éditorial (fractions de l'image source) : ex. retirer des personnes identifiables.
        const { width, height } = await img.metadata()
        img = img.extract({
          left: Math.round((p.crop.x ?? 0) * width),
          top: Math.round((p.crop.y ?? 0) * height),
          width: Math.round((p.crop.w ?? 1) * width),
          height: Math.round((p.crop.h ?? 1) * height)
        })
      }
      const out = await img.resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 90, mozjpeg: true }).toBuffer()
      await writeFile(dest, out)
      done = true
      ok++
    } catch (e) {
      if (attempt === 3) {
        console.error(`ECHEC ${p.id}: ${e.message} (${sourceUrl(p)})`)
        failed++
        process.exitCode = 1
      } else await new Promise(r => setTimeout(r, 800 * attempt))
    }
  }
}
console.log(`${ok}/${photos.length} photos prêtes dans src/assets/photos/${failed ? ` (${failed} échec(s))` : ''}`)
