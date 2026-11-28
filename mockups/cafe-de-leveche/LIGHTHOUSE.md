# Lighthouse (Lighthouse 13, Chrome 157 headless, build `astro preview` local)

Mesuré le 28.11.2026 après la v2 (copywriting, mouvement au scroll, contrôle des images). Rapports complets HTML/JSON : dossier de contexte du projet (`docs/restaurant-mockup/lighthouse/`), non committés car ils embarquent des captures contenant les photos du restaurant.

| Build | Preset | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|---|
| Indexable (`PUBLIC_ALLOW_INDEX=1`) | Mobile | 98 | 100 | 100 | 100 |
| Indexable (`PUBLIC_ALLOW_INDEX=1`) | Desktop | 100 | 100 | 100 | 100 |
| Par défaut (`noindex`) | Mobile | 98 | 100 | 100 | 69 |
| Par défaut (`noindex`) | Desktop | 100 | 100 | 100 | 69 |

Le SEO à 69 en build par défaut vient du seul audit `is-crawlable` (maquette volontairement `noindex` + `robots.txt Disallow: /`).
Mobile : LCP 2,4 s, TBT 0-20 ms, CLS 0. Desktop : LCP 0,2 s, TBT 0 ms, CLS 0.

Avant la v2 : mobile 100 / 100 / 100 / 100 (LCP 0,9 s), desktop 100 / 100 / 100 / 100. La baisse de performance mobile (100 -> 98) vient d'une image principale plus définie (plus lourde), choisie pour éviter le flou.

Mouvement : CLS mesuré 0 (mouvement actif) et 0,005 max (`prefers-reduced-motion: reduce`, aucune animation en cours).
