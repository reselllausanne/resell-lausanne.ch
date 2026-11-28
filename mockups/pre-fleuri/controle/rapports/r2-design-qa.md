---
cursor:
  subagentId: "bc-0fe17d3b-4e4e-5347-b664-d1c0972d0b58"
---

# Contrôle indépendant tour 2 : design + QA navigateur, maquette Pré-Fleuri

- PR #15, branche `cursor/maquette-restaurant-sans-site-5944`, commit testé `d7ed426` (corrections tour 1). Aucun code du site modifié.
- Build : `npm ci && npm run build && npm run preview` (Astro, Node 22.23), Chrome 157 headless piloté par Playwright 1.65.
- Profils : mobile 360x640 et 375x812 (DPR 2, tactile, `isMobile`), desktop 1440x900. Compléments : `prefers-reduced-motion: reduce`, JS désactivé, clavier, Clipboard API (autorisée, refusée).
- Comparaison : `/cursor/stores/self/internal/controle/design.md` (tour 1 : FAIL 6,5/10) et `qa.md`.
- Scroll : molette (`mouse.wheel`, passe par Lenis) ET saut programmatique (`scrollTo`). Pas de vrai doigt ni de Safari iOS (limite).

## Verdict : PASS, note design 7,6 / 10

Le bug P0 est corrigé, sur les 3 viewports, avec scroll molette et saut direct. Barre d'appel et pastille de prix ne se chevauchent plus. Aucune erreur console, aucun overflow. Restent des défauts P3 et les P2 du tour 1 non traités (voir plus bas), rien de bloquant pour montrer la maquette.

Preuve vidéo (desktop 1280x800, curseur visible) : `/cursor/stores/self/artifacts/r2-filtre-khinkali-puis-scroll-infos-visibles.webm` : scroll jusqu'à la carte, filtre Khinkali, scroll jusqu'en bas, Avis et Infos visibles, clic « Copier le numéro ».

## Résultats par point demandé

| Point | Résultat |
|---|---|
| **P0 : filtre carte puis scroll jusqu'en bas** | **CORRIGÉ.** Filtres Khinkali (24 → 3 plats) et Khachapuri (24 → 4) testés sur 360, 375, 1440, scroll molette ET saut `scrollTo(0, 1e6)` : opacité min des `.reveal`/`[data-bar]` de `#avis` (13 éléments) et `#infos` (3) = **1** partout, bloc doré téléphone opacité 1, fin de page atteinte (ex. 360 : hauteur 16143 → 13492 px, scrollY = max). Retour sur `#avis` après coup : tout à 1. Desktop : filtre Khinkali, retour en haut, clic nav « Infos » : Infos entier visible. 0 erreur console. Tour 1 : même scénario laissait Avis/Infos à opacité < 0,3. |
| Scroll complet | OK sur les 3 profils, hauteur 16143 / 16475 / 11538 px. Aucune révélation restée cachée (0 `.reveal` < 0,9 en fin de page). 6 images : toutes chargées (`complete`, `naturalWidth` > 0) après scroll ; la 6e est `lazy`, chargée au scroll. |
| Scrollytelling | 4 étapes, une visible à la fois (hors fondu), pin propre, sortie vers Histoire sans saut. Contenu dans le viewport à chaque étape : 360x640 bas du contenu 606 à 645 px (voir observation T3), 375x812 723 à 752 px, 1440x900 133 à 767 px. |
| **Call-bar mobile vs pastille prix** | **CORRIGÉ.** `#call-bar` reste `data-visible=false` (hors écran, y = hauteur du viewport) pendant les 4 étapes du voyage et sur `#infos` ; visible sur Histoire, Carte, Avis, footer. Pastille de prix entièrement visible aux 4 étapes sur 360x640 et 375x812, sans barre au-dessus. Plus de doublon avec le gros CTA Infos. Masquée aussi sur le hero. |
| Copie du numéro | **OK desktop** : 2 boutons (hero, infos), presse-papier = `021 616 63 67`, `role=status` « Numéro copié : 021 616 63 67 », icône passe à ✓, message effacé après ~2,5 s, activation clavier Entrée OK. Clipboard refusé : message « Copie impossible. Numéro : 021 616 63 67 » (repli correct). **Mobile : boutons `hidden` sous `md`** (voulu : le `tel:` suffit sur téléphone). |
| Console / réseau | 0 erreur, 0 warning, 0 `pageerror`, 0 requête échouée, 0 HTTP >= 400 (3 viewports, reduced-motion inclus). |
| Overflow | `scrollWidth` = `clientWidth` partout (360, 375, 1440, reduced-motion, JS off). |
| Clavier | Lien d'évitement présent (Tab 1, `#main`), outline 3 px sur tous les focus, ordre logique, `End`/`Home` OK avec Lenis, flèches + Entrée sur chips OK (compteur `aria-live` « 4 plats »). Voir T1 : chips non atteignables à Tab avant hydratation. |
| Reduced motion | OK (360, 375, 1440) : `data-motion` absent, aucun pin, 4 étapes empilées, 0 contenu masqué, `scroll-behavior:auto`, 0 erreur. Barre d'appel cachée sur Infos et voyage. |
| JS off | Contenu entièrement visible (0 élément masqué), 24 plats rendus, pas d'overflow, barre d'appel hors écran. Voir T2 (chips inertes). |
| Méta | `noindex, nofollow`, `og:*` de base, `lang=fr`, titre explicite. |

