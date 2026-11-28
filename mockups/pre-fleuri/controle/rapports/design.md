---
cursor:
  subagentId: "bc-654a991f-5411-5c47-aac5-d662c2917993"
---

# Contrôle design / benchmark — maquette Pré-Fleuri (PR #15)

Repo `reselllausanne/resell-lausanne.ch`, branche `cursor/maquette-restaurant-sans-site-5944` (commit `eba0607`), dossier `mockups/pre-fleuri/`. Code non modifié. Contrôle fait sur build `npm run build` + `npm run preview` (Astro 7.4.13, Node 22), Chromium headless via Playwright (1440x900, 1280x640, 390x844, 360x640, mobile tactile, `prefers-reduced-motion: reduce`), axe-core, lecture du code.

## Verdict : FAIL — 6,5 / 10

Design de base solide (hero, palette, typo, carte filtrable propre, bon respect reduced-motion). Mais **un bug bloquant** : après un filtre de la carte, toute la fin de page (avis, **bloc téléphone/horaires**) reste **invisible**. Corriger P0 + P1 → PASS probable (~7,8/10).

Preuve vidéo : `/cursor/stores/self/artifacts/controle-design-bug-infos-vide-apres-filtre.webm` (scroll hero → voyage → filtre « Khinkali » → section Infos vide, pied de page seul). Captures : `/tmp/shots/bug-infos-blank.png`, `/tmp/shots/bug-bottom.png` (VM éphémère).

## Ce qui marche

