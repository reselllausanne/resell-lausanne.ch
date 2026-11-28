import type { ImageMetadata } from 'astro'
import list from '@/data/photos.json'

const modules = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png}', { eager: true })

export type Photo = {
  id: string
  category: 'plat' | 'lieu'
  alt: string
  src: ImageMetadata
}

export const photos: Photo[] = list.map(p => {
  const mod = modules[`/src/assets/photos/${p.file}`]
  if (!mod) throw new Error(`Photo manquante: ${p.file}. Lancer "npm run photos".`)
  return { id: p.id, category: p.category as Photo['category'], alt: p.alt, src: mod.default }
})

export const photo = (id: string): Photo => {
  const found = photos.find(p => p.id === id)
  if (!found) throw new Error(`Photo inconnue: ${id}`)
  return found
}