## Défauts restants (aucun bloquant)

**T1 (P3, clavier). Chips de filtre non atteignables à Tab avant hydratation.** `MenuExplorer client:visible` : rendu serveur avec `tabindex=-1` sur les 7 chips ; ils passent à `tabindex=0` (premier chip) seulement une fois l'îlot hydraté (section dans le viewport).
Repro : charger la page en haut, `document.querySelector('#histoire a:last-of-type').focus()` puis Tab : le focus saute du dernier lien d'Histoire au bouton « Ordre de la carte » sans passer par les chips (mesuré : tabIndex = -1 ×7 à `networkidle` ; `[0,-1,…]` après scrollIntoView de `#carte`). Un utilisateur clavier qui tabule lentement passe en général après hydratation ; risque réel mais faible. Correctif : `client:idle` (ou `client:load`), ou tabindex=0 sur le premier chip côté SSR.

**T2 (P3, JS off). Chips et tri inertes mais d'apparence active.** Avec JS désactivé, clic sur « Khinkali » : `aria-pressed` inchangé, 24 plats toujours listés, aucun message. Acceptable pour une maquette ; une ligne `<noscript>` ou masquer les chips sans JS suffit.

**T3 (P3, 360x640). Voyage très serré.** Étape 2 (Khinkali) : le haut de l'image touche/dépasse le haut du viewport (top -5,6 px, coins arrondis rognés), bas de la pastille à ~628 px sur 640. Tout reste lisible, mais zéro marge. Sur iPhone SE (375x667) non testé ici ; 375x812 confortable (marge ~60 px). Correctif : `.voyage-frame` à 30svh sous 700 px de haut.

**T4 (P3, mobile). Horaires sur 3 lignes.** À 360 et 375 px, « 11 h 30 – 14 h · 18 h 30 – 23 h » passe à la ligne deux fois par jour (colonne trop étroite). Lisible mais lourd. Correctif : jour au-dessus et horaires dessous sous `sm`, ou `whitespace-nowrap` par créneau.

