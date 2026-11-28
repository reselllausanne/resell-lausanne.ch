---
cursor:
  subagentId: "bc-3ec3d581-506f-52c2-9ce2-3fc3d3b61ced"
---

# QA navigateur indépendante : maquette Pré-Fleuri

- PR : #15, branche `cursor/maquette-restaurant-sans-site-5944`, dossier `mockups/pre-fleuri/`
- Commit testé : `eba0607` (aucun fichier du site modifié par ce contrôle)
- Date : 28 nov. 2026
- Build : `npm ci && npm run build` OK (1 page, 24 images webp), puis `astro preview` (127.0.0.1:4321)
- Navigateur : Google Chrome 157 (headless, piloté par Playwright 1.65)
- Viewports : mobile 375x812 (DPR 2, tactile), desktop 1440x900. Compléments : 375x667, 320x568, 812x375 (paysage), 768x1024, 1440x700, `prefers-reduced-motion`, JS désactivé.

## Verdict : PASS (sans réserve bloquante), 3 défauts à corriger

Aucune erreur console, aucun échec réseau, aucune image cassée, aucun overflow horizontal, filtres/tri corrects, liens `tel:` corrects, ancres correctes, focus clavier visible. Un défaut moyen (scrollytelling sur petit téléphone) et deux défauts mineurs de texte. Aucun ne bloque la démonstration au client sur un téléphone récent.

## Résultats par point de contrôle

| Contrôle | Mobile 375x812 | Desktop 1440x900 |
|---|---|---|
| Erreurs console / pageerror | 0 | 0 |
| Requêtes échouées, HTTP >= 400 | 0 | 0 |
| Images (6 `<img>`, toutes `complete` et `naturalWidth` > 0, webp, hero `eager`, reste `lazy`) | OK | OK |
| Overflow horizontal (`scrollWidth` = `clientWidth`, aucun élément au-delà du viewport hors barre de chips) | OK (375/375) | OK (1440/1440) |
| Scroll complet jusqu'au footer, hauteur 16 091 px / 11 291 px | OK | OK |
| Révélations `.reveal` : toutes visibles après scroll complet | OK | OK |
| Compteurs `data-count` | OK (voir bug B2) | OK (voir bug B2) |
| Barre d'appel collante : cachée sur le hero, visible ensuite, `display:none` en desktop | OK | OK |
| Liens `tel:` (5) tous `tel:+41216166367` | OK | OK |
| Liens externes (17) : tous `target=_blank` avec `rel="noopener noreferrer"` | OK | OK |
| Ancres : 0 ancre cassée ; clic nav / CTA « Voir la carte » arrive à 8 px du haut de la section | OK (CTA) | OK (5 liens de nav) |
| Liens profonds `/#carte`, `/#infos`, `/#histoire`, `/#voyage` : section en haut de l'écran (0 à 1 px) | OK | OK |
| Filtres carte : 7 chips, compteurs 24/3/4/2/3/9/3 (somme 24), un seul `aria-pressed`, catégorie homogène | OK | OK |
| Tri : ordre carte, croissant (17 à 41), décroissant (41 à 17), cycle de retour ; plat sans prix en dernier | OK | OK |
| Filtre + tri combinés (Khachapuri & pâtes, décroissant : 25, 23, 23, 21) | OK | OK |
| Clavier sur les chips : Entrée, flèches (roving focus), Espace, re-clic sur chip actif revient à « Tout » | OK | OK |
| Focus clavier (Tab x45) : indicateur visible sur tous les éléments, élément ramené dans le viewport | OK | OK |
| Touches `End`, `Home`, `PageDown` avec Lenis (hors focus dans les chips) | OK | OK |
| Scrollytelling : 4 étapes, une seule visible à la fois hors fondu, pastilles de progression (desktop), pin sans saut, sortie vers « Histoire » propre | OK | OK |
| `prefers-reduced-motion` : plus de pin, 4 étapes empilées et visibles, aucun contenu masqué, pas d'erreur | OK | OK |
| JS désactivé : contenu visible, 24 plats rendus côté serveur, aucun `.reveal` masqué | | OK |
| Cohérence des données : répartition des notes 576+81+26+17+25 = 725 = total affiché | OK | OK |
| Liens sortants (curl) : GaultMillau, Google Maps/avis, OSM, Facebook, Instagram, 6 pages Commons répondent 200 | | |

Limite : `www.globaldining.ch` ne résout pas en DNS depuis la VM de test (même via 8.8.8.8). Impossible de confirmer que le lien « Global Dining » est valide. À vérifier à la main avant d'envoyer la maquette (la source S4 de `SOURCES.md` en dépend).

## Défauts

### B1 (moyen) : scrollytelling « Le voyage » masqué par la barre d'appel sur petits téléphones

Sur mobile, chaque étape est pinnée à `100svh` et la barre d'appel fixe (`#call-bar`, environ 72 px) recouvre le bas. Le contenu de l'étape (centré verticalement) descend sous la barre quand l'écran est court.

