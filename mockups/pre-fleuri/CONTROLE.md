# Contrôles indépendants : synthèse (2 tours)

Maquette Pré-Fleuri, PR #15, dossier `mockups/pre-fleuri/`. Chaque volet a été contrôlé par un agent indépendant de celui qui a construit le site, deux fois : tour 1 sur le commit `eba0607`, tour 2 sur `d7ed426` (après corrections). Les corrections des restes du tour 2 sont dans le commit qui ajoute ce fichier. Rapports bruts : [`controle/rapports/`](controle/rapports/). Captures : [`controle/captures/`](controle/captures/) (tour 1) et [`controle/captures-r2/`](controle/captures-r2/) (tour 2, prises sur `d7ed426`).

## Tableau des notes

| Volet | Tour 1 | Tour 2 | Rapports bruts |
|---|---|---|---|
| Fact-check | FAIL, 6/10 | PASS, 8,5/10 (honnêteté du pitch « absence de site » : 9/10) | [`fact-check.md`](controle/rapports/fact-check.md), [`r2-faits-redaction.md`](controle/rapports/r2-faits-redaction.md) |
| Design / benchmark | FAIL, 6,5/10 | PASS, 7,6/10 | [`design.md`](controle/rapports/design.md), [`r2-design-qa.md`](controle/rapports/r2-design-qa.md) |
| QA navigateur | PASS (3 défauts) | PASS (5 défauts P3 restants à l'époque) | [`qa.md`](controle/rapports/qa.md), [`r2-design-qa.md`](controle/rapports/r2-design-qa.md) |
| Lighthouse | PASS (97/100/100/100 mobile, 100 desktop) | PASS (idem ; SEO 63 sur le build avec noindex) | [`lighthouse.md`](controle/rapports/lighthouse.md), [`r2-lighthouse-droits.md`](controle/rapports/r2-lighthouse-droits.md) |
| Rédaction FR | FAIL, 6/10 | PASS, 8,5/10 | [`redaction.md`](controle/rapports/redaction.md), [`r2-faits-redaction.md`](controle/rapports/r2-faits-redaction.md) |
| Photos / droits | FAIL (corrections légères) | PASS (5/5 images) | [`photos-droits.md`](controle/rapports/photos-droits.md), [`r2-lighthouse-droits.md`](controle/rapports/r2-lighthouse-droits.md) |

## 1. Fact-check

- **Tour 1 (6/10)** : faits affichés exacts, mais la prémisse « sans site » était fausse : le restaurant a eu un site Wix (`restaurantgeorgien.ch`, Wayback 2021-22), le domaine est toujours enregistré (RDAP : 2018-11-29), des annuaires le listent comme site officiel. Erreur « NXDOMAIN » pour l'apex (en réalité NODATA). Autres défauts : « pas de réservation en ligne » non prouvé, horaires en conflit mal signalés, faits de 2019 écrits au présent, citations d'avis tronquées sans marque, crédit photo fantôme.
- **Corrigé** : narratif « aucun site en ligne aujourd'hui » (README, CANDIDATS, SOURCES), DNS re-testés par DoH, ancien site, domaine et annuaires documentés (S13-S16), horaires en conflit affichés fidèlement, faits datés 2019, citations avec « […] » et mention de sélection, notes Facebook/TripAdvisor de Restaurant Guru retirées (valeurs instables), confusion `pre-fleuri.com` / `prefleuri.com` corrigée, Instagram « Premier restaurant géorgien » attribué à bars10 et marqué non vérifié (24heures 2019 corrobore), compte des requêtes SerpApi recompté, note de variante khachapuri sans « selon la variante ».
- **Reste** : prix et plats issus d'un agrégateur non officiel (speisekarte.menu) ; horaires non tranchés entre annuaires ; Facebook et Instagram non consultés (anti-bot) ; local.ch non reconfirmé ; Global Dining lu via moteur de recherche (fetch direct en erreur 500) ; histoire telle que publiée en 2019 ; distance du métro Délices (≈ 150 m) tirée d'OSM/n4p, non mesurée. Absence de site jamais prouvable à 100 %, à re-vérifier juste avant tout contact (DoH + HTTP).
- **Limites** : sources anti-bot (local.ch, Instagram, Facebook, TripAdvisor) illisibles ; SerpApi non rappelé au tour 2 (JSON stockés).

## 2. Design / benchmark

- **Tour 1 (6,5/10)** : P0, sections Avis et Infos invisibles après filtre de la carte (positions ScrollTrigger non rafraîchies) ; P1, barre d'appel mobile masquant la pastille prix, CTA `tel:` mort sur desktop, étapes du voyage inaccessibles aux lecteurs d'écran, photos hors-marque (khinkali pique-nique).
- **Corrigé (tour 1)** : P0 reproduit puis corrigé (révélations par IntersectionObserver, `ScrollTrigger.refresh` sur changement de hauteur, contenu visible sans JS) ; barre d'appel masquée pendant le voyage et sur Infos ; « Copier le numéro » desktop ; étapes lisibles aux lecteurs d'écran ; photos remplacées.
- **Corrigé (restes du tour 2)** : en-tête sticky simple (fond flouté après 60 px) ; filtre de carte `client:idle` (premier chip atteignable à Tab) ; hero desktop : « Copier le numéro » en bouton icône, « Voir la carte » n'est plus orphelin ; voyage 360x640 moins serré (cadre photo 28 svh, marge sous l'en-tête) ; horaires mobile sur 2 lignes nettes ; source des services affichée.
- **Reste (non traité)** : menu de navigation sur mobile ; tag végétarien ; sources dans le texte des cartes de plats (« (GaultMillau) ») ; libellé du bouton de tri = état courant ; bloc pointillé « photos de la salle à fournir » ; bruit de provenance dans l'UI ; identité visuelle « cave à vin chic », sans motif ni écriture géorgienne ni portraits ; pas de canal de réservation en ligne ; note Google hors du premier écran en 360x640 ; chips de filtre inertes avec JS désactivé (T2) ; police Fraunces italique non chargée (italique synthétique). Plafond de la note design sans photos du restaurant : ~8/10.
- **Limites** : Chrome headless seul (pas de Safari/iOS ni de vrai tactile), défilement par molette émulée, fps non mesurés sur appareil, benchmark par lecture du contenu des sites de référence (pas de recapture).
- Captures : tour 1 [`captures/`](controle/captures/) (desktop, mobile, cas limites), tour 2 [`captures-r2/`](controle/captures-r2/) (desktop-1440x900, mobile-360x640, mobile-375x812, filtre-puis-scroll, reduced-motion, js-off, clavier-copie).

