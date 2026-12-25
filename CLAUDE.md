# Calques de plans

Logiciel pour superposer à la main, en calques, des plans d'une même ville à différentes époques (surtout des photos et des scans). Doit fonctionner sous Windows et Debian. Public principal français, sans exclure les anglophones : application en français par défaut et en anglais, README en anglais, ce fichier en français.

- `calques-plans.html` : tout le logiciel (HTML, CSS, JS)
- `README.md` : présentation en anglais. Le mode d'emploi détaillé est dans l'aide de l'application, pas ici
- `tests/` : tests automatiques, inutiles pour se servir du logiciel
- `vercel.json`, `.vercelignore` : publication du site

## Choix à respecter

- **Un seul fichier HTML**, ouvert par double-clic (`file://`), sans installation, bibliothèque externe ni étape de construction. Choix validé par l'utilisateur. Si le navigateur devient trop limité, l'évolution prévue est une application installée qui garde le format `.calques`.
- **Les images ne quittent pas l'ordinateur.** Seuls les fonds IGN et la recherche de ville utilisent Internet.
- **Pas d'OpenStreetMap** : ses serveurs refusent les pages `file://` (« Access denied », pas de Referer). L'IGN les accepte, sans clé. Les villes de l'utilisateur sont en France.

## Architecture

