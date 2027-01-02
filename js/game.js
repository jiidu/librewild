/* Views, game logic and events. Loaded last by index.html, after everything it uses. */
/* Uses: showNotice, stopRecording, playSpecies, playCorrectFx, playWrongFx, playFanfare, SPEAKER_ICON, soundButton, soundOn, setSoundOn (audio.js);
   svg (draw.js); uiText, speciesName, secondaryName, speciesFact, I18N (i18n.js);
   MODES, MODE_FILTER, hasSound (modes.js); flag, GLOBE_ICON, REGIONS, LANGS (regions.js);
   SPECIES_INDEX (data/index.js); loadedSpecies, loadSpecies, regionSpecies (species-store.js);
   byId, escapeHtml, shuffle, store, settings, saveSettings, PAGE_LANG, languagePageUrl (state.js); VERSION, VERSION_DATE, CHANGES (version.js) */

/* ---------- Species pictures and names ---------- */

/* The names under the main name: always the Latin name first, then the secondary name (see secondaryName).
   The two functions wrap each name in its HTML. */
const subNames = (sp, wrapSecondary, wrapLatin) => wrapLatin(sp.latin) + wrapSecondary(secondaryName(sp));

/* The photo of a species, or its drawing if it has no photo.
   alt stays empty in the quiz so it does not give the answer away; the species browser passes the name. */
function pictureHtml(sp, alt = '') {
  if (sp.photo)
    return `<img src="${escapeHtml(sp.photo.file)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`;
  if (sp.draw)
    return svg(sp.draw());
  return '';
}

/* Photos start hidden and fade in when loaded (see .loaded in style.css). Load events do not bubble, so listen in the capture phase.
   A photo that fails to load is shown anyway, so the browser's own broken-image sign stays visible. */
function showPhoto(event) {
  if (event.target.tagName === 'IMG')
    event.target.classList.add('loaded');
}

document.addEventListener('load', showPhoto, true);
document.addEventListener('error', showPhoto, true);

document.body.insertAdjacentHTML('beforeend', `<div class="ver">© 2026 JP Hakoluoto · v${VERSION}</div>`);

/* ---------- Regions and game modes ---------- */

/* questions in one game */
const ROUNDS = 10;

/* a game needs the answer and three wrong options; a mode with fewer species in the region cannot be played */
const MIN_POOL = 4;

const findRegion = id => REGIONS.find(region => region.id === id) || REGIONS[0];
const regionName = id => id === 'all' ? uiText('all') : findRegion(id).name[settings.lang];

const currentMode = () => MODES.includes(settings.mode) ? settings.mode : 'pic';

/* the species a game in the region and mode is played with; the region's species must be loaded */
const speciesPool = (regionId, mode = currentMode()) => regionSpecies(regionId).filter(MODE_FILTER[mode]);

/* how many species the region has in the mode, also before they are loaded */
const speciesCount = (regionId, mode) => SPECIES_INDEX.regions[regionId].counts[mode];

/* Loads the species of the regions after a button is pressed, and returns whether it succeeded.
   The button shows that it is working, and a notice tells if the species did not load. */
async function loadAfterPress(button, ...regionIds) {
  button.setAttribute('aria-busy', 'true');
  try {
    await loadSpecies(...regionIds);
    return true;
  }
  catch (error) {
    console.error(error);
    showNotice('loadFailed');
    return false;
  }
  finally {
    button.removeAttribute('aria-busy');
  }
}

/* the species count of a country, or the animal count for domestic animals (species and dog breeds together) */
function countText(regionId, count) {
  const isTheme = regionId !== 'all' && findRegion(regionId).theme;
  return isTheme ? uiText('nAnimals')(count) : uiText('nSpecies')(count);
}

const MODE_ICON = {
  pic: '<svg viewBox="0 0 24 24">'
    + '<rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/>'
    + '<circle cx="9" cy="10" r="1.8" fill="currentColor"/>'
    + '<path d="M4 17l5-4.5 3.5 3 3-2.5L20 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
    + '</svg>',
  latin: '<span class="laIc">Aa</span>',
  sound: SPEAKER_ICON,
};

/* the speaker icon with a cross instead of the sound waves, for "sound off" */
const SPEAKER_OFF_ICON = SPEAKER_ICON
  .replace(/<path class="w"[^>]*>/g, '')
  .replace('</svg>', '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');

/* an open book, on the species browser button */
const BOOK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true">'
  + '<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
  + '<path d="M12 6.5v13" stroke="currentColor" stroke-width="2"/>'
  + '</svg>';

/* ---------- Texts and the language view ---------- */

