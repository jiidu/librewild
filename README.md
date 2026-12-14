# LibreWild

LibreWild is a browser game for learning nature.

**LibreWild is free, and it always will be.** There are no ads, no purchases and no accounts. The only goal is to spread the joy of nature to as many people as possible.

## Purpose of the project

The purpose of the project is to teach people about nature and its diversity, and to help them learn to value the beauty of the natural world around them. Knowing the names, looks and sounds of the species you meet outdoors is the first step towards caring for them.

## Play it

Play LibreWild online at **[librewild.org](https://librewild.org)** or **[librewild.com](https://librewild.com)**.

You can also run it on your own server if you like. It is a single static page, so any web server will do (see [Running it](#running-it)).

## Features

- **Simple, but with plenty to explore:** the game is easy to start and to play. Pick a language, a country and a game mode, and you are playing. Under the simple surface are three game modes, dozens of species, real recordings and a species browser. It suits the whole family, and it works well for learning at home or at school.
- **Three game modes**, chosen on their own screen after the country:
  - *By picture:* identify the species from a photo (all 76 species).
  - *In Latin:* see a scientific name and pick the right animal from four picture cards (60 animals).
  - *By sound:* listen to a sound and pick the right animal (the 45 animals that have a sound).
  - Best scores are kept per mode and country.
- **76 species of Finnish nature:** 28 birds, 15 mammals, 4 reptiles and amphibians, 2 fish, 16 plants and fungi, and 11 insects.
- **Photos:** every species has a real photo from Wikimedia Commons under a free licence. The game also contains hand-coded SVG drawings of every species.
- **Sounds:**
  - 45 species have a sound.
  - 33 of them are real recordings from Wikimedia Commons.
  - The rest are synthesised with the Web Audio API.
- **Answers:** four choices around the picture, with a retry after a wrong answer. Scores, streaks and a best result are kept per country.
- **Species browser** for learning the field marks before you play.
- **Room for more countries:** Sweden, Norway, the USA and Australia are already listed as "coming soon".

## Updates and suggestions

LibreWild is updated continuously, with new species, countries and features.

Suggestions are welcome through [GitHub issues](https://github.com/jiidu/librewild/issues). You can, for example:

- propose a new country,
- suggest animals, plants or other species to add,
- suggest improvements to the game.

Want to help with code, translations, photos or recordings? See [CONTRIBUTING.md](CONTRIBUTING.md).

## Running it

The game is a single static page with no build step. To host it yourself, copy the files to any static web server.

The language pages `fi/`, `sv/` and `en/` are generated from `index.html` and committed. After changing `index.html`, run `python tools/lang_pages.py` to update them.

```sh
python -m http.server 8000
# open http://localhost:8000
```

You can also open `index.html` directly in a browser. Some browsers block audio files on `file://` pages, so a local server is the safer choice.

## Project structure

| Path | What it is |
| --- | --- |
| `index.html` | The whole game: styles, SVG drawing generators, species data, translations, sound engine and game logic. Also the language choice page at the site root |
| `fi/`, `sv/`, `en/` | Language pages, generated from `index.html` with their own titles, descriptions and hreflang links |
| `tools/lang_pages.py` | Generates the language pages and the SEO tags |
| `tools/prepare_audio.py` | Prepares a recording: cuts, normalises loudness, encodes MP3 |
| `fonts/` | Self-hosted fonts (Baloo 2, Nunito) and their licences |
| `og.png` | The image shown when a link to the game is shared |
| `robots.txt`, `sitemap.xml` | For search engines |
| `favicon.svg` | The LibreWild logo (a leaf-shaped bird), also used as the favicon |
| `sounds/` | Real sound recordings (MP3), one per species |
| `images/` | Species photos (WebP), one per species |
| `CREDITS.md` | Author and licence of every photo and sound recording |
| `LICENSE` | GNU General Public License v3 |
| `CONTRIBUTING.md` | How to suggest changes and contribute |
| `CLAUDE.md` | Notes for working on the project with Claude Code |

### Adding a species

1. Add an entry to the `FI` array in `index.html`. It needs `cat` (`bird`, `mammal`, `herp`, `fish`, `plant` or `insect`), `fi`, `en`, `la` and `fact`.
2. Add the Swedish name and the English and Swedish descriptions to `TR_SP`.
3. Add a photo:
   - Put it in `images/` as WebP, about 800 px wide.
   - Add a line to `PHOTO` with the file, author and licence, and the Commons file.
   - List the photo in `CREDITS.md`.
   - A species without a photo needs a drawing (`draw`) instead.
4. Optionally, add a recording:
   - Prepare it with `python tools/prepare_audio.py SOURCE sounds/NAME.mp3 [START_SECONDS]`. The script cuts about 12 seconds, evens out the loudness and adds fades.
   - Add a line to `REC` with the file, credit and Commons file.
   - List the recording in `CREDITS.md`.
5. Without a recording, you can add a synthesised sound to `SOUNDS`.

### Adding a country

Add a species array and a `REGIONS` entry with the country's names in all three languages, and remove `soon:1`.

## Licence

Copyright (C) 2026 JP Hakoluoto

This program is free software. You can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License or (at your option) any later version. See [LICENSE](LICENSE).

**Additional term (GPLv3 section 7b):** modified versions and works based on LibreWild must credit the original project and its author with the notice "Based on LibreWild by JP Hakoluoto". The full term is at the end of [LICENSE](LICENSE).

### Third-party content

- **Photos (`images/`):** not covered by the GPL. Each keeps its own licence (CC BY, CC BY-SA, CC0 or public domain). See [CREDITS.md](CREDITS.md).
- **Sound recordings (`sounds/`):**
  - They are *not* covered by the GPL.
  - Each keeps its own licence (CC BY, CC BY-SA, CC0 or public domain). They are distributed alongside the program as separate works.
  - See [CREDITS.md](CREDITS.md) for authors, licences and source pages. Keep that attribution when you redistribute them.
- **Fonts (`fonts/`):** Baloo 2 and Nunito, under the SIL Open Font License 1.1. The licence texts are in `fonts/`. The fonts are hosted with the game, so nothing is loaded from Google.
