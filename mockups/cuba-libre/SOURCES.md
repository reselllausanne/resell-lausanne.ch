# SOURCES : d'où vient chaque information et chaque image

Rien n'est inventé : pas de lorem ipsum, pas de faux avis, pas de faux prix. Une information absente est marquée « non trouvée ». Toutes les sources ont été lues le **2026-11-28** (lecture seule, aucun contact avec le restaurant).

## 1. Faits affichés sur le site

| Information | Valeur affichée | Source (lue le 2026-11-28) | Fiabilité |
|---|---|---|---|
| Nom | CUBA LIBRE | Google Maps (titre de la fiche), TheFork (« Cuba Libre Restaurant »), Instagram @cubalibre_lausanne | 3 sources concordantes |
| Adresse | Place du Tunnel 5, 1005 Lausanne | Maps (« Pl. du Tunnel 5, 1005 Lausanne »), TheFork, local.ch, search.ch, lacarte.menu, Instagram, lausanneatable.ch | 7 sources concordantes. **L'adresse Chemin de Boissonnet 77 (siège de la Sàrl, page Facebook) n'est pas affichée.** |
| Téléphone | +41 21 218 89 75 | Maps, local.ch, Instagram (bio), r3sto | 4 sources |
| Coordonnées | 46.5252874, 6.63513 | URL de la fiche Maps ; JSON-LD TheFork (46.5252874, 6.635129999…) | 2 sources |
| Cuisine | latino-américaine, concept latino, restaurant et bar | Maps (« Restaurant de cuisine latino-américaine moderne »), TheFork (« Latino »), Instagram (bio : « Restaurant & Bar », « Concept Latino ») | 3 sources |
| Carte et prix | 85 articles, 13 catégories | **TheFork /menu** : https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303/menu , « Dernière mise à jour 27 janvier 2026 », « prix fournis par le restaurant », CHF. Relue à la source avec Playwright **deux fois le 2026-11-28** (21:25 et 21:55 UTC), textes identiques. Copie : `verification/evidence/thefork-menu-2026-11-28.txt` | Source de référence. lacarte.menu **exclue** (prix en « € », plusieurs prix en désaccord avec TheFork) |
| Horaires | mer-jeu 12:00–14:30 et 18:30–22:30 ; ven-sam 12:00–00:00 ; dim 12:00–23:00 ; lun-mar fermé | **Samedi 12:00–00:00 : Maps** (lu à 22:19 UTC, `verification/maps-2026-11-28.json`). **Reste de la semaine : panneau Google** (relevé entre 21:25 et 21:45 UTC par la contre-vérification). « Du mercredi au dimanche » : bio Instagram. TheFork n'a pas d'horaires (liste vide). | **Tableau complet de la fiche Maps NON lu** (affichage limité). Le site le dit explicitement (section Infos). À confirmer par téléphone ou sur Maps connecté |
| Note TheFork | 9,2/10, 539 avis | **Texte et chiffres fournis et vérifiés par Théo (28.11.2026)** ; recoupé : TheFork, page restaurant, lue à 21:55 UTC (JSON-LD `aggregateRating` : 9,2 ; 539) | Chiffres datés « relevés le 28 novembre 2026 », source TheFork + Google Maps |
| Note Google | 4,6/5, 440 avis | **Fournis et vérifiés par Théo (28.11.2026)** ; recoupé : Maps (4,6 relu à 22:19 UTC) et recherche du jour (440 avis ; compteur non relu à 22:19, affichage limité) | Idem. À rafraîchir avant usage |
| Prix moyen | 40 CHF (pas affiché sur le site, cité ici) | TheFork : « entrée/plat ou plat/dessert, boissons non comprises » | |
| Nombres cités dans le texte | 13 plats principaux (+2 le week-end), 11 cocktails, 12 rhums (4 cl), 9 bières (dont 1 sans alcool), jus naturels (6 : mangue, maracuya, guanábana, lulo, guayaba, mora) | Comptés dans la carte TheFork : `src/data/menu.ts` (`src/data/stats.ts` les dérive, rien n'est saisi à la main). **Concordent avec le texte fourni par Théo** (11 / 12 / 9 / mangue-maracuya-guanábana) : aucun écart | Dérivés de la source |
| Réservation | lien TheFork (https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303) + téléphone | Lien présent sur la fiche Maps (« Réserver une table » → thefork.ch) et page TheFork (`acceptsReservations: true`, JSON-LD) | Lien réel vérifié. Aucun formulaire fictif |
| Instagram | https://www.instagram.com/cubalibre_lausanne/ | Embed public lu : « CUBA LIBRE, 6 051 followers, 66 publications » | Profil réel |
| Décor (texte) | « néons, plantes suspendues, tableaux, fresque de décapotable rouge sous les palmiers » | Vu sur les photos publiques ; description TheFork des photos : « fresque représentant une décapotable rouge dans un décor tropical » | |
| Jus naturels mangue, maracuya, guanábana | idem | Carte TheFork (« Jugos naturales y batidos »: mango, maracuya, guanábana, lulo, guayaba, mora) | |
| Plan | OpenStreetMap (iframe) centré sur les coordonnées | openstreetmap.org (© contributeurs OpenStreetMap) | |
| Bar, Wifi | non affichés sur le site | TheFork JSON-LD (`amenityFeature` : Bar, Wifi) : indices seulement, non repris | |

### Texte rédactionnel fourni par Théo (2026-11-28)

**Source : texte fourni et vérifié par Théo le 28.11.2026, traité comme fait confirmé** :
« Le lieu : Une table latino, place du Tunnel. CUBA LIBRE est un restaurant et bar de concept latino, installé Place du Tunnel 5 à Lausanne. La carte parle espagnol : empanadas, maduros, arroz congrí et frijoles, plats de riz et de viande, grillades, poisson frit. La salle assume la couleur : néons, plantes suspendues, tableaux, et une fresque de décapotable rouge sous les palmiers. Au bar, 11 cocktails, 12 rhums servis au verre, neuf bières, des jus naturels de mangue, maracuya ou guanábana. Notes publiques : 9,2/10 sur TheFork (539 avis), 4,6/5 sur Google (440 avis). Notes publiques relevées le 28 novembre 2026. Source : TheFork et Google Maps. »

Usage : **uniquement la matière factuelle** de ce texte est reprise (concept latino, adresse, carte en espagnol et plats cités, décor, comptes du bar, notes). La rédaction du site est une reformulation française ; le texte n'est pas copié tel quel. **Aucun fait n'a été ajouté** : pas de chef, d'histoire, d'origine, ni d'adjectif factuel non sourcé (« authentique », « artisanal », « fait maison », « meilleur », etc. : absents, test automatisé). Les précisions qui s'ajoutent viennent de la carte TheFork déjà sourcée ci-dessus (exemples de cocktails et de rhums, « dont une sans alcool », « deux autres plats le week-end »). Le décor « aux couleurs vives » reprend « œuvres colorées » (description TheFork des photos).

Contrôle de cohérence avec la carte importée (89 lignes TheFork, 85 articles) : cocktails 11, rhums 12, bières 9 (une est « Bière sans alcool »), jus naturels : mangue, maracuya, guanábana (+ lulo, guayaba, mora). **Aucun écart.** Prix et carte inchangés.

Notes affichées : « 9,2/10 TheFork (539 avis) » et « 4,6/5 Google (440 avis) », « Notes publiques relevées le 28 novembre 2026. Source : TheFork et Google Maps. » Ces chiffres sont les seuls présents sur le site (test automatisé). **`aggregateRating` volontairement absent du JSON-LD** : ce sont des notes de plateformes tierces affichées sur le site du restaurant lui-même (les consignes de Google pour les données structurées de type Restaurant les excluent pour de telles notes « auto-référencées »), et le mockup n'est pas indexable.

### « Non trouvé » (affiché tel quel sur le site ou absent)

E-mail ; site web (aucun, c'est le point de la vérification) ; terrasse ; accessibilité PMR ; année d'ouverture (la Sàrl date de 2022-2023 d'après une source secondaire non relue, le lieu s'appelait Luna avant : non affichés) ; équipe, chef, propriétaire ; menu ou plat du jour, menu du midi ; allergènes ; moyens de paiement (TheFork JSON-LD : « Carte bleue », non repris) ; tableau d'horaires complet de Maps ; lien de la bio Instagram ; nombre exact de photos Maps et TheFork (TheFork affiche « 150 photos » sur la fiche, non téléchargées au-delà de ce que la page publique charge).

### Non repris volontairement

- Avis de clients (textes, prénoms) : non copiés (vie privée, droits). Seules les notes agrégées sont citées avec date et source.
- Résumé « généré par l'IA » de TheFork, offre « -20 % sur la carte » de TheFork (promotion variable, fiche TheFork) : non repris.
- Identité de la Sàrl, UID, gérant : source secondaire non relue, non affichés.

## 2. Corrections apportées au texte de la carte (typographie seulement)

Aucun prix ni plat modifié. Textes d'origine conservés (mélange espagnol/français, quelques coquilles).

- Lettres cyrilliques parasites remplacées par la lettre latine : « Dorada fritaа » → « Dorada frita », « Picanhа » → « Picanha », « Salchipapа » → « Salchipapa » (TheFork contient des caractères cyrilliques `а` dans ces noms).
- « Mojitod xxl 1 l » → « Mojito XXL 1 l » ; « Bièer sans alcohol 355ml » → « Bière sans alcool 355 ml » (coquilles évidentes).
- « Hamburguesa latina (pan o maduro) banane plantain mure » : le suffixe « banane plantain mûre » est passé en début de description.
- Desserts : TheFork liste chaque dessert deux fois (nom espagnol, puis nom français au même prix : 8 lignes). Fusionnés en 4 lignes (nom espagnol + description française) : 89 lignes TheFork → **85 articles** sur le site.
- « Samedi et dimanche sur disponibilité » : catégorie nommée « Week-end » avec ce sous-titre.
- **Laissés tels que publiés** : « oignions » (Salade mixte), « Capuccino », « Manzana postobon 50 ml » / « Uva postobon 50 ml » / « Colombiana 50 ml » (« ml » probablement pour « cl », non corrigé faute de confirmation).

## 3. Photos : sources par image

Toutes les photos sont des **contributions publiques de tiers** (clients Google Maps / TheFork ou compte du restaurant) : **droits non validés**. Elles ne sont **pas committées** (dépôt public) : `npm run photos` les télécharge depuis les URL ci-dessous. Mockup de démonstration uniquement.

Chaque image est redressée (EXIF), plafonnée à 2600 px de côté et jamais agrandie. Date de relevé : 2026-11-28.

| Id | Source | Relevée le | URL téléchargée |
|---|---|---|---|
| `salle-neons` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RxexM0fwHMq4p08XzzH0gNYvnDO0QAjZALOKG8iGb_34Z4be1fvtXhMb00HS6ZJM8hn-sekqsBHJLWDV_e4Mc8EGNy9UwbTVq_ZOQ4CC_-pPragVHZZF2dRRPQks64XPeSLAvwvQ=w2400` |
| `facade-neon` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9R-Bl7QKGTVtSmK3sQaoGqRymw28cq-x7-6ma2LcGi2F0BINDn9qSQxwF5Emx4OEmmpquGqjOEFjMQBJ-qOUYBMauhF8ZH03LEK2AkINIsJZflB4VvP-CUZm8koX95Jnwmx9a59DA=w2400` | Recadrée (haut de l'image) : personnel identifiable en bas.
| `set-table-neon` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SotahTEqNveey3F9NPjkVttOtWcFwE0jP0gtfhfPngBdY0xiym2Cwr3aiOhK1rBkfUMam9d043psl7Upyrl3QUnXzWSuMV1BU36jF51KLsK9Pj_issrlxRPHrsFtFg-u-390SU=w2400` |
| `salle-tableaux` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SqkK6a5K1HdHekFokjEgcnx5Wcb9Z-ZuZzpF92BVbHBB7EcogiRsvZi9KHtfRrGp5Nlkp2nheLaSbnhPd6kNYUPx7my0ePPYT-eYgO8ErVeGB73R5NNZX8cMaldFuRqiwwS-EPTGIQdqOD=w2400` |
| `fresque-voiture` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Q-7ySW8O1SaNoyfiOWZv5wBp50aaM9U-agZaZ5fFQfjBfwU_8WBfzEbEIC8g3hmxGEqF68TcBT89nZkdBl7SaOUrpQjbVLu-X4zvRdZ6cSSZ3CtkGfvP6H4_oYGiti1V1NsQecuIAcb7k8=w2400` |
| `fresque-salle` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/a510eddb-01ab-4489-b8ee-3ded4c966121.jpg` |
| `salle-tropicale` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/289c7e74-ce4c-4dca-9bc0-522f4e16657a.jpg` |
| `salle-carte-voiture` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/cb2dab6c-9df3-44e1-b470-27cec7c40e79.jpg` |
| `salle-feu` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/7955a5b3-2ae2-4906-b9ca-8900e395d06b.jpg` |
| `salle-banquettes` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/f1ee1965-d0f5-438d-a39c-bc74e0ddbdfc.jpg` |
| `cocktails-corona` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QmL2YwbALu6KW7IiCUGw8f4FzWOqpKqn5auTKID4ImCRws5LDm4qkrymZK3vkRGGCZUxnie2MQ9Q4r6lkiK0-YSyftvoLF-HXs2reUWn6j_o8dW6rLSh5OHF1quTCAscIO0EIp7r9-eUs=w2400` |
| `cocktail-fruit` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/e5642040-4c33-4255-9c3b-36f0ddec65d2.jpg` |
| `plat-steak-oeuf` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QcHIXe9zulLDxWcjZpdvqH111WEyG-iLePJ_OR2tPeZwYQ19o_yBUqYoC7x0MQ4qfg28m7GF4S4LWHDGdSmEzx7SMMouzkCEe-NEt2KOHjn6S5Wq5n9kDMVWzikrtboj-KJrc3h1wqbypI=w2400` |
| `plat-riz-viande` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TdDdNqwyq5Ug7q5JRZBy9hA39b6Y1d3zWm8iDVg23rw4blCaNGF5aG0Trei6h-zTCPsXgBWL2sI-W7Mp6SdDMcf2z08iBlxqd_K8eJJdjyQn2rXUFD7ee7-RgA7JKdIptrH8xgl_Lr4S_-=w2400` |
| `plat-haricots-noirs` | Google Maps (contribution publique) | 2026-11-28 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S58uTWJ0iVl1dDfHDfVKXh7Mvgih03q4T3aU5Lt78SZhcNaVDdZI2Tk0VOgeYGys5lGMPNqfK-0-iImktiNw_6QCynZaC94dg38OoBhtUHuHm9iAwviIIcjmHu8_CKr9cycIR1SwHmuy_C=w2400` |
| `empanadas-entrees` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/e69091de-becd-4da3-bd13-bf6a007091f9.jpg` |
| `empanadas` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/39c5585e-3872-4775-8315-40ebde7f3758.jpg` |
| `coupelles-effiloche` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/401f7df1-3980-4b80-b0bc-50e8f16c334c.jpg` |
| `maduros` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/21c1f7ed-aa86-4680-8f5a-bb2f163ff1a8.jpg` |
| `steak-pommes-terre` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/d9a00e2d-56bc-4e82-bb12-1fe25bcc6b0c.jpg` |
| `viande-riz-herbes` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/8a6b2b30-37cb-43bb-8754-d1cb958f8ea7.jpg` |
| `grillade-frites` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/bfe33954-b543-47a7-ac5a-65948d2a506e.jpg` |
| `assiette-haricots` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/ae86f7aa-47a2-4235-b669-d22e515a6227.jpg` |
| `porc-croustillant` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/4b422c29-e085-400a-ae27-81e30e5e7ecb.jpg` |
| `boeuf-saute` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/0373af77-b71f-43d7-ada8-ec87571be92c.jpg` |
| `boeuf-effiloche` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/93296311-53fd-4513-b651-e5ca30455be6.jpg` |
| `travers-frites` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/64a73b8c-d0e0-4a2e-b011-f41e5711ce91.jpg` |
| `assiette-avocat` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/9901bd5f-ef1c-45cc-a08a-fef875f5c9a8.jpg` |
| `poisson-frit` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/90f00e05-10ad-49a0-9fe4-7ae15d042007.jpg` |
| `assiette-oeuf-avocat` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/41671862-1f58-4e95-9014-c5f8b780e483.jpg` |
| `steak-haricots` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/643cd7b2-529d-41b6-a395-763f918e699c.jpg` |
| `assiette-copieuse` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/eee61cf1-a71c-4b2f-8ca6-b4dc6fa34d68.jpg` |
| `effiloche-riz` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/405a6b40-87a3-454d-84cf-36cfa890fb33.jpg` |
| `assiette-bleue` | TheFork (fiche publique, image listée dans le JSON-LD) | 2026-11-28 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/d2c90961-b2f2-40e7-8dca-e7becd1bb8ef.jpg` |

Les URL TheFork pointent le fichier d'origine de `cdn.thefork.com` (sans transformation). Les URL Google Maps sont des liens publics `lh3.googleusercontent.com` ; le script ajoute `=w2400` (largeur demandée). La page source des photos Google Maps est la fiche Maps du restaurant ; la page source des photos TheFork est la fiche https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303 (images listées dans son JSON-LD, lue le 2026-11-28 à 21:55 UTC).

**TheFork** : la galerie complète (« 150 photos ») ne s'ouvre qu'après un clic qui déclenche une vérification anti-robot (DataDome). Elle n'a **pas** été contournée : seules les images que la page publique charge d'emblée (47 images du JSON-LD de la fiche, dont des photos de clients) ont été récupérées. L'accès à la page elle-même est intermittent depuis la VM (403 puis 200).

**Instagram** : illisible sans connexion (66 publications) : aucune image prise.

### Photos écartées (liste complète)

`tfN` = N-ième image (à partir de 0) du JSON-LD de la fiche TheFork ; `mapsNN` = photo Maps de rang NN dans la liste de la recherche (`recherche-lausanne-ouest/data/photos-maps-liens.md`). Écarts mesurés par `npm run check:images` (largeur minimale, netteté Laplacienne, doublon par empreinte perceptuelle) ou décidés à la main (captures TikTok, personnes identifiables, plats non identifiables).

| Réf. | Raison | URL |
|---|---|---|
| `tf4` | 1050x591, netteté 269 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/9b2d6e11-daf2-4085-9b61-b3184b47fd03.jpg` |
| `tf12` | 1170x658, netteté 430 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/restaurant/cbdc55ba-b687-4997-ad4a-e693c6df0adf/8f882610-bfa7-4d6f-8629-bb9c94f51791.jpg` |
| `tf19` | contenu non vérifiable (rue/façade non identifiable comme CUBA LIBRE) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/5b7fda3f-90a3-43e5-be85-a88f64007021.jpg` |
| `tf21` | doublon thématique (plantains frites déjà couverts) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/7a7bee39-7d3f-4148-ac7a-995c69104042.jpg` |
| `tf25` | convives visibles (vie privée), netteté 918 mais cadrage de table peu lisible | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/5749c8f3-9bdc-4042-b593-21a6e7f7f8f0.jpg` |
| `tf26` | netteté 409 < 500 (floue) et quasi-doublon de tf25 | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/c2418ba7-f36f-43b0-8a6b-ff9172dc20c3.jpg` |
| `tf27` | convives visibles (vie privée), peu lisible | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/ab6af1dd-b6b1-4411-ad42-02bd4135ab40.jpg` |
| `tf30` | 1148x2040, netteté 76 < 500 (très floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/3fa77078-aa87-4a56-8ae6-d76f9c5bca0e.jpg` |
| `tf31` | 1148x2040, netteté 483 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/f3879434-7247-4326-b4cb-8ddfecfe4262.jpg` |
| `tf32` | plat non identifiable | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/d52342d8-0ea5-471c-b8cb-97653fe15cc3.jpg` |
| `tf33` | plat non identifiable | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/b04d8d2d-3aae-4066-ab10-028be69487a2.jpg` |
| `tf35` | doublon thématique (steak, œuf, frites déjà couverts) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/df85305b-29f0-49e8-a5f5-9c7a88402fec.jpg` |
| `tf36` | 2160x2880, netteté 226 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/33146758-12cd-446d-970a-175c92babb0a.jpg` |
| `tf37` | 2160x2880, netteté 256 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/88a9add7-0dd1-435d-8734-7e14e68ceaba.jpg` |
| `tf39` | 4080x3060, netteté 405 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/65c365df-3cdf-481f-acbf-d3c03c43d58b.jpg` |
| `tf40` | 3000x4000, netteté 785 mais photo sombre/contre-jour, plat déjà couvert | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/97e904ca-3493-4a3a-8c91-26ada443c084.jpg` |
| `tf41` | 3000x4000, netteté 326 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/bef2d12d-8aa4-42a7-95e3-bf0c1c9052f1.jpg` |
| `tf42` | 3072x4096, netteté 596 (limite < 700) ; plat déjà couvert | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/5c97e481-333a-4def-8685-87e0adb22765.jpg` |
| `tf43` | 1242x2208, netteté 266 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/71590c1b-353d-4425-ba11-3f7370e8a06a.jpg` |
| `tf46` | 2160x2160, netteté 479 < 500 (floue) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/97351b8e-af99-4bf8-b55f-25108414a24f.jpg` |
| `maps01` | capture TikTok (bandeau d'interface), 720x1280 : sous le seuil de largeur galerie en plus | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RUVl4lDg3tHa9ZB1z9sB3xhm4_7suGfVaewbAGHMThwteL3YxnnH-wiz9QGHKzCiGQg5cCpO4Lj82jtyXZpGB8mZMc-oBENUG_iUn3-_i0bze-oZWo_7VuJZMvmuTgecXRwWEgwg=w2400` |
| `maps07` | capture TikTok avec texte incrusté, 540x960 | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Tvoh9L26EizfCVMGcv9D6zqBOpOoMvg478_wOYl8Fwh2NpuCiU754oF__OXgweEqqUoFsDh6Fg1mXhMv4nvvxlB6mUaJc1oFP4UYHvVIIGVeDvTvJree9CCpIplO-VLCl6f_TI_FSRT_0U=w2400` |
| `maps11` | 720x1280 < 740 px de large (basse résolution) | `https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S4ehJzcwfLQPwcRgKfC55uX2ues0mj4V-qiQ2JGkZKCmwsAuU8bVl6Iu8L4ijNt63JgCq6MaeCYSACq1kkpp9OqzT7E-C_6x0a8ZFeaxUs-rKnUrZ8Oz9lny0hChnyysBxCxeu=w2400` |
| `salle-lustres` | check:images : doublon de salle-tableaux (distance 0 bits, 1950x2600 conservée) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/4c070f6e-4495-445d-9dc3-f98056dac5a4.jpg` |
| `fresque-tables` | check:images : doublon de fresque-voiture (distance 0 bits, 1950x2600 conservée) | `https://cdn.thefork.com/tf-lab/image/upload/customer/cbdc55ba-b687-4997-ad4a-e693c6df0adf/ffc42454-5b43-43da-869d-6f9a71730155.jpg` |

Recadrage : `facade-neon` est recadrée (44 % supérieurs) sur l'enseigne néon, car le bas de la photo source montre trois membres du personnel identifiables.

## 4. Polices, icônes, cartes

- Police : Bricolage Grotesque (Google Fonts, licence SIL OFL), servie en local par le paquet `@fontsource-variable/bricolage-grotesque` (aucun appel à Google à l'exécution).
- Icônes : Lucide (licence ISC) via `lucide-react`, rendues côté serveur. Composants : shadcn/ui (Radix).
- Plan : OpenStreetMap, données © contributeurs OpenStreetMap (ODbL).
- Favicon : dessiné pour ce mockup (anneau et « C » stylisé), aucun logo du restaurant.
