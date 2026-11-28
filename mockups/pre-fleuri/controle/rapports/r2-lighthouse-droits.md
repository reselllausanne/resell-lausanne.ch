---
cursor:
  subagentId: "bc-0f037bc6-9721-56f6-93bb-436fb309486e"
---

# Contrôle indépendant tour 2 : Lighthouse + photos/droits (Pré-Fleuri)

PR #15, branche `cursor/maquette-restaurant-sans-site-5944`, commit `d7ed426` ("corrections tour 1"), `mockups/pre-fleuri/`. Contrôle du 2026-11-28. Code non modifié (`git status` propre; worktree jetable `/tmp/r2`, `npm ci`). Rapports tour 1 : `lighthouse.md`, `photos-droits.md` (même dossier).

## Verdict

| Volet | Verdict |
|---|---|
| (a) Lighthouse, `build:lighthouse` (mobile + desktop, 5 runs, médiane) | **PASS** : Perf 97 / 100, A11y 100, BP 100, SEO 100 |
| (a) Lighthouse, build par défaut | **PASS avec réserve attendue** : Perf/A11y/BP identiques, **SEO 63** (noindex), mobile ET desktop |
| (a) Core Web Vitals | **PASS** CLS 0, TBT 30 ms ; **LCP mobile 2,55 s = juste au-dessus de 2,5 s** (lab throttlé, voir réserve) |
| (b) Photos / droits / attribution CC | **PASS** (5/5 images, 0 bloquant) ; 3 remarques basses |
| (b) Licences librairies/polices | **PASS** avec 1 erreur factuelle mineure dans `THIRD-PARTY-NOTICES.md` (CVA = Apache-2.0, pas MIT) |

Les 3 FAIL/Moyen du tour 1 (satsivi sans poulet, attribution incomplète, lobio fantôme) sont **corrigés et vérifiés**.

## (a) Lighthouse