/* puts the texts of the current language on the page */
function applyTexts() {
  document.documentElement.lang = settings.lang;
  document.querySelectorAll('[data-t]').forEach(element => {
    element.textContent = uiText(element.dataset.t);
  });
  byId('brandBtn').setAttribute('aria-label', uiText('home'));
  updateSoundButton();
}

/* the sound on/off button in the header */
function updateSoundButton() {
  const button = byId('sfxBtn');
  const label = uiText(soundOn ? 'sfxOn' : 'sfxOff');
  button.setAttribute('aria-pressed', soundOn);
  button.setAttribute('aria-label', label);
  button.title = label;
  const icon = soundOn ? SPEAKER_ICON : SPEAKER_OFF_ICON;
  button.innerHTML = icon + `<span class="lbl">${label}</span>`;
}

function renderLanguages() {
  byId('langs').innerHTML = LANGS
    .map(lang => `<button class="lang" data-lang="${lang.id}" aria-pressed="${lang.id === settings.lang}">${flag(lang.flag)}<span>${lang.name}</span></button>`)
    .join('');
  /* The root page starts in English, like its static texts; a language page starts in its own language.
     The root page shows Play only once a language is tapped, so it never goes on in a language not shown. */
  byId('playBtn').hidden = !PAGE_LANG;
  if (PAGE_LANG)
    previewLanguage(settings.lang);
  else
    byId('regSub').textContent = I18N.en.langTagline;
}

/* shows the language view in the language whose button is pointed at or focused, before it is chosen */
function previewLanguage(lang) {
  settings.lang = lang;
  applyTexts();
  byId('regSub').textContent = uiText('langTagline');
  byId('introText').innerHTML = document.querySelector(`#intro template[data-intro="${lang}"]`).innerHTML;
  document.querySelectorAll('.lang').forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === lang));
  byId('playBtn').hidden = false;
}

for (const type of ['mouseover', 'focusin']) {
  byId('langs').addEventListener(type, event => {
    const button = event.target.closest('.lang');
    if (button)
      previewLanguage(button.dataset.lang);
  });
}

/* goes on from the language view in the chosen language: another language has its own page */
function chooseLanguage(lang) {
  settings.lang = lang;
  saveSettings();
  if (lang !== PAGE_LANG) {
    location.href = languagePageUrl(lang);
    return;
  }
  renderCountries();
  showView('countryView');
}

/* ---------- The country view, the about section and the species browser ---------- */

/* everything in the game, for the species browser and the credits */
const ALL_REGIONS = ['all', 'domestic'];
const allSpecies = () => ALL_REGIONS.flatMap(regionSpecies);

/* One closed list per kind of media (sound, photo). It is filled when it is opened (fillCredits). */
function creditList(media, titleKey, noteKey) {
  return `<details data-credits="${media}"><summary>${uiText(titleKey)} (${SPECIES_INDEX.media[media]})</summary>`
    + `<p>${uiText(noteKey)}</p><ul></ul></details>`;
}

function credits() {
  return creditList('sound', 'credits', 'creditsNote') + creditList('photo', 'photoCredits', 'photoCreditsNote');
}

/* species name, author and licence, link to the Commons page */
function creditItem(sp, { source, credit }) {
  const commonsPage = 'https://commons.wikimedia.org/wiki/' + encodeURI(source.replace(/ /g, '_'));
  return `<li><b>${escapeHtml(speciesName(sp))}</b>: ${escapeHtml(credit)} · `
    + `<a href="${commonsPage}" target="_blank" rel="noopener">${uiText('source')}</a></li>`;
}

async function fillCredits(details) {
  const list = details.querySelector('ul');
  if (list.children.length)
    return;
  if (!await loadAfterPress(details, ...ALL_REGIONS)) {
    details.open = false;
    return;
  }
  const { credits: media } = details.dataset;
  list.innerHTML = allSpecies().filter(sp => sp[media]).map(sp => creditItem(sp, sp[media])).join('');
}

/* toggle events do not bubble, so listen in the capture phase */
document.addEventListener('toggle', event => {
  if (event.target.open && event.target.dataset.credits)
    fillCredits(event.target);
}, true);

/* The start of a species card: picture, sound button and names.
   It leaves the text box and the card open, so the caller can add more and closes them with '</div></div>'. */
function speciesCardStart(sp) {
  const sound = hasSound(sp) ? soundButton(sp.id, 1) : '';
  const names = subNames(sp, name => `<small>${escapeHtml(name)}</small>`, latin => `<small><i>${escapeHtml(latin)}</i></small>`);
  return `<div class="mcard"><div class="th">${pictureHtml(sp, `${speciesName(sp)} (${sp.latin})`)}${sound}</div>`
    + `<div class="t"><b>${escapeHtml(speciesName(sp))}</b>${names}`;
}

