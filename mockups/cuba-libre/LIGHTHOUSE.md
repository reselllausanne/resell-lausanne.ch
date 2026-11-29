# Lighthouse

Outil : Lighthouse 13 (module Node), Chrome 157 headless sur la VM, build de production servi par `astro preview` sur `127.0.0.1`. Date : 2026-11-28 (mesures refaites le 2026-11-29 à 00:4x UTC après la réécriture rédactionnelle ; mêmes scores). **3 passages** par configuration (scores identiques à chaque passage). Mobile = profil par défaut de Lighthouse (4G simulée, CPU ralenti x4) ; desktop = profil desktop (10 Mbit/s, pas de ralentissement CPU).

Commandes : `npm run build && npm run preview` puis `npm run lighthouse` (noindex) ; `npm run build:indexable && npm run preview:indexable` puis `BASE_URL=http://127.0.0.1:4322/ LABEL=indexable npm run lighthouse`.

## Scores

| Build | Appareil | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|---|
| **noindex (défaut)** | Mobile | **100** | **100** | **100** | **69** |
| **noindex (défaut)** | Desktop | **100** | **100** | **100** | **69** |
| **indexable** (`PUBLIC_ALLOW_INDEX=1`, test seulement) | Mobile | **100** | **100** | **100** | **100** |
| **indexable** (`PUBLIC_ALLOW_INDEX=1`, test seulement) | Desktop | **100** | **100** | **100** | **100** |

**SEO 69 sur le build par défaut = uniquement l'audit `is-crawlable`** (« La page est bloquée pour l'indexation ») dû au `noindex` volontaire (balise `<meta name="robots" content="noindex, nofollow">` et `robots.txt` en `Disallow: /`). Tous les autres audits SEO passent. Le build indexable (même code, une variable d'environnement) donne 100.

## Métriques (build noindex, médiane des 3 passages)

| | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|
| Mobile | 0,9 s | 0,9 s | 0-60 ms | 0,001 | 0,9 s |
| Desktop | 0,2-0,3 s | 0,2-0,3 s | 0 ms | 0,002 | 0,2-0,3 s |

Réserve honnête : mesures **locales** (serveur sur loopback, réseau simulé par Lighthouse). Sur un vrai hébergement, le LCP dépendra du CDN. Le LCP est l'image du hero (WebP, `fetchpriority=high`, `srcset` + `sizes` calculés pour ne jamais agrandir une image).

## Audits restants (informatifs, non pris en compte dans le score)

`image-delivery-insight`, `network-dependency-tree-insight`, `render-blocking-insight` (feuille de style unique intégrée en grande partie) et, sur desktop, `forced-reflow-insight` (lecture de géométrie par la parallaxe au scroll). Aucun n'affecte les quatre catégories.

## Ce qui a été corrigé pour y arriver

- Hero : `srcset`/`sizes` réalistes (`max(100vw, 205svh)`) et image portrait dédiée sur mobile et tablette verticale (le contrôle d'images avait mesuré un agrandissement x1,9 à x2,5 de l'image large).
- Libellé accessible : le lien « Découvrir » avait un `aria-label` différent du texte visible (audit `label-content-name-mismatch`), retiré.
- Images : toutes en WebP via `astro:assets`, `loading="lazy"` sous le pli, dimensions explicites (CLS 0,001).

## Fichiers

Copiés dans le dossier interne du projet : `docs/cuba-libre-mockup/lighthouse/` (JSON + HTML par passage, `summary-*.json`). Non versionnés dans le dépôt : ils embarquent des captures d'écran contenant des photos de tiers.