### Méthode
- Lighthouse 13.6.0, Chrome 157 headless (`--headless=new --no-sandbox`), Node 22.23.4.
- `npm run build` (dist A) et `npm run build:lighthouse` (dist B). `diff` des `index.html` : **seule différence = `<meta name="robots" content="noindex, nofollow">`** ; assets identiques.
- Servis par un petit serveur statique **avec gzip** (html/js/css/svg) et `cache-control: immutable` sur `/_astro/` (plus proche d'un hébergeur réel que `astro preview`). Ports 4401 (B) et 4402 (A).
- Mobile = preset par défaut (Moto G Power, 4G lent simulé), desktop = `--preset=desktop`. **5 runs par cible, médiane**. Total 20 rapports.
- Rapports bruts (JSON+HTML) et scripts : `/cursor/stores/self/internal/controle/r2-lighthouse/` (`{lh,default}-{mobile,desktop}-run{1..5}.report.{json,html}`, `sum.mjs`, `serve.mjs`, `run.sh`). `lh` = build:lighthouse, `default` = build par défaut.

### Scores (runs → médiane)

| Build | Cible | Perf | A11y | Best Pr. | SEO |
|---|---|---|---|---|---|
| `build:lighthouse` | Mobile | 96, 97, 99, 97, 99 → **97** | 100 ×5 → **100** | 100 ×5 → **100** | 100 ×5 → **100** |
| `build:lighthouse` | Desktop | 100 ×5 → **100** | 100 | 100 | 100 |
| Par défaut (noindex) | Mobile | 99, 97, 98, 97, 97 → **97** | 100 | 100 | **63 ×5** |
| Par défaut (noindex) | Desktop | 100 ×5 → **100** | 100 | 100 | **63 ×5** |

Cible >90 sur 4 catégories : **atteinte avec `build:lighthouse`** (pire run mobile = 96). Build par défaut : 3/4, SEO 63 uniquement à cause d'`is-crawlable` (seul audit SEO en échec, node = la balise meta noindex). Aucun `runWarning`.

### Core Web Vitals (lab, médiane de 5)

| Métrique | Mobile (`build:lighthouse`, runs) | Mobile méd. | Mobile méd. (défaut) | Desktop méd. | Seuil "Good" | Statut |
|---|---|---|---|---|---|---|
| LCP | 2709 / 2555 / 2179 / 2557 / 2178 ms | **2,56 s** | 2,55 s | 0,52 s | ≤ 2,5 s | **limite** : 2 runs sur 5 < 2,5 s, 3 sur 5 de 0,05 s au-dessus |
| CLS | 0 ×5 | **0** | 0 | 0 | ≤ 0,1 | OK |
| TBT (proxy INP) | 86 / 26 / 30 / 35 / 20 ms | **30 ms** | 51 ms | 0 ms | ≤ 200 ms | OK |
| FCP | 751-769 ms | 0,75 s | 0,75 s | 0,26 s | ≤ 1,8 s | OK |
| Speed Index | 1172-1298 ms | 1,20 s | 1,19 s | 0,34 s | ≤ 3,4 s | OK |
| TTI | | 2,59 s | 2,59 s | 0,53 s | | |
| Poids (total-byte-weight, gzip) | | 401 KB, 12 requêtes | 401 KB | idem | | OK |

- INP : non mesurable en lab sans interaction. TBT 20-86 ms, pas de tâche longue critique : INP très probablement bon.
- LCP = `<img>` hero Khachapuri (`loading=eager`, `fetchpriority=high`, srcset, découvrable dans le HTML). Décomposition (run 3) : TTFB 5 ms, load delay 29 ms, load 8 ms, render delay 52 ms = **~95 ms réels**. Les 2,2-2,7 s mobiles viennent presque entièrement de la simulation de throttling (CPU x4 + 4G lent). Contre-mesure : 3 runs mobile `--throttling-method=provided` (sans simulation, loopback) : Perf 100/100/100, LCP 73-94 ms, CLS 0, TBT 0. Donc **aucun goulot réel**, seulement une marge lab serrée.
- Évolution vs tour 1 : LCP mobile 2,49 s → 2,56 s (bruit de simulation, même ordre ; CSS désormais inline : `render-blocking-insight` = 1/1, `lcp-discovery` = 1/1, `font-display` = 1/1). Score LCP Lighthouse 0,85-0,95.

### Audits restants (aucun ne pèse sur les 4 catégories)

| Audit | Score | Remarque |
|---|---|---|
| `label-content-name-mismatch` (A11y, **poids 0**, groupe "hidden", donc invisible dans le score 100) | 0 sur 10/10 runs | **Vraie anomalie WCAG 2.5.3 (Label in Name).** Bouton hero : `<a aria-label="Réserver par téléphone : 021 616 63 67">` avec texte visible « Réserver : 021 616 63 67 ». Le texte visible n'est pas contenu dans le nom accessible. Correction : `aria-label={`Réserver : ${phone.plain}`}` (ou retirer l'aria-label, le texte visible suffit). Les autres liens `tel:` sont conformes. |
| `unused-javascript` | 0,5 | -22 KiB (gsap/lenis), non bloquant |
| `image-delivery-insight` | 0,5 | -9 KiB mobile |
| `network-dependency-tree-insight` | 0 | chaîne HTML→CSS→fonts, preload des 2 polices latin déjà en place ; informatif |
| `is-crawlable` (build par défaut uniquement) | 0 | attendu, voir ci-dessous |

### Noindex par défaut : bonne décision ? **Oui, avec un garde-fou à ajouter.**

Pour :
- Maquette **non officielle, non affiliée**, sur le nom et les données d'un vrai restaurant sans contact préalable. Indexée, elle pourrait apparaître sur « Pré-Fleuri Lausanne », concurrencer/embrouiller le restaurant, et porter atteinte à l'outreach (« vous avez publié un site en mon nom »). Risque d'image et de réputation bien supérieur au bénéfice d'un score SEO.
- Le défaut sûr (noindex) est la bonne polarité : l'oubli d'un flag ne doit pas publier ; c'est l'opt-in `PUBLIC_INDEXABLE=1` qui indexe.
- Les 37 % perdus en SEO sont un artefact de mesure : `diff` des builds = 1 balise. Le contenu SEO (title, description, lang, viewport, liens crawlables, alt, tailles tactiles) est à 100 quand la balise saute.

