# Calques de plans : mode d'emploi

Superposez des plans d'une même ville à différentes époques, sous Windows ou Debian.

## Démarrer

<!-- Adresse du site : à ajouter ici après la première mise en ligne -->

**En ligne** : ouvrez l'adresse du site. **Sans Internet** : téléchargez `calques-plans.html` et double-cliquez dessus. Dans les deux cas, il faut un navigateur récent (Firefox, Chrome ou Chromium), et il n'y a rien à installer.

Vos images restent sur votre ordinateur, même avec la version en ligne : elles ne sont jamais envoyées. Seuls les fonds IGN et la recherche de ville passent par Internet.

La copie automatique du travail est propre à chaque version. Pour passer du fichier téléchargé au site, ou d'un ordinateur à l'autre, enregistrez un projet `.calques` et rouvrez-le.

## Superposer deux plans

1. **Choisir la base.** « Fond IGN » pour chercher une ville et afficher une carte, ou « Ajouter des plans » pour prendre votre propre image. La première image ajoutée sert de base.
2. **Ajouter les plans anciens** (JPG, PNG, WebP ou TIFF) avec « Ajouter des plans », ou en les déposant dans la fenêtre.
3. **Caler chaque plan** (voir ci-dessous).
4. **Verrouiller** le calque une fois calé, pour ne plus le bouger par erreur.
5. **Enregistrer** le projet.

Dans la liste, le calque du haut passe devant. Le curseur règle l'opacité.

## Caler un plan

| Outil | Quand l'utiliser |
|---|---|
| **Caler** | Pour déplacer, agrandir (coins) et tourner (rond du haut) |
| **4 coins** | Photo prise de biais : tirez chaque coin à sa place |
| **Repères** | Le plus précis : montrez les mêmes lieux sur les deux plans |

Avec **Repères**, cliquez un lieu sur le plan ancien, puis le même lieu sur la base, et recommencez. Entre deux clics, vous pouvez déplacer la vue et zoomer. Terminez par « Appliquer le calage ».

- 2 repères : position, rotation et taille. 3 : étirement en plus. 4 ou plus : perspective.
- Prenez des lieux qui n'ont pas bougé (église, pont) et bien répartis, jamais alignés.
- Un écart en rouge signale un repère à vérifier.
- Si le résultat est trop déformé, choisissez « Affine » dans « Déformation permise ».

## Comparer

- **Papier transparent** : efface le fond du plan. Prenez la couleur du papier avec la pipette, puis réglez le seuil.
- **Teinte** : une couleur par époque.
- **Rideau** : une barre à glisser. Choisissez pour chaque calque s'il apparaît à gauche, à droite ou des deux côtés.
- **Touche M maintenue** : cache le calque choisi le temps d'un coup d'œil.

## Dessiner

« Ligne », « Surface » et « Texte » écrivent sur un calque de dessin, toujours placé au-dessus des plans. « Retoucher » permet de déplacer, modifier ou effacer. Double-cliquez un texte pour le corriger.

## Enregistrer

« Enregistrer » crée un fichier `.calques` contenant les images et tous les réglages. Il s'ouvre aussi bien sous Windows que sous Debian.

- **Firefox** crée un nouveau fichier dans vos téléchargements à chaque enregistrement.
- **Chrome et Chromium** peuvent mettre à jour le même fichier.

Le navigateur garde aussi une copie automatique, proposée à la réouverture. Elle disparaît si vous effacez les données du navigateur : le fichier `.calques` reste votre vraie sauvegarde. N'ouvrez le logiciel que dans un seul onglet à la fois.

## Raccourcis

| Touche | Action |
|---|---|
| Molette | Zoomer |
| Espace ou bouton du milieu + glisser | Déplacer la vue, quel que soit l'outil |
| V, D, C, R | Main, Caler, 4 coins, Repères |
| L, S, T, E | Ligne, Surface, Texte, Retoucher |
| Flèches | Déplacer finement le plan (outils Caler et 4 coins) |
| Page haut, Page bas | Tourner finement |
| + et - | Agrandir, réduire finement |
| Maj + touche | Réglage dix fois plus grand |
| F | Tout voir |
| Ctrl+Z, Ctrl+Y | Annuler, rétablir |
| Ctrl+S, Ctrl+O | Enregistrer, ouvrir |

## Limites

- Un plan ancien dessiné sans mesures précises ne coïncidera jamais partout. Les repères donnent le meilleur compromis.
- Les PDF et photos HEIC (iPhone) sont à convertir en JPG ou PNG.
- Les TIFF courants sont lus directement. Sont refusés, avec un message : les BigTIFF, la compression CCITT groupe 3, les anciens TIFF-JPEG et les valeurs flottantes. Si le fichier a plusieurs pages, la plus grande est affichée. Les couleurs CMJN sont approchées, et la position géographique d'un GeoTIFF est ignorée.
- Un TIFF est souvent lourd, et il est conservé tel quel dans le projet `.calques`. Pour alléger le projet, convertissez-le d'abord en JPG.
- Un projet contenant un TIFF demande une version récente du logiciel : si vous utilisez le fichier téléchargé, retéléchargez `calques-plans.html` sur chaque ordinateur.
- Une image de plus de 8192 pixels de côté est affichée en définition réduite. L'original est conservé dans le projet.
- Les fonds IGN demandent Internet et ne sont pas inclus dans le projet. Cassini et l'État-major sont flous en zoom fort : ce sont des cartes à petite échelle.
- OpenStreetMap n'est pas proposé, car ses serveurs refusent les pages ouvertes depuis un simple fichier.

## Licence

MIT, voir [LICENSE](LICENSE). Les fonds de carte restent la propriété de l'IGN et de la BnF.
