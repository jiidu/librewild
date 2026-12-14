# LibreWild – notes for Claude Code

- This is a static single-page game. Everything lives in `index.html`, inside one `<script>` block wrapped in `{ }`, so nothing leaks to `window`.
- There is no build step and no dependencies. Test with `python -m http.server` and a browser.
- **Language pages:** `fi/`, `sv/` and `en/` hold copies of `index.html` with their own SEO tags (title, description, canonical, hreflang, Open Graph, JSON-LD). Never edit them by hand. After **every** change to `index.html`, run `python tools/lang_pages.py`, and commit the generated pages with the change. `python tools/lang_pages.py --check` tells you if they are out of date. The SEO texts live in `tools/lang_pages.py`; the `<!--SEO-->` block in `index.html` is generated too.
- **Relative paths:** the language pages use `<base href="../">`, so keep asset paths relative to the site root (`images/…`, `sounds/…`, `fonts/…`) and never start them with `/` or `./`.
- **Order inside the script:**
  1. SVG helpers and species drawing generators.
  2. Sound synthesis (`SOUNDS`, `playEv`, `bus`) and recording playback (`playSpecies`).
  3. Species data (`FI`) and the recordings map (`REC`).
  4. Translations (`TR_SP` for species, `I18N` for the UI).
  5. Countries (`REGIONS`), then views and game logic.
- **Views:** `langView`, `countryView`, `modeView`, `gameView`, `endView` and `browseView`. `view(id)` switches between them.
- **Game modes:** `MODES` (`pic`, `latin`, `sound`). `MODE_POOL` decides which species each mode uses, and `poolFor(region, mode)` gives the pool.
- **Code comments:** write them in English.
- **UI text:** every UI string goes through `tr(key)`. Add each new key to all three languages (fi, sv, en).
- **Species names:** `nm(sp)` gives the name in the current language, `sub1(sp)` gives the secondary name, and `factOf(sp)` gives the description.
- **Recordings:**
  - Every recording in `sounds/` needs a line in `CREDITS.md` and a `credit` and `src` in `REC`.
  - Prepare every new recording with `tools/prepare_audio.py`. It cuts about 12 s and normalises loudness, so `REC` has no start offset or gain.
  - Recordings must be under a free licence (CC BY, CC BY-SA, CC0 or public domain).
- **Photos:**
  - Every photo in `images/` needs a line in the photos table of `CREDITS.md` and an entry in `PHOTO` (file, author and licence, Commons page).
  - The same free licences apply as for recordings.
- **Licence:** GPL-3.0-or-later, with an attribution term. The attribution term is at the end of `LICENSE`: modified versions must show "Based on LibreWild by JP Hakoluoto". Keep the GPL text in `LICENSE` unchanged above that term, and keep the author line in the game's About section.
- **Branches:** work on `dev` (or a branch off `dev`). Never commit straight to `main`. Changes reach `main` only through a pull request from `dev`.
- **Versioning:** bump `VERSION`, `VDATE` and `CHANGES` with every set of user-visible changes, but moderately: one bump per pull request, not per commit. Use a patch bump (1.6.0 → 1.6.1) for fixes and small tweaks, and a minor bump (1.6 → 1.7) for new features. Each `CHANGES` entry is written in fi, sv and en. The version shows in the bottom-right corner of the game.
