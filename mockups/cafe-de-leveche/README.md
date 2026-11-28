# Maquette Café de l'Évêché (Lausanne)

Maquette vitrine NON OFFICIELLE pour l'outreach Resell Lausanne. Rien n'est déployé en production, aucun domaine réservé, le restaurant n'a pas été contacté.

- Contenu : 100 % issu de sources publiques, voir [SOURCES.md](./SOURCES.md).
- Design : voir [DESIGN.md](./DESIGN.md).
- Pile : Astro 6, Tailwind CSS 4, shadcn/ui, Lucide. JS minimal (un script vanilla inline, aucun îlot React hydraté : React ne sert qu’au rendu statique des composants shadcn et des icônes Lucide).
- La maquette est en `noindex` par défaut.

## Lancer en local

```bash
cd mockups/cafe-de-leveche
npm install
npm run dev        # télécharge les photos depuis leveche.ch puis sert sur http://127.0.0.1:4321
npm run build && npm run preview
```

Les photos du restaurant ne sont pas dans git (droits non validés). `npm run photos` les télécharge dans `src/assets/photos/` (aussi lancé avant `dev` et `build`).

Contrôle des images : `npm run check:images` (netteté / résolution, lancé avant chaque build) et `npm run audit:images` (audit Chrome sur un serveur lancé). Détail dans [IMAGES.md](./IMAGES.md).

Pour mesurer SEO avec Lighthouse sans `noindex` : `PUBLIC_ALLOW_INDEX=1 npm run build`.

Ce dossier est indépendant du thème Shopify du dépôt (listé dans `.shopifyignore`).