Contre / risques résiduels :
1. **Optique outreach** : si le restaurant (ou son prestataire) passe l'URL de la démo dans PageSpeed Insights, il verra SEO 63. Préparer la phrase (« volontaire : maquette non indexée, 100 une fois en ligne ») ou joindre le rapport `build:lighthouse`.
2. **`build:lighthouse` écrit dans `dist/`**, comme le build par défaut : un déploiement distrait du mauvais build publierait une page indexable. Correctif simple : `"build:lighthouse": "PUBLIC_INDEXABLE=1 astro build --outDir dist-lighthouse"` + `dist-lighthouse/` dans `.gitignore`. Complément côté hébergeur : en-tête `X-Robots-Tag: noindex` (couvre aussi les images), `robots.txt` en `Disallow` si la démo est publique.
3. La syntaxe `PUBLIC_INDEXABLE=1 astro build` ne marche pas sous Windows cmd/PowerShell (`cross-env`) : non bloquant (Linux/macOS/CI).
4. README : « Performance 98-100 » ; mesuré mobile médiane **97** (96-99). Corriger en « 96-100 ».

## (b) Photos / droits

### Méthode
API Commons (`prop=imageinfo&iiprop=extmetadata`) pour auteur, licence, URL de licence, `AttributionRequired`, `Restrictions`, historique d'upload, catégories et wikitexte brut (`action=raw`) ; ouverture visuelle de chacune des 5 images du repo ; comparaison pixel (miniature Commons 1000 px vs fichier du repo remis à l'échelle ; écart moyen de gris 1,6-3,6/255 = même photo, une autre photo donnerait >40) ; lecture du HTML construit (légendes, pied de page) ; recherche de toute URL d'image tierce dans le repo hors captures de QA ; `package.json`/`node_modules` pour les licences.

### Image → source → licence → plat nommé

