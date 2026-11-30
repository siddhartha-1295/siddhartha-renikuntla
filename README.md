# Siddhartha Renikuntla: portfolio

Static site: plain HTML, CSS and vanilla JS. No build step.

## Files
- `index.html`: all content, the design-doc `<template>`s, and the dialogs.
- `styles.css`: design system (CSS variables at the top), layout, scenes.
- `script.js`: theme, nav, reveal, rotator, stats, timeline, thread, tabs, filters, dialogs, design docs.
- `js/simulator.js`: migration simulator. `js/terminal.js`: terminal easter egg.

## Preview locally
```
python3 -m http.server 8000 --bind 127.0.0.1
```
Open http://127.0.0.1:8000. On localhost the page is in **edit mode** (placeholders visible). Add `?edit` to see them elsewhere.

## Before publishing
1. Email and LinkedIn are already filled in from the resume. Double-check them in `index.html` and `js/terminal.js`.
2. Create a **phone-free** resume PDF and save it as `assets/Siddhartha_Renikuntla_Resume.pdf`. The original resume is git-ignored; never commit it.
3. Optional: add a "Why I build" line to About, and a "Kind words" section once you have real quotes (copy the pattern of the Selected work cards).
4. Review text marked `data-inferred` (outlined in edit mode): design-doc context, tenets, options and lessons.
5. Headshot: in About, replace `<div class="av">` with `<img class="av" src="assets/headshot.jpg" alt="Siddhartha Renikuntla">` (see the HTML comment).

## Deploy to GitHub Pages
1. Create a repo named `<username>.github.io` and push these files to `main`.
2. Settings → Pages → Source: Deploy from a branch, `main`, `/ (root)`.
3. Open `https://<username>.github.io` after a minute.

## Where things live
- Journey scenes: SVGs in each chapter of `index.html`; animations under `.sc` in `styles.css`.
- Journey thread: `script.js` ("journey thread").
- AI section: `<section id="ai">` in `index.html`; its tab and stepper code is at the end of `script.js`.
- 30-second view: `<dialog id="tldr">`. Design docs: `<template id="doc-…">`, opened by `data-doc` buttons.
- Simulator constants `STEPS`, `BAKE`, `FIX`: top of `js/simulator.js`. Terminal commands: the `C` object in `js/terminal.js`.

## After editing
Bump the `?v=N` number on the CSS and JS links in `index.html` so visitors get fresh files.
