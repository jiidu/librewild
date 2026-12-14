/* Sound: Web Audio synthesis, game effects and playback of real recordings. */
/* Uses: tr (i18n.js); $ (state.js) */
let AC = null, CUR = {}, NB = null;

function ac() {
  if (!AC) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C)
      return null;
    AC = new C();
  }
  if (AC.state === 'suspended')
    AC.resume();
  return AC;
}

function noiseBuf(c) {
  if (NB)
    return NB;
  NB = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = NB.getChannelData(0);
  for (let i = 0; i < d.length; i++)
    d[i] = Math.random() * 2 - 1;
  return NB;
}

function env(c, g, t, d, v) {
  const a = Math.min(.012, d * .25);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + a);
  g.gain.setValueAtTime(v, t + Math.max(a, d - Math.min(.04, d * .3)));
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
}

function tone(c, out, t, e) {
  const o = c.createOscillator(), g = c.createGain();
  o.type = e.w || 'sine';
  if (e.fs) {
    o.frequency.setValueAtTime(e.fs[0][1], t);
    e.fs.slice(1).forEach(([dt, f]) => o.frequency.linearRampToValueAtTime(f, t + dt));
  }
  else {
    o.frequency.setValueAtTime(e.f, t);
    o.frequency.exponentialRampToValueAtTime(e.f2 || e.f, t + e.d);
  }
  if (e.vib) {
    const l = c.createOscillator(), lg = c.createGain();
    l.frequency.value = e.vr || 6;
    lg.gain.value = e.vib;
    l.connect(lg).connect(o.frequency);
    l.start(t);
    l.stop(t + e.d);
  }
  let n = o;
  if (e.bp) {
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = e.bp;
    f.Q.value = e.q || 2;
    n.connect(f);
    n = f;
  }
  n.connect(g).connect(out);
  env(c, g, t, e.d, e.v || .25);
  o.start(t);
  o.stop(t + e.d + .02);
}

function noise(c, out, t, e) {
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noiseBuf(c);
  f.type = e.lp ? 'lowpass' : 'bandpass';
  f.frequency.value = e.bp;
  f.Q.value = e.q || 1;
  s.connect(f).connect(g).connect(out);
  env(c, g, t, e.d, e.v || .3);
  s.start(t, Math.random());
  s.stop(t + e.d + .02);
}

/* a more natural tone: soft low-pass, light compression and a forest-like reverb */
let BUS = null;

function bus(c) {
  if (BUS)
    return BUS;
  const inp = c.createGain(), lp = c.createBiquadFilter(), comp = c.createDynamicsCompressor(), cv = c.createConvolver(), wet = c.createGain(), dry = c.createGain();
  lp.type = 'lowpass';
  lp.frequency.value = 9500;
  lp.Q.value = .5;
  const len = Math.floor(c.sampleRate * 1.8), ir = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const t = i / c.sampleRate;
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 3.2) * (t < .012 ? t / .012 : 1);
    }
  }
  cv.buffer = ir;
  wet.gain.value = .22;
  dry.gain.value = .9;
  inp.connect(lp);
  lp.connect(dry).connect(comp);
  lp.connect(cv).connect(wet).connect(comp);
  comp.connect(c.destination);
  BUS = inp;
  return BUS;
}

/* ch separates channels: game effects (fx) do not cut off the species sound (sp) */
function playEv(ev, vol, ch = 'fx') {
  const c = ac();
  if (!c)
    return 0;
  if (CUR[ch]) {
    const o = CUR[ch];
    o.gain.setTargetAtTime(0.0001, c.currentTime, .03);
    setTimeout(() => o.disconnect(), 300);
  }
  const out = c.createGain();
  out.gain.value = vol || .6;
  out.connect(bus(c));
  CUR[ch] = out;
  const t0 = c.currentTime + .04;
  let end = 0;
  ev.forEach(e => {
    (e.n ? noise : tone)(c, out, t0 + e.t, e);
    end = Math.max(end, e.t + e.d);
  });
  return end;
}

const T = (t, d, f, f2, o) => Object.assign({ t, d, f, f2 }, o), N = (t, d, bp, o) => Object.assign({ n: 1, t, d, bp }, o);
const rep = (n, step, fn) => Array.from({ length: n }, (_, i) => fn(i * step, i)).flat();