/* the species browser: the wild species first, then the domestic animals and the dog breeds under their own headings */
function renderBrowser() {
  const cards = list => list
    .map(sp => speciesCardStart(sp) + `<small style="margin-top:6px">${escapeHtml(speciesFact(sp))}</small></div></div>`)
    .join('');
  const section = (group, titleKey) => `<h3 class="browseHead">${uiText(titleKey)}</h3>`
    + cards(regionSpecies('domestic').filter(sp => sp.group === group));
  byId('browseGrid').innerHTML = cards(regionSpecies('all')) + section('domestic', 'domesticAnimals') + section('dog', 'dogBreeds');
}

/* a button of a region in the country view */
function regionButton(id, icon, name, info, disabled) {
  return `<button class="country${id === 'all' ? ' all' : ''}" data-r="${id}" ${disabled ? 'disabled' : ''}>`
    + `${icon}<div><b>${escapeHtml(name)}</b><span>${escapeHtml(info)}</span></div></button>`;
}

/* the counts in the about section (see `stats` in i18n.js) */
function speciesCounts() {
  const { groups, media } = SPECIES_INDEX;
  /* every sound is a real recording */
  return { total: speciesCount('all', 'pic'), ...groups, withSound: media.sound, recordings: media.sound };
}

/* the column of the current language in a CHANGES entry: [version, Finnish, Swedish, English] */
const CHANGE_COLUMN = { fi: 1, sv: 2, en: 3 };

function renderCountries() {
  applyTexts();
  byId('regSub').textContent = uiText('tagline');
  const allCountries = regionButton('all', GLOBE_ICON, uiText('all'), uiText('nSpecies')(speciesCount('all', 'pic')));
  const regions = REGIONS.map(region => {
    const info = region.soon ? uiText('soon') : countText(region.id, speciesCount(region.id, 'pic'));
    return regionButton(region.id, region.icon || flag(region.id), region.name[settings.lang], info, region.soon);
  });
  byId('countries').innerHTML = allCountries + regions.join('');

  const column = CHANGE_COLUMN[settings.lang] || 1;
  const changes = CHANGES.map(change => `<li><b>${change[0]}</b> ${escapeHtml(change[column])}</li>`).join('');
  const sourceLink = `<a href="https://github.com/jiidu/librewild" target="_blank" rel="noopener">${uiText('sourceCode')}</a>`;
  byId('foot').innerHTML = `<button class="linkish" id="browseBtn">${BOOK_ICON}${uiText('browse')}</button>
  <details class="about"><summary>${uiText('about')} · ${uiText('version')} ${VERSION}</summary>
  <p>${uiText('purpose')}</p>
  <p>${uiText('stats')(speciesCounts())}</p>
  <p class="small">© 2026 JP Hakoluoto · GPLv3 · ${uiText('version')} ${VERSION} (${VERSION_DATE}) · ${sourceLink}</p>
  <details><summary>${uiText('changes')}</summary><ul>${changes}</ul></details>
  ${credits()}</details>`;
}

/* ---------- The game mode view ---------- */

function renderModes() {
  applyTexts();
  byId('regSub').textContent = uiText('tagline');
  byId('modeSub').textContent = regionName(settings.region);
  byId('modes').innerHTML = MODES.map(mode => {
    const count = speciesCount(settings.region, mode);
    return `<button class="mode" data-mode="${mode}" aria-pressed="${mode === currentMode()}"${count < MIN_POOL ? ' disabled' : ''}>`
      + `<i aria-hidden="true">${MODE_ICON[mode]}</i>`
      + `<b>${uiText('mode_' + mode)}</b>`
      + `<span>${uiText('mode_' + mode + '_d')}</span>`
      + `<em>${countText(settings.region, count)}</em>`
      + '</button>';
  }).join('');
}

/* ---------- Views and going back ---------- */

const VIEWS = ['langView', 'countryView', 'modeView', 'gameView', 'endView', 'browseView'];

/* the views that show the menu button in the header */
const VIEWS_WITH_MENU = ['modeView', 'gameView', 'endView', 'browseView'];

let currentView = null;

/* shows one view and hides the others */
function showView(viewId) {
  VIEWS.forEach(id => byId(id).hidden = id !== viewId);
  byId('homeBtn').hidden = !VIEWS_WITH_MENU.includes(viewId);
  /* the static intro (written by tools/lang_pages.py) shows in the language view only */
  byId('intro').hidden = viewId !== 'langView';
  window.scrollTo(0, 0);
  currentView = viewId;
  if (viewId !== 'endView')
    stopConfettiRain();
  keepBackEntry();
}

