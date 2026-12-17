/* Views, game logic and events. Loaded last by index.html, after everything it uses. */
/* Uses: hasSound, stopAud, playSpecies, playCorrectFx, playWrongFx, playFanfare, SPK, sndBtn, SFX, setSFX (audio.js); svg (draw.js); tr, nm, sub1, factOf, I18N (i18n.js); flag, GLOBE, REGIONS, ALLSP, NATURE, LANGS (regions.js); $, esc, shuffle, store, st, PRESET, langUrl (state.js); VERSION, VDATE, CHANGES (version.js) */

/* alt stays empty in the quiz so it does not give the answer away; the species browser passes the name */
/* the names under the main name: always the Latin name first, then the secondary name (see sub1) */
const subNames = (sp, sub, latin) => latin(sp.latin) + sub(sub1(sp));

const picOf = (sp, alt = '') => sp.photo ? `<img src="${esc(sp.photo.file)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : sp.draw ? svg(sp.draw()) : '';
/* photos start hidden and fade in when loaded (see .loaded in style.css). Load events do not bubble, so listen in the capture phase.
   A photo that fails to load is shown anyway, so the browser's own broken-image sign stays visible. */
const showPhoto = e => {
  if (e.target.tagName === 'IMG')
    e.target.classList.add('loaded');
};
document.addEventListener('load', showPhoto, true);
document.addEventListener('error', showPhoto, true);

const ROUNDS = 10;
document.body.insertAdjacentHTML('beforeend', `<div class="ver">© 2026 JP Hakoluoto · v${VERSION}</div>`);
const regName = id => id === 'all' ? tr('all') : (REGIONS.find(r => r.id === id) || REGIONS[0]).name[st.lang];
let G = null;

/* game modes: pic = by picture, latin = by scientific name, sound = by sound. The Latin and sound modes use animals only;
   dog breeds are all one species, so they have no Latin question. */
const MODES = ['pic', 'latin', 'sound'];
const isAnimal = sp => sp.group !== 'plant';

const MODE_POOL = {
  pic: () => true,
  latin: sp => isAnimal(sp) && sp.group !== 'dog',
  sound: sp => isAnimal(sp) && hasSound(sp),
};

const modeOf = () => MODES.includes(st.mode) ? st.mode : 'pic';
const regionOf = rid => REGIONS.find(r => r.id === rid) || REGIONS[0];
const poolFor = (rid, mode = modeOf()) => (rid === 'all' ? NATURE : regionOf(rid).species).filter(MODE_POOL[mode]);

/* a game needs the answer and three wrong options; a mode with fewer species in the region cannot be played */
const MIN_POOL = 4;

/* the species count of a country, or the animal count for domestic animals (species and dog breeds together) */
const countText = (rid, n) => rid !== 'all' && regionOf(rid).theme ? tr('nAnimals')(n) : tr('nSpecies')(n);

const MODE_ICON = {
  pic: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="10" r="1.8" fill="currentColor"/><path d="M4 17l5-4.5 3.5 3 3-2.5L20 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  latin: '<span class="laIc">Aa</span>',
  sound: SPK,
};

function applyTexts() {
  document.documentElement.lang = st.lang;
  document.querySelectorAll('[data-t]').forEach(e => {
    e.textContent = tr(e.dataset.t);
  });
  $('brandBtn').setAttribute('aria-label', tr('home'));
  sfxLabel();
}

function sfxLabel() {
  const b = $('sfxBtn'), t = tr(SFX ? 'sfxOn' : 'sfxOff');
  b.setAttribute('aria-pressed', SFX);
  b.setAttribute('aria-label', t);
  b.title = t;
  const ic = SFX ? SPK : SPK.replace(/<path class="w"[^>]*>/g, '').replace('</svg>', '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
  b.innerHTML = ic + `<span class="lbl">${t}</span>`;
}

function renderLang() {
  $('langs').innerHTML = LANGS.map(l => `<button class="lang" data-lang="${l.id}" aria-pressed="${l.id === st.lang}">${flag(l.flag)}<span>${l.name}</span></button>`).join('');
  /* the root page starts in English, like its static texts; a language page starts in its own language */
  /* the root page shows Play only once a language is tapped, so it never goes on in a language not shown */
  $('playBtn').hidden = !PRESET;
  if (PRESET)
    previewLang(st.lang);
  else
    $('regSub').textContent = I18N.en.langTagline;
}

/* shows the language view in the language whose button is pointed at or focused, before it is chosen */
function previewLang(lang) {
  st.lang = lang;
  applyTexts();
  $('regSub').textContent = tr('langTagline');
  $('introText').innerHTML = document.querySelector(`#intro template[data-intro="${lang}"]`).innerHTML;
  document.querySelectorAll('.lang').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('playBtn').hidden = false;
}

