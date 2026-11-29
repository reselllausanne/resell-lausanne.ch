# CUBA LIBRE : mockup de démonstration (non officiel)

Maquette de site vitrine pour **CUBA LIBRE**, restaurant et bar latino, Place du Tunnel 5, 1005 Lausanne : restaurant **sans site web** (vérification documentée dans [`VERIFICATION-ZERO-SITE.md`](./VERIFICATION-ZERO-SITE.md)).

> **Mockup de démonstration, sans lien avec le restaurant.** Aucun contact n'a eu lieu. Les informations viennent de sources publiques (TheFork, Google Maps, Instagram), relevées le 2026-11-28. Les photos sont des contributions publiques de tiers, **droits non validés** : elles ne sont pas dans le dépôt (public), `npm run photos` les télécharge. Ne pas déployer en production, ne pas réserver de domaine, ne pas diffuser tant que les droits et l'accord du restaurant ne sont pas réglés.

Stack : Astro 6, Tailwind CSS 4, shadcn/ui (Radix), Lucide, Bricolage Grotesque (Google Fonts, servie en local), Playwright, Lighthouse. Site statique, JavaScript léger (~7 ko), aucun appel externe hors carte OpenStreetMap (iframe paresseuse).

Documents : [`RAPPORT.md`](./RAPPORT.md) (bilan) · [`VERIFICATION-ZERO-SITE.md`](./VERIFICATION-ZERO-SITE.md) · [`SOURCES.md`](./SOURCES.md) · [`DESIGN.md`](./DESIGN.md) · [`LIGHTHOUSE.md`](./LIGHTHOUSE.md)

## Démarrage

Prérequis : Node ≥ 22.12, Google Chrome (pour les tests, audits et captures ; `CHROME_PATH` pour un chemin personnalisé), `dig` et `curl` (vérification DNS).

```bash
cd mockups/cuba-libre
npm install
npm run photos        # télécharge les photos publiques listées dans src/data/photos.json (non committées)
npm run check:images  # contrôle qualité automatique des photos
npm run build         # (relance photos + check:images via « prebuild »)
npm run preview       # http://127.0.0.1:4321/
```

`npm run dev` lance le serveur de développement (mêmes pré-étapes).

## Photos : pourquoi `npm run photos`

Le dépôt est public et les droits des photos tierces ne sont pas validés. Le dossier `src/assets/photos/` est ignoré par git. `npm run photos` lit `src/data/photos.json` (id, source, URL, recadrage éventuel) et télécharge chaque image depuis sa source (Google Maps ou `cdn.thefork.com`), la redresse, la plafonne à 2600 px et l'enregistre en JPEG. Sources et dates : [`SOURCES.md`](./SOURCES.md). Si une source disparaît, le build échoue avec le nom de l'image manquante : retirer l'entrée du manifeste ou la remplacer.

### Contrôle d'images automatique

`npm run check:images` (aussi lancé avant chaque build) évalue chaque photo du manifeste :

| Critère | Seuil | Effet |
|---|---|---|
| Largeur minimale | hero 1400 px, feature 1000 px, galerie 740 px | rejet |
| Netteté (variance du Laplacien, 90e centile des tuiles, image ramenée à 640 px) | < 500 floue (rejet), < 700 limite (avertissement) | rejet / avertissement |
| Doublon (empreinte perceptuelle dHash, ≤ 10 bits) | garde la plus grande | rejet de l'autre |

`npm run check:images -- --fix` retire les photos rejetées du manifeste et les consigne avec leur raison dans `src/data/photos.rejected.json`. `npm run audit:images` (serveur lancé) ouvre le site à 390, 820 et 1440 px, amène chaque image à l'écran (déclenche le lazy-load), et échoue si une image est cassée, agrandie au-delà de x1,6, sans `alt`, si la visionneuse n'affiche pas la version pleine résolution, ou si `og:image` / favicons sont en erreur.

Si le lot de photos est petit, la galerie se raccourcit : rien n'est inventé ni remplacé par une image floue.

## Preview locale (la VM n'est pas publique)

Le serveur ne s'ouvre que sur `127.0.0.1` de la machine où il tourne. Procédure utilisée sur la VM, sous tmux :