/* Going back: the browser's back button, the phone's back gesture, a swipe to the right and Escape
   all go to the previous view of the game instead of leaving the page.
   The page keeps one extra history entry on top of its own while a view has somewhere to go back to.
   Going back pops that entry; the popstate handler then shows the previous view, which pushes the
   entry again if it can go back further. So the history does not grow however much one plays. */
const PREVIOUS_VIEW = {
  countryView: () => PAGE_LANG ? null : 'langView',
  modeView: () => 'countryView',
  gameView: () => 'modeView',
  endView: () => 'modeView',
  browseView: () => 'countryView',
};

function previousView() {
  const previous = PREVIOUS_VIEW[currentView];
  return previous ? previous() : null;
}

/* the history entry is ours when its state has lvBack */
const backEntryOnTop = () => !!(history.state && history.state.lvBack);

function keepBackEntry() {
  if (previousView() && !backEntryOnTop())
    history.pushState({ lvBack: true }, '');
}

function showPreviousView() {
  const previous = previousView();
  if (!previous)
    return;
  stopRecording();
  if (previous === 'langView')
    renderLanguages();
  else if (previous === 'countryView')
    renderCountries();
  else if (previous === 'modeView')
    renderModes();
  showView(previous);
}

window.addEventListener('popstate', () => {
  if (!backEntryOnTop())
    showPreviousView();
});

/* goes back through the history entry, so the browser and the game stay in step */
function goBack() {
  if (previousView() && backEntryOnTop())
    history.back();
  else
    showPreviousView();
}

/* A quick horizontal swipe to the right goes back. Swipes that start at the very edge of the
   screen are left to the phone, whose own back gesture starts there and goes through popstate. */
const SWIPE = { edge: 30, minDistance: 70, maxTime: 600 };
let swipeStart = null;

document.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  swipeStart = event.touches.length === 1 && touch.clientX > SWIPE.edge
    ? { x: touch.clientX, y: touch.clientY, time: Date.now() }
    : null;
}, { passive: true });

document.addEventListener('touchend', event => {
  if (!swipeStart)
    return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - swipeStart.x;
  const dy = Math.abs(touch.clientY - swipeStart.y);
  const quick = Date.now() - swipeStart.time < SWIPE.maxTime;
  swipeStart = null;
  if (quick && dx > SWIPE.minDistance && dy < dx / 2)
    goBack();
}, { passive: true });

/* ---------- Playing ---------- */

/* The game being played:
   pool       the species of the region and mode, where the wrong options come from
   questions  the species asked, in order
   index      the number of the current question, from 0
   score, streak, correct (answers right on the first try), missed (species not right on the first try)
   answered   whether the current question has been answered right
   tries      answers given to the current question
   options    the four species to choose from in each question, in the order of the questions
   preloaded  the pictures loaded ahead, by file; kept here so the browser does not drop them */
let game = null;

const currentSpecies = () => game.questions[game.index];
const currentOptions = () => game.options[game.index];

/* the storage key of the best score; the picture mode keeps the key of the time before the other modes */
function bestScoreKey() {
  const mode = currentMode();
  return mode === 'pic' ? `lv-best-${settings.region}` : `lv-best-${mode}-${settings.region}`;
}

/* the species of the region must be loaded (see chooseMode) */
function startGame(regionId) {
  settings.region = regionId;
  saveSettings();
  const pool = speciesPool(regionId);
  const mode = currentMode();
  const questions = shuffle(pool).slice(0, Math.min(ROUNDS, pool.length));
  game = { pool, questions, index: 0, score: 0, streak: 0, correct: 0, missed: [], answered: false, mode, preloaded: new Map() };
  game.options = questions.map(answerOptions);
  byId('regSub').textContent = `${regionName(regionId)} · ${uiText('mode_' + mode)}`;
  byId('stage').classList.toggle('cards', mode !== 'pic');
  showView('gameView');
  showQuestion();
}

/* The wrong options look as much like the answer as possible: first species of the same kind
   (trees, butterflies, tits …, see `kind` in js/species/), then of the same group, then any others. */
function answerOptions(sp) {
  const others = game.pool.filter(other => other !== sp);
  const sameKind = shuffle(others.filter(other => sp.kind && other.kind === sp.kind));
  const sameGroup = shuffle(others.filter(other => other.group === sp.group && !sameKind.includes(other)));
  const rest = shuffle(others.filter(other => other.group !== sp.group));
  const wrong = sameKind.concat(sameGroup, rest).slice(0, 3);
  return shuffle([sp].concat(wrong));
}