**T5 (P3, desktop 1440x900). Hero : le bouton « Voir la carte » passe seul sur une 2e ligne** sous « Réserver » + « Copier le numéro » (le tour 1 n'avait que 2 CTA). Rendu correct mais moins net : réduire le gap ou le padding des CTA, ou mettre « Voir la carte » en lien texte.

## Ce qui reste du tour 1 (non corrigé, P2)

- En-tête desktop toujours `absolute` : plus de nav ni de CTA après le hero (pas de menu mobile non plus).
- Cartes de plats : sources dans le texte (« (GaultMillau) », « (Global Dining) »), pas de tag végétarien, libellé du bouton de tri = état courant (l'`aria-label` explicite l'action, amélioration).
- Bloc pointillé « Photos de la salle et de la terrasse : à fournir par le restaurant » toujours présent dans Histoire (desktop et mobile) : ressemble à un trou de maquette.
- Bruit de provenance dans l'UI (crédit + « pas une photo du restaurant » sous chaque photo, avertissements carte).
- Identité visuelle encore « cave à vin chic » : pas de motif/écriture géorgienne, personnes de la famille absentes.
- Sur 360x640 la note Google 4,6/5 n'est plus visible dans le premier écran (le CTA et « Voir la carte » passent avant) : choix acceptable.

## Corrigé depuis le tour 1 (vérifié)

P0 filtre → sections invisibles ; P1-1/P1-2 call-bar (masquée sur voyage et Infos) ; P1-3 copie du numéro desktop ; P1-4 étapes du voyage restent dans l'arbre d'accessibilité (`opacity` au lieu de `visibility`, 4 étapes présentes avec `pointerEvents:none`) ; année « 2018 » sans espace insécable ; espaces autour des liens du pied de page ; lien d'évitement + landmarks (`aside` « Avertissement », `nav` « Appel rapide ») ; photos hors-marque remplacées (khinkali plein cadre, satsivi, buffet ; table et pique-nique retirés) ; `noindex` + `og` ; liens de crédit complets.

## Note de design : 7,6 / 10 (tour 1 : 6,5)

| Axe | Note | Remarque |
|---|---|---|
| Hiérarchie et typo (Fraunces + Inter) | 8,5 | H1 fort, ligne dorée italique, arche photo ; 1 `h1`, `h2`/`h3` cohérents |
| Palette et ambiance | 8 | Vin/crème/or/sauge chaleureux et cohérents ; un peu « cave à vin » |
| Mouvement (scrollytelling) | 8 | Pin 4 plats, fondus, compteur, rail ; fluide, sans bug visuel ; ne casse plus au filtre |
| Photographie | 6 | Hero khachapuri excellent, voyage unifié, mais ce sont des illustrations Commons (buffet de fête peu premium) et un bloc « à fournir » visible |
| Conversion (réserver) | 7,5 | CTA tel, copie desktop, call-bar bien gérée ; toujours pas de canal en ligne ni d'en-tête sticky |
| Mobile | 8 | Aucun overflow, call-bar sans collision ; horaires et voyage à 360x640 serrés |
| Accessibilité | 8 | Skip link, focus 3 px, aria-live, reduced-motion exemplaire ; chips avant hydratation |

Benchmark sommaire (lecture, pas de recapture des sites de référence) : sur le **mouvement**, la maquette dépasse nettement les sites réels de restaurants géorgiens cités au tour 1 (Maison Marani Genève, Le Grec Genève, DedasPuri : statiques). Sur la **conversion** (réservation en ligne, WhatsApp, en-tête sticky comme Supra Berlin / Le Grec) et la **preuve visuelle** (photos réelles de la salle, de la famille, du plat servi), elle reste en dessous : sans photos du restaurant, plafond autour de 8/10. Pour viser 8,5 : en-tête sticky + CTA, photos réelles, tag végétarien, nettoyage de la provenance dans l'UI, ornement géorgien discret.

## Captures

`mockups/pre-fleuri/controle/captures-r2/` (webp) : `mobile-360x640/`, `mobile-375x812/`, `desktop-1440x900/` (hero, voyage-intro + 4 étapes, histoire, carte, avis, infos et sous-parties `-bN`, footer), `filtre-puis-scroll/` (fin de page après chaque filtre, molette et saut ; Avis après filtre Khinkali), `reduced-motion/`, `js-off/`, `clavier-copie/` (lien d'évitement, focus chips, bouton copié). Scripts : `/cursor/stores/self/internal/controle/qa-scripts-r2/` (non commités).

## Limites

Chrome headless seul (pas de Safari/iOS, pas de vrai tactile ni de mesure fps sur appareil), défilement par molette émulée. 375x667 et 320x568 (cas limites du tour 1) non retestés. Pas d'axe/Lighthouse refaits.
