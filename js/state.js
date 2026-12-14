/* Small helpers, saved settings and the language of the page. */
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const shuffle = a => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    }
    catch (e) {
      return d;
    }
  }, set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    }
    catch (e) {
    }
  }
};

const st = Object.assign({ lang: 'fi', region: 'fi', mode: 'pic' }, store.get('lv-prefs2', {}));

/* language pages (fi/, sv/, en/) set data-preset on <html>; the root page shows the language choice */
const PRESET = document.documentElement.dataset.preset;

if (PRESET)
  st.lang = PRESET;

/* open the page of a language; relative to <base>, so it works from the root and from a language page.
   A page opened from a file needs the file name, because file:// shows folders as listings. */
const langUrl = l => new URL(l + '/' + (location.protocol === 'file:' ? 'index.html' : ''), document.baseURI).href;
