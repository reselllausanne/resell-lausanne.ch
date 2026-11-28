# Sources et traçabilité : maquette Pré-Fleuri

Relevé effectué le **2026-11-28** (corrections du 1er tour de contrôle le même jour). Aucun contact avec le restaurant. Toute information absente de ce fichier n'apparaît pas sur le site.

**Pitch : ne pas affirmer « le restaurant n'a jamais eu de site ».** Formulation sûre : « aucun site en ligne aujourd'hui » / « votre site restaurantgeorgien.ch est hors ligne » (voir « État du site web »).

## Sources

| ID | Source | URL / fichier | Utilisée pour |
|---|---|---|---|
| S1 | Google Maps via SerpApi (`engine=google_maps`, fiche lieu) | `research/serpapi-pre-fleuri-place.json` (data_id `0x478c2fcdc4e096b3:0x53c9e9de0399e8ce`) | Nom, type « Restaurant géorgien », adresse, téléphone, coordonnées GPS, horaires, note 4,6, 725 avis, répartition 576/81/26/17/25, accessibilité fauteuil roulant, absence du champ `website` sur Maps |
| S2 | Google Maps Avis via SerpApi (`engine=google_maps_reviews`, tri « note haute ») | `research/serpapi-pre-fleuri-reviews.json` | 5 citations d'avis (auteur, date ISO, lien Google de chaque avis) |
| S3 | GaultMillau, « Au restaurant Pré-Fleuri, à Lausanne, comme en Géorgie » (5 déc. 2019) | https://www.gaultmillau.ch/fr/romandie-gourmande/au-restaurant-pre-fleuri-a-lausanne-comme-en-georgie-278036 | Histoire familiale (ouverture 2018, rénovation 2019, Madame Haveri, La Chaux-de-Fonds, trajets depuis le Jura), descriptions khachapuri / satsivi / khinkali, sélection de vins géorgiens |
| S4 | Global Dining, « Where to eat GEORGIA Lausanne: Pré-Fleuri » (26 nov. 2024) | https://www.globaldining.ch/where-to-eat-georgia-lausanne-pre-fleuri/ | Pkhali (aubergines à la pâte de noix, épinards aux noix, planche en bois), lulya kebab (agneau), variante adjaruli avec œuf, vin Marani Tsinandali. Lu via moteur de recherche (fetch direct en erreur 500 chez deux contrôleurs, DNS non résolu depuis la VM de QA) : à re-vérifier à la main |
| S5 | speisekarte.menu, carte du Pré-Fleuri (agrégateur, carte issue d'un PDF/photo non vérifié) | https://speisekarte.menu/restaurants/lausanne/pre-fleuri/menu | Noms de plats, prix en CHF, noms de vins. 24/24 plats confirmés identiques par le fact-check |
| S6 | Restaurant Guru FR | https://fr.restaurantguru.com/Le-Pre-Fleuri-Lausanne | Particularités (terrasse, wifi, à emporter, cartes, parking, réservation), compte Instagram `@restaurantgeorgien` |
| S7 | Lausanne Tourisme, fiche Pré Fleuri | https://www.lausanne-tourisme.ch/fr/decouvrir/pre-fleuri/ | Confirmation spécialités, adresse, téléphone |
| S8 | local.ch, fiche Pré-Fleuri | https://www.local.ch/en/d/lausanne/1006/restaurant/pre-fleuri-M6bLyIXUs8ru9fn-rXmJkg | Adresse, téléphone. **Non reconfirmé** par le fact-check (anti-bot) : le champ « Website » y renvoyait vers la fiche Lausanne Tourisme selon un relevé ; d'autres annuaires (S13-S15) donnent `restaurantgeorgien.ch` |
| S9 | Note Gourmande | https://notegourmande.ch/restaurant-georgien-a-lausanne/ | « À moins de 5 min à pied de la station métro Grancy » (article non daté) ; mention `restaurantgeorgien.ch` « site actuellement en construction » |
| S10 | bars10.com (+ Restaurant Guru, Mapstr) | https://www.bars10.com/CH/Lausanne/194817821153110/Bar-Resto-Pr%C3%A9-Fleuri | Page Facebook `facebook.com/194817821153110`, Instagram, citation « Premier restaurant géorgien de Suisse » attribuée à un post Instagram du restaurant. Instagram et Facebook non consultés directement |
| S11 | Wikimedia Commons | voir « Photos et droits » | Photos d'illustration |
| S12 | Tests DNS/HTTP | voir « État du site web » | Absence de site en ligne |
| S13 | OpenStreetMap, node 7091380485 (v5, 2025-09-13) | https://www.openstreetmap.org/node/7091380485 | `website=https://www.restaurantgeorgien.ch/` ; horaires OSM (écart, voir conflits) |
| S14 | Zefix via n4p.com (maj 2026-10-27) | https://ch.n4p.com/ch/vd/biz_01m57vh0eyyscdfbc3z5tmzbfs | Raison sociale « Le Pré-Fleuri Sàrl », CHE-382.176.078 ; `Website: https://www.restaurantgeorgien.ch`. Non repris sur le site |
| S15 | Ligoo.ch, eventswiss.ch, mapcarta, sluurpy | divers | Listent `restaurantgeorgien.ch` comme site officiel |
| S16 | Wayback Machine + RDAP nic.ch | https://web.archive.org/web/20211210215519/https://www.restaurantgeorgien.ch/ ; https://rdap.nic.ch/domain/restaurantgeorgien.ch | Ancien site Wix ; domaine enregistré le 2018-11-29, statut actif |

## Faits affichés sur le site

| Fait | Valeur | Source |
|---|---|---|
| Type | Restaurant géorgien | S1 |
| Adresse | Avenue d'Ouchy 22, 1006 Lausanne (le site évite « quartier d'Ouchy » : c'est le nom de l'avenue) | S1, S7 |
| Téléphone | 021 616 63 67 | S1, S7, S9 |
| GPS | 46.512848, 6.6299357 | S1 |
| Note Google | 4,6 / 5, 725 avis (relevé 2026-11-28) | S1 |
| Répartition des notes | 5★ 576 · 4★ 81 · 3★ 26 · 2★ 17 · 1★ 25 | S1 |
| Horaires | Lun fermé ; Mar-Ven 11 h 30-14 h, 18 h 30-23 h ; Sam 12 h 30-15 h, 18 h 30-minuit ; Dim 12 h 30-15 h, 18 h 30-23 h | S1 |
| Services | Terrasse extérieure, à emporter, cartes de crédit, wifi, parking, réservation (S6) ; entrée accessible en fauteuil roulant (S1) | S1, S6 |
| Métro | Arrêt Délices (M2) à environ 150 m selon OpenStreetMap (S13) ; Note Gourmande cite aussi le métro Grancy, à moins de 5 minutes à pied (S9) | S13, S9 |
| Ouverture 2018, rénovation 2019 | Faits de l'article GaultMillau 2019 | S3 |
| Histoire de famille | Reformulée (non recopiée), datée de 2019 : Madame Haveri, vingt ans plus tôt, La Chaux-de-Fonds, sa mère, trois enfants, trajets depuis le Jura | S3 |
| « Premier restaurant géorgien de Suisse » | Attribué à l'annuaire bars10.com relayant un post Instagram, « non vérifié directement » | S10 |
| Descriptions khachapuri, khinkali, satsivi | Reformulées de GaultMillau | S3 |
| Description pkhali, lulya kebab | Reformulées de Global Dining | S4 |
| Plats et prix | 24 plats (`src/data/menu.ts`) | S5 |
| Vins | Kindzmarauli, Khvanchkara, Mukuzani, Saperavi (Marani), Saperavi-Cabernet, Kondoli Saperavi, Saperavi-Merlot (S5) ; Marani Tsinandali blanc (S4) | S5, S4 |
| Avis cités | Mariia (2026-04-26), Jules Ferrari (2026-11-03), Nacera Bdd (2026-03-22), Murielle (2026-10-15), Jean-Philippe Le Pennec (2026-11-21). Extraits à 5 étoiles choisis dans le tri « note haute » : sélection signalée sur le site. Coupes marquées « […] », texte non modifié | S2 |
| Presse | GaultMillau 2019, Global Dining 2024 | S3, S4 |

