# LibreWild

**LibreWild – original project by JP Hakoluoto**

*Formerly known as Luontovisa.*

LibreWild is a browser game for learning nature. Each round shows a picture of a species, and you pick the right one from four choices. A wrong answer can be retried. After a correct answer you hear the species' sound and read a short description of its field marks.

*LibreWild on selainpeli, jossa tunnistetaan lintuja, nisäkkäitä, kasveja, sieniä ja hyönteisiä kuvasta ja äänestä.*

## Features

- **Calm step-by-step start:** pick a language by flag (Finnish, Swedish, English), then a country or all countries, then a game mode, and the game starts.
- **Three game modes**, chosen on their own screen after the country:
  - *By picture:* identify the species from a drawing (all 56 species).
  - *In Latin:* see a scientific name and pick the right animal from four picture cards (40 animals).
  - *By sound:* listen to a sound and pick the right animal (the 34 animals that have a sound).
  - Best scores are kept per mode and country.
- **56 species of Finnish nature:** 18 birds, 11 mammals, 16 plants and fungi, and 11 insects.
- **Drawings:** every picture is a hand-coded inline SVG that shows the species' real field marks.
- **Sounds:**
  - 34 species have a sound.
  - 22 of them are real recordings from Wikimedia Commons.
  - The rest are synthesised with the Web Audio API.
- **Answers:** four choices around the picture, with a retry after a wrong answer. Scores, streaks and a best result are kept per country.
- **Species browser** for learning the field marks before you play.
- **Room for more countries:** Sweden, Norway, the USA and Australia are already listed as "coming soon".

## Running it

The game is a single static page with no build step.

```sh
python -m http.server 8000
# open http://localhost:8000
```

You can also open `index.html` directly in a browser. Some browsers block audio files on `file://` pages, so a local server is the safer choice.

## Project structure

| Path | What it is |
| --- | --- |
| `index.html` | The whole game: styles, SVG drawing generators, species data, translations, sound engine and game logic |
| `favicon.svg` | The LibreWild logo (a leaf-shaped bird), also used as the favicon |
| `sounds/` | Real sound recordings (MP3), one per species |
| `CREDITS.md` | Author and licence of every sound recording |
| `LICENSE` | GNU General Public License v3 |
| `CLAUDE.md` | Notes for working on the project with Claude Code |

### Adding a species

1. Add an entry to the `FI` array in `index.html`. It needs `cat`, `fi`, `en`, `la`, `fact` and `draw`.
2. Add the Swedish name and the English and Swedish descriptions to `TR_SP`.
3. Optionally, add a recording:
   - Put the file in `sounds/`.
   - Add a line to `REC` with the file, credit, source, start offset and gain.
   - List the recording in `CREDITS.md`.
4. Without a recording, you can add a synthesised sound to `SOUNDS`.

### Adding a country

Add a species array and a `REGIONS` entry with the country's names in all three languages, and remove `soon:1`.

## Licence

Copyright (C) 2026 JP Hakoluoto

This program is free software. You can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License or (at your option) any later version. See [LICENSE](LICENSE).

**Additional term (GPLv3 section 7b):** modified versions must keep the attribution "LibreWild – original project by JP Hakoluoto". It must stay in the game's About section and in the README.

### Third-party content

- **Sound recordings (`sounds/`):**
  - They are *not* covered by the GPL.
  - Each keeps its own licence (CC BY, CC BY-SA, CC0 or public domain). They are distributed alongside the program as separate works.
  - See [CREDITS.md](CREDITS.md) for authors, licences and source pages. Keep that attribution when you redistribute them.
- **Fonts:** Baloo 2 and Nunito are loaded from Google Fonts under the SIL Open Font License.
