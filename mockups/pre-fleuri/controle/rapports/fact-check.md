---
cursor:
  subagentId: "bc-ebd88653-5b30-5433-9782-3c95b957a9ab"
---

# Fact-check indépendant — maquette Pré-Fleuri (PR #15)

Repo `reselllausanne/resell-lausanne.ch`, branche `cursor/maquette-restaurant-sans-site-5944` (commit `eba0607`), dossier `mockups/pre-fleuri/`. Contrôle du 2026-11-28. Aucun code modifié.

## Verdict : **FAIL** (conditionnel) — note **6 / 10**

- Faits affichés sur le site (adresse, tél, horaires Google, 24 plats + prix, vins, note/avis, histoire, presse, citations) : **exacts** vs sources, aucune invention, aucune récompense inventée.
- Mais la **prémisse « sans site web propre » est fausse/trompeuse** et la preuve d'absence (CANDIDATS.md / SOURCES.md) contient une **erreur factuelle** (NXDOMAIN). Le restaurant a **eu un site officiel** (Wix, 2021-2022), possède **toujours le domaine `restaurantgeorgien.ch`** (actif, enregistré 2018-11-29) et plusieurs annuaires le listent comme site officiel. Aujourd'hui rien ne répond → « pas de site en ligne » est vrai, « n'a pas de site web propre / aucune trace » ne l'est pas.
- Corrigés les défauts D1–D6 → PASS (≈ 8,5/10).

## Méthode / limites

