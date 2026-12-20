/* Small helpers, saved settings and the language of the page. */

/* the element with the given id */
const byId = id => document.getElementById(id);

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/* makes any text safe to put inside HTML */
const escapeHtml = text => String(text).replace(/[&<>"']/g, char => HTML_ESCAPES[char]);

/* a shuffled copy of a list (Fisher-Yates); the list itself is not changed */
function shuffle(list) {
  const result = list.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/* Saved values in localStorage, as JSON. Storage can be missing or full
   (private browsing, blocked cookies), so every error falls back quietly. */
const store = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value == null ? fallback : JSON.parse(value);
    }
    catch (error) {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    }
    catch (error) {
      /* the game works without saving */
    }
  },
};

/* the storage key of the settings; the name is kept so that saved settings survive updates */
const SETTINGS_KEY = 'lv-prefs2';

/* the player's choices: language, region (a country, 'domestic' or 'all') and game mode */
const settings = Object.assign({ lang: 'fi', region: 'fi', mode: 'pic' }, store.get(SETTINGS_KEY, {}));

const saveSettings = () => store.set(SETTINGS_KEY, settings);

/* the language of the page: the language pages (fi/, sv/, en/) set data-preset on <html>.
   The root page has none, and it shows the language choice. */
const PAGE_LANG = document.documentElement.dataset.preset;

if (PAGE_LANG)
  settings.lang = PAGE_LANG;

/* The address of a language's page; relative to <base>, so it works from the root and from a language page.
   A page opened from a file needs the file name, because file:// shows folders as listings. */
function languagePageUrl(lang) {
  const file = location.protocol === 'file:' ? 'index.html' : '';
  return new URL(`${lang}/${file}`, document.baseURI).href;
}