for (const type of ['mouseover', 'focusin']) {
  $('langs').addEventListener(type, e => {
    const button = e.target.closest('.lang');
    if (button)
      previewLang(button.dataset.lang);
  });
}

/* goes on from the language view in the chosen language: another language has its own page */
function chooseLang(lang) {
  st.lang = lang;
  store.set('lv-prefs2', st);
  if (lang !== PRESET) {
    location.href = langUrl(lang);
    return;
  }
  renderCountry();
  view('countryView');
}

function credits() {
  /* one list per kind of media (sound, photo): species name, author and licence, link to the Commons page */
  const list = (kind, title, note) => {
    const c = ALLSP.filter(x => x[kind]);
    if (!c.length)
      return '';
    return `<details><summary>${tr(title)} (${c.length})</summary><p>${tr(note)}</p><ul>${c.map(x => `<li><b>${esc(nm(x))}</b>: ${esc(x[kind].credit)} · <a href="https://commons.wikimedia.org/wiki/${encodeURI(x[kind].source.replace(/ /g, '_'))}" target="_blank" rel="noopener">${tr('source')}</a></li>`).join('')}</ul></details>`;
  };
  return list('sound', 'credits', 'creditsNote') + list('photo', 'photoCredits', 'photoCreditsNote');
}

/* an open book, on the species browser button */
const BOOK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6.5v13" stroke="currentColor" stroke-width="2"/></svg>';

/* the species browser: the wild species first, then the domestic animals and the dog breeds under their own headings */
function renderBrowse() {
  const cards = list => list.map(s => card(s) + `<small style="margin-top:6px">${esc(factOf(s))}</small></div></div>`).join('');
  const section = (group, title) => `<h3 class="browseHead">${tr(title)}</h3>` + cards(ALLSP.filter(s => s.group === group));
  $('browseGrid').innerHTML = cards(NATURE) + section('domestic', 'domesticAnimals') + section('dog', 'dogBreeds');
}

function renderCountry() {
  applyTexts();
  $('regSub').textContent = tr('tagline');
  const card = (id, ic, name, info, dis) => `<button class="country${id === 'all' ? ' all' : ''}" data-r="${id}" ${dis ? 'disabled' : ''}>${ic}<div><b>${esc(name)}</b><span>${esc(info)}</span></div></button>`;
  $('countries').innerHTML = card('all', GLOBE, tr('all'), tr('nSpecies')(poolFor('all', 'pic').length)) + REGIONS.map(r => card(r.id, r.icon || flag(r.id), r.name[st.lang], r.soon ? tr('soon') : countText(r.id, poolFor(r.id, 'pic').length), r.soon)).join('');
  const n = k => ALLSP.filter(s => s.group === k).length;
  const a = {
    tot: NATURE.length,
    b: n('bird'),
    m: n('mammal'),
    h: n('herp'),
    f: n('fish'),
    p: n('plant'),
    i: n('insect'),
    k: n('domestic'),
    d: n('dog'),
    s: ALLSP.filter(hasSound).length,
    r: ALLSP.filter(s => s.sound).length,
  };
  const li = st.lang === 'sv' ? 2 : st.lang === 'en' ? 3 : 1;
  $('foot').innerHTML = `<button class="linkish" id="browseBtn">${BOOK}${tr('browse')}</button>
  <details class="about"><summary>${tr('about')} · ${tr('version')} ${VERSION}</summary>
  <p>${tr('purpose')}</p>
  <p>${tr('stats')(a)}</p>
  <p class="small">© 2026 JP Hakoluoto · GPLv3 · ${tr('version')} ${VERSION} (${VDATE}) · <a href="https://github.com/jiidu/librewild" target="_blank" rel="noopener">${tr('sourceCode')}</a></p>
  <details><summary>${tr('changes')}</summary><ul>${CHANGES.map(c => `<li><b>${c[0]}</b> ${esc(c[li])}</li>`).join('')}</ul></details>
  ${credits()}</details>`;
}

