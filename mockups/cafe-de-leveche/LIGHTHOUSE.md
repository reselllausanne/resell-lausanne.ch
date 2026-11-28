# Lighthouse (Lighthouse 13, Chrome 157 headless, build `astro preview` local)

Mesuré le 28.11.2026. Rapports complets HTML/JSON : stockés dans le dossier de contexte du projet (`docs/restaurant-mockup/lighthouse/`), non committés car ils embarquent des captures contenant les photos du restaurant.

| Build | Preset | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|---|
| Indexable (`PUBLIC_ALLOW_INDEX=1`) | Mobile | 100 | 100 | 100 | 100 |
| Indexable (`PUBLIC_ALLOW_INDEX=1`) | Desktop | 100 | 100 | 100 | 100 |
| Par défaut (`noindex`) | Mobile | 100 | 100 | 100 | 69 |
| Par défaut (`noindex`) | Desktop | 100 | 100 | 100 | 69 |

Le SEO à 69 en build par défaut vient d'un seul audit : `is-crawlable` (la maquette est volontairement `noindex` + `robots.txt Disallow: /` pour ne jamais être indexée comme doublon du restaurant). Avec l'indexation activée, tous les audits SEO passent.
Mobile (indexable) : LCP 0,9 s, TBT 0 ms, CLS 0. Desktop : LCP 0,2 s, TBT 0 ms, CLS 0,001.