Corrections d'orthographe appliquées aux noms de plats (l'agrégateur écrit « Tchahohbili », « Adjari ») : « Tchakhokhbili » et « Adjaruli » (graphies courantes). Les autres graphies sont celles de l'agrégateur.

## État du site web (S12-S16)

Constat au 2026-11-28 : **aucun site en ligne**, mais **le restaurant a eu un site**.

- Ancien site officiel : `https://www.restaurantgeorgien.ch/`, site Wix, titre « Restaurant | Le Pré-Fleuri | Lausanne » ; Wayback Machine : snapshots 200 du 2021-10-27 au 2022-03-25, 404 le 2022-03-30, puis redirections de parking en 2024-2025 (S16).
- Domaine `restaurantgeorgien.ch` : enregistré le 2018-11-29, statut actif, serveurs de noms openprovider (RDAP nic.ch, S16). Résolution DNS (DoH Cloudflare, 2026-11-28) : apex = statut NOERROR **sans enregistrement A** (NODATA, le domaine existe), `www.restaurantgeorgien.ch` = NXDOMAIN, HTTP injoignable. L'ancienne mention « NXDOMAIN » pour l'apex était fausse.
- Annuaires qui listent encore ce domaine comme site officiel : OSM, Zefix (via n4p), Ligoo, eventswiss, mapcarta, sluurpy (S13-S15). Note Gourmande (S9) : « site actuellement en construction ».
- Google Maps : champ `website` absent (S1). Facebook (`facebook.com/194817821153110`) et Instagram `@restaurantgeorgien` : pages sociales, pas un site.
- Domaines sans lien avec le restaurant : `pre-fleuri.ch` (EMS Résidence Pré-Fleuri), `prefleuri.ch` (école), `prefleuri.com` (domaine à vendre), `restaurantgeorgien.com` (restaurant Vazi, Paris).
- NXDOMAIN confirmés par DoH Cloudflare le 2026-11-28 : `lepre-fleuri.ch`, `le-pre-fleuri.ch`, `restaurant-pre-fleuri.ch`, `restaurantprefleuri.ch`, `prefleuri-lausanne.ch`, `pre-fleuri-lausanne.ch`, `lepre-fleuri.com`. `pre-fleuri.com` : SERVFAIL (non concluant). Les domaines des autres candidats (CANDIDATS.md) ont été re-testés de la même façon.
- Page auto-générée tierce `pre-fleuri.placejoys.com` : pas un site du restaurant.