- **Hero** : H1 Fraunces ~5,9 rem avec ligne dorée italique, arche photo (clin d'œil architecture caucasienne), CTA `Réserver : 021 616 63 67` dominant + secondaire « Voir la carte », note Google 4,6/5 · 725 avis. Hiérarchie claire, 1 seul `h1`, sections `h2` / cartes `h3` cohérents.
- **Palette** vin / crème / or / sauge : chaude, cohérente avec vin géorgien (saperavi). Contrastes : crème 65 % sur vin 5,6:1, or sur vin 5,1:1, texte muted sur carte 8:1. axe : **0 violation** hors `region` (modérée, voir P3).
- **Typo** Fraunces (titres) + Inter (corps 18 px, tabulaires pour prix/horaires) : lisible, éditorial.
- **Scrollytelling Le voyage** : pin ~3 060 px (4 x 85 % vh), fondu enchaîné, zoom image, compteur 01/04, rail de progression desktop. Testé 1440x900, 1280x640, 390x844, 360x640 : plat toujours entièrement dans le viewport (hors call-bar, voir P1). Sans saccade : mesure wheel 232 frames, médiane 16,7 ms, p95 16,8 ms, max 16,8 ms (headless, à reconfirmer sur vrai mobile).
- **Reduced motion** : correct. Pas de Lenis, pas de pin, étapes empilées, contenu visible (`.reveal` neutralisé), compteurs statiques, `scroll-behavior:auto`. Vérifié captures + DOM (`data-motion` absent).
- **Carte filtrable** : `ToggleGroup` (role=group, `aria-pressed`), roving tabindex + flèches clavier OK, compteur `aria-live="polite"` (« 2 plats »), re-clic sur filtre actif revient à « Tout », tri prix cycle 3 états, plats sans prix en fin de liste. Chips scrollables sur mobile avec dernier chip coupé (bon indice).
- **Mobile** : pas de débordement horizontal (scrollWidth = viewport sur tous les profils), barre d'appel collante `tel:` qui apparaît après le hero, bouton « Appeler » dans l'en-tête.
- **Infos** : gros bloc doré téléphone, horaires avec « Aujourd'hui » surligné (fuseau Europe/Zurich), itinéraire Maps/OSM, services.

## Défauts priorisés (avec correction)

### P0 — bloquant

**P0-1. Section Avis / Infos invisible après filtre de la carte** (desktop et mobile, reproductible). Cause : `reveals()` (`src/scripts/motion.ts`) crée des `ScrollTrigger` `once` dont les positions sont calculées au chargement. Filtrer réduit la liste (24 → 2 plats : hauteur page 11 291 → 10 008 px), les triggers restent à leurs anciennes positions, `.reveal` garde `opacity:0` (CSS `.reveal{opacity:0}`). Mesuré : « Vins », avis, **bloc Appeler pour réserver 021 616 63 67**, horaires restent à opacité < 0,3 même en bas de page ; seul un resize/refresh corrige.
Correction précise :
1. Dans `motion.ts`, après `boot()` : observer la hauteur du document et rafraîchir (garde anti-boucle).
```ts
let lastH = document.documentElement.scrollHeight;
let t: number | undefined;
new ResizeObserver(() => {
  clearTimeout(t);
  t = window.setTimeout(() => {
    const h = document.documentElement.scrollHeight;
    if (h !== lastH) { lastH = h; ScrollTrigger.refresh(); }
  }, 120);
}).observe(document.body);
```
2. Ceinture et bretelles : dans `MenuExplorer.tsx`, `useEffect(() => { window.dispatchEvent(new Event("resize")); }, [active, sort]);` (ou `min-h` sur la `<ul>` pour limiter le saut).
3. Durcir `.reveal` : n'afficher en `opacity:0` que si JS prêt (classe `html.js-ready` posée par `motion.ts`) ; si le module échoue (réseau), le contenu ne doit pas rester invisible. Aujourd'hui `data-motion` est posé par un script inline avant le module, donc un échec du module = page blanche partielle.
4. Test de non-régression : filtrer « Khinkali », scroller jusqu'à `#infos`, vérifier `opacity:1` sur le CTA tel.

### P1 — à corriger avant montrer au restaurant

**P1-1. Barre d'appel mobile masque le bas du voyage sur petits écrans.** À 360x640 la pastille de prix du plat (ex. « Imérétï 21 CHF · Adjari… ») passe sous `#call-bar` (hauteur ~72 px) ; `.voyage-inner` finit à 637 px sur 640. Déjà serré sur iPhone SE (375x667). Correction : `html[data-motion] .voyage-inner { padding-bottom: 5.5rem; }` sous `md`, ou masquer `#call-bar` pendant `#voyage` (ajouter un `IntersectionObserver` sur `#voyage`, même logique que `setupStickyCall`), ou réduire `.voyage-frame` à `30svh` sous 700 px de haut.

**P1-2. Barre d'appel doublonne avec le gros CTA à l'arrivée sur #infos** (capture mobile : deux boutons dorés superposés). Correction : masquer `#call-bar` quand `#infos` est visible (même `IntersectionObserver`).

**P1-3. CTA réservation = `tel:` seulement.** Sur desktop (cas fréquent pour un outreach au patron et pour des clients au bureau), `tel:` ne fait rien sans softphone : CTA mort. Benchmark : Supra Berlin offre réserver en ligne + téléphone + WhatsApp ; Maison Marani « RÉSERVATION » + « Réservation Online » en haut de page ; Le Grec « Réserver » en en-tête + appel. Correction : bouton secondaire « Copier le numéro » (Clipboard API + `aria-live` « Numéro copié ») visible ≥ md ; après accord du restaurant, ajouter un lien `mailto:`/formulaire/WhatsApp (ne pas inventer un canal que le restaurant n'a pas).

**P1-4. Contenu du voyage inaccessible aux lecteurs d'écran en mode animé.** `gsap.set(steps,{autoAlpha:0})` applique `visibility:hidden` aux étapes 2 à 4 : un utilisateur de lecteur d'écran (ou Ctrl+F) n'accède qu'au plat courant, sans savoir qu'il y en a 4. Correction : remplacer `autoAlpha` par `opacity` + `pointerEvents:'none'` (le contenu reste dans l'arbre d'accessibilité), ou fournir une `<ol class="sr-only">` complète et marquer la pile animée `aria-hidden="true"`. Ajouter `aria-label` sur `[data-voyage]` ; les points de progression sont `aria-hidden` (OK).

**P1-5. Photos d'illustration hors-marque.** Hero khachapuri : excellent. Mais « Khinkali » = pique-nique de randonnée (lunettes de soleil, carte routière, limonade verte) et « table » de l'histoire la reprend : ni appétissant, ni « restaurant familial lausannois », et cassent le ton vin/or premium. Aucune photo du restaurant (droits). Correction : (a) remplacer par de meilleures illustrations Wikimedia (khinkali plein cadre) ou croper serré sur les raviolis (`object-position`), (b) appliquer un traitement uniforme (voile `bg-wine/20 mix-blend-multiply` + léger grain) pour unifier, (c) remplacer le bloc pointillé « Photos de la salle… à fournir » par une vraie composition tant que la photo manque (ou le retirer de la vue démo), (d) plan : prévoir shooting 6 à 8 photos réelles (plats, salle, famille) — c'est ce qui manque le plus face au benchmark.

### P2 — qualité / benchmark

**P2-1. Pas d'en-tête sticky ni CTA persistant sur desktop.** `header` est `absolute` : après le hero, plus de nav ni d'appel (la call-bar est `md:hidden`). Benchmark : Marani (numéro + RESERVATION en tête), Le Grec (nav + Commander + Réserver). Correction : `header` `fixed`/`sticky` avec fond `bg-wine-deep/90 backdrop-blur` après 80 px de scroll (classe togglée par IO), garder le CTA doré. Mobile : pas de menu burger, ajouter nav minimale (Carte, Avis, Infos) ou ancres dans la call-bar.

**P2-2. Identité « familial géorgien » trop générique / « cave à vin chic ».** L'histoire (mère, fille, famille qui fait le trajet depuis le Jura) est le meilleur atout mais traitée en bloc de texte + citation presse ; la palette vin-or lit plutôt bar à vin / gastro. Dedaspuri (« pane della mamma », Lela e Stefania, « come a casa di una delle nostre nonne ») met les personnes et la maison au centre. Corrections : signature manuscrite/titre « Dedas puri »-style (ex. « Bienvenue chez nous »), un motif géorgien discret (borjgali, ornement) à la place du losange générique de `.ornament`, un mot en alphabet géorgien (ex. « გამარჯობა ») comme chez Supra qui affiche les noms de plats en géorgien (`lang="ka"`, police Noto Sans Georgian), pull-quote de l'histoire agrandi en section pleine largeur, portrait/illustration famille quand le restaurant fournit les photos. Garder « Selon GaultMillau » : bien sourcé.

**P2-3. Carte : bruit et manques.** (a) Chaque carte affiche `(GaultMillau)` / `(Global Dining)` dans la description : jargon de provenance dans l'UI, à sortir (infobulle ou note de bas de section). (b) Pas de tag **végétarien** (Le Grec 🌱, Marani a sections Végétarien/Viande/Grillade/menu dégustation CHF 65) : ajouter `veg?: boolean` + filtre « Végétarien » + badge. (c) Hauteur de liste variable ⇒ saut de page ; ajouter `min-h` ou `<ul style="min-height">`. (d) Bouton de tri affiche l'état courant (« Ordre de la carte ») au lieu de l'action ; ajouter `aria-label="Trier : prix croissant"` ou menu `Select`. (e) Desserts/boissons absents (relevé non fait) : indiquer « Desserts et boissons : sur place ». (f) Pas de menu découverte/partage alors que le « supra » est le concept culturel.

**P2-4. Bruit de provenance dans le visuel.** « (relevé le 28 novembre 2026) » sous la note hero, « agrégateur speisekarte.menu », crédit photo + « Pas une photo du restaurant » répétés sous 6 images, paragraphe d'avertissement carte. Honnête mais surcharge un pitch visuel. Correction : un seul badge « Photos d'illustration » dans le hero + crédits groupés en pied de page (déjà listés, suffisant pour CC BY) ; garder la bannière « Maquette » en haut. Passer l'ensemble provenance dans une section dépliable « Sources de la maquette ».

**P2-5. Avis : carte note à gauche étirée** (grand vide sous les barres, 3 avis à droite). Correction : `items-start` sur la grille + `md:sticky md:top-24` sur la carte note.

**P2-6. Contraste étoiles dorées sur crème** : `#c79a4b` sur `#f7f0e4` 2,3:1 et sur carte `#fffaf0` 2,5:1 (< 3:1 WCAG 1.4.11) alors que les étoiles d'un avis portent un `aria-label` (information). Correction : `text-[#8a6a2a]` (≥ 4,5:1) sur fonds clairs, garder l'or sur fonds vin.

**P2-7. Voyage : peu de contexte pendant le pin.** Le titre de section n'est visible qu'avant le pin ; pendant ~3 000 px, aucun repère « Le voyage » ni lien de sortie. Correction : mini-label « Le voyage » fixé en haut du stage, et `aria-label`/bouton « Passer le voyage » (`lenis.scrollTo('#histoire')`, focusable en premier dans le stage). Limiter la durée à `+=${steps.length*70}%` si retours testeurs « trop long ».

### P3 — finitions

- axe `region` (modéré) : bannière « Maquette » et `#call-bar` hors landmarks. Envelopper la bannière dans `<aside aria-label="Maquette">` ou la mettre dans le `header`, et `#call-bar` dans `<nav aria-label="Appel rapide">`.
- Pas de lien d'évitement (« Aller au contenu »), `<main>` sans `id`. Ajouter `<a class="sr-only focus:not-sr-only" href="#main">`.
- `prefers-reduced-motion` lu une seule fois au chargement : ajouter `matchMedia(...).addEventListener('change', () => location.reload())` ou `ScrollTrigger.matchMedia`.
- Pas de `noindex`, ni `og:image`, ni JSON-LD `Restaurant` (tél., adresse, horaires) : à ajouter avant tout partage (README le rappelle pour `noindex`). Pas de mentions légales/confidentialité (Le Grec en a).
- Poids JS : ~141 kB gz (React DOM 65,6 + motion 50,9 + MenuExplorer 21,2 + react 3,3) ; acceptable, mais la carte pourrait être en HTML + 40 lignes JS (gain ~90 kB). `dist` 2,9 Mo.
- Pas de gestion `data-lenis-prevent` sur la barre de chips (scroll horizontal tactile OK en test, à confirmer sur Safari iOS).

## Benchmark — 4 références (+ repères design)

| Référence | Ce qu'elle fait bien | Écart concret vs Pré-Fleuri |
|---|---|---|
| [Supra Berlin](https://www.supraberlin.de/en/) (Berlin) | Réserver en ligne (OpenTable) + téléphone + WhatsApp ; noms de plats en géorgien ; explication culturelle (« Qu'est-ce qu'une supra ? », tamada) ; événements, groupes (≥ 10 pers., menus dès 60 €), traiteur, vin géorgien ; note Google 4,6 (770+ avis) ; galerie « A look inside » ; horaires + « dernière commande cuisine » | Pas de canal en ligne, aucun récit culturel au-delà de la famille, pas de groupes/événements, pas de galerie réelle, pas d'alphabet géorgien, pas d'heure de dernière commande |
| [Maison Marani](https://www.maisonmarani.ch/) (Genève, référence locale suisse) | Numéro + « RESERVATION » + « Réservation Online » en tête ; carte PDF par sections (Végétarien / Viande / Grillade / menu dégustation CHF 65) ; cave géorgienne ; événements privés ; info parking/accès (5-7 min de l'ONU) | CTA persistant en haut manquant sur desktop ; pas de menu dégustation/partage ; pas de sections végétarien ; infos accès moins détaillées (Pré-Fleuri : métro Grancy, bien, mais pas de stationnement détaillé) |
| [DedasPuri](https://www.dedaspuri.it) (Milan/Pavie, « le pain de maman ») | Récit fondatrices avec prénoms et nom signifiant (« pane della mamma ») ; ton « comme chez une de nos grands-mères » ; sections courtes Chi siamo / Menu / I ristoranti ; teléphones par adresse | Histoire du Pré-Fleuri plus riche mais impersonnelle (pas de prénoms/portraits, « la patronne » ; « Madame Haveri » seulement via presse) ; pas de signature identitaire/nom signifiant |
| [Le Grec](https://legrec.ch/) (Genève, site local) | Nav claire (Accueil/Menu/Histoire/Galerie/Avis/Contact) + 2 CTA en en-tête (Commander/Réserver) ; tags 🌱 Végétarien ; capacité (« jusqu'à 40 places ») ; bloc « Réserver ou appelez » ; formulaire de contact ; galerie ; mentions légales ; ancienneté (« plus de 15 ans ») | Pas de nav mobile, pas de CTA sticky desktop, pas de tag végétarien, pas de formulaire/contact écrit, pas de galerie, pas de mentions légales ; Pré-Fleuri gagne en : tableau de répartition des notes, citations d'avis liées, horaires « Aujourd'hui » |
| Repères scrollytelling : [Son Daven](https://www.awwwards.com/sites/son-daven) (SOTD 7,62), [Feudi di San Gregorio](https://www.awwwards.com/sites/feudi-di-san-gregorio), [Berkan](https://patryksmakosz.com/projects/berkan) | Storytelling GSAP/ScrollTrigger pour restaurants/food ; Awwwards note aussi Accessibilité/WPO/Sémantique dans « DEV AWARD » ; Berkan guide le menu par une ligne SVG animée | Le voyage est au niveau (pin + crossfade + compteur) mais plus conventionnel (pas de ligne SVG, pas de transition « chaude → froide »), et fragile côté accessibilité (P1-4) et bug de resize (P0-1) |

Constat benchmark : sur **mouvement**, la maquette dépasse les 3 sites de restaurants locaux/réels (statiques) ; sur **conversion** (réservation, CTA persistant, canaux) et **preuve visuelle** (photos réelles, galerie), elle est en dessous. Aucun des sites de référence n'affiche de provenance de données dans l'UI.

## Écarts concrets à fermer (liste courte)

1. Refresh ScrollTrigger sur changement de hauteur (P0-1).
2. Call-bar : ne pas recouvrir le voyage ni doubler le CTA infos (P1-1, P1-2).
3. CTA desktop utilisable : copier le numéro + en-tête sticky avec CTA (P1-3, P2-1).
4. Contenu du voyage lisible aux lecteurs d'écran (P1-4).
5. Remplacer / harmoniser les 2 photos hors-marque (khinkali, table) (P1-5).
6. Carte : tag végétarien, retirer les sources inline, label de tri (P2-3).
7. Retirer le bruit de provenance de l'UI principale (P2-4).
8. Contraste étoiles, carte note avis (P2-5, P2-6).
9. Identité : motif/écriture géorgienne, mise en avant des personnes (P2-2).

## Limites du contrôle

Mesures fps en headless (pas d'appareil réel, pas Safari iOS). Lighthouse non refait ici (autre contrôleur : `/cursor/stores/self/internal/controle/lighthouse.md`). Benchmark par lecture du contenu rendu des sites cités (pas de capture visuelle des références).