| Fichier repo | Page Commons | Auteur (API) | Licence réelle (API) | = `photo-credits.json` + lien licence ? | Image = plat nommé ? | Affichée où |
|---|---|---|---|---|---|---|
| `khachapuri.jpg` | [Khachapuri Adjaruli with egg and butter 2016.jpg](https://commons.wikimedia.org/wiki/File:Khachapuri_Adjaruli_with_egg_and_butter_2016.jpg) | Eugene Krasnaok (own work) | CC BY 4.0, `AttributionRequired: true` | Oui | **Oui** : khachapuri adjaruli (barque, fromage, jaune d'œuf, beurre) | Hero + étape 01 du voyage |
| `khinkali.jpg` | [Khinkali - Batumi.jpg](https://commons.wikimedia.org/wiki/File:Khinkali_-_Batumi.jpg) | Francesc Fort (own work, upload TaronjaSatsuma via app mobile) | **CC BY-SA 4.0** | Oui | **Oui** : 4 khinkali sur assiette brune (catégorie Commons « Khinkali ») ; alt « Quatre khinkali » exact | Étape 02 |
| `satsivi.jpg` | [Satsivi - Batumi.jpg](https://commons.wikimedia.org/wiki/File:Satsivi_-_Batumi.jpg) | Francesc Fort (own work) | **CC BY-SA 4.0** | Oui | **Oui (corrigé)** : morceaux de poulet visibles dans sauce crème aux noix, coriandre, pain ; alt exact (catégorie « Satsivi ») | Étape 03 |
| `pkhali.jpg` | [Pkhali 3.jpg](https://commons.wikimedia.org/wiki/File:Pkhali_3.jpg) | Krista | CC BY 2.0 | Oui | **Oui** : dôme de pkhali aux épinards sur plat blanc ; alt exact ; légende « photo : variante aux épinards » car le texte cite aussi aubergines/planche | Étape 04 |
| `buffet.jpg` | [Georgian cheese, khachapuri, eggplant and pkhali.jpg](https://commons.wikimedia.org/wiki/File:Georgian_cheese,_khachapuri,_eggplant_and_pkhali.jpg) | Ekkatterrinna (own work) | **CC BY-SA 4.0** | Oui | **Oui** : buffet de pains au fromage, fromages en tranches, pain, pkhali ; alt décrit exactement cela (« Buffet de fête », pas un plat unique) | Section Histoire |

Bilan licences : 2 × CC BY (khachapuri 4.0, pkhali 2.0) + 3 × CC BY-SA 4.0. Aucune NC/ND. Usage commercial OK avec attribution. Tailles des fichiers repo : 1920 px de large (conforme à `SOURCES.md` corrigé). Aucune personne identifiable dans les 5 images.

### Attribution CC (CC BY 4.0 / BY-SA 4.0 : titre, auteur, source, licence+lien, modification, SA)

| Exigence | Légendes (6 emplacements) | Pied de page (5 entrées) | Statut |
|---|---|---|---|
| Auteur | oui | oui | OK |
| Licence + lien vers le texte de licence | oui, lien `rel="license"` | oui | OK |
| Lien vers la source (page Commons) | non (légende) | **oui** (titre du fichier, lien) | OK (au moins un emplacement) |
| Titre de l'œuvre | non | oui | OK |
| Mention de modification | « modifiée » | « redimensionnées, recadrées et converties en WebP (modifiées) » | OK |
| ShareAlike (3 CC BY-SA) | non | « adaptation diffusée sous la même licence » sur les 3 entrées SA | OK |
| « Pas une photo du restaurant » | oui, chaque légende + `alt` | titre de section | OK |
| Lien d'attribution accessible | `(nouvel onglet)` sr-only | idem | OK |

Les 6 légendes (hero, 4 étapes, figure Histoire) pointent vers l'URL de licence correcte. Le pied de page est généré depuis `photo-credits.json` et n'affiche que les 5 images présentes (plus de crédit fantôme).

### Photos protégées du restaurant : aucune

- `git ls-files` hors captures de QA : 5 JPG Commons + `favicon.ico/svg` (dessin maison).
- `dist/index.html` : 0 `<img>`/`src`/`og:image` externe ; seuls liens externes = pages Commons, licences CC, presse, avis Google (liens texte), Facebook/Instagram (liens texte), itinéraires. Aucune URL `googleusercontent`/`ggpht`/`gstatic`/`fbcdn`/`scontent`/`cdninstagram` dans le repo (grep, `research/` compris : miniatures, avatars, `photos_link` retirés).
- Restent dans `research/*.json` des URL `serpapi.com/searches/...` (liens d'archive SerpApi, pas des photos) : sans risque d'image, à retirer avant publication si l'on veut un repo propre.
- Contenu des pages Facebook/Instagram non utilisé (liens seulement).

### Remarques basses (aucune bloquante)

| # | Gravité | Remarque |
|---|---|---|
| R1 | Basse | Pour khinkali et satsivi, l'**uploader Commons (TaronjaSatsuma) diffère de l'auteur déclaré (Francesc Fort)**, wikitexte `{{own}}` + `{{self|cc-by-sa-4.0}}`. Cas courant (compte secondaire / appli mobile) ; pas de bandeau de suppression ni de licence-review, mais l'identité n'est pas prouvable de l'extérieur. Risque faible ; à connaître avant mise en ligne. |
| R2 | Basse | Pas de lien vers la page Commons dans les légendes, seulement dans le pied de page. Conforme (le lien est fourni et proche), non bloquant. Optionnel : ajouter le lien au nom de l'auteur. |
| R3 | Basse | Texte « Pkhali… aubergines fourrées et épinards… planche en bois » (source Global Dining) vs image : épinards sur plat. Déjà signalé en légende (« variante aux épinards ») et dans `SOURCES.md`. OK. |
| R4 | Basse (hors photo) | Avis Google cités avec nom + lien : texte tiers de personnes nommées, à anonymiser/retirer avant mise en ligne (déjà noté au tour 1). |

### Polices, icônes, librairies

Sources : `node_modules/*/package.json`, `LICENSE` des paquets fontsource, `THIRD-PARTY-NOTICES.md` (présent, ajouté depuis le tour 1). `@fontsource-variable/geist` : **supprimé** (plus dans `package.json`, lock ni `src/`).

| Élément | Version | Licence réelle | Dans `dist/` | `THIRD-PARTY-NOTICES.md` | Statut |
|---|---|---|---|---|---|
| Fraunces Variable | 5.3.0 | OFL-1.1 (copyright « The Fraunces Project Authors », dans le paquet) | oui (woff2) | OFL listée | OK |
| Inter Variable | 5.3.0 | OFL-1.1 (copyright « The Inter Project Authors ») | oui (woff2) | OFL listée | OK |
| GSAP + ScrollTrigger | 3.15.1 | « Standard no charge license » gsap.com/standard-license | oui | citée avec le lien | OK (vitrine commerciale ; interdit seulement un outil concurrent des éditeurs visuels type Webflow) |
| Lenis | 1.3.29 | MIT | oui | MIT | OK |
| lucide-react | 1.83.0 | ISC | oui | ISC | OK |
| React, ReactDOM, Astro, @astrojs/react, Tailwind, @tailwindcss/vite | 19.3.1 / 7.4.13 / 7.1.9 / 4.3.5 | MIT | oui | MIT | OK |
| @base-ui/react, clsx, tailwind-merge, tw-animate-css, shadcn (composants copiés) | 1.9.0 / 2.1.1 / 3.7.1 / 1.4.0 / 4.23.1 | MIT | oui | MIT | OK |
| **class-variance-authority** | 0.7.1 | **Apache-2.0** | oui (bundle) | rangé sous **MIT** | **Erreur d'étiquette (basse)** : corriger en « Apache-2.0 » (conserver copie de licence/NOTICE dans la redistribution) |
| Tailles Fontsource non latines (cyrillic, grec, vietnamien, latin-ext) | | OFL-1.1 | 10 woff2 présents dans `dist/_astro` | | OK (jamais chargées en pratique, seul latin est préchargé) |
| Favicon | | création du repo | oui | | OK |

Réserves basses :
- `THIRD-PARTY-NOTICES.md` n'est **pas servi** avec le site (il n'est pas dans `dist/`). L'OFL et l'Apache-2.0 demandent que la mention accompagne la redistribution ; pour une maquette interne non publiée c'est acceptable. **Avant mise en ligne** : copier le fichier dans `public/` (ex. `/licenses.txt`) et le lier du pied de page.
- Lucide embarque aussi des icônes dérivées de Feather (MIT) : une ligne supplémentaire dans les notices serait plus rigoureuse.
- Outils de build copyleft/CC (sharp-libvips LGPL, lightningcss MPL, caniuse-lite CC-BY) : build-only, absents de `dist/` (inchangé depuis le tour 1).

## Corrections à faire (toutes optionnelles pour PASS, par priorité)

1. `src/pages/index.astro`, CTA hero : `aria-label={`Réserver : ${phone.plain}`}` (corrige `label-content-name-mismatch` WCAG 2.5.3).
2. `package.json` : `"build:lighthouse": "PUBLIC_INDEXABLE=1 astro build --outDir dist-lighthouse"` + `.gitignore` `dist-lighthouse/` (évite de publier le build indexable). Hébergeur : `X-Robots-Tag: noindex` tant que la démo est publique.
3. `THIRD-PARTY-NOTICES.md` : sortir `class-variance-authority` du groupe MIT → Apache-2.0.
4. `README.md` : « Performance 96-100 » à la place de « 98-100 » (mobile médiane 97).
5. Optionnel LCP mobile lab (marge 0,05 s) : `quality` hero 55-60, différer gsap/lenis après `load` (`unused-javascript` -22 KiB). Pas nécessaire à la cible.
6. Avant mise en ligne : copier les notices dans `public/`, anonymiser les avis.
