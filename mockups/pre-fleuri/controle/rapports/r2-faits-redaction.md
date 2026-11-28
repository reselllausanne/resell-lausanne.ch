---
cursor:
  subagentId: "bc-95bac9ed-e7dd-5c53-a81c-273e670dbcff"
---

# Contrôle indépendant tour 2 : faits + rédaction, maquette Pré-Fleuri (PR #15)

Repo `reselllausanne/resell-lausanne.ch`, branche `cursor/maquette-restaurant-sans-site-5944`, commit `d7ed426`, dossier `mockups/pre-fleuri/`. Contrôle du 2026-11-28. Aucun code modifié (build fait dans une copie `/tmp/pf`, texte rendu extrait de `dist/index.html`). **SerpApi : 0 appel** (JSON stockés suffisants). Comparé à `fact-check.md` (D1-D12) et `redaction.md` (P1-P4).

## Verdicts

| Volet | Verdict | Note |
|---|---|---|
| Faits (affichés + SOURCES.md) | **PASS** | **8,5 / 10** |
| Absence de site : honnêteté du pitch | **PASS** | **9 / 10** |
| Rédaction FR (orthographe, typo suisse, noms géorgiens) | **PASS** | **8,5 / 10** |

Aucune invention, aucun prix/récompense inventé, citations d'avis exactes. Reste 1 défaut moyen (notes Facebook/TripAdvisor instables) et des défauts mineurs. Aucun bloquant.

## Méthode

