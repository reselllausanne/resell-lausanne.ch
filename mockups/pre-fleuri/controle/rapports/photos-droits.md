---
cursor:
  subagentId: "bc-7552b2eb-c268-522f-80ba-489339693c98"
---

# Contrôle indépendant photos / droits : maquette Pré-Fleuri

PR #15, branche `cursor/maquette-restaurant-sans-site-5944`, commit `eba0607`, dossier `mockups/pre-fleuri/`. Contrôle du 2026-11-28. Code non modifié (build local fait puis `dist/` supprimé, `git status` propre).

Méthode : API Commons (`extmetadata`) pour auteur/licence/URL de licence, comparaison pixel (miniature Commons 1000 px vs fichier du repo, écart moyen de gris <= 0,9/255 : fichiers identiques aux originaux), ouverture visuelle de chaque image, `npm ci` + `npm run build` puis lecture de `dist/index.html`, recherche de toute URL Google/TripAdvisor/Facebook/Instagram, licences via `package-lock.json`.

## Verdict global : FAIL (corrections légères, aucune bloquante juridiquement lourde)

| # | Gravité | Problème |
|---|---|---|
| 1 | Haute | `satsivi.jpg` ne montre pas du poulet satsivi : pâte/crème de noix à la grenade, aucun morceau de poulet. Le site dit « Un excellent poulet à la sauce aux noix » à côté. Image ne montre pas le plat nommé. |
| 2 | Moyenne | Attribution CC incomplète : la licence est du texte brut, sans lien vers le texte de licence ; aucune mention de modification (redimensionnée, recadrée, convertie en WebP) ; pas de mention ShareAlike pour l'image CC BY-SA. |
| 3 | Moyenne | `lobio.jpg` est dans le repo et crédité dans le pied de page (« Lobio Moscow 2023 ») mais n'est affichée nulle part : crédit trompeur + fichier mort. Absente du tableau de `SOURCES.md`. |
| 4 | Basse | `SOURCES.md` inexact : « 1400 px de large » (fichiers réels 1920 px) ; tableau liste 5 photos pour 6 fichiers ; « un indépendant doit confirmer » encore ouvert. |
| 5 | Basse | `research/*.json` contient des URL `lh3.googleusercontent.com` (miniatures de lieu + avatars d'avis). Non utilisées par le site, mais liens vers des photos protégées dans le repo. |
| 6 | Basse | Dépendance `@fontsource-variable/geist` déclarée mais inutilisée. Pas de fichier de notices tierces (OFL/ISC/MIT demandent de conserver les avis en redistribution). |

Points conformes : aucune photo du restaurant ; aucune image externe/hotlink ; aucune URL Google/TripAdvisor/Facebook/Instagram dans `src/` ni `public/` hors liens texte vers les pages Facebook/Instagram ; mention « Pas une photo du restaurant » présente sous chaque image et dans chaque `alt` ; licences Commons exactes.

## Tableau image -> licence -> conformité

Vérifié sur Commons le 2026-11-28 (`AttributionRequired: true` pour les 6).

| Fichier repo | Fichier Commons (page) | Auteur (Commons) | Licence réelle | Licence = `photo-credits.json` ? | Image = plat nommé ? | Où affichée | Attribution visible | Verdict |
|---|---|---|---|---|---|---|---|---|
| `khachapuri.jpg` | [File:Khachapuri Adjaruli with egg and butter 2016.jpg](https://commons.wikimedia.org/wiki/File:Khachapuri_Adjaruli_with_egg_and_butter_2016.jpg) | Eugene Krasnaok (own work) | CC BY 4.0 | Oui | Oui : adjaruli, oeuf + beurre | Hero + étape 01 du « voyage » | Légende + pied de page ; licence non liée, modif non indiquée | PASS image, corriger attribution (#2) |
| `khinkali.jpg` | [File:Kazbegi, Khinkali, Georgia.jpg](https://commons.wikimedia.org/wiki/File:Kazbegi,_Khinkali,_Georgia.jpg) | Vyacheslav Argenberg (own work) | CC BY 4.0 | Oui | Oui : 5 khinkali sur assiette (décor : carte, lunettes, bouteille, personnes floues au fond) | Étape 02 | idem | PASS image, corriger attribution (#2) |
| `table.jpg` | [File:Tbilisi, Khachapuri and khinkali, Georgian traditional food, Georgia.jpg](https://commons.wikimedia.org/wiki/File:Tbilisi,_Khachapuri_and_khinkali,_Georgian_traditional_food,_Georgia.jpg) | Vyacheslav Argenberg (own work) | CC BY 4.0 | Oui | Oui : khachapuri + 2 khinkali + verre (alt dit « khachapuri et khinkali » : correct) | Section Histoire | idem | PASS image, corriger attribution (#2) |
| `pkhali.jpg` | [File:Pkhali 3.jpg](https://commons.wikimedia.org/wiki/File:Pkhali_3.jpg) (Flickr scaredykat/8693923139, FlickreviewR) | Krista | CC BY 2.0 | Oui | Plausible : pkhali aux épinards (monticule vert sur plat). Texte du site parle d'aubergines + épinards sur planche en bois : l'image ne montre que l'épinard, sur plat en céramique | Étape 04 | idem | PASS conditionnel : alt/légende à préciser « pkhali aux épinards » ; corriger attribution (#2) |
| `satsivi.jpg` | [File:Satsivi (2).jpg](https://commons.wikimedia.org/wiki/File:Satsivi_(2).jpg) (Flickr 128268906@N07/17002288051, FlickreviewR) | Lesya Dolyk | CC BY-SA 2.0 | Oui | **Non** : crème/pâte de noix (type bazhe/houmous) à la grenade, sans poulet. Description Flickr « chicken - satzivi » ne se voit pas à l'image | Étape 03 | idem ; aucune mention ShareAlike | **FAIL** (#1, #2) |
| `lobio.jpg` | [File:Lobio Moscow 2023.jpg](https://commons.wikimedia.org/wiki/File:Lobio_Moscow_2023.jpg) | Svetlov Artem (own work) | CC BY 4.0 | Oui | Oui : haricots rouges en sauce, coriandre (sachet de sucre « HORECA » visible, sans importance car non affichée) | **Nulle part** (aucun import dans `index.astro`) | Crédit affiché dans le pied de page alors que l'image n'est pas utilisée | FAIL mineur (#3) |

Résumé licence : 5 x CC BY (4.0, 4.0, 4.0, 2.0, 4.0) + 1 x CC BY-SA 2.0. Aucune NC/ND. Toutes réutilisables commercialement, avec attribution. Les 6 sont « own work » ou Flickr revue par FlickreviewR : source solide.

## « Pas une photo du restaurant » : clair ? Oui

- Bandeau haut : « Maquette de démonstration... Non officielle, non affiliée au restaurant ».
- Hero : « Photo d'illustration : Eugene Krasnaok, CC BY 4.0, Wikimedia Commons. Pas une photo du restaurant. »
- Étapes voyage + figure Histoire : « Illustration : <auteur>, <licence>, Wikimedia Commons. Pas une photo du restaurant. »
- `alt` de chaque `<img>` : « photo d'illustration, pas du restaurant ».
- Encart pointillé : « Photos de la salle et de la terrasse : à fournir par le restaurant ».
- Réserve : texte `text-xs` en `cream/60`-`/65` (contraste ~5:1 sur fond vin, acceptable). Le hero n'explique pas que le plat n'est pas celui servi ; suffisant pour une maquette.

## Photos protégées du restaurant : aucune réutilisée

- `git ls-files` : seules images = 6 JPG Commons + `favicon.ico/svg` (favicon.svg : dessin maison, goutte or sur fond vin, aucun tiers).
- Aucun `<img>` externe, aucun `og:image`, aucun `url(...)` image dans CSS.
- Les 6 JPG correspondent aux originaux Commons (écarts 0,22 / 0,90 / 0,66 / 0,28 / 0,24 / 0,26).
- Seules URL de médias Google : dans `research/serpapi-pre-fleuri-*.json` (champs `thumbnail`, `images`, avatars d'avis), jamais rendues (voir #5).
- Liens texte Facebook (`facebook.com/194817821153110`) et Instagram (`@restaurantgeorgien`) : liens, pas de contenu copié. Contenu non consulté (déclaré dans `SOURCES.md`).
- Hors périmètre photo, à garder à l'oeil : 5 avis Google cités avec nom + lien (texte et noms de tiers) ; texte des avis tronqué sans modification, lien d'origine fourni. Risque faible pour une maquette non publiée, à retirer/anonymiser avant mise en ligne.

## Polices, icônes, librairies

Source : `package-lock.json` (champ `license`).

| Élément | Version | Licence | Livré dans `dist/` | Conformité |
|---|---|---|---|---|
| Fraunces Variable (`@fontsource-variable/fraunces`) | 5.3.0 | OFL-1.1 | oui (woff2 latin, latin-ext, vietnamese) | OK ; ajouter avis OFL (#6) |
| Inter Variable (`@fontsource-variable/inter`) | 5.3.0 | OFL-1.1 | oui (woff2 cyrillic, grec, latin...) | OK ; idem |
| Geist (`@fontsource-variable/geist`) | 5.3.0 | OFL-1.1 | non (aucune référence dans `src/`) | OK mais dépendance morte : supprimer |
| lucide-react (icônes) | 1.83.0 | ISC | oui (SVG inline dans le JS) | OK ; conserver avis ISC |
| GSAP + ScrollTrigger | 3.15.1 | « Standard no-charge license » gsap.com | oui | OK pour un site vitrine (usage commercial gratuit, plugins inclus) ; interdit seulement d'en faire un outil concurrent de Webflow. Citer la licence dans les notices |
| Lenis | 1.3.29 | MIT | oui | OK |
| React / ReactDOM / Astro / Tailwind / @astrojs/react | 19.3.1 / 7.4.13 / 4.3.5 | MIT | oui | OK |
| shadcn (composants copiés dans `src/components/ui/`), @base-ui/react, class-variance-authority, clsx, tailwind-merge, tw-animate-css | - | MIT | oui | OK |
| sharp-libvips (LGPL-3.0), lightningcss (MPL-2.0), caniuse-lite (CC-BY-4.0) | - | copyleft / CC | non : outils de build, absents de `dist/` | OK |
| Favicon | - | création du repo | oui | OK |

Total lock : 445 MIT, 23 ISC, 22 Apache-2.0, 12 MPL-2.0, ~13 LGPL (sharp, build-only), 3 OFL, etc. Aucune GPL/AGPL, aucune licence non-commerciale.

## Corrections exactes

### C1. Satsivi : remplacer l'image (#1)

Remplacer `src/assets/photos/satsivi.jpg` par [File:Satsivi - Batumi.jpg](https://commons.wikimedia.org/wiki/File:Satsivi_-_Batumi.jpg) (poulet visible dans la sauce aux noix, coriandre, pain ; vérifié ouvert) : auteur Francesc Fort, own work, **CC BY-SA 4.0**, https://creativecommons.org/licenses/by-sa/4.0. Alternative vérifiée : [File:Satsivi, Restaurant Aragvi.jpg](https://commons.wikimedia.org/wiki/File:Satsivi,_Restaurant_Aragvi.jpg), Sandra C from Canada, CC BY-SA 2.0 (morceaux de poulet en sauce, bol carré blanc).

Puis `src/data/photo-credits.json`, entrée `satsivi` :

```json
"satsivi": {
  "title": "File:Satsivi - Batumi.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Satsivi_-_Batumi.jpg",
  "author": "Francesc Fort",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "credit": "Own work"
}
```

Re-télécharger via `https://commons.wikimedia.org/wiki/Special:FilePath/Satsivi_-_Batumi.jpg?width=1920`. Si l'image n'est pas remplacée : retirer le mot « poulet » du texte de l'étape ou supprimer l'étape satsivi, et ne pas laisser `alt="Satsivi : ..."`.

Rendre l'`alt` spécifique pour chaque étape (aujourd'hui générique « Satsivi : photo d'illustration, pas du restaurant »). Ex. pkhali : « Pkhali aux épinards et aux noix (photo d'illustration, pas du restaurant) ».

### C2. Attribution CC complète (#2)

Dans `src/pages/index.astro`, pied de page (liste « Crédits photos »), remplacer l'item par :

```astro
<li>
  <a class="underline underline-offset-4" href={c.page} rel="noopener noreferrer" target="_blank">
    {c.title.replace("File:", "").replace(/\.jpg$/i, "")}
  </a>
  : {c.author},
  <a class="underline underline-offset-4" href={c.licenseUrl} rel="license noopener noreferrer" target="_blank">{c.license}</a>,
  via Wikimedia Commons. Modifiée : redimensionnée, recadrée, convertie en WebP.
  {c.license.includes("SA") && " Adaptation diffusée sous la même licence."}
</li>
```

Et dans les 6 légendes (hero, voyage, figure Histoire), lier la licence : `<a href={c.licenseUrl} ...>{c.license}</a>` à la place du texte brut `{c.license}`. Ajouter sous le titre du pied de page une ligne : « Photos d'illustration, pas du restaurant. Les licences CC s'appliquent à chaque photo, pas au reste du site. »

### C3. Lobio (#3)

Soit supprimer `src/assets/photos/lobio.jpg` et l'entrée `lobio` de `photo-credits.json` (recommandé : le footer ne liste alors que les 5 images affichées), soit l'importer et l'afficher. Mettre `SOURCES.md` à jour dans les deux cas.

### C4. `SOURCES.md` (#4)

- Tableau « Photos et droits » : refléter exactement les fichiers réellement affichés (+ ligne `lobio.jpg` si conservée, + nouvelle ligne satsivi, + colonne URL de licence).
- Remplacer « Réduites à 1400 px de large, recadrées par CSS » par « Copies locales de 1920 px de large (JPEG), servies en WebP redimensionné 480-1100 px par Astro, recadrées par CSS (object-cover) ».
- Remplacer « À contrôler : un indépendant doit confirmer... » par « Contrôlé le 2026-11-28 (voir rapport) ».
- Retirer la phrase « le "satsivi" montre la sauce aux noix garnie de grenade » une fois l'image remplacée.

### C5. `research/` (#5)

Supprimer des deux JSON les champs `thumbnail`, `images`, `photos_link` et URL `lh3.googleusercontent.com` (avatars d'avis), ou ne pas committer ces extraits. Le site ne les utilise pas.

### C6. Dépendances / notices (#6)

- `npm uninstall @fontsource-variable/geist`.
- Ajouter `THIRD-PARTY-NOTICES.md` (ou section README) : Fraunces et Inter (SIL OFL 1.1, copyright des auteurs fournis dans les paquets fontsource), lucide-react (ISC), GSAP (licence gsap.com/standard-license), Lenis/React/Astro/Tailwind/shadcn/Base UI (MIT).
- Avant toute mise en ligne : `noindex` (déjà noté dans le README ; absent aujourd'hui du `<head>`).

## Après corrections : critères de PASS

- Les 5 images affichées montrent bien le plat nommé (satsivi remplacé).
- Chaque crédit : auteur, licence cliquable, lien page Commons, mention de modification ; SA signalé pour l'image CC BY-SA.
- Footer ne liste que les images réellement affichées.
- `SOURCES.md` cohérent avec le repo.
- Aucune URL de photo Google dans le repo.
