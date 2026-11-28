---
cursor:
  subagentId: "bc-df8ca124-7971-5ac0-961c-aef454cfc296"
---

# Contrôle rédactionnel — maquette Pré-Fleuri (PR #15)

Branche `cursor/maquette-restaurant-sans-site-5944` @ `eba0607`, dossier `mockups/pre-fleuri/src`. Code non modifié. Chemins ci-dessous relatifs à `mockups/pre-fleuri/src/`. Lignes = lignes du fichier à ce commit.
Vérifié contre : `SOURCES.md`, `research/serpapi-pre-fleuri-reviews.json`, page GaultMillau 2019 (lue en ligne). Global Dining : HTTP 500 au contrôle, **non revérifié**. Rendu navigateur non lancé ; photos regardées à la main.

## Verdict : FAIL — 6/10

Base saine : transparence maquette/non officiel très bonne, sources citées, superlatifs presque tous attribués, noms géorgiens principaux corrects, aria/sr-only présents sur liens externes. Bloquants : bug d'affichage de l'année, attribution Instagram non prouvée, crédit photo d'une image absente, paraphrase quasi littérale de la presse, affirmations "Ouchy"/"pas de réservation en ligne" non étayées, zéro espace insécable. PASS possible après P1 (+ P2 conseillé).

## P1 — À corriger avant validation

| # | Fichier:ligne | Problème | Correction exacte |
|---|---|---|---|
| 1 | `scripts/motion.ts:42-43` (rendu `pages/index.astro:264`) | `toLocaleString("fr-CH")` affiche l'année **« 2'018 »** (testé Node : `"2'018"`). Faute visible dans le bandeau stats. | Ajouter `useGrouping: false` dans les options pour `data-count="2018"` (ou ne pas animer l'année : `<dd>2018</dd>`). |
| 2 | `pages/index.astro:211-212` | « Le restaurant se présente sur Instagram comme… » : SOURCES.md (S10, l.77) dit que le contenu Instagram **n'a pas été consulté** ; la citation vient d'annuaires (bars10 / Restaurant Guru). Affirmation de première main non prouvée. | « Selon un annuaire (bars10.com), le restaurant se présente comme le <em>« Premier restaurant géorgien de Suisse »</em> (à confirmer). » — ou supprimer tant que non vérifié. |
| 3 | `pages/index.astro:501-509` + `data/photo-credits.json:46-53` | Pied de page crédite **« Lobio Moscow 2023 : Svetlov Artem »** alors que `lobio.jpg` n'est affiché nulle part (non importé). Crédit fantôme, absent de SOURCES.md. | Retirer l'entrée `lobio` de `photo-credits.json` (et `assets/photos/lobio.jpg`), ou filtrer `Object.entries(credits)` sur les 5 images utilisées. |
| 4 | `pages/index.astro:202-208` | « Paraphrase » (SOURCES l.75) en réalité **copie quasi mot à mot** de GaultMillau, sans guillemets : « elle rêve avec sa mère de faire connaître aux Suisses les merveilles culinaires de son pays », « avec encore plus de spécialités ». Voyage (`data/restaurant.ts:74`) idem : « à mélanger énergiquement avec le fromage ». Risque droit de citation + mensonge de label. | Reformuler vraiment, ex. : « D'après GaultMillau (2019), Madame Haveri vit en Suisse depuis vingt ans. Établie à La Chaux-de-Fonds, elle imagine avec sa mère un restaurant qui ferait découvrir la cuisine de son pays. » et « En 2019, le restaurant est rénové et la carte s'étoffe. » Ou mettre entre « guillemets » + source. |
| 5 | `pages/index.astro:202`, `206-207` | Temps/dates : présent de 2019 repris comme actuel (« elle rêve », « y travaillent », « fait le trajet chaque jour »). SOURCES l.112 admet la situation actuelle non vérifiée. Aussi « a quitté la Géorgie depuis vingt ans » = tournure fautive. | « Selon GaultMillau (2019), Madame Haveri avait quitté la Géorgie vingt ans plus tôt. » / « La patronne et ses trois enfants y travaillaient alors, et la famille faisait chaque jour le trajet depuis le Jura (situation décrite en 2019). » |
| 6 | `pages/index.astro:63`, `129`, `data/restaurant.ts` (adresse) | **« Ouchy »** : avenue d'Ouchy 22 (1006, métro Grancy) n'est pas dans le quartier d'Ouchy (bord du lac, ~2 km plus bas). « Ouchy, Lausanne » et « sans quitter Ouchy » sont inexacts. | l.63 : `{restaurant.cuisine} · Avenue d'Ouchy, Lausanne`. l.129 : « Quatre plats pour voyager en Géorgie, à Lausanne ». |
| 7 | `pages/index.astro:383` | « Pas de réservation en ligne » = affirmation négative non prouvée (SOURCES l.113 : « aucun lien trouvé »). | « Aucune réservation en ligne repérée : le plus simple est d'appeler le restaurant. » |
| 8 | `data/reviews.json:6, 13, 27` | Citations tronquées **sans marque** : Mariia coupée avant la suite, Jules Ferrari finit sur « délicieuse » (fragment sans sens, `Au-delà d'une cuisine absolument délicieuse`), Murielle commence en minuscule (`le Pré fleuri…`) alors que la phrase débute avant. Fausse impression de citation intégrale. | Murielle : `"[…] le Pré fleuri a comblé nos désirs avec une cuisine authentique et savoureuse. Quel régal !"`. Jules Ferrari : citer `"Une magnifique découverte au restaurant Pré Fleuri à Lausanne ! […]"` ou autre passage complet (ex. « Une expérience aussi gourmande qu'authentique, portée par un accueil chaleureux et sincère. »). Mariia : terminer par `[…]` ou point final. |
| 9 | `pages/index.astro:496-501` (section crédits) + `:116`, `:160`, `:242` | CC BY / CC BY-SA : lien vers la licence et mention de modification absents (le JSON a `licenseUrl` mais non utilisé) ; images recadrées/redimensionnées/webp. | Pied : `: {c.author}, <a href={c.licenseUrl}>{c.license}</a>, modifiée (recadrée, compressée)`. |

