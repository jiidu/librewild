/* Sound: playback of the real recordings of the species, and short signals for correct and wrong answers. */
/* Uses: tr (i18n.js); $ (state.js) */

/* a species has a sound only when it has a real recording */
const hasSound = sp => !!sp.sound;

/* short notice, e.g. when a recording cannot be played */
function sndNote(key) {
  let n = $('sndNote');
  if (!n) {
    n = document.createElement('div');
    n.id = 'sndNote';
    n.className = 'sndNote';
    n.setAttribute('role', 'status');
    document.body.appendChild(n);
  }
  n.textContent = tr(key);
  n.classList.add('on');
  clearTimeout(n._t);
  n._t = setTimeout(() => n.classList.remove('on'), 6000);
}

let AUD = null, AUDW = null;

/* stop the current recording with a short fade (iOS ignores volume, so it just pauses there) */
function stopAud() {
  clearTimeout(AUDW);
  if (!AUD)
    return;
  const a = AUD;
  AUD = null;
  let v = a.volume;
  const t = setInterval(() => {
    v -= .2;
    if (v <= 0) {
      clearInterval(t);
      a.pause();
    }
    else
      a.volume = v;
  }, 30);
}

/* Plays the species' real recording. Only species with a recording have a sound.
   Recordings are prepared in advance: about 12 s long, loudness-normalised, with the fades built in. */
function playSpecies(sp, btn) {
  stopAud();
  if (!sp.sound)
    return;
  const mark = d => {
    if (btn && d) {
      btn.classList.add('on');
      clearTimeout(btn._t);
      btn._t = setTimeout(() => btn.classList.remove('on'), d * 1000 + 150);
    }
  };
  const a = new Audio(sp.sound.file);
  AUD = a;
  let ok = false;
  const fail = () => {
    if (AUD !== a || ok)
      return;
    stopAud();
    sndNote('sndFailed');
  };
  a.addEventListener('loadedmetadata', () => mark(a.duration), { once: true });
  a.addEventListener('playing', () => {
    ok = true;
    clearTimeout(AUDW);
  }, { once: true });
  a.addEventListener('ended', () => {
    if (AUD === a)
      AUD = null;
  }, { once: true });
  a.addEventListener('error', fail, { once: true });
  a.play().catch(fail);
  /* watchdog: if the recording neither starts nor makes download progress within 5 seconds, tell the user */
  const watch = () => {
    clearTimeout(AUDW);
    if (!ok)
      AUDW = setTimeout(fail, 5000);
  };
  a.addEventListener('progress', watch);
  watch();
}

const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w" d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path class="w" d="M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const sndBtn = (i, small) => `<button class="snd" data-s="${i}" aria-label="${tr('sndLabel')}">${SPK}${small ? '' : tr('listen')}</button>`;
let SFX = true;

function setSFX(v) {
  SFX = v;
  updateAmbience();
}

/* Rainforest ambience in the start views: a quiet, looping 30 s recording (toucans, other birds
   and a howler monkey). Browsers do not let a page play sound before the user has touched it, so
   if playing is refused, it starts on the first tap or key press instead. */
const AMBIENCE_FILE = 'sounds/ambience-rainforest.mp3';
const AMBIENCE_VOLUME = 0.6;
let AMB = null;
let AMB_WANTED = false;
let AMB_FADE = null;
let AMB_WAITING = false;

/* fade the ambience volume to the target over the given time, then pause if it reached zero */
function fadeAmbience(target, seconds) {
  clearInterval(AMB_FADE);
  const a = AMB;
  const stepCount = Math.max(1, Math.round(seconds * 20));
  const change = (target - a.volume) / stepCount;
  let left = stepCount;
  AMB_FADE = setInterval(() => {
    left--;
    a.volume = left <= 0 ? target : Math.min(1, Math.max(0, a.volume + change));
    if (left <= 0) {
      clearInterval(AMB_FADE);
      if (target === 0)
        a.pause();
    }
  }, 50);
}

