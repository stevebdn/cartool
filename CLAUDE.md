# Cartool

App for overlaying maps of the same town from different periods, as layers aligned by hand (mostly photos and scans). It must work on Windows and Debian. The main audience is French, without excluding English speakers: the app is in French by default and also in English.

- `calques-plans.html`: the whole app (HTML, CSS, JS)
- `README.md`: overview in English. The detailed user guide is the in-app help, not the README
- `tests/`: automated tests, not needed to use the app
- `vercel.json`, `.vercelignore`: website publishing

## Language of the project

- `README.md` and this file are in English. Code comments, test output and the source strings of the interface are in French.
- Reply to people in the language they write in.

| French in the code | Meaning |
|---|---|
| calque | layer |
| plan | (town) map |
| caler, calage | align, alignment |
| repère (`gcp` in the code) | control point |
| rideau (`curtain`) | swipe bar |
| fond | base map |
| époque (`era`) | period |
| `OK` / `ECHEC` in the tests | pass / fail |

## Decisions to respect

- **One single HTML file**, opened by double-click (`file://`), with no installation, external library or build step. This was agreed with the maintainer. If the browser becomes too limiting, the planned next step is an installed app that keeps the `.calques` format.
- **Images never leave the computer.** Only the IGN base maps and the town search use the Internet.
- **No OpenStreetMap**: its servers reject `file://` pages ("Access denied", no Referer). IGN accepts them, without a key, and the target towns are in France.

## Architecture

- **Layers**: `state.layers`, from bottom to top, of type `image`, `tiles` (IGN) or `draw`. Drawings always stay on top.
- **Coordinates**: each image has a 3×3 matrix `H` (original pixels to map, y pointing down). With an IGN base map, the unit is the Web Mercator metre, relative to `state.origin`. Computed in double precision; only the final matrix goes to the GPU.
- **Rendering**: `drawScene` (WebGL 2) is used for both screen and export. Drawings and handles are on the 2D canvas `#ov`.
- **Alignment by control points**: `fitPoints`. 2 points: similarity, 3: affine, 4 or more: perspective. Throws `FitError` with a message for the user.
- **History**: change `state`, then call `commit()`, then `refresh()` if the panel changes. Do not call `refresh()` while the user is typing: the panel is rebuilt and the click in progress is lost.
- **`.calques` project**: `CALQUES1`, JSON length (little-endian uint32), JSON, then the original images. Any field added to a layer must also be added to `cleanState`, otherwise it disappears when the project is opened.
- **Autosave**: IndexedDB `calques-plans`. Opening it can take several seconds: wait for `ready`.
- **TIFF**: `decodeTiff`, written for this project. Throws `TiffError` with a message for the user.

## Interface languages and help

- **French by default**, even if the browser is set to another language. Order of priority: `?lang=en` or `?lang=fr`, last choice (`localStorage`), French.
- **Every new string** is written in French in the code and goes through `tr("texte {nom}", {nom})`, with its translation in `EN`. `toast`, `ask`, `field`, `btn`, `AppError`, `FitError` and `TiffError` already call `tr`. Do not build sentences from fragments.
- **Same word, two meanings**: `Annuler|action` (Undo) and `Annuler` (Cancel). In the page, use the `data-ctx` attribute.
- **Static text in the page** is collected automatically at startup (`STATIC`): just add it to `EN`.
- **Any feature added or changed** must be reflected in the help (`#dHelp`) in both languages. The `langues` test group catches missing translations and help versions that do not match, but not help that is out of date.
- A layer name belongs to the project: it does not change with the language.

## Pitfalls already met

- Firefox's `createImageBitmap` rejects a JPEG whose `Blob` is made of several parts: join them into a single array first.
- Maximum IGN zoom levels: current map and aerial photos 19, 1950-1965 photos 18, État-major 15, Cassini 14. Beyond that: 404.
- The IGN catalogue (GetCapabilities) took over 60 s: test individual tiles instead.
- Textures are limited to 8192 pixels per side. Larger images are shown at reduced resolution and the original is kept.

## Testing

```
powershell -ExecutionPolicy Bypass -File tests\lancer.ps1
powershell -ExecutionPolicy Bypass -File tests\lancer.ps1 calculs,souris
```

`-Garder` keeps the working folder (screenshots, logs). It is also kept when a test fails. The full suite takes 1 to 2 minutes on the maintainer's PC (4 cores, 8 GB): during development, run only the relevant groups.

| Group | Covers |
|---|---|
| `calculs` | control points, pixel-level rendering, project files, undo, EXIF, autosave recovery |
| `souris` | alignment, control points, colour picker, drawing and swipe bar with real mouse gestures |
| `fichiers` | real saving and exporting, reopening |
| `langues` | complete translations, switching, remembered choice, help in both languages |
| `ign` | town search, tiles, export (needs the Internet) |
| `tiff`, `tiff-pages`, `tiff-grands` | formats, damaged files, multiple pages, 100 megapixels |

- Windows only: PowerShell drives a headless Firefox (WebDriver BiDi) with a temporary profile. The maintainer's PC has neither Node nor a real Python (`python` is the Microsoft Store shortcut).
- The tests access the app's variables directly (`state`, `cur()`, `fitPoints`…), so they run on the real file, unmodified.
- Do not run more than two Firefox instances at once: the PC is overloaded and the tests time out.
- The `.ps1` files must stay in UTF-8 with BOM, otherwise PowerShell 5.1 corrupts the accents.

## Publishing

- Website: https://cartool-one.vercel.app/. Public GitHub repository (`stevebdn/cartool`), hosted by Vercel (free plan, no build). A push to `main` updates the site.
- `/` opens `calques-plans.html`. The file keeps its name because it is also used by double-click: both uses must work.
- The repository is public: never add maps or personal data. The maintainer's commits use GitHub's private email address.
- **In the maintainer's local copy, do not run Git commands that change anything** (commit, push, merge, config…): give the commands instead. Reading (status, log, diff) is fine.

## Planned for later: suggestions handled by an agent

Nothing has been built yet. Intended workflow (December 2026):

1. A visitor fills in a form on the website, without a GitHub account.
2. A Vercel function filters spam and creates a GitHub issue.
3. The maintainer reads the issue and adds the label `à-traiter` ("to do").
4. The label starts the agent (Claude Code) in GitHub Actions. It works on a branch and opens a pull request.
5. The maintainer tries the change at the preview address created by Vercel, then merges. The site is updated.

To respect:

- **The agent never pushes directly to `main`.** The form is public, so the text received may contain malicious instructions. Steps 3 and 5 are the two human checks.
- **Secret keys stay out of the code**: at Vercel, a GitHub token limited to creating issues on this repository; at GitHub, the access to Claude.
- **No email in the form**: issues are public. Suggestion: one required description and nothing else.
- **The double-click file must keep working**: the form only works online.

To decide or check:

- How to pay for the agent: Claude subscription or API credits. The maintainer decides.
- Tests: written for a Windows PC with Firefox. Running them on a GitHub Actions Windows machine has not been tried.

## Not verified (December 2026)

- Debian, Chrome and Chromium.
- Real photos and real TIFF files: the tests used made-up images.

## Not supported

PDF, HEIC, BigTIFF, CCITT Group 3, GeoTIFF position, local warping of an inaccurate map.
