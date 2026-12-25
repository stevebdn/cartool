# Cartool

Overlay maps of the same town from different periods, as layers, to see how streets, walls and buildings have changed.

**[Open the app in English](https://cartool-one.vercel.app/?lang=en)** · **[Ouvrir l'application en français](https://cartool-one.vercel.app/?lang=fr)**

*En français : l'application est en français par défaut. Le mode d'emploi se trouve dans l'application, bouton « Aide ».*

Cartool is designed first for France: its online base maps come from IGN, the French national mapping agency. It also works for any other place if you use your own image as the base map.

## Features

- **Layers** from photos and scans (JPG, PNG, WebP, TIFF), with order, opacity and locking
- **Alignment** by hand, by dragging the four corners, or with control points placed on both maps, including perspective correction
- **IGN base maps**: current map, aerial photos, aerial photos from 1950-1965, 19th-century General Staff map, 18th-century Cassini map
- **Comparison**: transparent paper, one tint per period, swipe bar
- **Drawing**: lines, areas and text
- **Export** to PNG, and projects saved in a single `.calques` file
- **French and English** interface, with built-in help

## Use it

- **Online**: use the links above.
- **Offline**: download [`calques-plans.html`](calques-plans.html) and double-click it. There is nothing to install. The IGN base maps still need the Internet.

You need a recent version of Firefox, Chrome or Chromium, with WebGL 2. The user guide is in the app: click **Help** or press F1.

## Privacy

Your images stay on your computer, even with the online version: they are never uploaded. Only two things use the Internet: loading IGN base maps and searching for a town, both from IGN servers.

## Limitations

- An old map drawn without accurate surveying will never match everywhere.
- PDF and HEIC files must be converted first. BigTIFF, CCITT Group 3 and floating-point TIFF files are not supported.
- Images over 8192 pixels on a side are shown at reduced resolution. The original is kept in the project.
- Tested on Windows with Firefox. Reports from other systems and browsers are welcome.

## Development

Everything is in one file, `calques-plans.html`: plain HTML, CSS and JavaScript with WebGL 2, no dependencies and no build step. Code comments are in French. [`CLAUDE.md`](CLAUDE.md) describes the architecture, the design decisions and a short French-English glossary.

The tests run on Windows and drive a headless Firefox:

```
powershell -ExecutionPolicy Bypass -File tests\lancer.ps1
```

## Licence

[MIT](LICENSE). The base maps belong to IGN and BnF.