- Lu : tout `src/` (index.astro, Layout, data/*, MenuExplorer), SOURCES.md, CANDIDATS.md, README.md, `research/*.json`.
- Recoupé : JSON SerpApi stockés (place + reviews) ; fetch réel GaultMillau, Lausanne Tourisme (JSON-LD), Note Gourmande, speisekarte.menu, Restaurant Guru, bars10, Global Dining (via recherche web : fetch direct 500/blocage), Wayback, RDAP nic.ch, DoH Cloudflare, OSM API, Commons API.
- **SerpApi live : 1 appel tenté, refusé HTTP 429** (« exceeding 200 searches per hour », quota horaire déjà consommé). Pas de re-pull Google Maps ; j'ai utilisé le JSON stocké (daté 2026-11-28 19:04 UTC) + sources tierces. Aucun autre crédit dépensé.
- Non vérifiables par moi (anti-bot) : local.ch (Anubis), Instagram (429), Facebook (timeout), TripAdvisor.

## Ce qui est vérifié OK

| Fait | Verdict | Preuve |
|---|---|---|
| Adresse Avenue d'Ouchy 22, 1006 Lausanne ; tél 021 616 63 67 ; GPS 46.512848, 6.6299357 | OK | S1 JSON, Lausanne Tourisme JSON-LD, GaultMillau, Note Gourmande, OSM |
| Note 4,6 / 725 avis ; répartition 576/81/26/17/25 ; fauteuil roulant ; type | OK | `serpapi-pre-fleuri-place.json` |
| Horaires affichés = Google Maps | OK (copie exacte) | place JSON `hours` ; voir D5 pour les conflits non signalés |
| Facebook 4,8 (35), TripAdvisor 3,9 (114), services (terrasse, wifi, à emporter, cartes, parking, réservation) | OK vs Restaurant Guru | RG fetch (RG montre Google 716 à date plus ancienne, cohérent avec 725) |
| 24 plats + prix (Pkhali 21 … Côtelettes 41, Lulya sans prix) | OK, 24/24 identiques à speisekarte.menu (Chinkali=Khinkali, Schaschlik=Chachlik, Lammkoteletts=Côtelettes) | fetch speisekarte.menu |
| 7 vins S5 + Marani Tsinandali blanc (S4) | OK | speisekarte.menu ; Global Dining (« bottle of Marani Tsinandali white wine ») |
| Plats écartés (Suppe de poulet, Gegrilltes Gemüse, Hühnersalat, sandwichs, cannelloni, tartare…) | Bien écartés | présents sur S5, hors carte géorgienne |
| Histoire : Madame Haveri, vingt ans, La Chaux-de-Fonds, mère, ouverture 2018, rénovation 2019 + nouveau menu, trois enfants, trajets depuis le Jura | OK vs GaultMillau 5 déc. 2019 | fetch GaultMillau |
| Descriptions khachapuri / satsivi / khinkali | OK paraphrase fidèle | GaultMillau |
| Pkhali (aubergines pâte de noix, épinards noix, petites cuillerées, planche en bois), lulya = agneau | OK | Global Dining 26 nov. 2024 |
| « Premier restaurant géorgien de Suisse » attribué à l'Instagram du restaurant | OK (attribution) | bars10 : « Le Pré-Fleuri shared a post on Instagram: "🇬🇪 Premier restaurant géorgien de Suisse🇨🇭" » ; ancien site officiel : « Premier et unique restaurant Géorgien de Suisse » |
| Métro « < 5 min de Grancy » = citation Note Gourmande | Fidèle à la source (voir D8) | notegourmande.ch |
| Instagram `@restaurantgeorgien` | OK | Note Gourmande (tag) |
| 5 avis Google : auteur, date ISO, note 5, lien Google | OK, texte = sous-chaîne exacte du snippet, `link` identique | `serpapi-pre-fleuri-reviews.json` (voir D7 pour troncatures) |
| Crédits photos Commons (auteur, licence, titre) | OK 6/6 | API Commons |
| Récompenses / prix / étoiles | **Aucune affichée** (GaultMillau = article, non une note) | — |

## Défauts

Légende : fichier:ligne = lignes actuelles de la branche.

### D1 — CRITIQUE — « sans site » : site officiel existé, domaine toujours détenu, listé comme site officiel
Fichiers : `README.md:4`, `CANDIDATS.md:16` (cellule « Preuves d'absence »), `CANDIDATS.md:39`, `SOURCES.md:9` (S1 « absence du champ website »), `SOURCES.md:52`, `SOURCES.md:86`.

Preuves trouvées (toutes reproductibles) :
- **OpenStreetMap** node 7091380485 (v5, 2025-09-13) : `website=https://www.restaurantgeorgien.ch/`.
- **Zefix/n4p** (`ch.n4p.com/ch/vd/biz_01m57vh0eyyscdfbc3z5tmzbfs`, maj 2026-10-27) : « Le Pré-Fleuri Sàrl », CHE-382.176.078, Zefix 1511371, `Website: https://www.restaurantgeorgien.ch`.
- **Ligoo.ch** (maj 2026-11-06) : Internet = `https://www.restaurantgeorgien.ch/` ; **eventswiss.ch**, **mapcarta**, **sluurpy** : même domaine.
- **Wayback Machine** : `https://www.restaurantgeorgien.ch/` = **site Wix réel**, titre « Restaurant | Le Pré-Fleuri | Lausanne », menu « Accueil / Nos spécialités / Vins de Géorgie / À propos / Contact », bouton « Info | Reservation », « Ouvert 7j|7 », « Premier et unique restaurant Géorgien de Suisse » ; snapshots 200 du 2021-10-27 au 2022-03-25 ; 404 le 2022-03-30 ; puis redirections de parking (`ww12.`/`ww1.restaurantgeorgien.ch`) 2024-2025.
- **RDAP nic.ch** : `restaurantgeorgien.ch` registered 2018-11-29, status active, NS openprovider. SOA serial 2026112001 (zone modifiée le 2026-11-20).
- État aujourd'hui (2026-11-28) : apex sans enregistrement A (NODATA), `www` NXDOMAIN → **aucun site en ligne**.

Correction exacte :
- `README.md:4` : « Le Pré-Fleuri (Avenue d'Ouchy 22, 1006 Lausanne) n'a plus de site web en ligne : son ancien site officiel (`restaurantgeorgien.ch`, Wix, 2021-2022) est hors ligne et le domaine ne répond plus. »
- `CANDIDATS.md:39` : remplacer « aucun site web propre » par « aucun site en ligne (ancien site Wix `restaurantgeorgien.ch` disparu en 2022, domaine toujours enregistré) ».
- `CANDIDATS.md:16` : remplacer « Annuaires : seuls Facebook … et Instagram … ; local.ch renvoie vers la fiche Lausanne Tourisme » par « Annuaires : Facebook, Instagram ; OSM, Zefix-n4p, Ligoo, eventswiss, mapcarta, sluurpy listent encore `restaurantgeorgien.ch` comme site officiel (domaine enregistré 2018-11-29, actif, sans enregistrement A le 2026-11-28 ; ancien site Wix en ligne 2021-03/2022, archivé sur Wayback) ».
- `SOURCES.md:52-53` : réécrire la ligne `restaurantgeorgien.ch` (voir D2) et ajouter « Pitch : ne pas affirmer “n'a jamais eu de site”. Formulation sûre : “votre site restaurantgeorgien.ch est hors ligne”. »
- Impact outreach : la maquette n'est plus « le restaurant n'a pas de site » mais « refonte d'un site disparu ». À réécrire dans tout mail/pitch.

### D2 — MAJEUR — « NXDOMAIN » faux pour `restaurantgeorgien.ch`
Fichiers : `CANDIDATS.md:16` (« domaine **sans DNS** (NXDOMAIN) »), `SOURCES.md:17` (S9 « domaine sans DNS »), `SOURCES.md:53`.
Réalité : DoH Cloudflare `restaurantgeorgien.ch A` → Status 0 (NOERROR) + SOA `ns1.openprovider.nl` (donc NODATA, domaine existant, NS `ns1.openprovider.nl / ns2.openprovider.be / ns3.openprovider.eu`) ; `www.restaurantgeorgien.ch` → Status 3 (NXDOMAIN). Un `dig +short` vide ne distingue pas les deux cas.
Correction `SOURCES.md:53` : « `restaurantgeorgien.ch` : domaine enregistré (RDAP : 2018-11-29, actif ; NS openprovider), apex sans enregistrement A/AAAA/MX (NODATA), `www` NXDOMAIN, HTTP injoignable, le 2026-11-28. Ancien site Wix archivé (Wayback 2021-10 → 2022-03). Note Gourmande (S9) : « site actuellement en construction ». »
Correction `CANDIDATS.md:16` et `SOURCES.md:17` : remplacer « sans DNS (NXDOMAIN) » par « sans enregistrement A (NODATA ; domaine enregistré) ».
Effet de bord : les autres « NXDOMAIN » de `SOURCES.md:55` et des lignes 2-9 de CANDIDATS.md ont probablement été obtenus avec la même méthode (`dig` vide) → à re-tester (DoH + RDAP) ; `pre-fleuri.com` etc. non re-prouvés ici mais mes tests locaux concordent pour les domaines de `SOURCES.md:55` (aucune IP).

### D3 — MAJEUR — « local.ch pointe vers Lausanne Tourisme » non vérifiable ; absence de lecture des annuaires
`SOURCES.md:16` (S8), `CANDIDATS.md:16`. local.ch protégé par Anubis (je n'ai pas pu relire). L'affirmation « champ Website = fiche Lausanne Tourisme » reste plausible mais non confirmée ; les annuaires cités dans D1 donnent l'info inverse. Correction : marquer S8 « non reconfirmé (anti-bot) » et lister Ligoo/OSM/n4p comme S13-S15.

### D4 — MOYEN — « Pas de réservation en ligne » affirmé comme fait
`src/pages/index.astro:383` : « Pas de réservation en ligne : le plus simple est d'appeler le restaurant. » ; `SOURCES.md:82` dit seulement « aucun lien trouvé ». Le site Wix 2021-22 avait un bouton « Info | Reservation » ; Restaurant Guru affiche « Réservation » en particularité. Absence non prouvée.
Correction `index.astro:383` : « Réservation par téléphone : le plus simple est d'appeler le restaurant. »

### D5 — MOYEN — conflit d'horaires incomplet dans la mention affichée
`src/pages/index.astro:464-467`, `src/data/restaurant.ts:20`, `SOURCES.md:76`. Le site dit seulement « dès 10 h en semaine ». Conflits réels constatés :
- Midi mar-ven : Google 11:30 ; Lausanne Tourisme (JSON-LD, validité 2026), Restaurant Guru, OSM/n4p/eventswiss = **10:00** (14:00 fin identique).
- Soir : Google/RG/OSM = **18:30** ; Lausanne Tourisme = **18:00** (mar-dim), samedi fin **23:59** (Google 00:00, OSM 23:00).
- **Lundi** : Google, RG, LT, Note Gourmande = fermé ; OSM/n4p/eventswiss = **ouvert 18:30–23:00** ; vendredi midi absent dans OSM.
- GaultMillau 2019 : lun-ven 8h-minuit, sam-dim 11h-minuit (SOURCES.md:76 omet « sam-dim 11h-minuit »). Ancien site Wix (2021) : lun-ven 09:00-23:00, sam-dim 11:30-23:00.
Correction `index.astro:465-466` : « Horaires affichés sur Google Maps le 28 novembre 2026. D'autres annuaires indiquent une ouverture dès 10 h le midi, dès 18 h le soir, ou un service le lundi soir : à confirmer par téléphone avant de venir. » Compléter `SOURCES.md:76` avec les 4 points ci-dessus.

### D6 — MOYEN — faits de 2019 écrits au présent (périmé)
`src/pages/index.astro:202` « Madame Haveri a quitté la Géorgie depuis vingt ans » (= vingt ans **en 2019**, soit ~27 ans en 2026) ; `index.astro:206-207` « La patronne et ses trois enfants y travaillent, et la famille fait le trajet chaque jour depuis le Jura » (GaultMillau : « dès le début … ouvert sept jours sur sept » ; 2018-2019 ; aujourd'hui lundi fermé, équipe actuelle non vérifiée, Global Dining 2024 décrit un service de serveurs géorgiens, sans mention des enfants). 
Correction `index.astro:202-203` : « Selon GaultMillau (2019), Madame Haveri avait quitté la Géorgie vingt ans plus tôt. Installée à La Chaux-de-Fonds, elle rêvait avec sa mère de faire connaître aux Suisses les merveilles culinaires de son pays. »
Correction `index.astro:206-208` : « En 2018, le Pré-Fleuri ouvre ses portes avenue d'Ouchy. À l'époque, la patronne et ses trois enfants y travaillaient et la famille faisait le trajet chaque jour depuis le Jura. En 2019, le restaurant est entièrement rénové et propose un nouveau menu, avec encore plus de spécialités. »

### D7 — MOYEN/MINEUR — citations d'avis tronquées sans marque de coupe + sélection biaisée non signalée
Texte exact vérifié (sous-chaînes du snippet), mais :
- `src/data/reviews.json:6` (Mariia) : le snippet commence par « Un repas inoubliable, merci pour tout ! » puis la citation saute et s'arrête avant « 🤤 » → ajouter « […] » au début et à la fin.
- `reviews.json:13` (Jules Ferrari) : coupure **en milieu de phrase** « …cuisine absolument délicieuse » alors que l'original continue « , c'est surtout la passion et la générosité de Muto… ». Ça donne l'impression d'un éloge de la cuisine seule. Correction : soit « […] Une expérience aussi gourmande qu’authentique, portée par un accueil chaleureux et sincère. » (phrase complète, sans prénom), soit ajouter « … » à la fin.
- `reviews.json:27` (Murielle) : commence par minuscule en milieu de phrase (« le Pré fleuri a comblé… ») → préfixer « … ». `reviews.json:20` (Nacera Bdd) : saute « Super découverte ! » → préfixer « […] ».
- `src/pages/index.astro:308-310` : titre « Ce qu'en disent les clients » + 5 avis tous 5 étoiles, alors que la répartition affichée juste à côté a 42 avis à 1-2 étoiles (17+25). Source triée `sort_by=ratingHigh` (voir `serpapi-pre-fleuri-reviews.json` search_parameters). Correction `index.astro:308` : « Sélection d'avis 5 étoiles ».

### D8 — MINEUR — métro « Grancy » : arrêt non le plus proche
`src/data/restaurant.ts:40`, `SOURCES.md:17,35`. Citation fidèle à Note Gourmande (article non daté, ancien : « site en construction »). n4p/OSM : arrêt **Délices (m2 + lignes 2, 25) à 145 m**, Croix d'Ouchy (ligne 2) à 29 m ; Grancy est plus loin (Nominatim : ~500 m au plus proche point de « Boulevard de Grancy », non l'arrêt lui-même ; non mesuré précisément). Correction `restaurant.ts:40` : « Métro M2 Délices à environ 150 m (source : OSM/Zefix-n4p), lignes de bus 2 et 25 ». Si on garde Grancy, écrire « Selon Note Gourmande, à moins de 5 min à pied du métro Grancy ».

### D9 — MINEUR — crédit photo « Lobio » affiché sans image
`src/data/photo-credits.json:42-49` + footer `src/pages/index.astro:501-509` (boucle sur toutes les clés) : l'image `lobio.jpg` n'est référencée nulle part dans `src/` (pas d'import dans index.astro) mais le crédit « Lobio Moscow 2023 : Svetlov Artem, CC BY 4.0 » est affiché. `SOURCES.md:62-68` omet lobio (5 fichiers listés, 6 dans le repo). Correction : supprimer l'entrée lobio de `photo-credits.json` et `src/assets/photos/lobio.jpg`, ou l'utiliser et l'ajouter au tableau SOURCES.md. (Licences Commons vérifiées OK.)

### D10 — MINEUR — notes de plats attribuées à GaultMillau trop précisément
`src/data/menu.ts:32` (Iméréti) et `:34` (Mégrouli) : « Pain chaud recouvert de fromage (GaultMillau) ». GaultMillau parle du khachapuri en général, pas de ces variantes. Correction : « Khachapuri : pains chauds recouverts de fromage (GaultMillau, descriptif général) ». `menu.ts:33` (Adjari) : Global Dining dit que l'adjaruli commandé est arrivé **sans** œuf ; la note « avec jaune d'œuf selon la variante » est acceptable mais ajouter « (non garanti) ».

### D11 — MINEUR — informations de SOURCES.md désormais vérifiables et à mettre à jour
`SOURCES.md:84` « Statut juridique / nom officiel : non vérifié » → Zefix (via n4p, maj 2026-10-27) : **Le Pré-Fleuri Sàrl**, adresse siège avenue d'Ouchy 22, CHE-382.176.078, but « exploitation d'un café-restaurant ». `SOURCES.md:82` : e-mail Gmail Lausanne Tourisme confirmé présent (non affiché : bon choix). `SOURCES.md:18` S10 : la source du post Instagram est bars10 (page cachée), pas l'Instagram lui-même ; ajouter « non consulté directement ».

### D12 — INFO — non vérifié
Facebook 4,8 (35) : sluurpy (2025-06) donne Facebook 4,0 (43), TripAdvisor 4,0 (99), Google 473 → sources plus anciennes ; RG reste la source citée. Instagram/Facebook non consultables. Prix de la carte S5 : PDF/agrégateur non daté. `src/scripts/motion.ts:10-21` (jour « Aujourd'hui ») utilise la date du navigateur, pas Europe/Zurich : hors faits, à noter pour un visiteur à l'étranger.

## Synthèse des corrections à appliquer (priorité)

1. D1+D2 : réécrire README.md:4, CANDIDATS.md:16/39, SOURCES.md:9/17/52-53/86 (ancien site Wix, domaine enregistré, annuaires qui le listent, NODATA ≠ NXDOMAIN).
2. D4 : `index.astro:383`.
3. D5+D6 : textes `index.astro:202-208`, `464-467` + SOURCES.md:76.
4. D7 : `reviews.json` ajouter marques de coupe ; titre `index.astro:308`.
5. D8-D11 : métro, crédit lobio, notes menu, statut juridique.