function renderMode() {
  applyTexts();
  $('regSub').textContent = tr('tagline');
  $('modeSub').textContent = regName(st.region);
  $('modes').innerHTML = MODES.map(m => `<button class="mode" data-mode="${m}" aria-pressed="${m === modeOf()}"${poolFor(st.region, m).length < MIN_POOL ? ' disabled' : ''}><i aria-hidden="true">${MODE_ICON[m]}</i><b>${tr('mode_' + m)}</b><span>${tr('mode_' + m + '_d')}</span><em>${countText(st.region, poolFor(st.region, m).length)}</em></button>`).join('');
}

let currentView = null;


function view(v) {
  ['langView', 'countryView', 'modeView', 'gameView', 'endView', 'browseView'].forEach(x => $(x).hidden = x !== v);
  $('homeBtn').hidden = !['modeView', 'gameView', 'endView', 'browseView'].includes(v);
  /* the static intro (written by tools/lang_pages.py) shows in the language view only */
  $('intro').hidden = v !== 'langView';
  window.scrollTo(0, 0);
  currentView = v;
  if (v !== 'endView')
    stopRain();
  keepBackEntry();
}

/* Going back: the browser's back button, the phone's back gesture, a swipe to the right and Escape
   all go to the previous view of the game instead of leaving the page.
   The page keeps one extra history entry on top of its own while a view has somewhere to go back to.
   Going back pops that entry; the popstate handler then shows the previous view, which pushes the
   entry again if it can go back further. So the history does not grow however much one plays. */
const PREVIOUS_VIEW = {
  countryView: () => PRESET ? null : 'langView',
  modeView: () => 'countryView',
  gameView: () => 'modeView',
  endView: () => 'modeView',
  browseView: () => 'countryView',
};

function previousView() {
  const previous = PREVIOUS_VIEW[currentView];
  return previous ? previous() : null;
}

function keepBackEntry() {
  const onTop = history.state && history.state.lvBack;
  if (previousView() && !onTop)
    history.pushState({ lvBack: true }, '');
}

function showPreviousView() {
  const previous = previousView();
  if (!previous)
    return;
  stopAud();
  if (previous === 'langView')
    renderLang();
  else if (previous === 'countryView')
    renderCountry();
  else if (previous === 'modeView')
    renderMode();
  view(previous);
}

window.addEventListener('popstate', () => {
  if (!(history.state && history.state.lvBack))
    showPreviousView();
});

/* goes back through the history entry, so the browser and the game stay in step */
function goBack() {
  if (previousView() && history.state && history.state.lvBack)
    history.back();
  else
    showPreviousView();
}

/* a quick horizontal swipe to the right goes back. Swipes that start at the very edge of the
   screen are left to the phone, whose own back gesture starts there and goes through popstate. */
const SWIPE = { edge: 30, minDistance: 70, maxTime: 600 };
let swipeStart = null;

document.addEventListener('touchstart', e => {
  const touch = e.touches[0];
  swipeStart = e.touches.length === 1 && touch.clientX > SWIPE.edge
    ? { x: touch.clientX, y: touch.clientY, time: Date.now() }
    : null;
}, { passive: true });

document.addEventListener('touchend', e => {
  if (!swipeStart)
    return;
  const touch = e.changedTouches[0];
  const dx = touch.clientX - swipeStart.x;
  const dy = Math.abs(touch.clientY - swipeStart.y);
  const quick = Date.now() - swipeStart.time < SWIPE.maxTime;
  swipeStart = null;
  if (quick && dx > SWIPE.minDistance && dy < dx / 2)
    goBack();
}, { passive: true });

const bestKey = () => modeOf() === 'pic' ? `lv-best-${st.region}` : `lv-best-${modeOf()}-${st.region}`;

