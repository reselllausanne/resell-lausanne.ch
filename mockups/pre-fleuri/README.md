# Maquette Pré-Fleuri (restaurant géorgien, Lausanne)

Maquette de démonstration pour l'outreach Resell Lausanne. **Non officielle, non déployée, aucun contact avec le restaurant.**
Le Pré-Fleuri (Avenue d’Ouchy 22, 1006 Lausanne) n'a **aucun site en ligne aujourd'hui** : son ancien site Wix `restaurantgeorgien.ch` (archivé par Wayback Machine fin 2021 à début 2022) a disparu, alors que le domaine est toujours enregistré. Ne pas affirmer « n'a jamais eu de site » : formulation sûre, « votre site restaurantgeorgien.ch est hors ligne ». Voir `CANDIDATS.md` (choix), `SOURCES.md` (sources, droits photos, faits non vérifiés), `THIRD-PARTY-NOTICES.md`.

Stack : Astro 7, Tailwind CSS 4, shadcn/ui (Base UI), React (îlot de la carte filtrable), GSAP + ScrollTrigger + Lenis (scrollytelling).

## Lancer en local

Node 22+ requis.

```bash
cd mockups/pre-fleuri
npm install
npm run dev        # http://localhost:4321
npm run build      # build statique dans dist/ (balise noindex par défaut)
npm run build:lighthouse   # même build SANS noindex, écrit dans dist-lighthouse/ (ignoré par git), pour mesurer Lighthouse (voir ci-dessous)
npm run preview    # sert dist/ sur http://localhost:4321
```

## Contenu

- Hero, scrollytelling « Le voyage » (4 plats), histoire, carte filtrable par catégorie / tri par prix, avis réels cités, infos et réservation par téléphone (`tel:`).
- Données : `src/data/` (`restaurant.ts`, `menu.ts`, `reviews.json`, `photo-credits.json`). Chaque donnée est tracée dans `SOURCES.md`.
- Photos : illustrations Wikimedia Commons (CC BY / CC BY-SA), légendées « pas une photo du restaurant ». Aucune photo du restaurant (droits).
- `prefers-reduced-motion` : pas de Lenis ni de défilement épinglé, contenu empilé.

## Avant toute mise en ligne

Le build par défaut contient `<meta name="robots" content="noindex, nofollow">` : la maquette ne doit pas être indexée. Re-vérifier horaires, prix et absence de site avec le restaurant.

## Lighthouse et noindex

`noindex` fait échouer l'audit Lighthouse « is-crawlable » : la catégorie SEO tombe à 63 sur le build par défaut (Performance 96-100 (mobile : médiane 97), Accessibilité 100, Bonnes pratiques 100). Pour mesurer le score SEO réel du gabarit, utiliser `npm run build:lighthouse` (SEO 100, sans noindex) et ne jamais mettre ce build en ligne. Il sort dans `dist-lighthouse/` (servir ce dossier : `npx astro preview --outDir dist-lighthouse` ou un serveur statique) pour ne pas être confondu avec `dist/`. Côté hébergeur, ajouter aussi l'en-tête `X-Robots-Tag: noindex` tant que la démo est publique.

Les notices de licences des polices et composants sont servies sur `/licences.txt` (copie de `THIRD-PARTY-NOTICES.md` : mettre les deux à jour ensemble).

`research/` contient les extraits SerpApi utilisés (aucune clé API incluse).