- **Calques** : `state.layers`, du bas vers le haut, de type `image`, `tiles` (IGN) ou `draw`. Les dessins restent toujours au-dessus.
- **Coordonnées** : chaque image a une matrice 3×3 `H` (pixels d'origine vers plan, y vers le bas). Avec un fond IGN, l'unité est le mètre Web Mercator, relatif à `state.origin`. Calculs en double précision, seule la matrice finale passe au GPU.
- **Rendu** : `drawScene` (WebGL 2) sert à l'écran et à l'export. Dessins et poignées sont sur le canevas 2D `#ov`.
- **Calage par repères** : `fitPoints`. 2 points : similitude, 3 : affine, 4 et plus : perspective. Lève `FitError` avec un message pour l'utilisateur.
- **Historique** : modifier `state`, puis `commit()`, puis `refresh()` si le panneau change. Ne pas appeler `refresh()` pendant une saisie : le panneau est reconstruit et le clic en cours est perdu.
- **Projet `.calques`** : `CALQUES1`, longueur du JSON (uint32 petit-boutiste), JSON, puis images d'origine. Tout champ ajouté à un calque doit l'être aussi dans `cleanState`, sinon il disparaît à l'ouverture.
- **Sauvegarde automatique** : IndexedDB `calques-plans`. L'ouverture peut prendre plusieurs secondes : attendre `ready`.
- **TIFF** : `decodeTiff`, écrit pour ce projet. Lève `TiffError` avec un message pour l'utilisateur.

## Langues et aide

- **Français par défaut**, même si le navigateur est dans une autre langue. Ordre de priorité : `?lang=en` ou `?lang=fr`, dernier choix (`localStorage`), français.
- **Tout nouveau texte** s'écrit en français dans le code et passe par `tr("texte {nom}", {nom})`, avec sa traduction dans `EN`. `toast`, `ask`, `field`, `btn`, `AppError`, `FitError` et `TiffError` appellent déjà `tr`. Ne pas assembler des morceaux de phrases.
- **Même mot, deux sens** : `Annuler|action` (Undo) et `Annuler` (Cancel). Dans la page, attribut `data-ctx`.
- **Textes fixes de la page** : relevés tout seuls au démarrage (`STATIC`), il suffit de les ajouter à `EN`.
- **Toute fonction ajoutée ou modifiée** met à jour l'aide (`#dHelp`) dans les deux langues. Le groupe de tests `langues` signale les oublis.
- Un nom de calque appartient au projet : il ne change pas avec la langue.

## Pièges rencontrés

- Firefox refuse dans `createImageBitmap` un JPEG dont le `Blob` est fait de plusieurs morceaux : les recoller dans un seul tableau.
- Zoom maximal IGN : plan et photos aériennes 19, photos 1950-1965 18, État-major 15, Cassini 14. Au-delà : 404.
- Le catalogue IGN (GetCapabilities) a dépassé 60 s : tester plutôt des tuiles isolées.
- Textures limitées à 8192 pixels de côté. Au-delà, affichage réduit et original conservé.

## Tester

```
powershell -ExecutionPolicy Bypass -File tests\lancer.ps1
powershell -ExecutionPolicy Bypass -File tests\lancer.ps1 calculs,souris
```

`-Garder` conserve le dossier de travail (captures d'écran, journaux). Il l'est aussi en cas d'échec. La suite complète prend environ 2 minutes sur ce PC (4 cœurs, 8 Go) : pendant le développement, lancer seulement les groupes utiles.

| Groupe | Contenu |
|---|---|
| `calculs` | repères, rendu au pixel, projet, annulation, EXIF, reprise automatique |
| `souris` | calage, repères, pipette, dessin et rideau avec de vrais gestes |
| `fichiers` | enregistrement et export réels, relecture |
| `langues` | traductions complètes, bascule, choix retenu, aide dans les deux langues |
| `ign` | recherche de ville, tuiles, export (demande Internet) |
| `tiff`, `tiff-pages`, `tiff-grands` | formats, fichiers abîmés, plusieurs pages, 100 mégapixels |

- Windows seulement : PowerShell pilote un Firefox sans fenêtre (WebDriver BiDi), avec un profil temporaire. Le PC n'a ni Node ni vrai Python (`python` est le raccourci du Microsoft Store).
- Les tests accèdent directement aux variables du logiciel (`state`, `cur()`, `fitPoints`…), donc sur le vrai fichier, sans le modifier.
- Ne pas lancer plus de deux Firefox à la fois : le PC sature et les délais sont dépassés.
- Les `.ps1` doivent rester en UTF-8 avec BOM, sinon PowerShell 5.1 abîme les accents.

## Publication

- Site : https://cartool-one.vercel.app/. Dépôt GitHub public (`stevebdn/cartool`), site hébergé par Vercel (offre gratuite, sans compilation). Un push sur `main` met le site à jour.
- `/` ouvre `calques-plans.html`. Le fichier garde son nom, car il s'utilise aussi par double-clic : les deux usages doivent marcher.
- Le dépôt est public : n'y mettre ni plan, ni donnée personnelle. Les commits utilisent l'adresse masquée de GitHub.
- L'utilisateur fait lui-même les manipulations Git : donner les commandes, ne pas les exécuter.

## Prévu plus tard : propositions traitées par un agent

Rien n'est encore fait. Circuit envisagé (décembre 2026) :

1. Un visiteur remplit un formulaire sur le site, sans compte GitHub.
2. Une fonction Vercel filtre le spam et crée une issue GitHub.
3. L'utilisateur lit l'issue et ajoute l'étiquette `à-traiter`.
4. L'étiquette lance l'agent (Claude Code) dans GitHub Actions. Il travaille dans une branche et ouvre une pull request.
5. L'utilisateur essaie la modification à l'adresse provisoire créée par Vercel, puis fusionne. Le site se met à jour.

À respecter :

- **Jamais de push direct sur `main` par l'agent.** Le formulaire est public : le texte reçu peut contenir des instructions malveillantes. Les étapes 3 et 5 sont les deux contrôles humains.
- **Clés secrètes hors du code** : chez Vercel, un jeton GitHub limité à la création d'issues sur ce dépôt ; chez GitHub, l'accès à Claude.
- **Pas d'e-mail dans le formulaire** : les issues sont publiques. Proposition : une description obligatoire, rien d'autre.
- **Le fichier à double-cliquer doit continuer à marcher** : le formulaire n'a d'effet qu'en ligne.

À décider ou à vérifier :

- Paiement de l'agent : abonnement Claude ou crédits API. À trancher par l'utilisateur.
- Tests : écrits pour un PC Windows avec Firefox. Leur exécution sur une machine Windows de GitHub Actions n'a pas été essayée.

## Non vérifié (décembre 2026)

- Debian, Chrome et Chromium.
- De vraies photos et de vrais TIFF de l'utilisateur : les tests ont utilisé des images fabriquées.

## Non pris en charge

PDF, HEIC, BigTIFF, CCITT groupe 3, position des GeoTIFF, déformation locale d'un plan imprécis.
