# Maquette Pré-Fleuri (restaurant géorgien, Lausanne)

Maquette de démonstration pour l'outreach Resell Lausanne. **Non officielle, non déployée, aucun contact avec le restaurant.**
Le Pré-Fleuri (Avenue d'Ouchy 22, 1006 Lausanne) n'a pas de site web propre. Voir `CANDIDATS.md` (choix), `SOURCES.md` (sources, droits photos, faits non vérifiés).

Stack : Astro 7, Tailwind CSS 4, shadcn/ui (Base UI), React (îlot de la carte filtrable), GSAP + ScrollTrigger + Lenis (scrollytelling).

## Lancer en local

Node 22+ requis.

```bash
cd mockups/pre-fleuri
npm install
npm run dev        # http://localhost:4321
npm run build      # build statique dans dist/
npm run preview    # sert dist/ sur http://localhost:4321
```

## Contenu

- Hero, scrollytelling « Le voyage » (4 plats), histoire, carte filtrable par catégorie / tri par prix, avis réels cités, infos et réservation par téléphone (`tel:`).
- Données : `src/data/` (`restaurant.ts`, `menu.ts`, `reviews.json`, `photo-credits.json`). Chaque donnée est tracée dans `SOURCES.md`.
- Photos : illustrations Wikimedia Commons (CC BY / CC BY-SA), légendées « pas une photo du restaurant ». Aucune photo du restaurant (droits).
- `prefers-reduced-motion` : pas de Lenis ni de défilement épinglé, contenu empilé.

## Avant toute mise en ligne

Ajouter `noindex` (ou protéger l'accès) : la maquette ne doit pas être indexée. Re-vérifier horaires, prix et absence de site avec le restaurant.

`research/` contient les extraits SerpApi utilisés (aucune clé API incluse).
