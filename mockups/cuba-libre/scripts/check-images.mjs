#!/usr/bin/env node
// Contrôle qualité automatique des photos du manifeste (src/data/photos.json).
//   npm run check:images            -> rapport + code retour 1 si une photo utilisée est rejetée
//   npm run check:images -- --fix   -> retire du manifeste les photos rejetées (elles passent dans
//                                      src/data/photos.rejected.json avec la raison mesurée)
//
// Critères (par photo) :
//   - résolution : largeur minimale selon l'usage (hero 1400, feature 1000, gallery 740)
//   - netteté    : variance du Laplacien (image réduite à 640 px de large), calculée par tuiles ;
//                  on retient le 90e centile des tuiles, ce qui évite de pénaliser les zones unies
//                  d'une photo nette et attrape les images globalement floues.
//                  < 500 = floue (rejet), < 700 = limite (avertissement).
//   - doublons   : empreinte perceptuelle (dHash 9x8) ; deux photos à ≤ 10 bits d'écart sont des doublons
//                  (la même photo est souvent publiée sur Maps et sur TheFork) : on garde la plus grande.
import { readFile, writeFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = new URL('../', import.meta.url)
const MANIFEST = new URL('src/data/photos.json', ROOT)
const REJECTED = new URL('src/data/photos.rejected.json', ROOT)
const PHOTOS = new URL('src/assets/photos/', ROOT)
const FIX = process.argv.includes('--fix')

const MIN_WIDTH = { hero: 1400, feature: 1000, gallery: 740 }
const BLUR_FAIL = 500
const BLUR_WARN = 700

async function sharpness(file) {
  const W = 640
  const { data, info } = await sharp(file).rotate().resize({ width: W }).grayscale().raw().toBuffer({ resolveWithObject: true })
  const w = info.width
  const h = info.height
  const T = 6
  const tw = Math.floor(w / T)
  const th = Math.floor(h / T)
  const vars = []
  for (let ty = 0; ty < T; ty++) {
    for (let tx = 0; tx < T; tx++) {
      let s = 0
      let s2 = 0
      let n = 0
      for (let y = Math.max(1, ty * th); y < Math.min(h - 1, (ty + 1) * th); y++) {
        for (let x = Math.max(1, tx * tw); x < Math.min(w - 1, (tx + 1) * tw); x++) {
          const i = y * w + x
          const v = data[i - w] + data[i + w] + data[i - 1] + data[i + 1] - 4 * data[i]
          s += v
          s2 += v * v
          n++
        }
      }
      vars.push(s2 / n - (s / n) ** 2)
    }
  }
  vars.sort((a, b) => a - b)
  return Math.round(vars[Math.floor(vars.length * 0.9)])
}

async function dhash(file) {
  const { data } = await sharp(file).rotate().resize(9, 8, { fit: 'fill' }).grayscale().raw().toBuffer({ resolveWithObject: true })
  let bits = ''
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += data[y * 9 + x] > data[y * 9 + x + 1] ? '1' : '0'
  return bits
}
const hamming = (a, b) => [...a].reduce((n, c, i) => n + (c !== b[i] ? 1 : 0), 0)
const DUP_MAX = 10

async function evaluate(p) {
  const file = fileURLToPath(new URL(p.file, PHOTOS))
  try {
    await access(file)
  } catch {
    return { ...p, status: 'FAIL', reasons: ['fichier absent (lancer npm run photos)'] }
  }
  let meta
  try {
    meta = await sharp(file).metadata()
  } catch (e) {
    return { ...p, status: 'FAIL', reasons: [`image illisible: ${e.message}`] }
  }
  const sharp90 = await sharpness(file)
  const reasons = []
  let status = 'OK'
  const minW = MIN_WIDTH[p.use] ?? MIN_WIDTH.gallery
  if (meta.width < minW) {
    status = 'FAIL'
    reasons.push(`largeur ${meta.width}px < ${minW}px (usage ${p.use})`)
  }
  if (sharp90 < BLUR_FAIL) {
    status = 'FAIL'
    reasons.push(`floue (netteté ${sharp90} < ${BLUR_FAIL})`)
  } else if (sharp90 < BLUR_WARN && status === 'OK') {
    status = 'WARN'
    reasons.push(`netteté limite (${sharp90} < ${BLUR_WARN})`)
  }
  return { ...p, width: meta.width, height: meta.height, sharpness: sharp90, hash: await dhash(file), status, reasons }
}

let photos = JSON.parse(await readFile(MANIFEST, 'utf8'))
let results = await Promise.all(photos.map(evaluate))

// Doublons : on garde la photo la plus grande (puis la plus nette) de chaque groupe
const byQuality = [...results].filter(r => r.status !== 'FAIL').sort((a, b) => b.width * b.height - a.width * a.height || b.sharpness - a.sharpness)
const kept = []
for (const r of byQuality) {
  const twin = kept.find(k => hamming(k.hash, r.hash) <= DUP_MAX)
  if (twin) {
    r.status = 'FAIL'
    r.reasons.push(`doublon de ${twin.id} (distance ${hamming(twin.hash, r.hash)} bits, ${twin.width}x${twin.height} conservée)`)
  } else kept.push(r)
}

if (FIX) {
  const rejected = JSON.parse(await readFile(REJECTED, 'utf8').catch(() => '[]'))
  for (const r of results.filter(r => r.status === 'FAIL')) {
    console.log(`retirée    ${r.id}: ${r.reasons.join('; ')}`)
    photos = photos.filter(p => p.id !== r.id)
    rejected.push({ ref: r.id, url: r.url, origin: r.origin, reason: `check:images : ${r.reasons.join('; ')}` })
  }
  await writeFile(MANIFEST, JSON.stringify(photos, null, 2) + '\n')
  await writeFile(REJECTED, JSON.stringify(rejected, null, 2) + '\n')
  results = await Promise.all(photos.map(evaluate))
}

const pad = (s, n) => String(s).padEnd(n)
console.log(`${pad('photo', 24)}${pad('usage', 9)}${pad('dimensions', 12)}${pad('netteté', 9)}statut`)
for (const r of results) {
  console.log(`${pad(r.id, 24)}${pad(r.use, 9)}${pad(`${r.width}x${r.height}`, 12)}${pad(r.sharpness ?? '-', 9)}${r.status}${r.reasons.length ? '  ' + r.reasons.join('; ') : ''}`)
}
const fail = results.filter(r => r.status === 'FAIL').length
const warn = results.filter(r => r.status === 'WARN').length
console.log(`\n${results.length} photos : ${results.length - fail - warn} OK, ${warn} avertissement(s), ${fail} rejet(s)`)
process.exit(fail ? 1 : 0)
