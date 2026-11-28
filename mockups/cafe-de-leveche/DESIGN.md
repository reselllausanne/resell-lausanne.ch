# DESIGN — Café de l'Évêché (maquette)

## Intention

Une brasserie vaudoise historique, chaleureuse, un peu cérémonielle : nappes rouges, boiseries sombres, murs crème, fresques médiévales. Le site doit sentir la salle, pas le template : sobre, éditorial, beaucoup d'air, photos grandes.

## Palette (3 couleurs, tirées des photos du lieu)

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Primaire | Bordeaux (nappes de la salle) | `#7A1E2C` | CTA, filets, prix mis en avant, bandeau défilant |
| Fond | Crème (murs) | `#F7F0E3` | Fond de page, texte sur sections sombres |
| Texte / sections sombres | Brun noir (boiseries) | `#1F1713` | Texte, header, fondues, footer |

Dérivés (sans nouvelle teinte) : crème foncé `#EFE4D0` (galerie, chips), bordure `#DCCDB4`, carte `#FFFAF0`, texte secondaire `#5B4B41`.
Contrastes vérifiés par Lighthouse (accessibilité 100) : crème sur bordeaux, brun sur crème, crème sur brun.

## Typographie

- Police principale : **Fraunces** (Google Fonts, auto-hébergée via `@fontsource-variable/fraunces`) pour tous les titres, prix et noms de plats. Serif chaleureuse, axe optique variable.
- Police de lecture : **Inter** (Google Fonts, `@fontsource-variable/inter`) pour paragraphes, boutons, labels. Utilisée seulement pour la lisibilité sur petits corps.
- Échelle : titres de section 36 → 60 px, hero 46 → 104 px, texte 16–18 px, labels capitales espacées 12 px.

## Mise en page

- Un seul scroll, ancres : Le lieu · Fondues · La carte · Galerie · Infos & accès.
- Hero plein écran (photo de la terrasse le soir), statut « Ouvert / Fermé » calculé en heure de Lausanne.
- Espaces généreux : sections `py-24` à `py-32`, largeur max 80 rem, colonnes de lecture ≤ 36 rem.
- Mobile first : barre de filtres défilante horizontalement, cibles tactiles ≥ 44 px, CTA téléphone en pleine largeur.

## Composants et interactions

- **Carte filtrable** : puces par catégorie (Tout, Entrées, Pâtes & risottos, Plats des gourmets, Terroir vaudois, Assiettes du boucher, Fondues, Café & douceurs, Vins, Midi & groupes) + recherche plein texte insensible aux accents. Barre collante sous le header. Prix alignés à droite avec points de conduite.
- **Galerie** : masonry CSS, filtre Plats / Le lieu, visionneuse `<dialog>` native (flèches clavier, Échap, légende).
- **Fondues** : bloc sombre avec les 3 recettes phares, lien qui ouvre la catégorie complète.
- **Infos** : horaires avec jour courant surligné, adresse, appel / e-mail, carte OpenStreetMap, itinéraire.
- **Micro-animations** (respectent `prefers-reduced-motion`) : léger zoom lent sur le hero, révélation au scroll, bandeau défilant (esprit Magic UI Marquee), reflet sur le bouton principal (esprit Shimmer Button), soulignement animé du menu.
- Icônes : Lucide. Composants shadcn/ui (Button, Badge, Separator) via `class-variance-authority`.

## Inspirations (principes uniquement, rien de copié)

1. Ariete (Michelin, Miami) : https://webdiner.com/our-work/ariete/ — menu en vrai texte, pas en PDF, ouvert sans quitter la page, tags alimentaires.
2. Da Pietro 1955 (Awwwards HM) : https://www.awwwards.com/sites/da-pietro-1955 — récit patrimonial, menu en galerie, réservation claire en modale.
3. Muchacha Montpellier (Awwwards SOTD) : https://www.awwwards.com/sites/muchacha-montpellier — palette à deux couleurs, menu et carrousel, interactions de curseur sobres.

Autres consultés : Capsules® (https://www.awwwards.com/sites/capsules-r), Ingleside (https://terris.sg/portfolio/ingleside), Clos des Sens (https://fudge.design/share/closdessens.com-design).

## Base technique

Astro 6 + Tailwind CSS 4 + shadcn/ui, démarré depuis le template MIT « shadcn-astro-bistro-landing-page-free » (https://github.com/shadcnstudio/shadcn-astro-bistro-landing-page-free) : conservés la structure Astro/Tailwind 4 et les primitives shadcn (Button, Badge, Separator, `cn`). Sections, contenu, thème et scripts réécrits.