const SOUNDS = {
  'great-tit': () => rep(3, .44, t => [T(t, .1, 5200, 4900, { v: .16 }), T(t + .16, .17, 3600, 3400, { v: .16 })]),
  'eurasian-blue-tit': () => [T(0, .12, 7000, 6500, { v: .12 }), T(.2, .12, 7000, 6500, { v: .12 }), ...rep(12, .05, t => T(.42 + t, .035, 5200, 4500, { v: .12 }))],
  'eurasian-bullfinch': () => [T(0, .38, 1900, 1480, { v: .25, vib: 14, vr: 9 }), T(.95, .38, 1880, 1450, { v: .25, vib: 14, vr: 9 })],
  'common-chaffinch': () => [...rep(3, .12, t => T(t, .07, 5300, 5000, { v: .13 })), ...rep(4, .09, t => T(.38 + t, .06, 4500, 4200, { v: .14 })), ...rep(4, .07, t => T(.76 + t, .05, 3800, 3500, { v: .15 })), T(1.08, .12, 3200, 4700, { v: .15 }), T(1.2, .16, 4700, 2700, { v: .15 })],
  'european-greenfinch': () => [...rep(6, .09, t => T(t, .06, 3000, 3800, { v: .12 })), T(.65, .75, 2300, 3200, { w: 'sawtooth', bp: 3000, q: 3, v: .1 })],
  'yellowhammer': () => [...rep(7, .11, t => T(t, .07, 5400, 5000, { v: .12 })), T(.85, .35, 5600, 5450, { v: .12 }), T(1.26, .5, 4200, 3950, { v: .13 })],
  'european-robin': () => [
    [0, .15, 6000, 4000], [.2, .1, 3500, 5500], [.36, .2, 7000, 6400], [.62, .07, 4000], [.72, .07, 4500], [.82, .07, 5000], [.95, .3, 3000, 3800], [1.32, .12, 6500, 5200], [1.5, .25, 4400, 4100]
  ].map(a => T(a[0], a[1], a[2], a[3], { v: .12, vib: 40, vr: 30 })),
  'common-blackbird': () => [...[[0, .25, 1900, 2300], [.3, .2, 2300, 2000], [.56, .35, 1700, 2100], [.96, .15, 2600, 2400], [1.15, .32, 2100, 1750]].map(a => T(a[0], a[1], a[2], a[3], { v: .22, vib: 10, vr: 12 })), ...rep(5, .05, t => T(1.55 + t, .035, 6000, 5400, { v: .08 }))],
  'fieldfare': () => rep(5, .13, t => N(t, .08, 3200, { q: 3, v: .55 })),
  'eurasian-magpie': () => rep(9, .085, t => N(t, .06, 1900, { q: 2, v: .6 })),
  'hooded-crow': () => rep(3, .62, t => [T(t, .42, 640, 520, { w: 'sawtooth', bp: 1100, q: 2, v: .35, vib: 25, vr: 28 }), N(t, .42, 1300, { q: 1, v: .12 })]),
  'eurasian-jay': () => rep(2, .7, t => [T(t, .38, 1000, 780, { w: 'sawtooth', bp: 2400, q: 1.5, v: .25 }), N(t, .38, 2600, { q: 1.5, v: .4 })]),
  'great-spotted-woodpecker': () => [...rep(16, .052, t => N(t, .026, 700, { q: 1, v: .9 })), T(1.35, .05, 3800, 3200, { v: .2 }), T(1.75, .05, 3800, 3200, { v: .2 })],
  'whooper-swan': () => rep(3, .46, t => [T(t, .3, 760, 720, { w: 'square', bp: 1400, q: 2, v: .2 }), T(t, .3, 1520, 1440, { v: .07 })]),
  'mallard': () => [0, .26, .5, .7, .88].map((t, i) => T(t, .2 - i * .02, 520 - i * 30, 420 - i * 30, { w: 'sawtooth', bp: 1100, q: 4, v: .4 })),
  'common-goldeneye': () => rep(11, .13, t => N(t, .09, 4200, { q: 6, v: .55 })),
  'black-throated-loon': () => [T(0, 1.2, 650, 1000, { w: 'triangle', v: .25, vib: 6, vr: 5 }), T(1.25, .9, 1000, 850, { w: 'triangle', v: .25, vib: 6, vr: 5 }), T(2.2, 1.1, 1150, 900, { w: 'triangle', v: .22, vib: 6, vr: 5 })],
  'eurasian-eagle-owl': () => rep(2, 1.6, t => [T(t, .25, 180, 200, { v: .6 }), T(t + .45, .65, 215, 185, { v: .7 }), T(t + .45, .65, 430, 370, { w: 'triangle', v: .12 })]),
  'red-fox': () => rep(3, .5, t => T(t, .22, 1100, 650, { w: 'sawtooth', bp: 1500, q: 2, v: .4 })),
  'eurasian-lynx': () => [T(0, 1, 0, 0, { fs: [[0, 420], [.3, 650], [1, 380]], w: 'sawtooth', bp: 1200, q: 2, v: .35, vib: 10, vr: 7 })],
  'brown-bear': () => [N(0, 1.5, 260, { lp: 1, q: 1, v: .8 }), T(0, 1.5, 85, 70, { w: 'sawtooth', bp: 400, q: 1, v: .45, vib: 12, vr: 16 })],
  'moose': () => rep(2, 1.1, t => T(t, .9, 210, 150, { w: 'sawtooth', bp: 600, q: 2, v: .4, vib: 5, vr: 5 })),
  'reindeer': () => [...rep(8, .25, t => N(t, .015, 3000, { q: 1, v: .7 })), ...rep(3, .6, t => T(.1 + t, .18, 110, 90, { w: 'sawtooth', bp: 400, v: .35 }))],
  'red-squirrel': () => [...rep(12, .07, t => N(t, .04, 4500, { q: 2, v: .4 })), T(1, .18, 3200, 1900, { w: 'sawtooth', bp: 3000, v: .15 })],
  'mountain-hare': () => rep(4, .32, t => T(t, .12, 95, 45, { v: .9 })),
  'european-hedgehog': () => [0, .12, .3, .38, .6, .7, .95, 1.05].map(t => N(t, .07, 1400, { q: 1, v: .5 })),
  'grey-wolf': () => [T(0, 3, 0, 0, { fs: [[0, 380], [.6, 700], [2.2, 650], [3, 420]], w: 'triangle', v: .3, vib: 5, vr: 5 }), T(1, 2.6, 0, 0, { fs: [[0, 450], [.5, 820], [2, 760], [2.6, 500]], w: 'triangle', v: .2, vib: 6, vr: 6 })],
  /* no free recording of a wolverine exists; a low, rough growl */
  'wolverine': () => rep(3, .6, t => T(t, .5, 150, 115, { w: 'sawtooth', bp: 420, q: 2, v: .4, vib: 20, vr: 24 })),
  'european-badger': () => [...rep(4, .3, t => T(t, .12, 180, 140, { w: 'sawtooth', bp: 500, v: .35 })), ...[1.3, 1.4, 1.55].map(t => N(t, .06, 1200, { v: .4 }))],
  'saimaa-ringed-seal': () => [T(0, .6, 120, 80, { v: .6 }), ...rep(4, .13, t => N(.8 + t, .05, 400, { q: 4, v: .6 })), T(1.5, .5, 160, 110, { v: .5 })],
  'rose-chafer': () => [T(0, 1.6, 110, 105, { w: 'sawtooth', bp: 500, q: 1, v: .28, vib: 8, vr: 4 })],
  'buff-tailed-bumblebee': () => [T(0, 2.2, 130, 138, { w: 'sawtooth', bp: 600, q: 1, v: .28, vib: 4, vr: 3 })],
  'western-honey-bee': () => [T(0, 2, 235, 242, { w: 'sawtooth', bp: 900, q: 1, v: .22, vib: 6, vr: 7 })],
  'brown-hawker': () => rep(32, .04, t => N(t, .03, 300, { q: 2, v: .4 })),
  'red-wood-ant': () => rep(26, .06, (t, i) => N(t + (i * 37 % 10) / 400, .012, 5000, { q: 1, v: .3 }))
};

