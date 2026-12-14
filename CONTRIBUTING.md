# Contributing to LibreWild

Thank you for helping! LibreWild is free and always will be. Its goal is to teach people about nature and its diversity.

## Suggestions

Open an [issue](../../issues/new/choose) to:

- suggest a species,
- suggest a country or region,
- report a problem,
- suggest an improvement.

You can write in English, Finnish or Swedish.

## Changing the game

1. Fork the repository, and branch off `dev`.
2. Make your change and test it locally:
   ```sh
   python -m http.server 8000
   # open http://localhost:8000
   ```
3. If you changed `index.html`, regenerate the language pages:
   ```sh
   python tools/lang_pages.py
   ```
4. Open a pull request into `dev`. Changes reach `main` only through a pull request from `dev`.

## Rules

- **Licences:** photos and recordings must be under a free licence: CC BY, CC BY-SA, CC0 or public domain. Not "non-commercial" (NC) or "no derivatives" (ND).
- **Credits:**
  - Every photo needs an entry in `PHOTO`, and every recording an entry in `REC`.
  - Every photo and recording also needs a line in `CREDITS.md`, with the author, licence and source page.
- **Recordings:** prepare them with `tools/prepare_audio.py`, so every sound is about 12 seconds long and plays at the same volume.
- **Photos:** WebP, about 800 px wide. Choose a clear photo of a live animal or plant in its natural setting, not a museum specimen or a drawing.
- **Texts:** every species and UI text is needed in Finnish, Swedish and English.
- **Code comments:** in English.

The code is under the GNU GPL v3 or later. By contributing, you agree that your contribution is released under the same licence. Modified versions must show "Based on LibreWild by JP Hakoluoto" (see the end of [LICENSE](LICENSE)).
