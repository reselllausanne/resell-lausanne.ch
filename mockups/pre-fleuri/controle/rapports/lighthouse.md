---
cursor:
  subagentId: "bc-2a28e092-866c-5dee-b152-25090727c46b"
---

# Contrôle Lighthouse — PR #15 `mockups/pre-fleuri/`

**VERDICT : PASS** (4 catégories >90, mobile ET desktop, 5 runs chacun, médiane). Aucun audit de catégorie en échec. Réserve : LCP mobile à la limite "Good" (2,5 s).

## Setup
- Branche `cursor/maquette-restaurant-sans-site-5944` (checkout local `ctrl-lh`), aucun code modifié (`git status` propre; `package-lock.json` touché par `npm install`, restauré).
- Node 22.23.4, `npm install` OK, `npm run build` OK (Astro 7.4.13, 1 page, 1,95 s), `astro preview` sur 127.0.0.1:4321.
- Lighthouse 13.6.0, Chrome 157 headless, throttling simulé par défaut. Mobile = preset par défaut (Moto G Power, 4G lent), desktop = `--preset=desktop`. 5 runs chacun.
- Non testé: réseau réel/CDN/compression serveur (preview local sans gzip: tailles "transfer" = octets bruts webp/woff2 ; JS/CSS non compressés dans Lighthouse -> voir gzip estimé ci-dessous).

## Scores (5 runs → médiane)

| Cible | Perf | A11y | Best Pr. | SEO |
|---|---|---|---|---|
| Mobile runs | 95, 99, 97, 98, 97 | 100×5 | 100×5 | 100×5 |
| **Mobile médiane** | **97** | **100** | **100** | **100** |
| Desktop runs | 100×5 | 100×5 | 100×5 | 100×5 |
| **Desktop médiane** | **100** | **100** | **100** | **100** |

Pire run mobile = 95 (run 1, à froid: TBT 101 ms, LCP 2,8 s). Toujours >90.

## Core Web Vitals / métriques (médiane)

| Métrique | Mobile (runs) | Mobile méd. | Desktop méd. | Seuil Good |
|---|---|---|---|---|
| LCP | 2822 / 2258 / 2485 / 2485 / 2482 ms | **2,49 s** (limite) | 0,52 s | ≤2,5 s |
| CLS | 0 / 0 / 0,003 / 0 / 0 | **0** | 0,004 | ≤0,1 |
| TBT (proxy INP) | 101 / 34 / 49 / 27 / 39 ms | **39 ms** | 0 ms | ≤200 ms |
| FCP | 755–1355 ms | 1,32 s | 0,21 s | ≤1,8 s |
| Speed Index | 957–1695 ms | 1,33 s | 0,28 s | ≤3,4 s |
| TTI | 2,45–2,89 s | 2,54 s | 0,53 s | — |

INP: non mesurable en lab (pas d'interaction). TBT bon → INP probablement OK.
Élément LCP (mobile+desktop): `<img>` hero Khachapuri, déjà `fetchpriority=high`, `loading=eager`, découvrable dans le HTML, srcset+sizes. Décomposition LCP mobile: TTFB 7 ms, load delay 43 ms, load 11 ms, **render delay 50 ms** (le reste de l'écart = simulation throttling, CSS bloquant ~150 ms). Bien optimisé.

## Poids
Chargement initial (Lighthouse, 12 requêtes, médiane mobile): **414 KB** total.
| Type | Octets |
|---|---|
| Images (6 webp) | 252 KB |
| Fonts (Inter + Fraunces latin woff2) | 85 KB |
| JS (Layout script: gsap+lenis) | 51 KB gz (138 KB brut) |
| CSS | 10,5 KB gz (54 KB brut) |
| HTML | 14 KB gz (92 KB brut) |

Après scroll complet (puppeteer, 15 requêtes, mobile=desktop): images ≈ 251 KB, fonts ≈ 85 KB, + JS lazy `MenuExplorer` (client:visible, React): MenuExplorer 21 KB gz + client/react 65+3 KB gz → **JS total ≈ 141 KB gz (≈ 424 KB brut)**. Total page ≈ 0,5 MB gz. Pas de scroll horizontal, 0 erreur/warning console, 0 runWarning Lighthouse.
Build `dist/` : 2,9 MB, 39 fichiers (variantes srcset incluses, jamais toutes chargées; plus gros webp 305 KB = variante large non chargée en mobile).

## Audits en échec (score <1) — aucun ne bloque la cible
Catégories A11y/BP/SEO: **0 audit en échec**. Perf (insights, non bloquants, score perf ≥95):

| Audit | Mobile | Desktop | Correction précise |
|---|---|---|---|
| `render-blocking-insight` (CSS `/_astro/index.*.css`, 10,5 KB gz, ~150 ms FCP/LCP) | 0 (5/5) | 0,5 | `astro.config.mjs`: `build: { inlineStylesheets: 'always' }` (CSS 54 KB brut → inline +~10 KB gz HTML) ou `'auto'` seuil via `vite.build.assetsInlineLimit`. Gain ≈150 ms LCP/FCP mobile. |
| `unused-javascript` (Layout script, 45 % inutilisé, −22 KB) | 0 (4/5) | 0 | Script `Layout.astro` bundle gsap+lenis : importer seulement `gsap` core + plugins utilisés (ScrollTrigger seulement si besoin), charger `lenis`/gsap en dynamic `import()` après `requestIdleCallback`/`load`, ou skip si `prefers-reduced-motion`. |
| `forced-reflow-insight` (~45 ms reflow, gsap/lenis, `Layout…index_0_lang.js` l.0 col 104147 et 85486) | 0 | 0 | Initialiser gsap/ScrollTrigger après `load`; éviter lecture de `offsetHeight`/`getBoundingClientRect` juste après écriture de style (batch lectures puis écritures), `ScrollTrigger.config({ ignoreMobileResize: true })`. |
| `image-delivery-insight` (hero `khachapuri.DHvZaWKh_ou6gh.webp`, −13 KB mobile, −38 KB desktop incl. images below fold) | 0–0,5 | 0,5 | `<Image quality={60}>` (ou `quality: 55`) sur webp hero/galerie; envisager `format="avif"`. Les images servies sont déjà webp responsives. |
| `network-dependency-tree-insight` (chaîne HTML→CSS→fonts 174 ms mobile) | 0 | 0 | `<link rel="preload" as="font" type="font/woff2" crossorigin href="…fraunces-latin-wght-normal.*.woff2">` + Inter (hashes Astro: utiliser import `?url` de `@fontsource-variable/*/files/…woff2`); ou fonts `font-display: swap` + preload. Gain: casse chaîne CSS→font. |
| `largest-contentful-paint` (0,82–0,94 mobile) | 0,82–0,94 | 1 | Seule vraie marge: LCP mobile 2,8 s sur run froid. Corrections ci-dessus (CSS inline, preload font, JS différé) + encoder hero plus léger. Objectif <2,2 s. |
| `max-potential-fid`, `interactive`, `first-contentful-paint`, `total-blocking-time` | 0,49–0,98 | 1 | Informatifs, non pondérés/quasi 1; liés au JS Layout (50 KB gz) et à l'init gsap/lenis. |

## Fichiers bruts
`/cursor/stores/self/internal/controle/lighthouse/{mobile,desktop}-run{1..5}.report.{json,html}` (20 fichiers).