function startAmbience() {
  if (!AMB) {
    AMB = new Audio(AMBIENCE_FILE);
    AMB.loop = true;
    AMB.volume = 0;
  }
  if (!AMB.paused) {
    fadeAmbience(AMBIENCE_VOLUME, 1.5);
    return;
  }
  AMB.play()
    .then(() => {
      /* the view may have changed while the recording was starting */
      fadeAmbience(AMB_WANTED && SFX ? AMBIENCE_VOLUME : 0, 1.5);
    })
    .catch(() => {
      /* not allowed yet: try again on the first interaction */
      if (AMB_WAITING)
        return;
      AMB_WAITING = true;
      const retry = () => {
        AMB_WAITING = false;
        document.removeEventListener('pointerdown', retry, true);
        document.removeEventListener('keydown', retry, true);
        updateAmbience();
      };
      document.addEventListener('pointerdown', retry, true);
      document.addEventListener('keydown', retry, true);
    });
}

function updateAmbience() {
  if (AMB_WANTED && SFX)
    startAmbience();
  else if (AMB && !AMB.paused)
    fadeAmbience(0, 0.8);
}

/* the views call this: true in the start views, false elsewhere */
function setAmbience(on) {
  AMB_WANTED = on;
  updateAmbience();
}

/* Short synthesised signals for a correct and a wrong answer, made with the Web Audio API
   (no files, so they also work from file://). The pitch varies a little every time,
   so that the signals do not get tiresome. */
let FX_CTX = null;

function fxContext() {
  if (!FX_CTX) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx)
      return null;
    FX_CTX = new Ctx();
  }
  if (FX_CTX.state === 'suspended')
    FX_CTX.resume();
  return FX_CTX;
}

/* one soft note: frequency in Hz, start time and length in seconds from now */
function fxNote(ctx, freq, start, length, volume, type) {
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
  return osc;
}

/* frequency of a note a given number of semitones above the base frequency */
const semitones = (base, n) => base * Math.pow(2, n / 12);

/* one bell-like note, like a small glockenspiel: a clear tone that rings out,
   with two quiet higher overtones that give a short bright strike */
function fxBell(ctx, freq, start) {
  fxNote(ctx, freq, start, 0.55, 0.1, 'sine');
  fxNote(ctx, freq * 2.76, start, 0.14, 0.025, 'sine');
  fxNote(ctx, freq * 5.4, start, 0.07, 0.01, 'sine');
}

/* correct answer: a quick, high "ding-ding" up a major third. Every correct answer in a row
   climbs one step up a pentatonic scale from C6, so a streak can be heard rising; it tops out
   at C7 and starts again from C6 after a miss. A tiny random detune keeps it from sounding
   exactly the same every time. From the fourth correct answer in a row on, a third note an
   octave above the first is added. */
function playCorrectFx(streak) {
  if (!SFX)
    return;
  const ctx = fxContext();
  if (!ctx)
    return;
  const steps = [0, 2, 4, 7, 9, 12];
  const step = steps[Math.min(streak || 0, steps.length - 1)];
  const detune = (Math.random() - 0.5) * 0.3;
  const base = semitones(1047, step + detune);
  fxBell(ctx, base, 0);
  fxBell(ctx, semitones(base, 4), 0.08);
  if (streak >= 3)
    fxBell(ctx, semitones(base, 12), 0.16);
}

/* wrong answer: a short, soft low "boop" that slides down a little */
function playWrongFx() {
  if (!SFX)
    return;
  const ctx = fxContext();
  if (!ctx)
    return;
  const base = semitones(220, Math.random() * 4 - 2);
  const osc = fxNote(ctx, base, 0, 0.2, 0.14, 'sine');
  osc.frequency.exponentialRampToValueAtTime(base * 0.8, ctx.currentTime + 0.18);
}
