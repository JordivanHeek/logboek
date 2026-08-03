# Hypertrofie Logboek

Persoonlijk trainingslogboek voor een 12-weeks hypertrofieschema (A/B/C-split). Vanilla HTML/CSS/JS, geen build-stap, geen backend — alle data staat lokaal in `localStorage` op het toestel waarop je de app opent.

## Draaien

Geen installatie of build nodig. Open `index.html` direct in een browser, of serveer de map lokaal:

```bash
npx serve .
```

## Live versie

Gehost via GitHub Pages vanaf de `main`-branch: instellen via **Settings → Pages → Deploy from branch → main / (root)**.

Voeg de site toe aan je beginscherm (Safari: Delen → Zet op beginscherm, Chrome: Menu → App installeren) voor een volwaardige PWA-ervaring, inclusief offline gebruik dankzij `sw.js`.

## Data migreren naar een nieuw toestel of de gehoste versie

Je data staat alleen lokaal. Om over te zetten:

1. Open de oude versie (bijv. je lokale `index.html` met je bestaande sessies) → tab **Historie** → **Exporteren**. De back-up wordt gekopieerd naar je klembord.
2. Open de nieuwe versie (bijv. de GitHub Pages-link) → tab **Historie** → **Importeren** → plak de tekst → **Back-up samenvoegen**.

Er wordt niets overschreven, alleen samengevoegd op basis van sessie-id/datum. Doe dit ook af en toe als losse back-up, zodat je nooit iets kwijtraakt.

## Structuur

- `index.html` — markup en meta-tags (incl. PWA-tags)
- `style.css` — alle styling
- `app.js` — programma-data (oefenschema A/B/C), state, render-logica
- `manifest.json` — PWA-manifest
- `sw.js` — service worker voor offline caching van de app-shell

## Programma

12-weekse periodisering: herintroductie (week 1-2), Blok 1 (3-6), deload (7), Blok 2 (8-11), testweek (12). Drie trainingsdagen (A/B/C) die je zelf kiest per sessie, met per oefening een alternatieve variant of eigen invoer.