/* the question above the picture; in the picture mode it depends on the group of the answer */
const PICTURE_QUESTION = { dog: 'q_dog', domestic: 'q_domestic' };
const questionKey = sp => game.mode === 'pic' ? PICTURE_QUESTION[sp.group] || 'q' : 'q_' + game.mode;

/* the clue of the question: the scientific name, a sound button or the picture */
function clueHtml(sp) {
  if (game.mode === 'latin')
    return `<div class="pic clue" id="pic"><small>${uiText('latinLabel')}</small><div class="laBig" lang="la">${escapeHtml(sp.latin)}</div></div>`;
  if (game.mode === 'sound')
    return `<div class="pic clue" id="pic">${soundButton('q')}</div>`;
  return `<div class="pic" id="pic">${pictureHtml(sp)}${hasSound(sp) ? soundButton('q') : ''}</div>`;
}

/* An answer option. In the picture mode it is a name; in the Latin and sound modes it is a picture card.
   In the Latin mode the options do not show the scientific name. */
function optionHtml(sp, i) {
  const number = `<span class="n">${i + 1}</span>`;
  const name = `<span class="fi">${escapeHtml(speciesName(sp))}</span>`;
  if (game.mode === 'pic') {
    const names = subNames(sp, secondary => `<span class="en">${escapeHtml(secondary)}</span>`, latin => `<span class="la">${escapeHtml(latin)}</span>`);
    return `<button class="opt o${i + 1}" data-k="${i}">${number}${name}${names}</button>`;
  }
  const subName = game.mode === 'latin' ? secondaryName(sp) : sp.latin;
  return `<button class="opt card o${i + 1}" data-k="${i}"><span class="th">${pictureHtml(sp)}</span>${number}${name}`
    + `<span class="en">${escapeHtml(subName)}</span></button>`;
}

/* the scoreboard above the question */
function updateScoreboard() {
  byId('sTxt').textContent = game.score;
  byId('kTxt').textContent = game.streak;
}

/* How many questions ahead the pictures are loaded: enough for a fast player, without using mobile data
   for a whole game that may be left unfinished (the Latin and sound modes show four pictures a question). */
const PRELOAD_QUESTIONS = 3;

/* loads the pictures of the next questions in the background, after those of the current one */
function preloadPictures() {
  const next = game.index + 1;
  const end = next + PRELOAD_QUESTIONS;
  const species = game.mode === 'pic' ? game.questions.slice(next, end) : game.options.slice(next, end).flat();
  species
    .filter(sp => sp.photo && !game.preloaded.has(sp.photo.file))
    .forEach(sp => {
      const image = new Image();
      image.fetchPriority = 'low';
      image.src = sp.photo.file;
      game.preloaded.set(sp.photo.file, image);
    });
}

function showQuestion() {
  stopRecording();
  const sp = currentSpecies();
  byId('qTxt').textContent = uiText(questionKey(sp));
  game.answered = false;
  game.tries = 0;
  byId('rTxt').textContent = `${game.index + 1}/${game.questions.length}`;
  updateScoreboard();
  byId('progI').style.width = (game.index / game.questions.length * 100) + '%';
  byId('stage').classList.remove('answered');
  byId('stage').innerHTML = clueHtml(sp) + currentOptions().map(optionHtml).join('');
  byId('fb').hidden = true;
  byId('hint').textContent = '';
  preloadPictures();
  /* the sound mode plays the sound on its own, if the question is still open when the view has settled */
  if (game.mode === 'sound' && soundOn) {
    setTimeout(() => {
      if (game && currentSpecies() === sp && !game.answered)
        playSpecies(sp, document.querySelector('#pic .snd'));
    }, 350);
  }
}

/* ---------- Confetti ---------- */

const CONFETTI_COLOURS = ['#f4a63a', '#5fcf86', '#ffd95e', '#7cc4f0', '#f28bb0', '#a5e07a'];

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const randomBetween = (min, max) => min + Math.random() * (max - min);

/* Throws a small burst of confetti pieces and leaves inside the given element.
   Each piece gets its own direction, height, spin and colour as CSS variables; the
   animation itself is in style.css. Nothing is shown when the user prefers reduced motion. */
function confetti(host, amount) {
  if (!host || prefersReducedMotion())
    return;
  const box = document.createElement('div');
  box.className = 'confetti';
  box.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = Math.random() < 0.35 ? 'leaf' : 'bit';
    const up = randomBetween(-170, -90);
    piece.style.setProperty('--dx', `${randomBetween(-150, 150).toFixed(0)}px`);
    piece.style.setProperty('--up', `${up.toFixed(0)}px`);
    piece.style.setProperty('--fall', `${(up + randomBetween(70, 130)).toFixed(0)}px`);
    piece.style.setProperty('--rot', `${randomBetween(-540, 540).toFixed(0)}deg`);
    piece.style.setProperty('--c', CONFETTI_COLOURS[i % CONFETTI_COLOURS.length]);
    piece.style.animationDelay = `${randomBetween(0, 0.12).toFixed(2)}s`;
    box.appendChild(piece);
  }
  host.appendChild(box);
  setTimeout(() => box.remove(), 1800);
}

