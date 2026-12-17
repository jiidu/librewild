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

/* one hand-drum hit: a low tone that drops quickly in pitch, plus a short tap of noise */
function fxDrum(ctx, freq, start, volume) {
  const t0 = ctx.currentTime + start;
  const osc = fxNote(ctx, freq, start, 0.35, volume, 'sine');
  osc.frequency.exponentialRampToValueAtTime(freq * 0.55, t0 + 0.25);
  const noise = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.04), ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++)
    samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length);
  const tap = ctx.createBufferSource();
  const gain = ctx.createGain();
  tap.buffer = noise;
  gain.gain.value = volume * 0.5;
  tap.connect(gain);
  gain.connect(ctx.destination);
  tap.start(t0);
}

/* welcome sound of the start views: a short jungle-drum "ba-da-bum", about a second long.
   The pitch varies a little each time. */
function playDrumFx() {
  if (!SFX)
    return;
  const ctx = fxContext();
  if (!ctx)
    return;
  const base = semitones(150, Math.random() * 3 - 1.5);
  fxDrum(ctx, base * 1.5, 0, 0.35);
  fxDrum(ctx, base * 1.5, 0.14, 0.25);
  fxDrum(ctx, base, 0.3, 0.45);
}