- Lu : tout `src/` (index.astro, Layout, data/*, MenuExplorer, motion.ts), README, SOURCES, CANDIDATS ; HTML rendu (358 lignes de texte visible, NBSP comptés : 125).
- Sources réelles relues aujourd'hui : GaultMillau (fetch direct, article complet), speisekarte.menu (WebFetch, 24/24 plats et prix), Note Gourmande (fetch), Global Dining (fetch 500, extraits via recherche web : pkhali, khachapuri sans œuf, lulya, Marani Tsinandali), bars10 / Restaurant Guru ru / lacarte.menu / sluurpy / Ligoo / n4p / mapcarta / eventswiss (recherche web, fetch direct 403), OSM API, RDAP nic.ch, DoH Cloudflare, Wayback CDX.
- Avis : script de comparaison `reviews.json` vs `research/serpapi-pre-fleuri-reviews.json` : 5/5 citations = sous-chaînes exactes du snippet (segments hors « […] »), date ISO, note et lien identiques.

## 1. Faits : vérifiés OK

- Adresse, tél., GPS, note 4,6, 725 avis, répartition 576/81/26/17/25, fauteuil roulant : = JSON S1. Horaires affichés = Google (sam 12 h 30-15 h / 18 h 30-minuit, dim 23 h, lun fermé) : exact.
- 24 plats + prix : 24/24 = speisekarte.menu (Adjari→Adjaruli, Tchahohbili→Tchakhokhbili, Lammkoteletts→Côtelettes, Schaschlik→Chachlik, Lulya sans prix). Vins : Kindzmarauli, Khvanchkara, Mukuzani, Marani Saperavi, Saperavi-Cabernet, Kondoli Saperavi, Saperavi-Merlot (agrégateur) + Marani Tsinandali (Global Dining) : OK.
- GaultMillau (5 déc. 2019) : Haveri, vingt ans, La Chaux-de-Fonds, mère, 2018, trois enfants, Jura, rénovation 2019 + nouveau menu, khachapuri / satsivi « excellent » / khinkali « plat de fête » : fidèles ; faits datés « 2019 », « l'équipe actuelle n'a pas été vérifiée » : honnête.
- Global Dining : pkhali (aubergines à la pâte de noix, épinards aux noix, petites cuillerées, planche en bois), lulya = agneau, adjaruli servi **sans** œuf (signalé « garniture non garantie ») : OK.
- « Premier restaurant géorgien de Suisse » : attribué à bars10 relayant l'Instagram (« non vérifié directement ») : conforme (bars10 : « Le Pré-Fleuri shared a post on Instagram: "🇬🇪 Premier restaurant géorgien de Suisse🇨🇭" », 17/01/2023). Bonus : 24heures (8 mars 2019) « Tereza Haveri a ouvert le premier restaurant géorgien de Suisse » et Largeur (2021) corroborent : la mention prudente est même en dessous de ce que la presse dit.
- Services (terrasse, Wi-Fi, à emporter, cartes, parking, réservation, fauteuil roulant) : confirmés par Restaurant Guru ru + lacarte.menu + OSM. Réservation par téléphone : Note Gourmande dit « contacter directement le restaurant par téléphone ». Pas d'e-mail affiché (bon).
- Horaires en conflit : note affichée cohérente avec les sources (RG : mar-ven 10:00-14:00 ; OSM/n4p/mapcarta/eventswiss : 10:00 mar-jeu, lundi 18:30-23:00 ; Google 11 h 30, lundi fermé). Nuance : OSM n'a pas de midi le vendredi, RG oui ; la formule « dès 10 h le midi » reste exacte pour mar-jeu.
- Métro Grancy : citation fidèle à Note Gourmande (« à moins de 5min à pieds de la station métro Grancy »), attribuée sur la page.
- Aucune récompense, aucun superlatif en voix propre (« excellent » = GaultMillau attribué).

## 2. Absence de site : PASS (honnête)

Contrôle live aujourd'hui : `restaurantgeorgien.ch` A = NOERROR/NODATA (SOA openprovider), AAAA/MX vides, `www.` = NXDOMAIN, HTTP injoignable ; RDAP : enregistré 2018-11-29, actif ; Wayback : 200 de 2021-10-27 à 2022-03-25, 404 le 2022-03-30, 302 de parking 2024-2025 ; OSM v5 `website=https://www.restaurantgeorgien.ch/`, n4p/Zefix, Ligoo, mapcarta, eventswiss, sluurpy listent encore ce domaine. `pre-fleuri.ch` = EMS, `prefleuri.ch` = école, `prefleuri.com` = domaine à vendre, `restaurantgeorgien.com` = autre : confirmé.

- Le **site public ne dit rien** sur l'existence ou non d'un site (pas de « sans site » affiché) : zéro risque d'affirmation fausse en ligne.
- `README.md:4`, `SOURCES.md:5, 56-66`, `CANDIDATS.md:18, 41` disent bien : **« aucun site en ligne aujourd'hui »**, ancien site Wix hors ligne, domaine toujours enregistré, **ne pas affirmer « jamais eu de site »**, formulation sûre « votre site restaurantgeorgien.ch est hors ligne », « refonte d'un site disparu », « jamais prouvable à 100 % ». D1 et D2 (NXDOMAIN vs NODATA) **corrigés**. Pitch honnête.
- Réserve (info) : tant que OSM/Zefix pointent encore vers `restaurantgeorgien.ch`, le restaurant peut juger « nous avons un site » : le pitch doit rester « hors ligne », comme prévu.

## 3. Rédaction : vérifié OK

Orthographe : aucune faute relevée dans le texte rendu. Typographie : NBSP avant `:` `;` `!` `?` (hors points ci-dessous), intérieur des « », `4,6 / 5`, `725 avis`, `22`, `10 h`, `11 h 30`, `21 CHF`, `5 minutes`, `Tout (24)`, `24 plats`, `[…]`. Apostrophes `’` partout dans `src/`. `2018` sans espace (bug « 2'018 » corrigé). `Wi-Fi`. « Khachapuri et pains farcis » (plus « pâtes »). Adjaruli unifié. « Jean-Philippe » capitalisé. Noms géorgiens : Pkhali, Satsivi, Khinkali, Khachapuri, Lobiani, Lobio, Tolma, Tchikhirtma, Khachi, Odjakhouri, Tchachouchouli, Tchakhokhbili, Chachlik, Lulya, vins : corrects. noindex présent dans le build.

## 4. Défauts D1-D12 (fact-check tour 1) et P1-P4 (rédaction tour 1) : statut

| Réf. | Statut |
|---|---|
| D1, D2 (site Wix, NODATA) | Corrigés (README:4, CANDIDATS:18/41, SOURCES:5/56-66) |
| D3 (local.ch non reconfirmé) | Corrigé (SOURCES S8 + S13-S16) |
| D4 (« pas de réservation en ligne ») | Corrigé (`index.astro:426` « Réservation par téléphone ») |
| D5 (horaires en conflit) | Corrigé (`index.astro:518-522`, SOURCES:86) |
| D6 (faits 2019 au présent) | Corrigé (`index.astro:227-233`) |
| D7 (citations tronquées, avis choisis) | Corrigé (« […] », intro `index.astro:339-340`) |
| D8 (métro) | Atténué : attribué à Note Gourmande (voir M3) |
| D9 (crédit Lobio fantôme) | Corrigé (lobio retiré du JSON et du dossier) |
| D10 (notes khachapuri) | Corrigé (menu.ts:32-34) |
| D11 (SOURCES : statut juridique, S10) | Corrigé (SOURCES:94, S10) |
| D12 (jour « Aujourd'hui » fuseau) | Corrigé (`motion.ts` Europe/Zurich) |
| P1 #1-#9, P2, P3 #1-#13, P4 | Corrigés (vérifiés dans le HTML rendu) |

## 5. Défauts restants (fichier:ligne → correction)

### Moyen

**M1. Notes Facebook / TripAdvisor « selon Restaurant Guru » non datées et instables.**
`src/pages/index.astro:376` (+ `SOURCES.md:38`, `CANDIDATS.md:18`). Affiché : Facebook 4,8 / 5 (35), TripAdvisor 3,9 / 5 (114). Aujourd'hui, Restaurant Guru (version ru, lue) : **Facebook 4,5 (35), TripAdvisor 3,9 (112)**, Google 689 ; sluurpy (2025-06) : FB 4,0 (43), TA 4,0 (99). La version FR (403 pour moi) a pu donner 4,8 / 114 au tour 1, mais la valeur varie selon la page et la date de cache. Fait affiché non reproductible.
Correction : supprimer la ligne `index.astro:375-377` (et SOURCES:38), ou remplacer par « Autres plateformes, selon Restaurant Guru (valeurs variables, relevées à une date non précisée) : Facebook 4,5 / 5 (35 avis), TripAdvisor 3,9 / 5 (112 avis). » Préférable : supprimer ; la note Google datée suffit.

### Mineurs (faits)

**M2. `CANDIDATS.md:10` : confusion pre-fleuri.com / prefleuri.com.** « `pre-fleuri.com` = SERVFAIL … mais le site de vente d'un courtier répond sur cette adresse » : faux pour `pre-fleuri.com` (DoH Status 2, HTTP injoignable aujourd'hui). Le courtier est sur `prefleuri.com` (A = 52.200.66.12 / 44.195.229.203, page de vente). Correction : « `pre-fleuri.com` = SERVFAIL (non concluant) ; `prefleuri.com` (autre graphie) = domaine à vendre, sans lien ».

**M3. `CANDIDATS.md:41` : « affirmation de son propre Instagram, relayée par bars10.com »** présenté comme vérifié, alors que `SOURCES.md:20, 44` dit « non vérifié directement ». Correction : « affirmation attribuée par bars10.com à un post Instagram du restaurant (non consulté) ; aussi dans 24heures, 8 mars 2019 ».

**M4. `CANDIDATS.md:5` : arithmétique.** « 33 requêtes dont 1 hors cible (8 centres × 2 pages + 12 requêtes) » = 28, pas 33. Non vérifiable (SerpApi non rappelé). Correction : recompter et écrire le nombre réel, ou retirer le détail.

**M5. `src/data/restaurant.ts:70` : « Selon la variante, un jaune d'œuf s'y ajoute » : « selon la variante » n'est pas dans GaultMillau** (« peuvent aussi se garnir d'un jaune d'œuf »), source affichée « GaultMillau ». De plus, paraphrase très proche de l'article (`:70`, `:78` : mêmes étapes et mêmes verbes que le texte source). Risque faible (faits, courts, attribués). Correction `:70` : « Des pains chauds recouverts de fromage, que l'on peut aussi garnir d'un jaune d'œuf à mélanger au fromage. » (`:78` : garder, ou citer entre « » avec la source).

**M6. Info, `restaurant.ts:42` (+ `index.astro:460`) : métro.** « Selon Note Gourmande … métro Grancy » : attribution honnête, mais l'arrêt le plus proche est **Délices (m2, 145 m)** (n4p/OSM ; RG ru : « Délices »). Facultatif : « Métro m2 Délices à environ 150 m (OpenStreetMap) ; Note Gourmande indique moins de 5 min à pied de Grancy ».

**M7. Info : « Services » (chips `index.astro:485-491`) sans source affichée** ; faits OK (RG, lacarte.menu, OSM). Facultatif : ajouter « Services selon Restaurant Guru » sous la liste, ou retirer « Parking » (non précisé : parking du restaurant ou public ? lacarte.menu : zones de stationnement à 297 m).

### Mineurs (rédaction)

**R1. Espace simple avant `:` visible (3 occurrences)**, coupure de ligne possible :
- `src/data/restaurant.ts:78` « Un plat de fête en Géorgie : de gros raviolis… » ;
- `src/data/restaurant.ts:94` « Une entrée à base de noix : aubergines… » ;
- `src/data/restaurant.ts:98` `captionNote: "photo : variante aux épinards"` (rendu « Illustration (photo : variante aux épinards) : Krista »).
Correction : utiliser `${nb}:` (littéraux en backticks) : `` `Un plat de fête en Géorgie${nb}: …` ``, `` `photo${nb}: variante aux épinards` ``.

**R2. Méta et alts sans NBSP** : `index.astro:31` `title="Pré-Fleuri : restaurant…"`, `:32` description (« officielle : le », numéro « 021 616 63 67 » sécable), `restaurant.ts:73` alt « adjaruli : pain », `index.astro:258` alt « géorgien : pains ». Correction : U+00A0 avant `:` et dans le numéro. (Aria-labels `:87, 434, 585` : sans effet visuel.)

**R3. `index.astro:231-233` : phrase lourde et ambiguë.** « …avec la patronne et ses trois enfants au travail, qui venaient chaque jour du Jura » (« qui » : les enfants ou la patronne ? « au travail » familier). Correction : « …avec la patronne et ses trois enfants, qui y travaillaient et faisaient chaque jour le trajet depuis le Jura. »

**R4. `restaurant.ts:70` : « se remue dans le fromage »** (maladroit), « sous une couche de fromage » (ambigu : dessous ?). Correction : voir M5 (« recouverts de fromage … à mélanger au fromage »).

**R5. `index.astro:424, 426` + chip `restaurant.ts:34` : « Réserver par téléphone » / « Réservation par téléphone : » / « Réservation par téléphone » ×3** dans la même section. Correction `:426` : « Le plus simple est d'appeler le restaurant. »

**R6. Graphies (info), `src/data/menu.ts:34, 40, 47`** : « Mégrouli » (accent) vs « Tchkmerouli » (sans) ; « Khartcho » (graphie courante : « Kharcho »). Assumé dans SOURCES (« graphies de l'agrégateur »). Correction facultative : « Kharcho », « Tchkméroul​i » ou « Mégrouli » → « Megrouli », une seule règle.

**R7. Info, citations `reviews.json:6, 27`** : « magique ! », « Quel régal ! » gardent l'espace simple avant « ! » : acceptable (texte verbatim), ne pas toucher.

**R8. Info, docs** : `README.md:3-4`, `SOURCES.md`, `CANDIDATS.md` mêlent `'` et `’` (ex. `CANDIDATS.md:41` « d'Ouchy » vs `README.md:4` « d’Ouchy »). Cosmétique, hors site.

## Conclusion

PASS faits et rédaction. Pour viser 9,5+ : M1 (supprimer ou dater les notes FB/TA), M2-M4 (CANDIDATS.md), M5/R3/R4 (reformulations khachapuri et phrase « trois enfants »), R1/R2 (NBSP restants). Aucun point ne bloque l'envoi du mockup ; à re-vérifier juste avant tout contact : site hors ligne (DoH + HTTP), horaires, prix, notes.