/* Confetti rain over the whole page at the end of a game: pieces and leaves fall from the
   top of the screen, each with its own place, size, speed, sway and spin. A good result
   gets a big rain, otherwise a smaller one. The animation is in style.css (#rain). */
function confettiRain(big) {
  stopConfettiRain();
  if (prefersReducedMotion())
    return;
  const box = document.createElement('div');
  box.id = 'rain';
  box.setAttribute('aria-hidden', 'true');
  const amount = big ? 140 : 40;
  /* the seconds over which the pieces start falling */
  const spread = big ? 2.6 : 1.2;
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = Math.random() < 0.3 ? 'leaf' : 'bit';
    piece.style.left = `${randomBetween(0, 100).toFixed(1)}%`;
    piece.style.setProperty('--sway', `${randomBetween(-60, 60).toFixed(0)}px`);
    piece.style.setProperty('--rot', `${randomBetween(-720, 720).toFixed(0)}deg`);
    piece.style.setProperty('--size', randomBetween(0.7, 1.3).toFixed(2));
    piece.style.setProperty('--c', CONFETTI_COLOURS[i % CONFETTI_COLOURS.length]);
    piece.style.animationDuration = `${randomBetween(2.4, 4).toFixed(2)}s`;
    piece.style.animationDelay = `${randomBetween(0, spread).toFixed(2)}s`;
    box.appendChild(piece);
  }
  document.body.appendChild(box);
  box.removeTimer = setTimeout(stopConfettiRain, (spread + 4.2) * 1000);
}

function stopConfettiRain() {
  const box = byId('rain');
  if (box) {
    clearTimeout(box.removeTimer);
    box.remove();
  }
}

/* ---------- Answering ---------- */

/* points for a right answer on the second, third and fourth try */
const LATE_POINTS = [0, 0, 50, 25, 0];

/* the heading of the feedback after a right answer */
function feedbackHeading() {
  if (game.tries === 1)
    return game.streak > 2 ? uiText('okStreak')(game.streak) : uiText('ok1');
  if (game.tries === 2)
    return uiText('ok2');
  if (game.tries === 3)
    return uiText('ok3');
  return uiText('ok4');
}

/* the feedback under the picture: heading, names, field marks, credits and the next button */
function feedbackHtml(sp) {
  const isLast = game.index >= game.questions.length - 1;
  const names = subNames(sp, secondary => ` · ${escapeHtml(secondary)}`, latin => ` · <i>${escapeHtml(latin)}</i>`);
  const photoCredit = sp.photo ? `<p class="cr">${uiText('photoBy')}: ${escapeHtml(sp.photo.credit)}</p>` : '';
  const soundCredit = sp.sound ? `<p class="cr">${uiText('soundBy')}: ${escapeHtml(sp.sound.credit)}</p>` : '';
  return '<div class="txt">'
    + `<h3 class="ok"><span class="okTxt">${feedbackHeading()}</span></h3>`
    + `<p class="names"><b>${escapeHtml(speciesName(sp))}</b>${names}</p>`
    + `<p>${escapeHtml(speciesFact(sp))}</p>`
    + photoCredit + soundCredit
    + '</div>'
    + `<button class="next" id="nextBtn">${isLast ? uiText('results') : uiText('next')}</button>`;
}

function wrongAnswer(button, sp) {
  button.disabled = true;
  button.classList.add('bad');
  playWrongFx();
  if (game.tries === 1) {
    game.streak = 0;
    game.missed.push(sp);
  }
  byId('kTxt').textContent = game.streak;
  const optionsLeft = currentOptions().length - game.tries;
  byId('hint').textContent = optionsLeft > 1 ? uiText('tryAgain') : uiText('oneLeft');
}