## P2 — Typographie suisse/française

Aucune espace insécable dans tout `src/` (grep U+00A0/U+202F = 0). Règle suisse romande : espace insécable avant `:` `;` `!` `?`, espace fine/insécable intérieure aux guillemets « », espace insécable entre nombre et unité (CHF, h, /).

| Fichier:ligne | Texte actuel | Correction |
|---|---|---|
| `pages/index.astro:28, 29` | `Pré-Fleuri · Restaurant`, `officielle : le`, `Khachapuri, khinkali, satsivi. Réservation…` | `officielle&nbsp;: le` ; `avenue d’Ouchy 22` |
| `pages/index.astro:71` | `satsivi : le Pré-Fleuri` | `satsivi&nbsp;: le Pré-Fleuri, avenue d’Ouchy 22, ouvert depuis 2018.` (aussi voir P3 #1) |
| `pages/index.astro:79, 525` | `Réserver : {phone.display}` | `Réserver&nbsp;: {phone.display}` ; numéro avec NBSP : `021&nbsp;616&nbsp;63&nbsp;67` (`data/restaurant.ts:10`, sinon coupure de ligne dans le numéro) |
| `pages/index.astro:91-92` | `4,6 / 5` ; `· 725 avis` | `4,6&nbsp;/&nbsp;5` ; `725&nbsp;avis` |
| `pages/index.astro:103, 149` | `Khachapuri adjaruli : pain…` ; `${step.name} : photo…` | NBSP avant `:` |
| `pages/index.astro:212` | `<em class="font-display"> « Premier … »</em>` : espace parasite avant `«`, espaces simples | `<em class="font-display">«&nbsp;Premier restaurant géorgien de Suisse&nbsp;»</em>` |
| `pages/index.astro:222, 346` | `« {r.quote} »` | `«&nbsp;{r.quote}&nbsp;»` |
| `pages/index.astro:255, 310, 336` | `/ 5`, `4,6 / 5 (35 avis)` | NBSP autour de `/` et avant `avis` |
| `pages/index.astro:279-280` | `speisekarte.menu. La carte … différer : à confirmer` | NBSP avant `:` ; `l’agrégateur` |
| `pages/index.astro:370` | `Aussi dans la presse :` | NBSP avant `:` |
| `pages/index.astro:465-466` | `dès 10 h`, `: à confirmer` | `10&nbsp;h`, `&nbsp;: à confirmer` |
| `pages/index.astro:483, 506` | `Réseaux du restaurant :`, `: {c.author}` | NBSP avant `:` |
| `data/restaurant.ts:23-28` | `"11:30–14:00"`, `"18:30–00:00"` | Notation horaire incohérente avec l.465 (« 10 h ») et non suisse. Uniformiser : `"11 h 30 – 14 h"`, `"18 h 30 – 23 h"`, samedi `"18 h 30 – minuit"` (NBSP entre `11`, `h`, `30`). |
| `data/restaurant.ts:36` | `"Wifi"` | `"Wi-Fi"` |
| `data/restaurant.ts:48-50` | `"4,6 / 5"`, `"725 avis"` | NBSP (données `platforms` : inutilisées, doublon de l.336 — supprimer ou utiliser) |
| `data/menu.ts:5, 20` (+ chip `MenuExplorer.tsx`) | `"Khachapuri & pâtes"` | « & » → « et » en texte français (voir P3 #3) |
| `components/MenuExplorer.tsx:46` | `Tout ({dishes.length})` | OK ; ajouter NBSP `Tout&nbsp;(24)` |
| `components/MenuExplorer.tsx:~79` | `{d.price}<span> CHF</span>` | Convention suisse : `CHF 21.–` ou `21 CHF` avec NBSP ; actuellement marge CSS seulement (lecteur d'écran : « 21CHF »). Ajouter `&nbsp;`. |
| partout (`index.astro` ×16, `restaurant.ts` ×4, `menu.ts` ×3) | apostrophes droites `d'Ouchy`, `l'avis` | Apostrophe typographique `’` (déjà utilisée dans `reviews.json`, donc incohérent). |
| `data/menu.ts:153`, `index.astro:280` | `· prix non relevé` ; « Un plat sans prix n'a pas de prix relevé. » (tautologie) | « Un plat sans prix : prix non relevé. » |

## P3 — Contenu, cohérence, noms géorgiens

1. **Marketing non étayé en voix du site** — `pages/index.astro:71` « fait connaître la cuisine géorgienne depuis 2018 » (source : ouverture 2018, intention de « faire connaître » = but de la patronne, pas un fait). → « ouvert depuis 2018 ».
2. **Avis cherry-picked** — `pages/index.astro:308` « Ce qu'en disent les clients » + 5 avis tous 5★ triés « note haute » (SOURCES l.9). Même page affiche 3,9/5 TripAdvisor (bon point). → « Extraits d'avis 5 étoiles » ou « Avis choisis parmi les mieux notés ».
3. **Catégorie fausse** — `data/menu.ts:5, 20, 32-35` « Khachapuri & pâtes » : en français « pâtes » = pasta ; contient khachapuri + lobiani (pain farci aux haricots). → « Khachapuri et pains farcis ».
4. **Notes par variante inventées** — `data/menu.ts:32, 34` identiques « Pain chaud recouvert de fromage (GaultMillau) » pour Iméréti et Mégrouli ; GaultMillau décrit le khachapuri en général. → « Pain au fromage (description générale GaultMillau) » ou retirer. `:33` Adjari « avec jaune d'œuf selon la variante » : formulation vague → « Pain au fromage garni d'un œuf (Global Dining, à revérifier) ».
5. **Faute probable d'agrégateur** — `data/menu.ts:49` « Tchahohbili » → **« Tchakhokhbili »** (ჩახოხბილი). Aussi `:47` « Tchkmerouli » vs `:34` « Mégrouli » : accents incohérents → « Tchkmérouli » (ou retirer l'accent de Mégrouli) ; `:40` « Khartcho » → « Kharcho » (graphie courante fr.), à confirmer face à la carte réelle.
6. **Adjari / adjaruli** — `data/menu.ts:33` « Adjari » vs `pages/index.astro:103` « adjaruli ». Un seul choix : « Adjaruli » (graphie usuelle). Idem `data/restaurant.ts:76`.
7. **Plats bien écrits** : khachapuri, khinkali, satsivi, pkhali, lobio, lobiani, tolma, odjakhouri, tchachouchouli, tchikhirtma, khachi, chachlik, lulya kebab, Tbilissi ; vins Kindzmarauli, Khvanchkara, Mukuzani, Saperavi, Tsinandali OK. Mélange de translittérations (fr « tch/ou » plats vs anglaise « kh/ts » vins) toléré.
8. **Pkhali incohérent avec sa photo** — `data/restaurant.ts:95` décrit « aubergines farcies… petites cuillerées sur une planche en bois » ; `assets/photos/pkhali.jpg` montre un dôme d'épinards sur assiette en porcelaine. Satsivi : photo = crème de noix à la grenade, **sans poulet**, alors que texte = « poulet » (SOURCES l.101 le reconnaît). → ajouter « (photo : variante aux épinards) » / « (photo : sauce aux noix) » dans la légende (`index.astro:160`) ou changer d'image.
9. **Ordre narratif** — `data/restaurant.ts:95` pkhali « Pour ouvrir le repas » est étape 04/04. → placer en 01 ou écrire « Pour accompagner ».
10. **Renvoi interne public** — `pages/index.astro:494` « listés dans `SOURCES.md` » : fichier absent du site déployé. → « Sources et faits non vérifiés disponibles sur demande. » ou lien réel.
11. **Statut métro** — `data/restaurant.ts:40` « À moins de 5 minutes à pied » affirmé en voix du site, source = blog (S9). → « Environ 5 minutes à pied de la station Grancy (selon Note Gourmande) ».
12. **Rénovation** — `index.astro:206-208` « est entièrement rénové » en 2019 : fait daté ; préciser « (2019) » déjà fait, OK après correction P1 #5.
13. **Noms d'auteurs d'avis** — `data/reviews.json:31` « jean-philippe Le Pennec » → « Jean-Philippe Le Pennec » (casse du nom propre, ne pas toucher à la citation). Noms réels publiés : acceptable (avis Google publics), à signaler au client.
14. **Ton** : cohérent, sobre, sans emphase excessive ; vouvoiement évité partout (impératif absent). RAS. Répétition lourde de « Pas une photo du restaurant. » ×7 (`index.astro:116-117, 160, 242`) : acceptable (prudence juridique) mais mutualisable en un bandeau + mention courte « Illustration ».
15. **Titre/description** — `Layout.astro` OK ; `pages/index.astro:28-29` : ajouter `noindex` (README l.101 le demande, absent du layout) — hors rédaction mais cohérent avec « non officielle ».

## P4 — Accessibilité des textes

| Fichier:ligne | Problème | Correction |
|---|---|---|
| `pages/index.astro:317` | `★★★★★` (aria-hidden) sous « 4,6 » : visuellement 5 étoiles pleines pour une note de 4,6 → trompeur. | Afficher 4,6 étoiles (remplissage partiel) ou retirer. |
| `pages/index.astro:322` | `{d.stars} ★` lu « 5 ★ » | `<span aria-hidden="true">{d.stars} ★</span><span class="sr-only">{d.stars} étoiles</span>` ; barre + valeur : `{d.count} avis`. |
| `pages/index.astro:349` | `aria-label` sur `<span>` générique (non fiable) | `<span role="img" aria-label=…>` ; `"1 étoile"` au singulier si besoin. |
| `pages/index.astro:359-360` | 5 liens identiques « Voir l'avis (nouvel onglet) » | `<span class="sr-only"> de {r.author}</span>` après « Voir l'avis ». |
| `pages/index.astro:149` | alt `Khachapuri : photo d'illustration, pas du restaurant` : n'est pas descriptif ; pareil pour Khinkali/Satsivi/Pkhali | Alts propres : khinkali « Assiette de khinkali sur une table en plein air, avec carte et bouteille ») ; satsivi « Bol de sauce aux noix garnie de grenade » ; pkhali « Pkhali d'épinards sur une assiette blanche ». Garder « (illustration) » en fin. |
| `pages/index.astro:47, 75, 390, 521` | liens `tel:` : nom accessible « Appeler » (mobile) sans numéro | `aria-label="Appeler le restaurant au 021 616 63 67"` |
| `components/MenuExplorer.tsx:~72` | Bouton de tri affiche l'**état** (« Prix croissant »), ni l'action ni `aria-label` | `aria-label={`Trier la carte. Tri actuel : ${sortLabel[sort]}`}` |
| `pages/index.astro:36-55` | Nav masquée sous `md` (`hidden … md:flex`), pas de lien d'évitement | Ajouter « Aller au contenu » (hors rédaction, noté). |
| `pages/index.astro:164-165` | « 01 / 04 » lu chiffre par chiffre | `<span aria-label="Étape 1 sur 4">`. |
| `pages/index.astro:445, 457` | tableau OK (caption sr-only, `th scope=row`) ; « Fermé » OK | RAS. |
| liens externes | `(nouvel onglet)` en sr-only partout | OK (bon point). |

## Points conformes (vérifiés)

- Mentions maquette/non officielle/sans contact : bandeau (l.31-34), pied (l.491-495), méta : OK.
- Chiffres : 576+81+26+17+25 = 725 ✓ ; 24 plats ✓ ; prix voyage = prix carte ✓ ; dates (5 déc. 2019, 28 nov. 2026) ✓.
- GaultMillau : satsivi « excellent », khinkali « plat de fête », sept jours/7 non repris ; superlatifs attribués « selon GaultMillau ». Horaires 2019 (lun-ven 8h-minuit) bien écartés avec mention de conflit (l.465).
- `fmtDate` fr-CH → « avril 2026 » ✓. `lang="fr"`, `og:locale fr_CH` ✓.
- Aucun superlatif non attribué dans la voix du site (« le meilleur », « authentique », « incontournable » absents hors citations d'avis).

## Ordre de correction conseillé

P1 #1 → #2 → #3 → #4/#5 → #6 → #7 → #8 → #9, puis P2 (script de remplacement NBSP + apostrophes), P3 #3-#6, P4.