function startGame(rid) {
  st.region = rid;
  store.set('lv-prefs2', st);
  const pool = poolFor(rid), mode = modeOf();
  const q = shuffle(pool).slice(0, Math.min(ROUNDS, pool.length));
  G = { all: pool, q, i: 0, score: 0, streak: 0, correct: 0, missed: [], done: false, mode };
  $('regSub').textContent = `${regName(rid)} · ${tr('mode_' + mode)}`;
  $('stage').classList.toggle('cards', mode !== 'pic');
  view('gameView');
  round();
}

/* the wrong options look as much like the answer as possible: first species of the same kind
   (trees, butterflies, tits …, see `kind` in js/species/), then of the same group, then any others */
function options(sp) {
  const others = G.all.filter(s => s !== sp);
  const sameKind = shuffle(others.filter(s => sp.kind && s.kind === sp.kind));
  const sameGroup = shuffle(others.filter(s => s.group === sp.group && !sameKind.includes(s)));
  const rest = shuffle(others.filter(s => s.group !== sp.group));
  const wrong = sameKind.concat(sameGroup, rest).slice(0, 3);
  return shuffle([sp].concat(wrong));
}

/* the question above the picture; in the picture mode it depends on the group of the answer */
const PICTURE_QUESTION = { dog: 'q_dog', domestic: 'q_domestic' };
const questionKey = sp => G.mode === 'pic' ? PICTURE_QUESTION[sp.group] || 'q' : 'q_' + G.mode;

function round() {
  stopAud();
  const sp = G.q[G.i];
  $('qTxt').textContent = tr(questionKey(sp));
  G.done = false;
  G.tries = 0;
  G.opts = options(sp);
  $('rTxt').textContent = `${G.i + 1}/${G.q.length}`;
  $('sTxt').textContent = G.score;
  $('kTxt').textContent = G.streak;
  $('progI').style.width = (G.i / G.q.length * 100) + '%';
  const clue = G.mode === 'latin' ? `<div class="pic clue" id="pic"><small>${tr('latinLabel')}</small><div class="laBig" lang="la">${esc(sp.latin)}</div></div>`
    : G.mode === 'sound' ? `<div class="pic clue" id="pic">${sndBtn('q')}</div>`
      : `<div class="pic" id="pic">${picOf(sp)}${hasSound(sp) ? sndBtn('q') : ''}</div>`;
  /* in the Latin and sound modes the options are picture cards; in the Latin mode the options do not show the scientific name */
  const opt = (o, k) => G.mode === 'pic'
    ? `<button class="opt o${k + 1}" data-k="${k}"><span class="n">${k + 1}</span><span class="fi">${esc(nm(o))}</span>${subNames(o, t => `<span class="en">${esc(t)}</span>`, t => `<span class="la">${esc(t)}</span>`)}</button>`
    : `<button class="opt card o${k + 1}" data-k="${k}"><span class="th">${picOf(o)}</span><span class="n">${k + 1}</span><span class="fi">${esc(nm(o))}</span><span class="en">${esc(G.mode === 'latin' ? sub1(o) : o.latin)}</span></button>`;
  $('stage').classList.remove('answered');
  $('stage').innerHTML = clue + G.opts.map(opt).join('');
  $('fb').hidden = true;
  $('hint').textContent = '';
  if (G.mode === 'sound' && SFX)
    setTimeout(() => {
      if (G && G.q[G.i] === sp && !G.done)
        playSpecies(sp, document.querySelector('#pic .snd'));
    }, 350);
}

/* Throws a small burst of confetti pieces and leaves inside the given element.
   Each piece gets its own direction, height, spin and colour as CSS variables; the
   animation itself is in style.css. Nothing is shown when the user prefers reduced motion. */
const CONFETTI_COLOURS = ['#f4a63a', '#5fcf86', '#ffd95e', '#7cc4f0', '#f28bb0', '#a5e07a'];

