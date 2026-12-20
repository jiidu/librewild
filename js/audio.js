/* Sound: playback of the real recordings of the species, and short signals for correct and wrong answers. */
/* Uses: uiText (i18n.js); byId (state.js) */

/* a species has a sound only when it has a real recording */
const hasSound = sp => !!sp.sound;

/* shows a short notice for a few seconds, e.g. when a recording cannot be played */
function showSoundNotice(key) {
  let notice = byId('sndNote');
  if (!notice) {
    notice = document.createElement('div');
    notice.id = 'sndNote';
    notice.className = 'sndNote';
    notice.setAttribute('role', 'status');
    document.body.appendChild(notice);
  }
  notice.textContent = uiText(key);
  notice.classList.add('on');
  clearTimeout(notice.hideTimer);
  notice.hideTimer = setTimeout(() => notice.classList.remove('on'), 6000);
}

/* the recording playing now, and the timer that notices when it fails to start */
let currentRecording = null;
let recordingWatchdog = null;

/* stops the current recording with a short fade (iOS ignores the volume, so there it just stops) */
function stopRecording() {
  clearTimeout(recordingWatchdog);
  if (!currentRecording)
    return;
  const audio = currentRecording;
  currentRecording = null;
  let volume = audio.volume;
  const fade = setInterval(() => {
    volume -= 0.2;
    if (volume <= 0) {
      clearInterval(fade);
      audio.pause();
    }
    else
      audio.volume = volume;
  }, 30);
}

/* Plays the species' real recording. Only species with a recording have a sound.
   Recordings are prepared in advance: about 12 s long, loudness-normalised, with the fades built in.
   The button, if given, is lit up while the recording plays. */
function playSpecies(sp, button) {
  stopRecording();
  if (!sp.sound)
    return;
  const lightButton = seconds => {
    if (!button || !seconds)
      return;
    button.classList.add('on');
    clearTimeout(button.lightTimer);
    button.lightTimer = setTimeout(() => button.classList.remove('on'), seconds * 1000 + 150);
  };
  const audio = new Audio(sp.sound.file);
  currentRecording = audio;
  let started = false;
  const failed = () => {
    if (currentRecording !== audio || started)
      return;
    stopRecording();
    showSoundNotice('sndFailed');
  };
  audio.addEventListener('loadedmetadata', () => lightButton(audio.duration), { once: true });
  audio.addEventListener('playing', () => {
    started = true;
    clearTimeout(recordingWatchdog);
  }, { once: true });
  audio.addEventListener('ended', () => {
    if (currentRecording === audio)
      currentRecording = null;
  }, { once: true });
  audio.addEventListener('error', failed, { once: true });
  audio.play().catch(failed);
  /* watchdog: if the recording neither starts nor makes download progress within 5 seconds, tell the user */
  const restartWatchdog = () => {
    clearTimeout(recordingWatchdog);
    if (!started)
      recordingWatchdog = setTimeout(failed, 5000);
  };
  audio.addEventListener('progress', restartWatchdog);
  restartWatchdog();
}

/* a speaker icon; the sound waves (class "w") are removed for the "sound off" icon */
const SPEAKER_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true">'
  + '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>'
  + '<path class="w" d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'
  + '<path class="w" d="M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'
  + '</svg>';

/* A button that plays a species' sound. `target` is 'q' for the species of the current question,
   or the species' index in ALL_SPECIES. A small button has the icon only. */
function soundButton(target, small) {
  const label = small ? '' : uiText('listen');
  return `<button class="snd" data-s="${target}" aria-label="${uiText('sndLabel')}">${SPEAKER_ICON}${label}</button>`;
}

/* whether the game's sound is on (the signals, and the sound mode playing on its own) */
let soundOn = true;

function setSoundOn(on) {
  soundOn = on;
}

/* Short synthesised signals for a correct and a wrong answer, made with the Web Audio API
   (no files, so they also work from file://). The pitch varies a little every time,
   so that the signals do not get tiresome. */
let fxAudioContext = null;

function fxContext() {
  if (!fxAudioContext) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx)
      return null;
    fxAudioContext = new Ctx();
  }
  if (fxAudioContext.state === 'suspended')
    fxAudioContext.resume();
  return fxAudioContext;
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
  if (!soundOn)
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
  if (!soundOn)
    return;
  const ctx = fxContext();
  if (!ctx)
    return;
  const base = semitones(220, Math.random() * 4 - 2);
  const osc = fxNote(ctx, base, 0, 0.2, 0.14, 'sine');
  osc.frequency.exponentialRampToValueAtTime(base * 0.8, ctx.currentTime + 0.18);
}

/* one soft brass-like note for the fanfare: a sawtooth through a low-pass filter that opens
   at the start of the note, which gives a short bright attack and a mellow tail */
function fxBrass(ctx, freq, start, length, volume) {
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(freq, t0);
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(freq * 1.5, t0);
  filter.frequency.exponentialRampToValueAtTime(freq * 5, t0 + 0.05);
  filter.frequency.exponentialRampToValueAtTime(freq * 2, t0 + length);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.03);
  gain.gain.setValueAtTime(volume, t0 + length * 0.6);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

/* the end of a game: a fanfare. A good result (big) gets a full fanfare: a quick
   rising call G4-C5-E5, a repeated G5 and a long C major chord with a bell on top.
   Otherwise a smaller, quieter one: three rising bell notes and a short soft chord. */
function playFanfare(big) {
  if (!soundOn)
    return;
  const ctx = fxContext();
  if (!ctx)
    return;
  const C5 = 523.25;
  /* a note given in semitones above C5 */
  const note = steps => semitones(C5, steps);
  if (big) {
    /* the rising call: [semitones, start time] */
    const call = [[-5, 0], [0, 0.13], [4, 0.26], [7, 0.39], [7, 0.52]];
    call.forEach(([steps, start]) => fxBrass(ctx, note(steps), start, 0.16, 0.06));
    [0, 4, 7, 12].forEach(steps => fxBrass(ctx, note(steps), 0.7, 1.4, 0.045));
    fxBell(ctx, note(24), 0.7);
    fxBell(ctx, note(19), 0.95);
    fxBell(ctx, note(24), 1.2);
  }
  else {
    [0, 4, 7].forEach((steps, i) => fxBell(ctx, note(steps), i * 0.14));
    [0, 4, 7].forEach(steps => fxBrass(ctx, note(steps), 0.45, 0.7, 0.03));
  }
}
