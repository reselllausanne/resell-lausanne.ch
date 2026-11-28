# Candidats : restaurants de Lausanne / Vaud sans site en ligne

Recherche faite le 2026-11-28. Méthode :

1. SerpApi `google_maps` (clé `SERPAPI_KEY` présente dans l'env) : 33 requêtes de liste : 1 hors cible (résultats du Michigan, sans coordonnées), 4 pages « restaurant » centrées sur Lausanne, 12 requêtes par cuisine (8) ou commune (4 : Pully, Renens/Prilly, Morges, Lutry/Cully), 16 pages « restaurant » sur 8 centres de Lausanne (2 pages chacun). Plus 3 appels de détail sur le Pré-Fleuri (fiche, avis, photos). 261 établissements uniques récupérés (`research/serpapi-maps-scan-lausanne.json`).
2. Filtre 1 : champ `website` absent sur Google Maps (22 établissements) ou site = réseau social seul (Instagram / Facebook / Linktree).
3. Filtre 2 (preuve d'absence) : recherche web `nom + ville + adresse`, test DNS/HTTP de domaines probables (`.ch`, `.com`, avec/sans tirets), lecture des annuaires (local.ch, TripAdvisor, Restaurant Guru, TheFork, presse).
4. Filtre 3 : avis, photos et carte publics.

Tous les NXDOMAIN de ce fichier ont été re-testés le 2026-11-28 par DoH Cloudflare (statut 3 = NXDOMAIN ; `pre-fleuri.com` = SERVFAIL, non concluant ; `prefleuri.com`, autre graphie, est un domaine à vendre sans lien avec le restaurant).

Limite : « aucun site » ne peut jamais être prouvé à 100 % (un site non indexé peut exister). Les preuves ci-dessous sont des faisceaux d'indices. À re-vérifier par le contrôleur indépendant avant tout contact.

## Tableau des 10 candidats retenus

| # | Restaurant | Lieu | Google Maps | Preuves d'absence de site | Avis / photos / carte publics | Verdict |
|---|---|---|---|---|---|---|
| 1 | **Le Pré-Fleuri** (restaurant géorgien) | Av. d’Ouchy 22, 1006 Lausanne | 4,6 / 725 avis ; `website` absent | **Aucun site en ligne au 2026-11-28.** Maps : aucun site. Annuaires : Facebook (`facebook.com/194817821153110`) et Instagram `@restaurantgeorgien`. **Mais** OSM, Zefix (via n4p), Ligoo, eventswiss, mapcarta et sluurpy listent `restaurantgeorgien.ch` comme site officiel. Ce domaine est enregistré (RDAP nic.ch : 2018-11-29, actif, NS openprovider), sans enregistrement A (NODATA ; `www` = NXDOMAIN), HTTP injoignable. Ancien site Wix archivé par Wayback Machine (snapshots 200 du 2021-10 au 2022-03, 404 le 2022-03-30, puis pages de parking). Note Gourmande le décrit comme « en construction ». `pre-fleuri.ch` = EMS, `prefleuri.ch` = école, `prefleuri.com` = domaine à vendre (sans lien). | Google 4,6 (725), TripAdvisor ~3,9-4,0 (114), Facebook 4,8 (35), Foursquare 8,2/10. Carte avec prix sur agrégateurs (speisekarte.menu). Photos Restaurant Guru / Google (droits tiers). Presse : GaultMillau (2019), Global Dining (2024). | **CHOISI** : meilleur dossier (volume d'avis, identité visuelle/culinaire forte, histoire familiale documentée par la presse, carte publique). Attention au pitch : c'est une **refonte d'un site disparu**, pas un restaurant qui n'a « jamais eu de site ». |
| 2 | Chez Yin | Rue de Lausanne 61, 1020 Renens | 4,9 / 258 ; `website` absent | Blog Guérilla Gourmande (2026-07-29) : champ site « Ah, ah, tu t'es cru où ? ». DNS `chezyin.ch`, `chez-yin.ch` : NXDOMAIN (DoH Cloudflare, re-testé le 2026-11-28). Seule présence : page menu SaaS `chez-yin.menuplacehq.com`. | Avis Google + Restaurant Guru (27 photos) + article presse. Menu via MenuPlace. | Bon 2e choix. Écarté : cuisine « cantine chinoise » plus difficile à mettre en scène, présence menu SaaS partielle. |
| 3 | Restaurant Henan 河南人家 | Av. du Censuy 18, 1020 Renens | 4,6 / 620 ; `website` absent | Ancien `restaurant-henan.business.site` = HTTP 404 (site Google Business fermé). DNS `henan.ch`, `restaurant-henan.ch` : NXDOMAIN (DoH, re-testé). | Avis nombreux, menu sur agrégateurs. | Écarté : ancien mini-site existait (frontière). |
| 4 | Saigon686 | Rue Beau-Séjour 27, 1003 Lausanne | 4,8 / 83 ; site = Instagram | Maps = Instagram uniquement. `saigon686.ch` = page « en construction » Infomaniak (parking). Facebook `saigon686lausanne`. | Menu Uber Eats, article Quand est-ce qu'on mange ? (2022). Peu de photos libres. | Écarté : domaine réservé, avis moins nombreux. |
| 5 | Le Bistrot de Fernand, Parvex | Av. de Lavaux 63, 1009 Pully | 4,5 / 156 ; `website` absent | Fiche local.ch « non revendiquée », DNS `bistrotdefernand.ch` & variantes NXDOMAIN. Gastro Lavaux-Oron affiche « Voir le site web » (cible non vérifiable). | Avis Google/Restaurant Guru (41 photos), TripAdvisor 4,7 (6). Pas de carte publique (assiettes du jour). | Écarté : pas de menu public. |
| 6 | Parfums du Pérou | Chem. des Croix-Rouges 8, 1007 Lausanne | 5,0 / 109 ; `website` absent | Entreprise individuelle inscrite au RC 2026-07-01 (take-away), aucun site trouvé. | Menu partiel sur Just Eat. | Écarté : take-away récent, pas de salle. |
| 7 | Pizzeria Partenope | Chem. des Clochetons 20, 1004 Lausanne | 5,0 / 37 ; `website` absent | `partenope.ch` = autre établissement (Genève/Puplinge). Autres domaines NXDOMAIN. | Just Eat, Uber Eats. | Écarté : peu d'avis. |
| 8 | Gustoso | Chem. des Côtes 3, 1020 Renens | 5,0 / 55 ; `website` absent | `gustoso.ch` = importeur alimentaire sans lien. | Uber Eats seulement. | Écarté : menu/photos insuffisants. |
| 9 | Le Monde Pizza | Pl. de la Gare 2, 1020 Renens | 4,9 / 22 ; `website` absent | Aucun domaine trouvé. | Just Eat seulement. | Écarté : peu d'avis. |
| 10 | Bar - Restaurant 44 | Rue de Genève 91, 1004 Lausanne | 4,3 / 65 ; site = Instagram | Maps = Instagram `bar_le_44` + Facebook ; `le44.ch` = coach sportif (sans lien). | Pas de carte publique. | Écarté : bar/brasserie, peu de contenu. |

## Faux positifs écartés (« sans site » sur Maps mais site réel trouvé)

| Restaurant | Site réel | Remarque |
|---|---|---|
| Brasserie de Béthusy (Av. de Béthusy 27) | `cafe-de-bethusy.ch` (nouveaux propriétaires 2023, renommé Café de Béthusy) | La fiche Maps est obsolète. |
| Le Boisy (Chem. du Boisy 41) | `restaurant-creole-espagnol.ch` | Site cité par la Ville de Lausanne. |
| La Terrasse de Montchoisi (Av. de Montchoisi 26) | `terrasse-montchoisi.ch` | Site complet (carte, horaires). |

Autres fiches « sans site » vues dans le scan mais non creusées (cafés/bars ou peu d'avis) : Café Contemplation, Café Jardin, CUBA LIBRE, Da Roberto Pully, MOMO HOUSE, Régate Bistro Bar, ADNA, Le P'tit Bouchon Cuénoud, Restaurant Bellerive, Sambouça, Thierry Restaurant. Autres « réseau social seul » : Café Mogador (Facebook), Restaurant aux Reflets des Isles (Linktree), Ajò Café, BOLD Coffee Club, CAD (Instagram).

## Choix

**Le Pré-Fleuri**, Avenue d'Ouchy 22, 1006 Lausanne : « Premier restaurant géorgien de Suisse » (affirmation attribuée par bars10.com à un post Instagram du restaurant, non consulté directement ; 24heures, 8 mars 2019, écrit aussi que Tereza Haveri a ouvert le premier restaurant géorgien de Suisse), cuisine photogénique (khachapuri, khinkali), histoire de famille documentée (GaultMillau), 725 avis Google à 4,6, carte publique avec prix, aucun site en ligne aujourd'hui (ancien site Wix `restaurantgeorgien.ch` disparu en 2022, domaine toujours enregistré).
