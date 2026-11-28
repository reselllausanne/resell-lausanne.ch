# Contrôle des images

## Outils

| Commande | Rôle |
|---|---|
| `npm run photos` | Télécharge les photos du manifeste depuis leveche.ch (non committées) |
| `npm run check:images` | Contrôle chaque photo : largeur minimale selon l'usage (hero 1400 px, feature 1000 px, galerie 740 px) et netteté (variance du Laplacien par tuiles, image ramenée à 640 px ; < 500 = floue, < 700 = avertissement). Code retour 1 si un rejet. Lancé avant chaque `build`. |
| `npm run check:images -- --fix` | Pour chaque rejet : cherche une variante plus grande du même fichier sur leveche.ch, sinon retire la photo du manifeste (`src/data/photos.rejected.json`) |
| `npm run audit:images` | Audit navigateur (Chrome, `BASE_URL=http://127.0.0.1:4321`) à 390, 820 et 1440 px : toutes les images défilées en vue (lazy-load), chargement réel, requêtes 4xx/5xx, taux d'agrandissement fichier/écran, `alt`, visionneuse sur chaque photo, `og:image`, icônes. |

## Problèmes trouvés puis corrigés

### Photos floues, retirées (aucune meilleure version sur leveche.ch : les suffixes -1000/-1500/-2000/-2500 n'existent pas pour ces fichiers)

- `img_12-1500.jpg` (fromages-cave) : floue (netteté 436 < 500)
- `img_14-793.jpg` (fresque-anno-1525) : floue (netteté 387 < 500)
- `img_15-804.jpg` (fresque-cortege) : floue (netteté 376 < 500)
- `img_16-804.jpg` (fresque-ville) : floue (netteté 452 < 500)
- `img-20210923-wa0024-1080.jpg` (viande-sechee) : floue (netteté 452 < 500)

Remplacement : bloc « fondues » rebâti sur `img-20210923-wa0047-1500.jpg` (assiette de fromages, nette), cadrée sans recadrage excessif.

### Images agrandies donc floues (audit navigateur avant correction)

- Image principale (terrasse le soir) : sur mobile/tablette portrait, plein écran 100 svh recadré par « cover » : fichier agrandi x2,4 sur mobile (390 px, écran 2x) et x2,2 sur tablette portrait. Corrigé : l'image n'occupe que 62 % de la hauteur sur mobile (fondu vers le fond), `sizes` calé sur la largeur source réellement nécessaire.
- Mosaïque « La maison » : vignette façade recadrée en 3/5 avec `sizes` de 16 vw : variante de 240 px étirée à 413 px de haut (x2,3 sur desktop, x2,6 sur tablette). Corrigé : formats 4/3 et 4/5, `sizes` calculés d'après la hauteur du cadre, conteneur limité à 36 rem sur tablette.
- Photo de salle 749 px de large (`img_08-749.jpg`) étirée à 726 px de haut sur tablette (x2,6). Corrigé : cadre 4/3.
- Photo de salle 804 px (`img_07-804.jpg`) étirée à 772 px sur tablette (x1,9). Corrigé : conteneur limité, reste en avertissement (x1,4 sur écran 2x, limite de la source).
- Cave à fromages (`img_12-1500.jpg`) : floue (netteté 436) et agrandie en grand cadre. Retirée et remplacée.
- Visionneuse : la version « 1600 px » était demandée même pour des sources de 749 à 828 px. Corrigé : largeur plafonnée à celle du fichier source, vignette floutée affichée tout de suite puis remplacée par la version complète. L'audit navigateur confirme qu'aucune photo n'est affichée plus large que son fichier (en pixels CSS).

### Chargement

- Aucun 404 ni requête en échec constatés (390, 820, 1440 px, avant et après).
- Faux positifs de l'audit initial (images « non chargées » en tablette) : lazy-load simplement non terminé à la mesure ; l'audit fait maintenant défiler chaque image en vue et attend son chargement (6 s max).
- Ajouts : `og:image` (1200x630, était absente), icônes PNG 32 px et `apple-touch-icon` (seul le SVG existait), reprise automatique d'une image en erreur (un nouvel essai, sinon la vignette de galerie est retirée proprement).
