# DESIGN : « nuit tropicale »

Principe : le site doit ressembler au lieu tel que les photos publiques le montrent (néons rouges, éclairage LED violet et bleu, fresque de décapotable rouge sur ciel orange, plantes, tables blanches), pas à un modèle générique de restaurant. Beaucoup d'espace, une seule police, peu de couleurs, du mouvement discret.

## Couleurs (3 + neutre)

Les trois couleurs sont tirées des photos publiques du lieu, pas inventées.

| Rôle | Nom | Valeur | Origine | Usage |
|---|---|---|---|---|
| Fond | Encre | `#140e1e` (+ `#1d1530` pour les cartes) | violet-noir des soirées éclairées en LED | fond du site, hero, galerie, infos |
| Accent principal | Néon | `#ff4560` (sur fond clair : `#c8173a`) | enseigne néon « CUBA LIBRE », voiture de la fresque | boutons d'action, titre « LIBRE », halo du titre |
| Accent secondaire | Ambre | `#ffb547` | ciel orange de la fresque | surtitres, jour courant dans les horaires, bouton Réserver, focus clavier |
| Neutre clair | Crème | `#fff4e6` | | texte sur fond sombre, **page claire de la carte** |

Contrastes (WCAG 2.1, calculés) : crème sur encre 17,4:1 ; néon `#ff4560` sur encre 5,6:1 ; ambre sur encre 10,8:1 ; encre sur néon 5,6:1 ; encre sur ambre 10,8:1 ; texte encre sur crème ≈ 16:1 ; surtitre `#c8173a` sur crème 5,3:1. Lighthouse Accessibilité : 100 (mobile et desktop).

La carte est la seule section claire : lisibilité maximale pour 85 lignes de texte et de prix, et rupture de rythme dans la page.

## Typographie

Une seule famille : **Bricolage Grotesque** (variable, Google Fonts, licence OFL), servie en local (aucun appel externe, pas de polices bloquantes).

- Titres : poids 800, interlignage 0,95, approche serrée (`-0.035em`), `text-wrap: balance`. Taille fluide : `clamp(3.4rem, 13vw, 10rem)` pour le nom dans le hero.
- Surtitres : 13 px, poids 600, capitales, espacement 0,22 em.
- Texte courant : 17-18 px, interlignage 1,6, largeur de ligne ≤ 65 caractères.
- Prix : chiffres tabulaires (`tabular-nums`) pour l'alignement.

## Espace et grille

Conteneur 80 rem max, marges 16/24/32 px, sections espacées de 96-128 px (`py-24` / `py-32`), grille 12 colonnes sur desktop, une colonne sur mobile. Photos aux angles très arrondis (16-24 px), pas de cadres ni d'ombres lourdes.

## Mouvement (désactivé avec `prefers-reduced-motion`)