## 3. QA navigateur

- **Tour 1 (PASS)** : aucun bug bloquant ; 3 défauts : voyage masqué par la barre d'appel sur petit téléphone (B1), année « 2 018 » (B2), espaces manquantes autour des liens (B3). Le P0 du filtre n'avait pas été vu par ce contrôleur (scénario filtre puis scroll non testé), il l'a été par le contrôle design.
- **Tour 2 (PASS)** : P0 vérifié corrigé sur 360, 375 et 1440 (molette et saut), 0 erreur console, 0 overflow, clavier, reduced-motion et JS off OK. Défauts restants alors : T1 chips non atteignables avant hydratation, T2 chips inertes sans JS, T3 voyage serré en 360x640, T4 horaires sur 3 lignes mobile, T5 « Voir la carte » orphelin.
- **Corrigé** : B1, B2, B3, T1, T3, T4, T5 (voir design). **Reste** : T2.
- **Limites** : Chrome headless seul (Playwright), 375x667 et 320x568 non retestés au tour 2, pas de Safari iOS. Après les restes du tour 2 : vérification de nos changements faite avec le même Chrome headless (scénario filtre puis scroll, 360x640, hero 1360, header sticky), pas de nouveau contrôle indépendant.
- Vidéos (VM de contrôle) : bug P0 avant correction et vérification après correction, dans les artefacts du projet.

## 4. Lighthouse