function confetti(host, amount) {
  if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return;
  const box = document.createElement('div');
  box.className = 'confetti';
  box.setAttribute('aria-hidden', 'true');
  const random = (min, max) => min + Math.random() * (max - min);
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = Math.random() < 0.35 ? 'leaf' : 'bit';
    const up = random(-170, -90);
    piece.style.setProperty('--dx', `${random(-150, 150).toFixed(0)}px`);
    piece.style.setProperty('--up', `${up.toFixed(0)}px`);
    piece.style.setProperty('--fall', `${(up + random(70, 130)).toFixed(0)}px`);
    piece.style.setProperty('--rot', `${random(-540, 540).toFixed(0)}deg`);
    piece.style.setProperty('--c', CONFETTI_COLOURS[i % CONFETTI_COLOURS.length]);
    piece.style.animationDelay = `${random(0, 0.12).toFixed(2)}s`;
    box.appendChild(piece);
  }
  host.appendChild(box);
  setTimeout(() => box.remove(), 1800);
}

/* Confetti rain over the whole page at the end of a game: pieces and leaves fall from the
   top of the screen, each with its own place, size, speed, sway and spin. A good result
   gets a big rain, otherwise a smaller one. The animation is in style.css (#rain). */
function confettiRain(big) {
  stopRain();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return;
  const box = document.createElement('div');
  box.id = 'rain';
  box.setAttribute('aria-hidden', 'true');
  const random = (min, max) => min + Math.random() * (max - min);
  const amount = big ? 140 : 40;
  const spread = big ? 2.6 : 1.2;
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = Math.random() < 0.3 ? 'leaf' : 'bit';
    piece.style.left = `${random(0, 100).toFixed(1)}%`;
    piece.style.setProperty('--sway', `${random(-60, 60).toFixed(0)}px`);
    piece.style.setProperty('--rot', `${random(-720, 720).toFixed(0)}deg`);
    piece.style.setProperty('--size', random(0.7, 1.3).toFixed(2));
    piece.style.setProperty('--c', CONFETTI_COLOURS[i % CONFETTI_COLOURS.length]);
    piece.style.animationDuration = `${random(2.4, 4).toFixed(2)}s`;
    piece.style.animationDelay = `${random(0, spread).toFixed(2)}s`;
    box.appendChild(piece);
  }
  document.body.appendChild(box);
  box._t = setTimeout(stopRain, (spread + 4.2) * 1000);
}

function stopRain() {
  const box = $('rain');
  if (box) {
    clearTimeout(box._t);
    box.remove();
  }
}