const hasSound = sp => !!(sp.sound || SOUNDS[sp.id]);

/* fallback sound when a species has no synthesised sound of its own and the recording fails */
const GENERIC = () => [T(0, .18, 2400, 3000, { v: .14, vib: 20, vr: 12 }), T(.28, .22, 3000, 2300, { v: .14, vib: 20, vr: 12 })];

/* notice shown when a synthesised sound plays instead of a real recording */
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

/* Some sound always plays: the real recording; if it is missing or fails, the species'
   synthesised sound; and as a last resort a generic sound. The user is told when a sound is synthesised.
   Recordings are prepared in advance: about 12 s long, loudness-normalised, with the fades built in. */

function playSpecies(sp, btn) {
  stopAud();
  const mark = d => {
    if (btn && d) {
      btn.classList.add('on');
      clearTimeout(btn._t);
      btn._t = setTimeout(() => btn.classList.remove('on'), d * 1000 + 150);
    }
  };
  const synth = key => {
    mark(playEv((SOUNDS[sp.id] || GENERIC)(), .6, 'sp'));
    if (key)
      sndNote(key);
  };
  if (!sp.sound)
    return synth('synthMissing');
  ac(); /* unlock audio on the user's tap, so a later synthesised fallback can play */
  const a = new Audio(sp.sound.file);
  AUD = a;
  let ok = false;
  const fail = () => {
    if (AUD !== a || ok)
      return;
    stopAud();
    synth('synthFailed');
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
  /* watchdog: if the recording neither starts nor makes download progress within 5 seconds, play the synthesised sound */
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

/* short low buzz for a wrong answer (a correct answer plays the species' own sound instead) */
const wrongSound = () => {
  if (!SFX)
    return;
  playEv([T(0, .3, 220, 160, { w: 'square', bp: 600, v: .15 })], .5);
};

function setSFX(v) {
  SFX = v;
}
