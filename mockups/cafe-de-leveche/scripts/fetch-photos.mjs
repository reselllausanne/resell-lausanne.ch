#!/usr/bin/env node
// Télécharge les photos publiées sur le site officiel leveche.ch (voir SOURCES.md).
// Elles ne sont pas committées : droits d'usage à valider avec le restaurant.
import { mkdir, writeFile, access } from 'node:fs/promises'
import { readFile } from 'node:fs/promises'

const BASE = 'http://www.leveche.ch/media/'
const OUT = new URL('../src/assets/photos/', import.meta.url)
const photos = JSON.parse(await readFile(new URL('../src/data/photos.json', import.meta.url), 'utf8'))

await mkdir(OUT, { recursive: true })
let ok = 0
for (const p of photos) {
  const dest = new URL(p.file, OUT)
  try {
    await access(dest)
    ok++
    continue
  } catch {}
  const res = await fetch(BASE + p.file, { headers: { 'user-agent': 'Mozilla/5.0 (mockup-fetch)' } })
  if (!res.ok) {
    console.error(`FAIL ${res.status} ${p.file}`)
    process.exitCode = 1
    continue
  }
  await writeFile(dest, Buffer.from(await res.arrayBuffer()))
  ok++
}
console.log(`${ok}/${photos.length} photos prêtes dans src/assets/photos/`)