function answer(k) {
  if (!G || G.done)
    return;
  const btn = document.querySelector(`.opt[data-k="${k}"]`);
  if (!btn || btn.disabled)
    return;
  const sp = G.q[G.i], ok = G.opts[k] === sp;
  G.tries++;
  if (!ok) {
    btn.disabled = true;
    btn.classList.add('bad');
    playWrongFx();
    if (G.tries === 1) {
      G.streak = 0;
      G.missed.push(sp);
    }
    $('kTxt').textContent = G.streak;
    $('hint').textContent = G.opts.length - G.tries > 1 ? tr('tryAgain') : tr('oneLeft');
    return;
  }
  G.done = true;
  $('hint').textContent = '';
  document.querySelectorAll('.opt').forEach(b => {
    b.disabled = true;
  });
  /* the options disappear: the picture stays alone, with the explanation under it */
  $('stage').classList.add('answered');
  let gain;
  if (G.tries === 1) {
    G.streak++;
    G.correct++;
    gain = 100 + Math.min(G.streak - 1, 5) * 20;
  }
  else
    gain = [0, 0, 50, 25, 0][G.tries] || 0;
  if (G.mode !== 'pic') {
    const p = $('pic');
    p.classList.remove('clue');
    p.innerHTML = picOf(sp) + (hasSound(sp) ? sndBtn('q') : '');
  }
  G.score += gain;
  if (gain)
    $('pic').insertAdjacentHTML('beforeend', `<div class="pop">+${gain}</div>`);
  /* a correct answer plays a short chime; the species' own sound plays only from its button */
  playCorrectFx(G.tries === 1 ? G.streak - 1 : 0);
  $('sTxt').textContent = G.score;
  $('kTxt').textContent = G.streak;
  const last = G.i >= G.q.length - 1;
  const head = G.tries === 1 ? (G.streak > 2 ? tr('okStreak')(G.streak) : tr('ok1')) : G.tries === 2 ? tr('ok2') : G.tries === 3 ? tr('ok3') : tr('ok4');
  $('fb').innerHTML = `<div class="txt"><h3 class="ok"><span class="okTxt">${head}</span></h3><p class="names"><b>${esc(nm(sp))}</b>${subNames(sp, t => ` · ${esc(t)}`, t => ` · <i>${esc(t)}</i>`)}</p><p>${esc(factOf(sp))}</p>${sp.photo ? `<p class="cr">${tr('photoBy')}: ${esc(sp.photo.credit)}</p>` : ''}${sp.sound ? `<p class="cr">${tr('soundBy')}: ${esc(sp.sound.credit)}</p>` : ''}</div><button class="next" id="nextBtn">${last ? tr('results') : tr('next')}</button>`;
  $('fb').hidden = false;
  /* a small burst of confetti and leaves from the "Correct!" heading: more on the first try and on a streak */
  confetti(document.querySelector('#fb .okTxt'), G.tries === 1 ? 14 + Math.min(G.streak, 5) * 2 : 8);
  $('nextBtn').focus({ preventScroll: true });
  if (matchMedia('(max-width:560px)').matches)
    setTimeout(() => $('fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  $('fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function next() {
  if (!G || !G.done)
    return;
  G.i++;
  if (G.i >= G.q.length)
    end();
  else {
    round();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

const card = s => `<div class="mcard"><div class="th">${picOf(s, `${nm(s)} (${s.latin})`)}${hasSound(s) ? sndBtn(ALLSP.indexOf(s), 1) : ''}</div><div class="t"><b>${esc(nm(s))}</b>${subNames(s, t => `<small>${esc(t)}</small>`, t => `<small><i>${esc(t)}</i></small>`)}`;

function end() {
  stopAud();
  const tot = G.q.length, b = store.get(bestKey(), null), isBest = !b || G.score > b.score;
  if (isBest)
    store.set(bestKey(), { score: G.score, correct: G.correct, total: tot });
  const pct = G.correct / tot, m = tr('msgs'), msg = pct === 1 ? m[0] : pct >= .7 ? m[1] : pct >= .4 ? m[2] : m[3];
  $('endView').innerHTML = `<div class="end"><h2>${tr('gameOver')}</h2><div class="big">${G.score}</div><p>${tr('firstTry')(G.correct, tot)}${isBest ? ` · <b style="color:var(--acc)">${tr('newBest')}</b>` : (b ? ` · ${tr('best')(b.score)}` : '')}</p><p>${msg}</p>
 <div class="btns"><button class="go" id="againBtn">${tr('again')}</button><button class="ghost" id="modeBtn">${tr('changeMode')}</button><button class="ghost" id="menuBtn">${tr('changeCountry')}</button></div>
 ${G.missed.length ? `<h3 style="margin-top:34px;font-size:24px">${tr('review')}</h3><div class="missed">${G.missed.map(s => card(s) + '</div></div>').join('')}</div>` : ''}</div>`;
  view('endView');
  /* a big fanfare and confetti rain for a good result, a smaller one otherwise */
  const good = pct >= .7;
  playFanfare(good);
  confettiRain(good);
}

/* events */
document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t)
    return;
  if (t.dataset.s != null) {
    const s = t.dataset.s === 'q' ? G.q[G.i] : ALLSP[+t.dataset.s];
    if (s)
      playSpecies(s, t);
  }
  else if (t.id === 'sfxBtn') {
    setSFX(!SFX);
    store.set('lv-sfx', SFX);
    sfxLabel();
    if (!SFX)
      stopAud();
  }
  else if (t.dataset.mode) {
    st.mode = t.dataset.mode;
    store.set('lv-prefs2', st);
    startGame(st.region);
  }
  else if (t.dataset.lang) {
    /* on a touch screen a tap only picks the language; the Play button under the intro goes on */
    if (matchMedia('(hover: none)').matches)
      previewLang(t.dataset.lang);
    else
      chooseLang(t.dataset.lang);
  }
  else if (t.id === 'playBtn')
    chooseLang(st.lang);
  else if (t.dataset.r) {
    st.region = t.dataset.r;
    store.set('lv-prefs2', st);
    renderMode();
    view('modeView');
  }
  else if (t.id === 'modeBtn') {
    stopAud();
    renderMode();
    view('modeView');
  }
  else if (t.id === 'brandBtn') {
    stopAud();
    renderLang();
    view('langView');
  }
  else if (t.dataset.k != null)
    answer(+t.dataset.k);
  else if (t.id === 'againBtn')
    startGame(st.region);
  else if (t.id === 'nextBtn')
    next();
  else if (t.id === 'browseBtn') {
    renderBrowse();
    view('browseView');
  }
  else if (t.id === 'homeBtn' || t.id === 'menuBtn') {
    stopAud();
    renderCountry();
    view('countryView');
  }
});

/* arrow keys move between the buttons of the current view (languages, regions, game modes, answers, end buttons);
   Enter then presses the focused button like a click */
const NAV_ITEMS = {
  langView: '.lang',
  countryView: '.country, #browseBtn',
  modeView: '.mode',
  gameView: '.opt, #nextBtn',
  endView: '.btns button',
};

const ARROWS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const centre = el => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/* the nearest button in the arrow's direction; movement off the main axis counts double */
function nearestInDirection(from, items, [dx, dy]) {
  const a = centre(from);
  let best = null;
  let bestScore = Infinity;
  for (const el of items) {
    if (el === from)
      continue;
    const b = centre(el);
    const along = (b.x - a.x) * dx + (b.y - a.y) * dy;
    const across = Math.abs((b.x - a.x) * dy + (b.y - a.y) * dx);
    if (along <= 1)
      continue;
    const score = along + across * 2;
    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  }
  return best;
}

function arrowNav(e) {
  const dir = ARROWS[e.key];
  if (!dir || e.altKey || e.ctrlKey || e.metaKey)
    return false;
  const current = Object.keys(NAV_ITEMS).find(id => !$(id).hidden);
  if (!current)
    return false;
  const items = [...$(current).querySelectorAll(NAV_ITEMS[current])].filter(el => !el.disabled && el.offsetParent !== null);
  if (!items.length)
    return false;
  const focused = items.includes(document.activeElement) ? document.activeElement : null;
  /* nothing focused yet: start from the selected button, or the first one */
  const target = focused ? nearestInDirection(focused, items, dir) : (items.find(el => el.getAttribute('aria-pressed') === 'true') || items[0]);
  e.preventDefault();
  if (target)
    target.focus();
  return true;
}

document.addEventListener('keydown', e => {
  if (arrowNav(e))
    return;
  if (e.key === 'Escape' && previousView()) {
    e.preventDefault();
    goBack();
    return;
  }
  if ($('gameView').hidden)
    return;
  if (/^[1-4]$/.test(e.key))
    answer(+e.key - 1);
  else if ((e.key === 'k' || e.key === 'K') && G && hasSound(G.q[G.i]))
    playSpecies(G.q[G.i], document.querySelector('#pic .snd'));
  else if (e.key === 'Enter' && G && G.done && document.activeElement.id !== 'nextBtn') {
    e.preventDefault();
    next();
  }
});

setSFX(store.get('lv-sfx', true));
applyTexts();

/* a few faint leaves drifting down the background, each with its own place,
   size, speed and starting point. The animation is in style.css (#leaves). */
function addBackgroundLeaves() {
  const box = document.createElement('div');
  box.id = 'leaves';
  box.setAttribute('aria-hidden', 'true');
  const count = 7;
  for (let i = 0; i < count; i++) {
    const leaf = document.createElement('span');
    const time = 22 + Math.random() * 16;
    leaf.style.left = `${(i + Math.random() * 0.8) * (100 / count)}%`;
    leaf.style.setProperty('--size', `${(14 + Math.random() * 14).toFixed(0)}px`);
    leaf.style.setProperty('--time', `${time.toFixed(1)}s`);
    leaf.style.setProperty('--delay', `${(-Math.random() * time).toFixed(1)}s`);
    box.appendChild(leaf);
  }
  document.body.appendChild(box);
}
addBackgroundLeaves();

if (PRESET) {
  renderCountry();
  view('countryView');
}
else {
  renderLang();
  view('langView');
}
