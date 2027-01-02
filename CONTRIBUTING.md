# Contributing to LibreWild

Thank you for helping! LibreWild is free and always will be. Its goal is to teach people about nature and its diversity, and to help them recognise species when they are out in nature.

I make my projects in the hope that others will enjoy them and find them useful too, so contributions of all kinds are welcome and encouraged: ideas, code, translations, photos and recordings. Small contributions matter too, and you don't need to be an expert. If you're unsure about something, just ask.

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
4. If you changed the species or the countries, run `node tools/build_data.js`.
5. Run the tests (Node.js 24 or newer, nothing to install). They find a missing translation, photo or credit, and play the quiz through in every region:
   ```sh
   npm test
   ```
6. Check the code for mistakes, such as misspelt names and unused code (`npm ci` installs ESLint the first time):
   ```sh
   npm ci
   npm run lint
   ```
7. Open a pull request into `dev`. Changes reach `main` only through a pull request from `dev`.

## Rules

- **Licences:** photos and recordings must be under a free licence: CC BY, CC BY-SA, CC0 or public domain. Not "non-commercial" (NC) or "no derivatives" (ND).
- **Credits:** every photo and recording needs a `photo` or `sound` entry in the species record in `js/species/`, and a line in `CREDITS.md` with the author, licence and source page.
- **Recordings:** prepare them with `tools/prepare_audio.py`, so every sound is about 12 seconds long and plays at the same volume.
- **Photos:** WebP, about 800 px wide. Choose a clear photo of a live animal or plant in its natural setting. Never show a dead animal: no caught or landed fish, pinned insects, stuffed animals, museum specimens or dead prey. An old illustration is acceptable only when there is no free photo of the living animal.
- **Texts:** every species and UI text is needed in Finnish, Swedish and English.
- **Code:** readable, formatted JavaScript with comments in English. See "How the code fits together" in the [README](README.md#how-the-code-fits-together).

The code is under the GNU GPL v3 or later. By contributing, you agree that your contribution is released under the same licence. Modified versions must show "Based on LibreWild by JP Hakoluoto" (see the end of [LICENSE](LICENSE)).
