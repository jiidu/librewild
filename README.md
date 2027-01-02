# LibreWild

[![Tests](https://github.com/jiidu/librewild/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/jiidu/librewild/actions/workflows/test.yml)
[![License: GPLv3](https://img.shields.io/badge/license-GPLv3-2f8f5b.svg)](LICENSE)
[![Free: no ads, no accounts](https://img.shields.io/badge/free-no%20ads%2C%20no%20accounts-2f8f5b.svg)](https://librewild.org)
[![Languages: Finnish, Swedish, English](https://img.shields.io/badge/languages-fi%20%7C%20sv%20%7C%20en-2f8f5b.svg)](https://librewild.org)

LibreWild is a free, open source browser game for learning nature. It helps you recognise the species you meet when you are out in nature: birds, mammals, fish, insects, reptiles, amphibians, plants and fungi from around the world. It also has a quiz of domestic animals. LibreWild is updated continuously, and new species are added all the time.

![A question in the picture mode: a photo of a plant and four species to choose from](docs/screenshot.webp)

**LibreWild is free, and it always will be.** There are no ads, no purchases and no accounts. The only goal is to spread the joy of nature to as many people as possible.

## Purpose of the project

LibreWild wants to teach people about the diversity of nature, and to help them recognise animals and other species while they are out in nature.

## Play it

Play LibreWild online at **[librewild.org](https://librewild.org)** or **[librewild.com](https://librewild.com)**.

More games by me: [Jiidu's Workshop](https://jiidu.github.io/workshop/#games).

You can also run it on your own server if you like. It is a single static page, so any web server will do (see [Running it](#running-it)).

## Features

- **Simple, but with plenty to explore:** the game is easy to start and to play. Pick a language, a country and a game mode, and you are playing. Under the simple surface are three game modes, many species from several countries, domestic animals, real recordings and a species browser. It suits the whole family, and it works well for learning at home or at school.
- **Three game modes**, chosen on their own screen after the country:
  - *By picture:* identify the species from a photo (every species of the country).
  - *In Latin:* see a scientific name and pick the right animal from four picture cards (the animals of the country).
  - *By sound:* listen to a sound and pick the right animal (the animals that have a real recording).
  - A mode needs at least four species in the region; one with fewer cannot be chosen.
  - Best scores are kept per mode and country.
- **Many species from several countries:**
  - *Finland:* many familiar species of Finnish nature.
  - *Sweden:* many species. Most are shared with Finland, and a few are Swedish, such as the red kite, white stork, fallow deer, beech and stag beetle.
  - *Norway:* many species, including the puffin, gannet, musk ox, orca and the dipper, Norway's national bird.
  - *United States:* many species, such as the bald eagle, cardinal, raccoon, bison, alligator, monarch and coast redwood. Many of them are shared with the Nordic countries.
  - *Australia:* many species, most of them animals, such as the kangaroo, koala, platypus, numbat, kookaburra, emu, bearded dragon and whale shark.
  - Birds, mammals, reptiles and amphibians, fish, insects, plants and fungi.
- **Domestic animals:** a region of its own with many farm animals and pets, such as the cow, sheep, horse, cat, chicken and guinea pig, and many dog breeds, from the Finnish Spitz and Icelandic Sheepdog to the Labrador and Chihuahua. It plays by picture and in Latin. The dog breeds are left out of the Latin mode, because every breed is *Canis familiaris*. The region is not part of "All countries". The species browser lists the domestic animals and the dog breeds under their own headings.
- **Look-alike options:** the wrong answers are picked from species of the same kind when possible (trees, butterflies, tits, fungi …), so the questions get harder as the species are alike.
- **Photos:** every species has a picture from Wikimedia Commons under a free licence. The animals in the photos are alive. A few fish have an old illustration, because no free photo of a living one was found. Many species also have a hand-coded SVG drawing.
- **Sounds:**
  - Many species have a real recording from Wikimedia Commons under a free licence.
  - Only real recordings are used. More will be added over time.
- **Keyboard play:** the arrow keys move through the menus and the answer options, and Enter chooses. The number keys 1–4 answer directly.
- **Going back:** the browser's back button, the phone's back gesture, a swipe to the right and Escape all go back to the previous view, instead of leaving the game.
- **Answers:** four choices around the picture, with a retry after a wrong answer. Scores, streaks and a best result are kept per country.
- **Species browser** for learning the field marks before you play.

## Updates and suggestions

LibreWild is updated continuously, with new species, countries and features.

Suggestions are welcome through [GitHub issues](https://github.com/jiidu/librewild/issues). You can, for example:

- propose a new country,
- suggest animals, plants or other species to add,
- suggest improvements to the game.

Code, translations, photos and recordings are all welcome too! I make my projects in the hope that others will enjoy them and find them useful too, so feel free to join in. See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

## Running it

The game is a static site with no build step and no dependencies. To host it yourself, copy the files to any static web server.

To play locally, open `index.html` in a browser. You can also start a web server in the project folder, which is closest to how the site runs online:

```sh
python -m http.server 8000
# open http://localhost:8000
```

The official site runs on Cloudflare Workers as static assets. `wrangler.jsonc` holds the configuration, and `.assetsignore` lists the files that are not published. Every merge into `main` is deployed automatically.

The language pages `fi/`, `sv/` and `en/` are generated from `index.html` and committed. After changing `index.html`, run `python tools/lang_pages.py` to update them. Changes in `js/` and `css/` need no regeneration.

## Project structure

| Path | What it is |
| --- | --- |
| `index.html` | The page: HTML of all views. Also the language choice page at the site root |
| `css/style.css` | All styles |
| `js/game.js` | Views, game logic and events (loaded last) |
| `js/species/` | Species data, one file per group (`birds.js`, `mammals.js` …) |
| `js/countries/` | One file per country: the ids of the species in that country |
| `js/regions.js` | The list of countries and languages |
| `js/i18n.js` | UI texts in Finnish, Swedish and English |
| `js/audio.js` | Sound: playback of the recordings |
| `js/draw.js` | SVG drawings, used for species without a photo |
| `js/state.js` | Small helpers, saved settings and the page language |
| `js/version.js` | Version number and change log |
| `fi/`, `sv/`, `en/` | Language pages, generated from `index.html` with their own titles, descriptions and hreflang links |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare Workers configuration for the official site |
| `_headers` | Security headers for the official site (Content-Security-Policy and others) |
| `tools/lang_pages.py` | Generates the language pages and the SEO tags |
| `tools/prepare_audio.py` | Prepares a recording: cuts, normalises loudness, encodes MP3 |
| `images/` | Species photos (WebP), named by species id |
| `sounds/` | Sound recordings (MP3), named by species id |
| `fonts/` | Self-hosted fonts (Baloo 2, Nunito) and their licences |
| `og.png` | The image shown when a link to the game is shared |
| `robots.txt`, `sitemap.xml` | For search engines |
| `favicon.svg` | The LibreWild logo (a leaf-shaped bird), also used as the favicon |
| `CREDITS.md` | Author and licence of every photo and sound recording |
| `LICENSE` | GNU General Public License v3 |
| `CONTRIBUTING.md` | How to suggest changes and contribute |

### How the code fits together

- `index.html` loads `css/style.css` and the files in `js/` as plain scripts, in a fixed order. The scripts share one scope, so each file can use what the files before it define. The comment at the top of each file lists what it uses from other files. Plain scripts (not ES modules) keep the game working when `index.html` is opened straight from a folder.
- Each species is one record in `js/species/`. The record holds everything about the species:
  ```js
  {
    id: 'great-tit',                        // stable id; also the photo and sound file name
    latin: 'Parus major',
    kind: 'tit',                            // optional; wrong options are picked from the same kind first
    name: { fi: 'Talitiainen', sv: 'Talgoxe', en: 'Great tit' },
    unverified: ['sv'],                     // optional; languages whose name no source confirms, tagged "being checked" in the game
    fact: { fi: '…', sv: '…', en: '…' },    // field marks, shown after the answer
    photo: { file: 'images/great-tit.webp', credit: 'Author, CC BY 2.0', source: 'File:… (Wikimedia Commons)' },
    sound: { file: 'sounds/great-tit.mp3', credit: 'Author, CC BY-SA 3.0', source: 'File:…' },  // optional
    draw: () => bird({ … }),                // optional; used only without a photo
  }
  ```
- A species belongs to the group of its file (`bird`, `mammal`, `herp`, `fish`, `plant`, `insect`, `domestic`, `dog`). A species can be listed in many countries, and its data is written once.
- `js/countries/` has one file per country (`finland.js`, `sweden.js`, `norway.js`, `united-states.js`, `australia.js`) that lists the ids of the country's species. `js/countries/index.js` turns those ids into species records. The domestic animals (`js/species/domestic-animals.js` and `js/species/dogs.js`) are a theme region (`theme: 1`): they have their own icon and are left out of "All countries". An unknown id stops the tool below with an error that names the id.
- The game does not load `js/species/` and `js/countries/` but `js/data/`, which `node tools/build_data.js` generates from them. Species that live in the same regions are in the same file (`fi-se.js` has those of Finland and Sweden only), so the game loads just the species of the chosen country, and nothing twice. `js/species-store.js` loads them, and `js/data/index.js` has the counts shown before that. The generated files are committed, because the site has no build step; the tests fail if they are out of date.
- Every UI text goes through `uiText(key)` in `js/i18n.js`. `speciesName(sp)` gives a species name and `speciesFact(sp)` gives its description in the current language.

### Adding a species

1. Add a record to the right file in `js/species/`, with an `id` in English (lowercase, with hyphens), `latin`, and `name` and `fact` in fi, sv and en. If the species has look-alikes in the game, give it the same `kind` as them (for example `tree`, `butterfly`, `fungus` or `tit`). If you found no source for the name in some language, list that language in `unverified`; remove it when the name is confirmed.
2. Add the id to each country's list in `js/countries/`.
3. Add a photo:
   - Save it as `images/<id>.webp`, about 800 px wide.
   - Fill in `photo` with the file, the author and licence, and the Commons file.
   - List the photo in `CREDITS.md`.
   - A species without a photo needs a drawing (`draw`) instead.
4. Optionally, add a recording (only species with a recording are in the sound mode):
   - Prepare it with `python tools/prepare_audio.py SOURCE sounds/<id>.mp3 [START_SECONDS]`. The script cuts about 12 seconds, evens out the loudness and adds fades.
   - Fill in `sound` with the file, credit and Commons file.
   - List the recording in `CREDITS.md`.
5. Run `node tools/build_data.js`. Do this after every change to the species.

### Adding a country

1. Create `js/countries/<country>.js` with a constant that lists the ids of the country's species (like `FINLAND` in `finland.js`). Add records to `js/species/` for any species that are new.
2. Add it to `REGION_SPECIES` in `js/countries/index.js`.
3. In `js/regions.js`, add the country to `REGIONS` with the same id, and a flag in `FLAGS`. A country listed with `soon: 1` shows as "coming soon".
4. Run `node tools/build_data.js`.

## Disclaimer

LibreWild was made with the help of AI. AI runs in data centres, and new data centres should never be built in nature.

Respect, protect and help nature in every way you can.

## Licence

Copyright (C) 2026 [JP Hakoluoto](https://github.com/jiidu)

This program is free software. You can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License or (at your option) any later version. See [LICENSE](LICENSE).

**Additional term (GPLv3 section 7b):** modified versions and works based on LibreWild must credit the original project and its author with the notice "Based on LibreWild by JP Hakoluoto". The full term is at the end of [LICENSE](LICENSE).

### Third-party content

- **Photos (`images/`):** not covered by the GPL. Each keeps its own licence (CC BY, CC BY-SA, CC0 or public domain). See [CREDITS.md](CREDITS.md).
- **Sound recordings (`sounds/`):**
  - They are *not* covered by the GPL.
  - Each keeps its own licence (CC BY, CC BY-SA, CC0 or public domain). They are distributed alongside the program as separate works.
  - See [CREDITS.md](CREDITS.md) for authors, licences and source pages. Keep that attribution when you redistribute them.
- **Fonts (`fonts/`):** Baloo 2 and Nunito, under the SIL Open Font License 1.1. The licence texts are in `fonts/`. The fonts are hosted with the game, so nothing is loaded from Google.