- **Révélation au scroll** : fondu + translation de 26 px à l'entrée dans la fenêtre, décalée par élément (`--d`). Sans JavaScript ou avec `prefers-reduced-motion: reduce`, tout est visible immédiatement.
- **Parallaxe léger** : l'image du hero et la photo de la section « Le lieu » se déplacent de ±60 px max.
- **Néon** : allumage du titre en 1,4 s (clignotement court) ; zoom lent du hero à l'ouverture.
- **Compteurs** : 13, 11, 12 s'incrémentent à l'apparition (la valeur finale est déjà dans le HTML).
- **Filtres** : les lignes de carte et les vignettes de la galerie réapparaissent en cascade (40 ms d'écart).
- **Visionneuse** : fondu d'entrée ; vignette floutée remplacée par la version complète.
- Test automatisé : avec `reducedMotion: 'reduce'`, le contenu est visible d'emblée, la transformation est `none`, la parallaxe n'écrit aucun style et l'animation du néon est coupée.

## Composition de la page

1. **Hero plein écran** : paysage sur desktop (salle, néon « CUBA LIBRE », bar « Bar »), portrait sur mobile et tablette verticale (fresque). Nom en néon, une phrase, trois boutons (carte, appel, itinéraire), statut « Ouvert · jusqu'à 00h » calculé à l'heure de Lausanne.
2. **Le lieu** : accroche, trois paragraphes (salle, carte), deux photos qui se chevauchent, bandeau des deux notes publiques (TheFork 9,2/10, Google 4,6/5) avec date et sources.
2 bis. **Le bar** : quatre blocs (11 cocktails, 12 rhums au verre, 9 bières, jus naturels) qui ouvrent la carte filtrée sur la catégorie.
3. **La carte** (page claire) : recherche, prix maximum, 13 catégories en puces défilantes, barre d'outils collante, prix alignés à droite, compteur d'articles, état « aucun résultat », bouton de réinitialisation.
4. **Galerie** : maçonnerie en colonnes (2 / 3 / 4), 12 photos puis « Voir toutes les photos (33) », filtres Salle / Plats / Bar, visionneuse (clavier, glissement tactile, légende).
5. **Infos et accès** : adresse, boutons appel et itinéraire, horaires avec **jour courant surligné**, réservation TheFork, carte OpenStreetMap, champs « non trouvé » assumés.
6. **Pied de page** : mention claire « Mockup de démonstration non officiel » (voir README).

Navigation : en-tête fixe qui prend un fond au scroll, menu plein écran sur mobile/tablette (fermeture par lien ou Échap), lien d'évitement « Aller à la carte », ancres avec défilement doux et marge de 5 rem.

## Accessibilité

Un seul `h1`, titres hiérarchiques, `lang="fr-CH"`, focus visible ambre de 3 px, cibles ≥ 44 px, `aria-pressed` sur les filtres, `aria-live` sur les compteurs et le statut, `dialog` natif pour la visionneuse, texte alternatif sur toutes les photos, icônes décoratives en `aria-hidden`. Score Lighthouse Accessibilité 100.

## Copywriting

Français de Suisse romande, ton soigné et direct, **vouvoiement** (« vous reçoit », « réservez », « essayez »), accroches courtes, verbes concrets, rythme varié. **Uniquement des faits sourcés** (voir `SOURCES.md`) : pas de superlatif, d'anecdote, de nom de chef, d'année d'ouverture ni de citation d'avis ; pas d'adjectif factuel non sourcé (« authentique », « artisanal », « fait maison »), vérifié par test. Boutons sobres : « Parcourir la carte », « Appeler », « Itinéraire », « Réserver sur TheFork ». Exemples : « Place du Tunnel, cap sur l’Amérique latine. » ; « La salle donne le ton : des néons, des plantes suspendues, des tableaux aux couleurs vives et, au mur, une décapotable rouge lancée sous les palmiers. » ; « Au bar, du rhum et des fruits. » ; « Toute la carte, prix compris. »

## Références de principes (sans copie)

- **Collection « Restaurant » d'Awwwards** (page consultée le 2026-11-28 : Casa Momo, TÒPAS, Délice, Qissa, Le Saint Georges y figurent parmi les nominés) : photographie plein cadre, typographie très grande, navigation réduite, un appel à l'action toujours visible. Retenu : le hero plein écran avec grand titre, l'en-tête minimal, les boutons d'action dans le hero.
- **Guide Michelin / TheFork (fiches d'établissement)** : l'information pratique (horaires, adresse, réservation) doit se lire d'un coup d'œil, avec l'état « ouvert maintenant ». Retenu : statut dans le hero et dans les horaires, jour courant surligné. (Principe connu : ces deux sites n'ont pas été rouverts pour ce mockup, leur design n'a pas été analysé image par image.)
- **Tendance « menus éditoriaux »** : la carte comme page de journal (titres espagnols forts, sous-titres français, filets fins, prix alignés) plutôt qu'un tableau. Retenu : pages claires, tabulaires, recherche et filtres.

Aucun élément visuel, texte ou code de ces sites n'a été repris.
