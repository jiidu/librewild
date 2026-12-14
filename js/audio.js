/* Sound: playback of the real recordings of the species. */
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
