# Vérification « zéro site » : CUBA LIBRE, Place du Tunnel 5, 1005 Lausanne

Date des vérifications : **2026-11-28** (contre-vérification indépendante 21:25-21:45 UTC ; relectures par l'auteur de ce dossier 21:55-22:20 UTC). Lecture seule : aucun contact avec le restaurant (ni appel, ni e-mail, ni formulaire, ni réservation), aucun domaine réservé, aucun compte créé, aucune écriture hors de ce dépôt. Aucun secret ni clé API dans ce document ni dans `verification/` (les trois recherches de départ ont utilisé un outil de recherche tiers dont la clé n'est jamais reproduite ; la contre-vérification n'en a utilisé aucun).

Format et exigences repris de la recherche PR #564 de `shopify-fulfillment-dashboard` (`docs/jarvis/inbox/recherche/2026-11-27_commerces-sans-site-lausanne.md`, lue via `gh api` sur la branche `cursor/commerces-lausanne-sans-site-e6f0`) : critère « confirmé » = 4 conditions, « confirmé » ne veut pas dire 100 %.

## 1. Verdict

**CONFIRMÉ : aucun site web propre trouvé pour CUBA LIBRE (Pl. du Tunnel 5).** Les 4 vérifications sont passées. Aucun indice contraire.

« Confirmé » signifie ici : probabilité très haute, **pas 100 %**. Deux réserves restent ouvertes parce que l'outil, pas un indice, a manqué (détail §5) :

1. **Lien de bio Instagram @cubalibre_lausanne non lu** (mur de connexion). Trente secondes à vérifier à la main.
2. **Titulaire de `cubalibre.ch` / `cuba-libre.ch` non identifié** (RDAP .ch masque le titulaire, whois port 43 inaccessible depuis la VM). Les deux domaines sont vides (aucun site de restaurant) et antérieurs au restaurant (créés en 1998), donc très improbable que ce soit le client, mais non prouvé.

Trois autres points sont à connaître, ils ne contredisent pas le verdict : fiche Maps homonyme « LUNA » à la même adresse (§5.3), siège de la Sàrl au Chemin Louis-Boissonnet 77 (§5.4), page Facebook à l'adresse Boissonnet (§5.5).

## 2. Cible

| Champ | Valeur | Sources concordantes |
|---|---|---|
| Nom | CUBA LIBRE (Maps) / « Cuba Libre Restaurant » (TheFork, local.ch) | Maps, TheFork, local.ch, Instagram (@cubalibre_lausanne) |
| Adresse affichée | Place du Tunnel 5, 1005 Lausanne (Maps : « Pl. du Tunnel 5 ») | Maps, TheFork, local.ch, search.ch, lacarte.menu, Instagram (bio), lausanneatable.ch |
| Téléphone | 021 218 89 75 | Maps, local.ch, Instagram (bio), r3sto |
| Maps | [fiche](https://www.google.com/maps/place/CUBA+LIBRE/@46.5252874,6.63513,17z/data=!3m1!4b1!4m6!3m5!1s0x478c2f531eb4b7ff:0x2ef1c4d335579da4!8m2!3d46.5252874!4d6.63513!16s%2Fg%2F11rgfx41tt) (4,6 ; ~440 avis ; code plus GJGP+43) | |
| Ouvert aujourd'hui (samedi 2026-11-28) | oui : « Ouvert · Ferme à 00:00 » (Maps) ; TheFork « Déjà 4 réservations pour aujourd'hui » ; avis récents (TheFork : 7 sur 30 jours ; lacarte.menu : jusqu'au 06.08.2026) | |

L'adresse **Chemin Louis-Boissonnet 77, 1010 Lausanne** (siège de la Sàrl, page Facebook) n'est **pas** affichée sur le mockup.

## 3. Méthode exacte des 4 vérifications

### Vérification 1, fiche Google Maps (preuve la plus forte)

Critère : le lien `a[data-item-id="authority"]` (site web) est **absent** et le texte « Ajouter un site Web » est **présent**, sur la page rendue.

- Commande reproductible : `node scripts/verify-maps.mjs > verification/maps-2026-11-28.json` (Playwright + Chrome headless, locale `fr-CH`).
- Résultat relevé le **2026-11-28 à 22:19 UTC** (fichier `verification/maps-2026-11-28.json`) : `authorityLinkCount: 0`, `addWebsiteTextPresent: true`, adresse « Pl. du Tunnel 5, 1005 Lausanne », téléphone « 021 218 89 75 », `limitedView: true`. Seul lien externe de la fiche : réservation `thefork.ch/restaurant/cuba-libre-restaurant-r806303` (une plateforme de réservation, pas un site). Verdict du script : « AUCUN SITE sur la fiche Maps ».
- Même résultat à 21:25 UTC lors de la contre-vérification indépendante, et lors des trois recherches de départ (même fiche, même date).
- **Limite** : Maps montre ici un « affichage limité » (non connecté). Le tableau d'horaires complet n'est pas déplié : seul « samedi 12:00–00:00 » est lu (voir `SOURCES.md`).
- Texte brut de la page : `verification/evidence/maps-page-text-2026-11-28.txt`. Les captures d'écran sont dans le dossier interne du projet (elles contiennent des photos de tiers, donc non versionnées).

### Vérification 2, web et annuaires (aucun domaine propre)

Critère : aucun site propre dans au moins 3 annuaires/agrégateurs ni dans les résultats d'un moteur de recherche (nom + adresse).

- **Google (google.ch, Playwright, pas d'API), 2026-11-28**, 13 requêtes, résultats bruts dans `verification/evidence/google-*.json` (extraits) et dans le dossier interne `verification-cuba-libre/web/g-*.json|png` : `"Cuba Libre" Lausanne` ; `"Cuba Libre" "Place du Tunnel 5" Lausanne` ; `"021 218 89 75"` ; `Cuba Libre Lausanne site officiel restaurant Tunnel` ; `"cubalibre.ch" OR "cuba-libre.ch" restaurant Lausanne` ; menu/prix ; Facebook ; Instagram ; linktree ; Luna ; Boissonnet ; Tripadvisor ; annuaires. **Aucun domaine propre** dans aucun résultat. Seuls domaines externes : thefork, instagram, facebook, local.ch, lausanneatable.ch, globaldining.ch, restaurantguru, lacarte.menu, r3sto, trip.com. Les aperçus IA de Google disent « ne semble pas disposer d'un site web dédié » et « aucun site officiel actif sous cubalibre.ch ou cuba-libre.ch » (indices seulement, pas des preuves).
- **Brave** : TheFork, Restaurantguru, lacarte.menu, Facebook. **Bing** : hors sujet (le pays Cuba). **DuckDuckGo** : bloqué (captcha).
- **local.ch** (lu) : « Entreprise non revendiquée », adresse Place du Tunnel 5, aucun site, seulement « Réserver une table » (`verification/evidence/localch.json`).
- **search.ch** (lu) : 3 inscriptions (Boissonnet 77, Tunnel 5, « Cuba Libre Sàrl » Boissonnet), aucune avec lien web ; seuls liens = modules de réservation (`verification/evidence/searchch.json`).
- **TheFork** (menu et fiche lus à la source avec Playwright le 2026-11-28, 21:55 UTC) : aucun champ « site web » ; le JSON-LD de la fiche (`verification/evidence/thefork-jsonld-restaurant.json`) n'a pas de `url` propre. **lacarte.menu** (lu) : pas de site.
- **Non lus à la source** (403 / Cloudflare) : Tripadvisor, Restaurantguru, Cylex. Google signale qu'il n'y a pas de fiche Tripadvisor dédiée. SwissYP : domaine injoignable depuis la VM.

### Vérification 3, DNS (aucun domaine de restaurant résolvable)

Critère : aucune variante évidente du nom ne résout vers un site du restaurant.

- Commande reproductible : `bash scripts/verify-dns.sh > verification/dns-2026-11-28.txt` (`dig @8.8.8.8` A et NS, puis `curl -L` sur tout domaine qui résout). **22 racines × 3 extensions (.ch, .com, .swiss) = 66 domaines** : cubalibre, cuba-libre, cubalibrelausanne, cuba-libre-lausanne, cubalibre-lausanne, barcubalibre, bar-cuba-libre, cubalibrebar, cuba-libre-bar, cubalibrerestaurant, cuba-libre-restaurant, restaurantcubalibre, restaurant-cuba-libre, cubalibrerestolausanne, cubalibre-resto, cafecubalibre, lausannecubalibre, cubalibre1005, cubalibreflon, cubalibretunnel, cubalibre-tunnel, cubalibreresto. En plus, 10 alias « Luna » testés par la contre-vérification (`verification/evidence/dns-variants-contre-verif.txt`).
- Résultat du 2026-11-28 22:18 UTC : **58 domaines libres** (ni A ni NS), 1 timeout du résolveur (`cubalibre.com`, aucune réponse ni à 8.8.8.8 ni à 1.1.1.1 ; la contre-vérification avait constaté « aucun enregistrement »), **7 domaines résolus**, détaillés ci-dessous. Aucun ne porte un site du restaurant.

| Domaine | DNS | HTTP | Lecture |
|---|---|---|---|
| `cubalibre.ch` | A 80.74.147.132, NS dns1/dns2.hite.ch, MX `mail.cubalibre.ch` (SPF) ; RDAP : actif, créé **1998-06-15**, registrar Kreativ Media GmbH, titulaire masqué | http → hite.ch (accueil de l'agence HiTe, Soleure) ; `www` → panneau de connexion Plesk | Hébergement actif **sans contenu** : aucun site restaurant. Réserve 2 |
| `cuba-libre.ch` | A 78.46.40.20, NS nameserver.center ; RDAP : créé **1998-06-15**, registrar Hoststar | http 200 « Hoststar - cuba-libre.ch » (page de parking), https 404 ; Wayback 2021-11-29 : même page parquée | Parqué = pas un site |
| `cuba-libre.com` | A 104.247.81.99, NS parkingcrew.net | 502 | Parqué |
| `barcubalibre.com` | A 217.76.128.34 | 200, page de parking d'un registrar espagnol | Parqué |
| `cubalibrebar.com` | A 13.248.169.48 / 76.223.54.146, NS afternic.com | 200, redirection vers une page de vente | En vente |
| `cuba-libre-bar.com` | A 80.82.223.106 | 200, page de 2011 (« Last-Modified 16 Feb 2011 ») qui redirige vers `puro-kempten.de` | Allemagne, sans rapport |
| `cubalibrerestaurant.com` | A 67.20.76.175, MX Google | 200 « Cuba Libre Restaurant » (HTTP 406 avec curl simple, 200 avec un User-Agent navigateur) | Chaîne américaine homonyme (Philadelphie, Washington, Orlando) : **sans rapport** |

- **RDAP / whois** : `https://rdap.nic.ch/domain/cubalibre.ch` et `.../cuba-libre.ch` (copies : `verification/evidence/rdap-*.json`) ne publient pas le titulaire (seulement le registrar). `whois` port 43 : « Network is unreachable » depuis la VM. Historique relevé par la contre-vérification dans les archives web : `cubalibre.ch` = portail dominicain « DomRep.ch » en 2005, placeholder Plesk en 2008.
- Un site `cubalibre.ch` n'aurait de toute façon pas été « le restaurant » : la Sàrl date de 2022-2023 d'après le registre du commerce (source secondaire, non relue) et le lieu s'appelait Luna avant ; les domaines datent de 1998.

### Vérification 4, Facebook et Instagram

Critère : aucune page sociale n'est présentée comme site officiel (Maps, TheFork, local.ch, search.ch ne le font pas), et ni la page ni le profil n'affichent d'URL de site.

- **Facebook « Restaurant Cuba Libre »** (`https://www.facebook.com/p/Restaurant-Cuba-Libre-100022754602487/`, rendu public non connecté, 2026-11-28) : 649 followers, « Restaurant latino-américain », adresse **Chemin de Boissonnet 77, 1010** (pas le Tunnel), « Retrait au pas de porte », 100 % recommandé (8 avis), dernier post 29 mai 2026. Onglet À propos (`?sk=about`) : coordonnées = adresse seule ; **aucun champ site web ni téléphone** (`verification/evidence/facebook-*.json`). Aucune page Facebook trouvée pour l'adresse du Tunnel.
- **Instagram @cubalibre_lausanne** : mur de connexion. Embed public lu : « CUBA LIBRE, 6 051 followers, 66 publications » (`verification/evidence/instagram-embed.json`). Bio (extrait Google, 3 requêtes) : « Place du Tunnel 5, 1005 Lausanne, Restaurant & Bar », 021 218 89 75, « Concept Latino », « Ouvert du MERCREDI AU DIMANCHE… » : adresse, téléphone, pas d'URL visible. **Lien de bio non lu** (API i.instagram.com 404 ; visionneuses tierces dumpor/picuki/imginn bloquées ; User-Agent robot : page de connexion). Aucune page Linktree/Beacons/bio.link trouvée. Réserve 1.

## 4. Candidats écartés (résumé des trois recherches de départ)

Toutes datées du 2026-11-28, mêmes critères (4 vérifications), outils : Chrome headless pour Maps, outil de recherche tiers pour Google, `dig`/`curl` pour le DNS. Données brutes dans le dossier interne du projet (`recherche-lausanne-ouest*`, `recherche-lausanne-nord-est*`, `recherche-agglomeration*`).

| Recherche | Volumes | Résultat | Raisons d'écart principales |
|---|---|---|---|
| **Centre + ouest** (Flon, Cité, Ouchy, Sous-Gare, Gare, Prilly, Renens, Crissier, Malley, Chavannes, Ecublens, St-Sulpice) | 2 125 fiches Maps uniques ; statut « site web » établi pour ~1 900 ; **424 sans lien site**, dont 247 dans la zone et **158** restaurants/pizzerias/snacks ; ~110 contrôlées sur le web, ~95 en DNS | **3 confirmés** (CUBA LIBRE, SONG, ZAP Corner), 9 incertains, ~30 écartés | Un site existait malgré « Ajouter un site Web » sur Maps : ex. Terrasse de Montchoisi, MGM Café, Café de Béthusy (`cafe-de-bethusy.ch`), Saveurs de Beyrouth, Chez Xu (deux domaines), Pizza Gold, Street Food Beyrouth, Château d'Ouchy. Incertains : Le Pré-Fleuri (`restaurantgeorgien.ch` cité, domaine mort), Henan (`business.site` mort), Via Valentino (`viavalentino.ch` cité), Chez Yin (microsite de menu) |
| **Nord / est / lac** (Sauvabelin, Chailly, Vennes, Epalinges, Le Mont, Pully, Paudex, Lutry, Béthusy, Ouchy…) | 665 fiches ; 520 avec site propre, 39 avec un lien social/annuaire/livraison, **106 sans lien** ; 67 rouvertes en direct | **9 passent les 4 vérifications** mais aucun avec carte à prix lue à la source (plateformes bloquées) ; le meilleur était Le Pré-Fleuri, déclassé ensuite (voir ci-dessus) | Site trouvé pendant la vérification (Votra Restaurant, Rialto, Yummy, Beijing Palace, Vira Snack…), fermés définitivement, chaînes, moins de ~15 photos Maps, hors catégorie |
| **Agglomération élargie** (~15 km + Vaud : Morges, Nyon, Vevey, Cully, Gland, Rolle…) | 1 092 fiches uniques (1 001 restauration) ; 875 avec site, **126 sans lien** ; 81 contrôlées en direct (81/81 « Ajouter un site Web ») | **1 seul** candidat complet (NemNem Cully), avec réserve forte ; aucun autre avec menu à prix lisible | Cartes uniquement sur Facebook/Instagram (illisibles), miroirs de données qui citent un ancien site (Le Pacha Echallens, Café-Pizzeria de la Gare Châtillens, Cap Breton Rolle) |

Constat transversal (déjà noté dans la PR #564) : les annuaires et miroirs qui recopient Google sont périmés, et les requêtes par nom ratent des sites. **Aucun candidat n'est retenu sur la seule foi de Maps.**

Choix de CUBA LIBRE parmi les trois confirmés de la recherche ouest : seul avec une **carte complète à prix lisible à la source** (TheFork, 89 lignes) et des photos suffisantes, sans réseau social caché derrière un lien de bio autre qu'Instagram.

**Candidat de rechange** (si la réserve 1 ou 2 devait échouer) : SONG, Rue du Petit-Chêne 22, 1003 Lausanne (guidegastronomique.ch : « Site Internet : aucun » ; réserve : page de commande `song.fasteat.ch` de la plateforme FastEat).

**Cible précédente écartée** : Café de l'Évêché (PR #14, `mockups/cafe-de-leveche`) : invalide, le restaurant a un site officiel (`leveche.ch`). Aucun contenu de cette cible n'est réutilisé ici (la structure technique seule l'est).

## 5. Limites et réserves

1. **Lien de bio Instagram non lu.** Indices indirects seulement (extrait Google de la bio : adresse + téléphone, pas d'URL). À lever à la main (§6, étape 2).
2. **Titulaire de `cubalibre.ch` non identifié.** `cubalibre.ch` n'est pas un simple parking : compte d'hébergement actif chez l'agence HiTe (Soleure), avec MX et SPF (`mail.cubalibre.ch`), mais **aucun contenu** (http → accueil de hite.ch, `www` → connexion Plesk). Créé en 1998 : très improbable que ce soit le restaurant, **non prouvé**. Whois impossible depuis la VM, RDAP sans titulaire.
3. **Fiche Maps homonyme « LUNA » à la même adresse** : « CUBA LIBRE » (4,6 ; 440 avis) et « LUNA » (4,7 ; 43 avis, « Brésilienne ») coexistent à Pl. du Tunnel 5 avec le même téléphone 021 218 89 75. Le lieu s'appelait Luna avant (Instagram @luna_lausanne, local.ch, r3sto, Uber Eats). L'alias `luna-restaurant.ch` renvoie vers just-eat.ch (plateforme, pas un site). Aucun site Luna non plus.
4. **Siège de la Sàrl au Chemin Louis-Boissonnet 77, 1010 Lausanne** (search.ch ; l'identifiant d'entreprise et le gérant sont cités par l'aperçu IA de Google d'après Moneyhouse : **source secondaire, non relue**, donc non reproduits ici). Les deux adresses semblent la même marque (Instagram : posts Boissonnet en 2023, Tunnel depuis 2024). À clarifier : laquelle est le client, et si Boissonnet est toujours actif. Aucune des deux n'a de site.
5. **Facebook à l'adresse Boissonnet**, pas au Tunnel (voir vérification 4). Horaires et site de l'adresse Boissonnet : non vérifiés.
6. **Maps en affichage limité** : tableau d'horaires complet non lu (seul « samedi 12:00–00:00 » confirmé sur Maps).
7. **Annuaires non lus à la source** : Tripadvisor, Restaurantguru, Cylex (Cloudflare/403) ; SwissYP injoignable ; Bing et DuckDuckGo inutilisables. Remplacés par Google (Playwright), Brave, local.ch, search.ch, TheFork, lacarte.menu.
8. **Aperçus IA de Google** : utilisés uniquement comme indices, jamais comme preuve.
9. **Volatilité** : Maps, TheFork et Instagram changent vite. Tout est daté du 2026-11-28 ; à relire avant tout usage commercial.
10. **Homonymes à ne pas confondre** : `cubalibrerestaurant.com` (chaîne américaine), `cuba-libre-bar.com` (Allemagne), Cuba Libre Restaurant à l'étranger.

## 6. Revérifier soi-même en 5 minutes

Aucun contact avec le restaurant n'est nécessaire.

1. **Maps (30 s).** Ouvrir la [fiche Maps](https://www.google.com/maps/place/CUBA+LIBRE/@46.5252874,6.63513,17z/data=!3m1!4b1!4m6!3m5!1s0x478c2f531eb4b7ff:0x2ef1c4d335579da4!8m2!3d46.5252874!4d6.63513!16s%2Fg%2F11rgfx41tt). Attendu : ligne « Site Web » **absente** parmi adresse/téléphone/horaires, et « Ajouter un site Web » proposé. Seul lien : réservation TheFork. Connecté à Google, on voit aussi le tableau d'horaires complet : le comparer à celui du site (`src/data/site.ts`).
2. **Instagram, réserve 1 (30 s).** Ouvrir https://www.instagram.com/cubalibre_lausanne/ dans un navigateur **connecté** et lire le lien sous la bio. Attendu : aucun lien, ou un lien Linktree/TheFork. Un domaine propre = verdict à revoir.
3. **Recherche Google (1 min).** `"Cuba Libre" "Place du Tunnel 5" Lausanne` puis `"021 218 89 75"` puis `Cuba Libre Lausanne site officiel`. Attendu : TheFork, Instagram, Facebook, local.ch, annuaires ; aucun domaine propre.
4. **DNS (1 min, terminal).**

   ```bash
   dig +short @8.8.8.8 A cubalibre.ch cuba-libre.ch cubalibrelausanne.ch cuba-libre-lausanne.ch
   curl -sIL http://cubalibre.ch | grep -i -E "^(HTTP|location)"      # attendu : redirection vers hite.ch
   curl -sL http://cuba-libre.ch | grep -i "<title>"                    # attendu : « Hoststar - cuba-libre.ch » (parking)
   bash mockups/cuba-libre/scripts/verify-dns.sh                        # les 66 variantes d'un coup (~30 s)
   node mockups/cuba-libre/scripts/verify-maps.mjs                      # la vérification Maps, scriptée
   ```
5. **Titulaire de cubalibre.ch, réserve 2 (1 min).** Ouvrir https://www.nic.ch/whois/ et interroger `cubalibre.ch` (le titulaire peut y être masqué : dans ce cas la réserve reste ouverte). Alternative : `curl -s https://rdap.nic.ch/domain/cubalibre.ch | grep -i -E "registrar|status|registration"`.
6. **Facebook (30 s).** Ouvrir la page [Restaurant Cuba Libre](https://www.facebook.com/p/Restaurant-Cuba-Libre-100022754602487/) → À propos : aucun champ site web ; adresse Boissonnet 77 (réserve 5).
7. **TheFork (30 s).** Ouvrir la [fiche](https://www.thefork.ch/restaurant/cuba-libre-restaurant-r806303) : pas de champ « site web » ; le bouton « Réserver » est TheFork. (Le site bloque parfois les robots : un navigateur normal passe.)

Si une de ces étapes contredit ce document : le verdict passe à INCERTAIN, ne pas poursuivre le mockup, et utiliser le candidat de rechange.

## 7. Fichiers de preuve

Dans le dépôt (texte seul, aucune photo de tiers) :

- `verification/maps-2026-11-28.json` (sortie de `scripts/verify-maps.mjs`)
- `verification/dns-2026-11-28.txt` (sortie de `scripts/verify-dns.sh`)
- `verification/evidence/` : `localch.json`, `searchch.json`, `facebook-page.json`, `facebook-about.json`, `instagram-embed.json`, `google-site-officiel.json`, `google-domaines.json`, `google-nom-adresse.json`, `rdap-cubalibre.ch.json`, `rdap-cuba-libre.ch.json`, `dns-variants-contre-verif.txt`, `dns-curl-contre-verif.txt`, `maps-page-text-2026-11-28.txt`, `thefork-menu-2026-11-28.txt` (+ `.meta.json`), `thefork-jsonld-restaurant.json`.

Hors dépôt (dossier interne du projet, contient des captures avec photos de tiers) : `verification-cuba-libre.md` et son dossier annexe `verification-cuba-libre/` (captures Maps, sorties Google, DNS, RDAP, 12 photos de test), `recherche-lausanne-ouest.md`, `recherche-lausanne-nord-est.md`, `recherche-agglomeration.md`.