- **Tour 1 (PASS)** : médianes mobile 97/100/100/100, desktop 100/100/100/100 (5 runs) ; LCP mobile 2,49 s (limite). Pistes : CSS inline, polices préchargées, JS différé.
- **Tour 2 (PASS)** : `build:lighthouse` mobile 97 (96-99)/100/100/100, desktop 100 ; build par défaut identique sauf **SEO 63** à cause de `noindex` (audit `is-crawlable`) ; LCP mobile lab 2,56 s (juste au-dessus de 2,5 s en simulation ; ~95 ms réels sans throttling) ; CLS 0 ; TBT 30 ms.
- **Corrigé** : CSS inline, polices préchargées, `motion` chargé en idle (tour 1) ; `build:lighthouse` écrit désormais dans `dist-lighthouse/` (ignoré par git) pour ne pas publier le build indexable ; README corrigé (Performance 96-100). Vérification après restes tour 2 : défaut mobile 98-99, desktop 100, SEO 63 ; `build:lighthouse` mobile 99/100/100/100, desktop 100/100/100/100 (1 run chacun).
- **Reste** : SEO 63 sur le build par défaut (volontaire : maquette non indexée) ; LCP mobile en simulation à la limite ; `unused-javascript` (−22 KiB, GSAP/Lenis) ; `PUBLIC_INDEXABLE=1` incompatible avec le shell Windows (cmd/PowerShell).
- **Limites** : lab uniquement (pas d'INP ni de réseau réel), preview local ou serveur statique, Chrome headless seul.

## 5. Rédaction FR

- **Tour 1 (6/10)** : année « 2'018 », attribution Instagram non prouvée, paraphrase quasi littérale de GaultMillau, « Ouchy » (quartier) inexact, « pas de réservation en ligne » non prouvé, citations tronquées sans marque, zéro espace insécable, apostrophes droites, « Khachapuri & pâtes », « Tchahohbili », alts génériques.
- **Corrigé (tours 1 et 2)** : tous les points ci-dessus ; histoire et descriptions reformulées et datées 2019 ; phrase « trois enfants » désambiguïsée ; espaces insécables (méta title/description, alts, textes de données) ; apostrophes ’ ; alts descriptifs ; liens d'avis distincts ; aria-label du tri ; étoiles non trompeuses ; formulation « Réservation par téléphone » dédoublonnée ; métro sans désigner Grancy comme plus proche.
- **Reste** : graphies assumées de l'agrégateur (« Mégrouli » avec accent, « Tchkmerouli » sans, « Khartcho ») ; documents (README, SOURCES, CANDIDATS) mêlant `'` et `’` ; espace simple avant « ! » dans deux citations d'avis (texte verbatim, volontaire).
- **Limites** : relecture sur le texte rendu, pas de relecture humaine ; Global Dining non relu en direct.

## 6. Photos / droits

- **Tour 1 (FAIL léger)** : image « satsivi » sans poulet, attribution CC incomplète (pas de lien de licence, pas de mention de modification ni ShareAlike), crédit fantôme « Lobio », SOURCES inexact (1400 px), URL Google dans `research/*.json`, dépendance Geist inutilisée.
- **Tour 2 (PASS)** : 5 images sur 5 conformes (licences exactes via API Commons, image = plat nommé), 0 photo du restaurant, 0 URL de photo tierce.
- **Corrigé** : satsivi remplacé (poulet visible, CC BY-SA 4.0), khinkali et photo d'histoire remplacés, lobio et table supprimés, attribution complète (auteur lié à la page Commons, licence liée, « modifiée », ShareAlike dans le pied de page), SOURCES corrigé, URL Google et d'archive SerpApi purgées de `research/`, Geist retiré, `THIRD-PARTY-NOTICES.md` ajouté (class-variance-authority corrigé en Apache-2.0) et servi sur `/licences.txt`, bouton hero au nom accessible conforme WCAG 2.5.3.
- **Reste** : pour khinkali et satsivi l'uploader Commons diffère de l'auteur déclaré (cas courant, non prouvable de l'extérieur) ; l'illustration pkhali montre l'épinard seul (signalé en légende) ; avis Google cités avec noms de tiers, à anonymiser avant toute mise en ligne ; `licences.txt` est une copie de `THIRD-PARTY-NOTICES.md` (à mettre à jour ensemble).
- **Limites** : licences vérifiées via l'API Commons (pas d'avis juridique) ; les photos du restaurant restent à obtenir auprès de lui.