Conséquence pour l'outreach : la maquette est une **refonte d'un site disparu**, pas la création d'une première présence web.

## Photos et droits

Aucune photo du restaurant n'est utilisée : les photos Google Maps, Restaurant Guru, Facebook, TripAdvisor et GaultMillau appartiennent à leurs auteurs/éditeurs ; aucune licence réutilisable trouvée. Le site affiche à la place des **photos d'illustration de plats géorgiens**, sous licence libre, **légendées « pas une photo du restaurant »**. Un encart « photos à fournir par le restaurant » remplace les photos de la salle.

| Fichier local (`src/assets/photos/`) | Fichier Commons | Auteur | Licence (texte) | Usage |
|---|---|---|---|---|
| `khachapuri.jpg` | [Khachapuri Adjaruli with egg and butter 2016.jpg](https://commons.wikimedia.org/wiki/File:Khachapuri_Adjaruli_with_egg_and_butter_2016.jpg) | Eugene Krasnaok | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Hero |
| `khinkali.jpg` | [Khinkali - Batumi.jpg](https://commons.wikimedia.org/wiki/File:Khinkali_-_Batumi.jpg) | Francesc Fort | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Voyage, étape khinkali |
| `satsivi.jpg` | [Satsivi - Batumi.jpg](https://commons.wikimedia.org/wiki/File:Satsivi_-_Batumi.jpg) | Francesc Fort | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Voyage, étape satsivi (du poulet est visible dans la sauce) |
| `pkhali.jpg` | [Pkhali 3.jpg](https://commons.wikimedia.org/wiki/File:Pkhali_3.jpg) | Krista | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | Voyage, étape pkhali (variante aux épinards, signalée en légende) |
| `buffet.jpg` | [Georgian cheese, khachapuri, eggplant and pkhali.jpg](https://commons.wikimedia.org/wiki/File:Georgian_cheese,_khachapuri,_eggplant_and_pkhali.jpg) | Ekkatterrinna | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Section Histoire |

5 fichiers JPEG de 1920 px de large (copies locales), servies en WebP redimensionné (480 à 1100 px) par Astro et recadrées par CSS (modification). Crédits visibles : légendes sous chaque image (auteur, licence cliquable, « modifiée », « pas une photo du restaurant ») et pied de page (liens page Commons et licence, mention ShareAlike pour les CC BY-SA). Les anciennes images `table.jpg` (pique-nique de randonnée hors ton) et `lobio.jpg` (inutilisée) ont été retirées ; le crédit fantôme « Lobio » aussi.

Contrôle des droits : fait le 2026-11-28 par un contrôleur indépendant (licences exactes ; correction de l'image satsivi et de l'attribution CC faites au 2e tour). Les licences des polices et bibliothèques sont dans `THIRD-PARTY-NOTICES.md`. Les extraits `research/*.json` ne contiennent plus d'URL de photos Google (miniatures, avatars, vidéos supprimés).

## Faits manquants, conflits et non vérifiés

- **Horaires en conflit** (affichés : Google Maps, S1). Autres sources : midi mar-ven dès **10 h** (Lausanne Tourisme, Restaurant Guru, OSM, n4p) au lieu de 11 h 30 ; soir dès **18 h** (Lausanne Tourisme) au lieu de 18 h 30 ; samedi fin 23 h 59 (Lausanne Tourisme), 23 h (OSM) au lieu de minuit ; **lundi** : fermé (Google, Restaurant Guru, Lausanne Tourisme, Note Gourmande) mais ouvert 18 h 30-23 h pour OSM/n4p/eventswiss ; GaultMillau 2019 : lun-ven 8 h-minuit, sam-dim 11 h-minuit ; ancien site Wix 2021 : lun-ven 9 h-23 h, sam-dim 11 h 30-23 h. Le site affiche Google Maps et signale ces écarts (midi, soir, lundi) avec « à confirmer par téléphone ».
- **Prix et carte** : issus d'un agrégateur tiers (S5), non confirmés. Plats écartés car douteux : « Suppe de poulet », « Gegrilltes Gemüse », « Hühnersalat » (traductions allemandes sans nom d'origine) et lignes étrangères à la carte géorgienne (sandwichs, petit-déjeuner américain, cannelloni, tartare, spiritueux). Prix du lulya kebab et des vins non relevés. Le menu du jour n'est pas documenté. Les notes « (GaultMillau) » des variantes de khachapuri sont des descriptions générales, non spécifiques à chaque variante ; la garniture d'œuf de l'adjaruli n'est pas garantie (Global Dining : servi sans œuf lors de la visite).
- **Descriptions** : seules celles de la presse (S3, S4), reformulées, sont affichées.
- **Photos** : aucune photo du restaurant ni de la salle (droits). Pas de logo officiel. Les illustrations ne montrent pas les plats du restaurant (pkhali d'épinards sans aubergine).
- **Histoire** : telle que publiée en 2019 (« Madame Haveri », trois enfants, trajets depuis le Jura) ; situation actuelle non vérifiée. Le prénom cité dans un avis n'est pas repris.
- **Métro** : distance Délices (≈ 150 m) tirée d'OSM/n4p, non mesurée par nous ; Grancy = mention de Note Gourmande (article non daté). Le site ne désigne aucun des deux comme « le plus proche ».
- **Réservation** : par téléphone affiché. Un site Wix antérieur avait un bouton « Info | Reservation » ; aucune réservation en ligne actuelle repérée, non prouvé. Pas d'e-mail affiché (une adresse Gmail existe sur Lausanne Tourisme, volontairement non reprise).
- **Halal, végétarien, allergènes** : non affichés (pas de source fiable par plat).
- **Statut juridique** : Zefix (via n4p, S14) : « Le Pré-Fleuri Sàrl », CHE-382.176.078, siège avenue d'Ouchy 22. Non affiché sur le site.
- **Facebook/Instagram** : liens repris d'annuaires, contenu non consulté. Les notes Facebook et TripAdvisor relevées chez Restaurant Guru varient selon la page et la date (Facebook 4,8 puis 4,5 pour 35 avis, TripAdvisor 3,9 pour 112 à 114 avis) : elles ont été retirées du site, seule la note Google datée est affichée.
- **Absence de site en ligne** : jamais prouvable à 100 % ; à re-vérifier juste avant tout contact.