Repro :
1. Ouvrir la page en 375x667 (iPhone SE / 8), `prefers-reduced-motion` non activé.
2. Scroller jusqu'à « Quatre plats pour partir en Géorgie… » puis rester sur chaque étape.
3. La pastille de prix (ex. « 23 CHF », « Khinkali 25 CHF · aux champignons 27 CHF ») est coupée ou entièrement sous la barre d'appel (bas de l'étape à y=642 pour une barre qui commence à y=595). Même chose sur les 4 étapes.
4. En 320x568 : en plus, la photo est rognée en haut (top de la photo à -29 px) et le texte « Source » et le prix sont sous la barre.
5. En 375x812 (cas demandé) : pas de coupure, mais la pastille de prix touche la barre (bas à 740 px, haut de barre à 740 px), 0 px de marge sur l'étape 1.

Captures : `captures/cas-limites/se-375x667-voyage-1..4.webp`, `captures/cas-limites/mobile-320x568-voyage-1..4.webp`, `captures/mobile/02-voyage-1..8.webp`.

Piste de correction (non appliquée) : sur mobile, ajouter un `padding-bottom` d'au moins la hauteur de la barre dans `.voyage-inner`, réduire `.voyage-frame` (36svh) sur écrans de moins de 700 px de haut, ou masquer la barre d'appel pendant le pin.

Captures sans défaut en paysage 812x375, tablette 768x1024 et desktop 1440x700 (aucun rognage).

### B2 (mineur) : l'année « 2018 » s'affiche « 2 018 »

Repro :
1. Ouvrir la page, aller à « Une histoire de famille », bloc chiffres (Note Google, Avis Google, Ouverture).
2. Le champ « Ouverture » affiche `2 018` avec une espace fine insécable (U+202F). Inspecter `[data-count="2018"]` : `textContent` = `"2\u202f018"`.

Cause : `countUp()` dans `src/scripts/motion.ts` formate toutes les valeurs avec `toLocaleString("fr-CH")`, y compris l'année. Même rendu avec `prefers-reduced-motion`. Visible aussi sur la capture `captures/desktop/03-histoire-b1.webp`.

### B3 (mineur) : espaces manquantes autour de liens dans le footer et la section Avis

Repro :
1. Aller au footer : « Réseaux du restaurant :Facebook,Instagram @restaurantgeorgien ». Il manque l'espace après « : » et après la virgule.
2. Section Avis, dernière ligne : « Aussi dans la presse :GaultMillau… » (espace manquante avant le lien).
3. Dans `dist/index.html` : `restaurant :<a …>Facebook</a>,<a …>Instagram`. La compression HTML d'Astro retire les retours à la ligne entre texte et lien inline. Corriger avec `{" "}` ou `&nbsp;` dans `index.astro`.

Capture : `captures/mobile/08-footer.webp`.

## Observations (pas des défauts bloquants)

- En desktop, `<header>` est `position: absolute` : la nav (Le voyage, Histoire, La carte, Avis, Infos) n'est accessible qu'en haut de page, pas pendant la lecture. En mobile, aucun lien de section (seulement « Appeler »). Choix de design à confirmer.
- Pas de lien d'évitement (« Aller au contenu »).
- Anneau de focus des chips de la carte : halo bordeaux à 50 % d'opacité sur fond parchemin, visible mais discret (`captures/cas-limites/*-focus-chip.webp`).
- Le pied de page mentionne `SOURCES.md` (fichier du dépôt) à un public qui n'y a pas accès.
- Pendant un fondu entre deux étapes du scrollytelling (scrub 0,6), deux étapes se superposent brièvement : comportement attendu, pas de défaut.
- Dans un test automatisé, `Tab` pilote le scroll avec Lenis : le focus remet bien l'élément dans le viewport, mais après environ 1 s (défilement lissé). Pas de blocage.
- Faux positifs écartés : « focus recouvert par la barre d'appel » (mesure trop tôt pendant le scroll lissé, non reproduit après 1,2 s) et « `End` s'arrête au milieu » (le focus était dans le groupe de chips, qui capte `End` pour aller au dernier chip).

## Captures

Dossier `mockups/pre-fleuri/controle/captures/` (webp, mobile 750 px de large = 375 CSS px en DPR 2, desktop 1440 px).

- `desktop/` et `mobile/` : `01-hero`, `02-voyage-1..8`, `03-histoire` (+ `-b1..`), `04-carte` (+ `-b*`, `-filtre-*`, `-tri-0..3`), `05-avis` (+ `-b*`), `06-ancre-*`, `06-infos` (+ `-b*`), `07-focus-*`, `08-footer`.
- `cas-limites/` : voyage en 375x667, 320x568, 812x375, 768x1024, 1440x700 ; mode `reduced-motion` ; focus chips et tri ; ancres desktop avec attente complète.
