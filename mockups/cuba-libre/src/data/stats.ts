import { menu } from '@/data/menu'

const count = (id: string) => menu.find(c => c.id === id)?.items.length ?? 0

/** Comptes dérivés de la carte TheFork importée : jamais saisis à la main. */
export const stats = {
  cocktails: count('cocktails'),
  rhums: count('rones'),
  bieres: count('bieres'),
  principaux: count('principales'),
  weekend: count('weekend'),
  jus: menu.find(c => c.id === 'jugos')?.items.map(i => i.name.toLowerCase()) ?? []
}