function rightAnswer(sp) {
  game.answered = true;
  byId('hint').textContent = '';
  document.querySelectorAll('.opt').forEach(button => {
    button.disabled = true;
  });
  /* the options disappear: the picture stays alone, with the explanation under it */
  byId('stage').classList.add('answered');

  let points;
  if (game.tries === 1) {
    game.streak++;
    game.correct++;
    /* 100 points, and 20 more for each answer of a streak, up to 200 */
    points = 100 + Math.min(game.streak - 1, 5) * 20;
  }
  else
    points = LATE_POINTS[game.tries] || 0;

  /* in the Latin and sound modes the clue turns into the picture of the species */
  if (game.mode !== 'pic') {
    const picture = byId('pic');
    picture.classList.remove('clue');
    picture.innerHTML = pictureHtml(sp) + (hasSound(sp) ? soundButton('q') : '');
  }
  game.score += points;
  if (points)
    byId('pic').insertAdjacentHTML('beforeend', `<div class="pop">+${points}</div>`);
  /* a correct answer plays a short chime; the species' own sound plays only from its button */
  playCorrectFx(game.tries === 1 ? game.streak - 1 : 0);
  updateScoreboard();

  const feedback = byId('fb');
  feedback.innerHTML = feedbackHtml(sp);
  feedback.hidden = false;
  /* a small burst of confetti and leaves from the "Correct!" heading: more on the first try and on a streak */
  confetti(document.querySelector('#fb .okTxt'), game.tries === 1 ? 14 + Math.min(game.streak, 5) * 2 : 8);
  byId('nextBtn').focus({ preventScroll: true });
  if (matchMedia('(max-width:560px)').matches)
    setTimeout(() => feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  feedback.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* answers the current question with option number `i` (from 0) */
function answer(i) {
  if (!game || game.answered)
    return;
  const button = document.querySelector(`.opt[data-k="${i}"]`);
  if (!button || button.disabled)
    return;
  const sp = currentSpecies();
  game.tries++;
  if (currentOptions()[i] === sp)
    rightAnswer(sp);
  else
    wrongAnswer(button, sp);
}

function nextQuestion() {
  if (!game || !game.answered)
    return;
  game.index++;
  if (game.index >= game.questions.length)
    showResults();
  else {
    showQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* ---------- Results ---------- */

/* the message under the score, by the share of answers right on the first try */
function resultMessage(share) {
  const messages = uiText('msgs');
  if (share === 1)
    return messages[0];
  if (share >= 0.7)
    return messages[1];
  if (share >= 0.4)
    return messages[2];
  return messages[3];
}

function showResults() {
  stopRecording();
  const total = game.questions.length;
  const best = store.get(bestScoreKey(), null);
  const isBest = !best || game.score > best.score;
  if (isBest)
    store.set(bestScoreKey(), { score: game.score, correct: game.correct, total });
  const share = game.correct / total;

  let bestText = '';
  if (isBest)
    bestText = ` · <b style="color:var(--acc)">${uiText('newBest')}</b>`;
  else if (best)
    bestText = ` · ${uiText('best')(best.score)}`;
  const review = game.missed.length
    ? `<h3 style="margin-top:34px;font-size:24px">${uiText('review')}</h3>`
      + `<div class="missed">${game.missed.map(sp => speciesCardStart(sp) + '</div></div>').join('')}</div>`
    : '';

  byId('endView').innerHTML = `<div class="end"><h2>${uiText('gameOver')}</h2><div class="big">${game.score}</div>`
    + `<p>${uiText('firstTry')(game.correct, total)}${bestText}</p><p>${resultMessage(share)}</p>
 <div class="btns">`
    + `<button class="go" id="againBtn">${uiText('again')}</button>`
    + `<button class="ghost" id="modeBtn">${uiText('changeMode')}</button>`
    + `<button class="ghost" id="menuBtn">${uiText('changeCountry')}</button>`
    + `</div>
 ${review}</div>`;
  showView('endView');
  /* a big fanfare and confetti rain for a good result, a smaller one otherwise */
  const good = share >= 0.7;
  playFanfare(good);
  confettiRain(good);
}

/* ---------- Clicks ---------- */

/* The species start loading here, while the player chooses a mode. If that fails, chooseMode tries again and tells. */
function chooseRegion(regionId) {
  settings.region = regionId;
  saveSettings();
  loadSpecies(regionId).catch(error => console.warn(error));
  renderModes();
  showView('modeView');
}

async function chooseMode(mode, button) {
  const { region } = settings;
  settings.mode = mode;
  saveSettings();
  const loaded = await loadAfterPress(button, region);
  /* the player may have gone back or chosen another mode while the species were loading */
  if (loaded && currentView === 'modeView' && settings.region === region && settings.mode === mode)
    startGame(region);
}

async function openBrowser(button) {
  if (await loadAfterPress(button, ...ALL_REGIONS) && currentView === 'countryView') {
    renderBrowser();
    showView('browseView');
  }
}

function toggleSound() {
  setSoundOn(!soundOn);
  store.set('lv-sfx', soundOn);
  updateSoundButton();
  if (!soundOn)
    stopRecording();
}

/* opens the game mode view, the country view or the language view */
function openModes() {
  stopRecording();
  renderModes();
  showView('modeView');
}

function openCountries() {
  stopRecording();
  renderCountries();
  showView('countryView');
}

function openLanguages() {
  stopRecording();
  renderLanguages();
  showView('langView');
}

/* the buttons that are known by their id */
const BUTTON_ACTIONS = {
  sfxBtn: toggleSound,
  playBtn: () => chooseLanguage(settings.lang),
  modeBtn: openModes,
  brandBtn: openLanguages,
  againBtn: () => startGame(settings.region),
  nextBtn: nextQuestion,
  browseBtn: openBrowser,
  homeBtn: openCountries,
  menuBtn: openCountries,
};

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button)
    return;
  const data = button.dataset;
  if (data.s != null) {
    /* a sound button: 'q' is the species of the question, otherwise it has the id of a species */
    const sp = data.s === 'q' ? currentSpecies() : loadedSpecies.get(data.s);
    if (sp)
      playSpecies(sp, button);
  }
  else if (data.mode)
    chooseMode(data.mode, button);
  else if (data.lang) {
    /* on a touch screen a tap only picks the language; the Play button under the intro goes on */
    if (matchMedia('(hover: none)').matches)
      previewLanguage(data.lang);
    else
      chooseLanguage(data.lang);
  }
  else if (data.r)
    chooseRegion(data.r);
  else if (data.k != null)
    answer(+data.k);
  else if (BUTTON_ACTIONS[button.id])
    BUTTON_ACTIONS[button.id](button);
});

/* ---------- Keyboard ---------- */

/* Arrow keys move between the buttons of the current view (languages, regions, game modes, answers, end buttons);
   Enter then presses the focused button like a click. */
const NAV_ITEMS = {
  langView: '.lang',
  countryView: '.country, #browseBtn',
  modeView: '.mode',
  gameView: '.opt, #nextBtn',
  endView: '.btns button',
};

/* the direction of each arrow key: [x, y] */
const ARROWS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

function centreOf(element) {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

/* the nearest button in the arrow's direction; movement off the main axis counts double */
function nearestInDirection(from, items, [dx, dy]) {
  const start = centreOf(from);
  let best = null;
  let bestScore = Infinity;
  for (const element of items) {
    if (element === from)
      continue;
    const end = centreOf(element);
    const along = (end.x - start.x) * dx + (end.y - start.y) * dy;
    const across = Math.abs((end.x - start.x) * dy + (end.y - start.y) * dx);
    if (along <= 1)
      continue;
    const score = along + across * 2;
    if (score < bestScore) {
      bestScore = score;
      best = element;
    }
  }
  return best;
}

/* moves the focus with an arrow key; returns whether the key was used */
function arrowNavigation(event) {
  const direction = ARROWS[event.key];
  if (!direction || event.altKey || event.ctrlKey || event.metaKey)
    return false;
  const viewId = Object.keys(NAV_ITEMS).find(id => !byId(id).hidden);
  if (!viewId)
    return false;
  const items = [...byId(viewId).querySelectorAll(NAV_ITEMS[viewId])]
    .filter(element => !element.disabled && element.offsetParent !== null);
  if (!items.length)
    return false;
  const focused = items.includes(document.activeElement) ? document.activeElement : null;
  /* nothing focused yet: start from the selected button, or the first one */
  const selected = items.find(element => element.getAttribute('aria-pressed') === 'true') || items[0];
  const target = focused ? nearestInDirection(focused, items, direction) : selected;
  event.preventDefault();
  if (target)
    target.focus();
  return true;
}

document.addEventListener('keydown', event => {
  if (arrowNavigation(event))
    return;
  if (event.key === 'Escape' && previousView()) {
    event.preventDefault();
    goBack();
    return;
  }
  if (byId('gameView').hidden)
    return;
  /* 1–4 answer, K plays the sound, Enter goes to the next question */
  if (/^[1-4]$/.test(event.key))
    answer(+event.key - 1);
  else if ((event.key === 'k' || event.key === 'K') && game && hasSound(currentSpecies()))
    playSpecies(currentSpecies(), document.querySelector('#pic .snd'));
  else if (event.key === 'Enter' && game && game.answered && document.activeElement.id !== 'nextBtn') {
    event.preventDefault();
    nextQuestion();
  }
});

/* ---------- Start ---------- */

/* A few faint leaves drifting down the background, each with its own place,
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

setSoundOn(store.get('lv-sfx', true));
applyTexts();
addBackgroundLeaves();

if (PAGE_LANG) {
  renderCountries();
  showView('countryView');
}
else {
  renderLanguages();
  showView('langView');
}