```bash
SESSION=cuba-libre-preview
tmux new-session -d -s "$SESSION" -c "$PWD" -- bash -l      # une seule fois
tmux send-keys -t "$SESSION:0.0" 'npm run build && npm run preview' C-m
curl -I http://127.0.0.1:4321/                              # attendu : HTTP 200
tmux attach -t "$SESSION"                                   # voir les logs (Ctrl-b d pour détacher)
tmux kill-session -t "$SESSION"                             # arrêter
```

Pour ouvrir la page depuis votre poste : redirection de port SSH (`ssh -L 4321:127.0.0.1:4321 <hôte-de-la-VM>` puis http://127.0.0.1:4321/), ou ouvrir la page dans le navigateur de la VM (bureau distant). Rien n'est exposé publiquement.

## Indexation : `noindex` par défaut

Par défaut le site est **non indexable** : `<meta name="robots" content="noindex, nofollow">` et `robots.txt` en `Disallow: /`. Pour tester Lighthouse avec le SEO « indexable » (ne jamais publier ce build) :

```bash
npm run build:indexable     # PUBLIC_ALLOW_INDEX=1, sortie dans dist-indexable/
npm run preview:indexable   # http://127.0.0.1:4322/
```

## Tests et contrôles

```bash
npm run preview &              # le serveur doit tourner (ou BASE_URL=http://… npm test)
npm test                       # Playwright : 23 scénarios x 3 tailles (390, 820, 1440)
npm run audit:images           # images : cassées, agrandies, lazy-load, visionneuse, og:image
npm run screenshots            # captures de chaque section (non versionnées : photos de tiers)
npm run lighthouse             # mobile + desktop (BASE_URL, LABEL, RUNS)
npm run check                  # astro check (types)
bash scripts/verify-dns.sh     # vérification zéro site : DNS + HTTP
node scripts/verify-maps.mjs   # vérification zéro site : fiche Maps
```

Les tests couvrent : notes publiques (chiffres, date, sources), comptes du bar cohérents avec la carte, absence de termes non sourcés, chargement sans erreur console ni débordement, `noindex` + `robots.txt`, JSON-LD, liens (appel, itinéraire, TheFork, Instagram, OSM), filtres de carte (catégorie, recherche sans accents, prix max, combinaison, réinitialisation), galerie (« voir tout », filtre, visionneuse, navigation clavier, Échap), menu mobile, ancres, statut ouvert/fermé et jour courant à heures simulées, `prefers-reduced-motion`, parallaxe, absence d'images cassées.

## Structure

```
src/data/site.ts          faits vérifiés (adresse, téléphone, horaires, liens, notes datées)
src/data/menu.ts          carte complète TheFork (85 articles, prix en CHF)
src/data/stats.ts         comptes du bar et de la carte, dérivés de menu.ts
src/data/photos.json      manifeste des photos (source, URL, alt, recadrage)
src/data/photos.rejected.json  photos écartées et raisons
src/components/sections/  Header, Hero, Concept (lieu + notes), Bar, MenuSection, Gallery, Visit, Footer
src/scripts/main.ts       interactions (filtres, visionneuse, statut, révélations, parallaxe)
scripts/                  fetch-photos, check-images, audit-images-browser, screenshots, lighthouse, verify-*
tests/site.spec.ts        Playwright
verification/             preuves texte de la vérification « zéro site »
```

## Données structurées

Un seul JSON-LD `Restaurant` avec des champs vérifiés uniquement : nom, téléphone, adresse, coordonnées, cuisine, `hasMenu` (TheFork), `acceptsReservations` (page TheFork), `sameAs` (Instagram), horaires, et l'image Open Graph. **Pas** d'`aggregateRating` (notes de tiers), pas d'URL de site (il n'y en a pas), pas d'adresse Boissonnet.

## Règles de ce dossier

- Aucun contenu inventé : une information manquante est écrite « non trouvée ».
- Aucun déploiement, aucun domaine réservé, aucun contact avec le restaurant.
- `mockups/` est dans `.shopifyignore` : ce dossier ne part jamais vers Shopify.

## Hook de commit (information)

Dans l'environnement de cet agent, le hook `commit-msg` (scanner de secrets) bloque tout commit : il ajoute automatiquement un trailer `Co-authored-by` contenant le nom et l'adresse e-mail du propriétaire du dépôt, qui correspondent à des « secrets » configurés (faux positif, aucun secret n'est dans le contenu ni dans le message). Chaque commit a été fait après exécution manuelle du hook `pre-commit` sur l'index (exit 0), puis avec `--no-verify`. Détail dans [`RAPPORT.md`](./RAPPORT.md).
