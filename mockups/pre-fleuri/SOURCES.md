# Sources et traçabilité — maquette Pré-Fleuri

Relevé effectué le **2026-11-28**. Aucun contact avec le restaurant. Toute information absente de ce fichier n'apparaît pas sur le site.

## Sources

| ID | Source | URL / fichier | Utilisée pour |
|---|---|---|---|
| S1 | Google Maps via SerpApi (`engine=google_maps`, fiche lieu) | `research/serpapi-pre-fleuri-place.json` (data_id `0x478c2fcdc4e096b3:0x53c9e9de0399e8ce`) | Nom, type « Restaurant géorgien », adresse, téléphone, coordonnées GPS, horaires, note 4,6, 725 avis, répartition 576/81/26/17/25, accessibilité fauteuil roulant, **absence du champ `website`** |
| S2 | Google Maps Avis via SerpApi (`engine=google_maps_reviews`, tri « note haute ») | `research/serpapi-pre-fleuri-reviews.json` | 5 citations d'avis (auteur, date ISO, lien Google de chaque avis) |
| S3 | GaultMillau, « Au restaurant Pré-Fleuri, à Lausanne, comme en Géorgie » (5 déc. 2019) | https://www.gaultmillau.ch/fr/romandie-gourmande/au-restaurant-pre-fleuri-a-lausanne-comme-en-georgie-278036 | Histoire familiale (ouverture 2018, rénovation 2019, Madame Haveri, La Chaux-de-Fonds, trajets depuis le Jura), descriptions khachapuri / satsivi / khinkali, sélection de vins géorgiens |
| S4 | Global Dining, « Where to eat GEORGIA Lausanne: Pré-Fleuri » (26 nov. 2024) | https://www.globaldining.ch/where-to-eat-georgia-lausanne-pre-fleuri/ | Description du pkhali (aubergines à la pâte de noix, épinards aux noix, planche en bois), lulya kebab (agneau), variante adjaruli avec œuf, vin Marani Tsinandali |
| S5 | speisekarte.menu, carte du Pré-Fleuri (agrégateur, carte issue d'un PDF/photo non vérifié) | https://speisekarte.menu/restaurants/lausanne/pre-fleuri/menu | Noms de plats, prix en CHF, noms de vins |
| S6 | Restaurant Guru FR | https://fr.restaurantguru.com/Le-Pre-Fleuri-Lausanne | Notes Facebook 4,8 (35) et TripAdvisor 3,9 (114), particularités (terrasse, wifi, à emporter, cartes, parking, réservation), compte Instagram `@restaurantgeorgien` |
| S7 | Lausanne Tourisme, fiche Pré Fleuri | https://www.lausanne-tourisme.ch/fr/decouvrir/pre-fleuri/ | Confirmation spécialités (khachapuri, satsivi, khinkali), adresse, téléphone |
| S8 | local.ch, fiche Pré-Fleuri | https://www.local.ch/en/d/lausanne/1006/restaurant/pre-fleuri-M6bLyIXUs8ru9fn-rXmJkg | Adresse, téléphone ; champ « Website » = fiche Lausanne Tourisme (pas de site propre) |
| S9 | Note Gourmande | https://notegourmande.ch/restaurant-georgien-a-lausanne/ | « À moins de 5 min à pied de la station métro Grancy » ; mention `restaurantgeorgien.ch` « site actuellement en construction » (domaine sans DNS) |
| S10 | bars10.com + Restaurant Guru + exa/Mapstr | https://www.bars10.com/CH/Lausanne/194817821153110/Bar-Resto-Pr%C3%A9-Fleuri | Page Facebook `facebook.com/194817821153110`, Instagram, citation « Premier restaurant géorgien de Suisse » (post Instagram du restaurant) |
| S11 | Wikimedia Commons | voir « Photos et droits » | Photos d'illustration |
| S12 | Tests DNS/HTTP faits le 2026-11-28 | voir « Preuves d'absence de site » | Absence de site |

## Faits affichés sur le site

| Fait | Valeur | Source |
|---|---|---|
| Type | Restaurant géorgien | S1 |
| Adresse | Avenue d'Ouchy 22, 1006 Lausanne | S1, S7, S8 |
| Téléphone | 021 616 63 67 | S1, S7, S8, S9 |
| GPS | 46.512848, 6.6299357 | S1 |
| Note Google | 4,6 / 5, 725 avis (relevé 2026-11-28) | S1 |
| Répartition des notes | 5★ 576 · 4★ 81 · 3★ 26 · 2★ 17 · 1★ 25 | S1 |
| Facebook / TripAdvisor | 4,8 (35) / 3,9 (114) | S6 |
| Horaires | Lun fermé ; Mar-Ven 11:30–14:00, 18:30–23:00 ; Sam 12:30–15:00, 18:30–00:00 ; Dim 12:30–15:00, 18:30–23:00 | S1 |
| Services | Terrasse extérieure, à emporter, cartes de crédit, wifi, parking, réservation (S6) ; entrée accessible en fauteuil roulant (S1) | S1, S6 |
| Métro | À moins de 5 min à pied de Grancy | S9 |
| « Ouverture 2018 » | Le Pré-Fleuri ouvre en 2018 | S3 |
| Rénovation 2019, nouveau menu | oui | S3 |
| Histoire de famille | Madame Haveri, vingt ans après avoir quitté la Géorgie (en 2019), La Chaux-de-Fonds, rêve avec sa mère, trois enfants au travail, trajets depuis le Jura | S3 |
| « Premier restaurant géorgien de Suisse » | Affirmation du restaurant sur Instagram, attribuée comme telle | S10 |
| Descriptions khachapuri, khinkali, satsivi | texte paraphrasé de GaultMillau | S3 |
| Description pkhali, lulya kebab | texte paraphrasé de Global Dining | S4 |
| Plats et prix | 24 plats (voir `src/data/menu.ts`) | S5 |
| Vins | Kindzmarauli, Khvanchkara, Mukuzani, Saperavi (Marani), Saperavi-Cabernet, Kondoli Saperavi, Saperavi-Merlot (S5) ; Marani Tsinandali blanc (S4) | S5, S4 |
| Avis cités | Mariia (2026-04-26), Jules Ferrari (2026-11-03), Nacera Bdd (2026-03-22), Murielle (2026-10-15), jean-philippe Le Pennec (2026-11-21) | S2 |
| Presse | GaultMillau 2019, Global Dining 2024 | S3, S4 |

Les citations d'avis sont tronquées sans modification du texte (`src/data/reviews.json`). Chaque avis renvoie vers son lien Google d'origine.

## Preuves d'absence de site (S12)

- Google Maps (S1) : champ `website` absent, vérifié sur la fiche lieu et dans 3 recherches de liste.
- Annuaires : Facebook + Instagram seuls (S6, S10) ; local.ch pointe vers Lausanne Tourisme (S8).
- `restaurantgeorgien.ch` et `www.restaurantgeorgien.ch` : pas de DNS (NXDOMAIN), HTTP 000, le 2026-11-28. Note Gourmande (S9) le décrit comme « en construction ».
- Domaines testés sans lien avec le restaurant : `pre-fleuri.ch` (EMS Résidence Pré-Fleuri), `prefleuri.ch` (école), `prefleuri.com` (domaine à vendre), `restaurantgeorgien.com` (restaurant Vazi, Paris).
- NXDOMAIN : `lepre-fleuri.ch`, `le-pre-fleuri.ch`, `pre-fleuri.com`, `restaurant-pre-fleuri.ch`, `restaurantprefleuri.ch`, `prefleuri-lausanne.ch`, `pre-fleuri-lausanne.ch`, `lepre-fleuri.com`.
- Existe aussi une page auto-générée tierce `pre-fleuri.placejoys.com` (pas un site du restaurant).

## Photos et droits

Aucune photo du restaurant n'est utilisée : les photos Google Maps, Restaurant Guru, Facebook, TripAdvisor et GaultMillau appartiennent à leurs auteurs/éditeurs ; aucune licence réutilisable trouvée. Le site affiche à la place des **photos d'illustration de plats géorgiens**, sous licence libre, **clairement légendées « pas une photo du restaurant »**. Un encart « photos à fournir par le restaurant » remplace les photos de la salle.

| Fichier local | Fichier Commons | Auteur | Licence |
|---|---|---|---|
| `khachapuri.jpg` | [Khachapuri Adjaruli with egg and butter 2016.jpg](https://commons.wikimedia.org/wiki/File:Khachapuri_Adjaruli_with_egg_and_butter_2016.jpg) | Eugene Krasnaok | CC BY 4.0 |
| `khinkali.jpg` | [Kazbegi, Khinkali, Georgia.jpg](https://commons.wikimedia.org/wiki/File:Kazbegi,_Khinkali,_Georgia.jpg) | Vyacheslav Argenberg | CC BY 4.0 |
| `table.jpg` | [Tbilisi, Khachapuri and khinkali, Georgian traditional food, Georgia.jpg](https://commons.wikimedia.org/wiki/File:Tbilisi,_Khachapuri_and_khinkali,_Georgian_traditional_food,_Georgia.jpg) | Vyacheslav Argenberg | CC BY 4.0 |
| `pkhali.jpg` | [Pkhali 3.jpg](https://commons.wikimedia.org/wiki/File:Pkhali_3.jpg) | Krista | CC BY 2.0 |
| `satsivi.jpg` | [Satsivi (2).jpg](https://commons.wikimedia.org/wiki/File:Satsivi_(2).jpg) | Lesya Dolyk | CC BY-SA 2.0 |

Réduites à 1400 px de large, recadrées par CSS ; crédits affichés sous chaque image et dans le pied de page. Le plat photographié n'est pas celui du restaurant (ex. : le « satsivi » montre la sauce aux noix garnie de grenade).

À contrôler : un indépendant doit confirmer que chaque image correspond bien au plat nommé.

## Faits manquants, conflits et non vérifiés

- **Horaires en conflit** : Google Maps (S1) = mardi-vendredi dès 11:30 ; Restaurant Guru, local.ch, Lausanne Tourisme = dès 10:00 ; GaultMillau (2019) = lun-ven 8h-minuit. Le site affiche Google Maps avec la mention « à confirmer par téléphone ».
- **Prix et carte** : issus d'un agrégateur tiers (S5), non confirmés. Doublons/erreurs possibles. Plats écartés car douteux : « Suppe de poulet », « Gegrilltes Gemüse », « Hühnersalat » (traductions allemandes sans nom d'origine) et lignes manifestement étrangères à la carte géorgienne (sandwiches, petit-déjeuner américain, cannelloni, tartare, spiritueux). Prix du lulya kebab non relevé : affiché sans prix. Prix des vins non relevés.
- **Descriptions** : seules celles de la presse (S3, S4) sont affichées ; la plupart des plats n'ont pas de description.
- **Photos** : aucune photo du restaurant ni de la salle (droits). Pas de logo officiel.
- **Prix « agrégateurs »** : non confirmés par le restaurant ; le menu du jour (11:30-14:00) n'est pas documenté.
- **Histoire** : racontée telle que publiée en 2019 ; situation actuelle (propriétaires, équipe) non vérifiée. Le prénom « Muto » cité dans un avis n'est pas repris.
- **Réservation** : par téléphone uniquement (aucun lien de réservation en ligne trouvé). Pas d'e-mail affiché (une adresse Gmail existe sur Lausanne Tourisme, volontairement non reprise).
- **Halal, végétarien, allergènes** : non affichés (pas de source fiable par plat).
- **Statut juridique / nom officiel exact** : non vérifié (Maps : « Le Pré-Fleuri » ; Facebook : « Bar Resto Pré-Fleuri »).
- **Facebook/Instagram** : liens repris tels quels depuis annuaires, contenu non consulté.
- **Absence de site** : jamais prouvable à 100 % ; à re-vérifier juste avant tout contact.
