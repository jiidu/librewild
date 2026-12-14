# LibreWild – notes for Claude Code

- This is a static single-page game. Everything lives in `index.html`, inside one `<script>` block wrapped in `{ }`, so nothing leaks to `window`.
- There is no build step and no dependencies. Test with `python -m http.server` and a browser.
- **Order inside the script:**
  1. SVG helpers and species drawing generators.
  2. Sound synthesis (`SOUNDS`, `playEv`, `bus`) and recording playback (`playSpecies`).
  3. Species data (`FI`) and the recordings map (`REC`).
  4. Translations (`TR_SP` for species, `I18N` for the UI).
  5. Countries (`REGIONS`), then views and game logic.
- **Views:** `langView`, `countryView`, `modeView`, `gameView`, `endView` and `browseView`. `view(id)` switches between them.
- **Game modes:** `MODES` (`pic`, `latin`, `sound`). `MODE_POOL` decides which species each mode uses, and `poolFor(region, mode)` gives the pool.
- **UI text:** every UI string goes through `tr(key)`. Add each new key to all three languages (fi, sv, en).
- **Species names:** `nm(sp)` gives the name in the current language, `sub1(sp)` gives the secondary name, and `factOf(sp)` gives the description.
- **Recordings:**
  - Every recording in `sounds/` needs a line in `CREDITS.md` and a `credit` and `src` in `REC`.
  - Recordings must be under a free licence (CC BY, CC BY-SA, CC0 or public domain).
- **Licence:** GPL-3.0-or-later, with an attribution term. Keep "LibreWild – original project by JP Hakoluoto" in the About section and the README.
- **Versioning:** when releasing, bump `VERSION`, `VDATE` and `CHANGES`. Each `CHANGES` entry is written in fi, sv and en.
