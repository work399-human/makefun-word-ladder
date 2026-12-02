// LADDER UP! — the game: state, screens, timer, scoring, sounds.
// A browser game, no network, no build step. The wordplay at its heart:
// every climb changes exactly ONE letter, and gold rungs force the word
// to hold a letter from the target, so the player is always steering.
import { wordSet } from './words.js';
import { checkGuess, goldenRungs, pickLevel, seededRandom } from './ladder.js';

const $ = (id) => document.getElementById(id);

// ---- tuning ----
const LEVEL_TIME = 60;      // seconds on the clock when a level starts
const CLIMB_TIME = 2;       // seconds earned per climb
const CLIMB_POINTS = 10;    // base points per climb
const GOLD_BONUS = 25;      // extra points for a gold rung
const WRONG_COST = 1;       // seconds lost on a bad guess

// Level plan: [word length, rungs to climb]
const LEVELS = [
  [3, 3], [3, 4], [3, 5], [4, 4], [4, 5], [4, 6],
];

const state = {
  screen: 'title',
  level: 1,
  score: 0,
  streak: 0,
  bestStreak: 0,
  timeLeft: LEVEL_TIME,
  timer: null,
  current: '',
  target: '',
  path: [],
  rung: 0,
  gold: new Map(),
  set: null,
  soundOn: true,
  seed: 1,
};

// ---- tiny sounds, WebAudio only, no assets ----
let audio = null;
function beep(freq, ms, type = 'sine', vol = 0.08) {
  if (!state.soundOn) return;
  try {
    audio = audio ?? new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = vol;
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + ms / 1000);
  } catch { /* sound is decoration; a silent game still plays */ }
}
const sfx = {
  climb: () => { beep(520, 90); setTimeout(() => beep(780, 120), 70); },
  gold: () => { beep(660, 90); setTimeout(() => beep(880, 90), 70); setTimeout(() => beep(1320, 160), 140); },
  bad: () => beep(140, 160, 'square', 0.05),
  clear: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 140), i * 110)); },
  over: () => { [392, 330, 262].forEach((f, i) => setTimeout(() => beep(f, 200), i * 160)); },
};

// ---- screens ----
const SCREENS = ['title', 'play', 'clear', 'over'];
function show(name) {
  state.screen = name;
  for (const s of SCREENS) $(`screen-${s}`).classList.toggle('hidden', s !== name);
  if (name === 'play') setTimeout(() => $('guess').focus(), 30);
}

// ---- HUD ----
function renderHud() {
  $('hud-score').textContent = state.score;
  $('hud-level').textContent = state.level;
  $('hud-streak').textContent = state.streak;
  $('hud-time').textContent = Math.ceil(state.timeLeft);
  $('hud-time').parentElement.classList.toggle('low', state.timeLeft <= 10);
  const fill = $('timefill');
  fill.style.width = `${Math.max(0, (state.timeLeft / LEVEL_TIME) * 100)}%`;
  fill.classList.toggle('low', state.timeLeft <= 10);
}

// ---- the ladder on screen ----
function renderLadder() {
  const list = $('ladder');
  list.innerHTML = '';
  // Show the rungs climbed so far (bottom = start) plus the current word.
  // The list is drawn top-first: current word on top, start at the bottom.
  const shown = state.path.slice(0, state.rung + 1);
  for (let i = shown.length - 1; i >= 0; i--) {
    const li = document.createElement('li');
    const word = shown[i];
    const isCurrent = i === state.rung;
    const gold = state.gold.get(i);
    li.textContent = word;
    if (isCurrent) li.classList.add('current');
    if (gold && i > 0) {
      li.classList.add('gold-rung');
      li.innerHTML = [...word].map((ch) =>
        ch === gold ? `<span class="must">${ch}</span>` : ch).join('');
    }
    if (isCurrent && state.rung > 0) li.classList.add('just-climbed');
    list.appendChild(li);
  }
  $('target-word').textContent = state.target;
  $('rung-progress').textContent = `rung ${state.rung} / ${state.path.length - 1}`;
  const nextGold = state.gold.get(state.rung + 1);
  $('gold-note').classList.toggle('hidden', !nextGold);
  if (nextGold) $('gold-letter').textContent = nextGold;
}

// ---- messages ----
function say(text, kind = '') {
  const m = $('message');
  m.textContent = text;
  m.className = kind;
}

// ---- on-screen keyboard ----
function buildKeys() {
  const box = $('keys');
  box.innerHTML = '';
  for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = ch;
    b.addEventListener('click', () => {
      const input = $('guess');
      if (input.value.length < state.current.length) input.value += ch;
      input.focus();
    });
    box.appendChild(b);
  }
  const del = document.createElement('button');
  del.type = 'button';
  del.textContent = '⌫';
  del.classList.add('wide');
  del.addEventListener('click', () => {
    const input = $('guess');
    input.value = input.value.slice(0, -1);
    input.focus();
  });
  box.appendChild(del);
}

// ---- levels ----
function startLevel(n) {
  const [len, want] = LEVELS[(n - 1) % LEVELS.length];
  const seed = state.seed * 1000 + n * 17;
  const lvl = pickLevel(len, want, seed);
  if (!lvl) {
    say('No ladder found for this level — try again.', 'bad');
    return;
  }
  state.level = n;
  state.set = wordSet(len);
  state.start = lvl.start;
  state.target = lvl.target;
  state.path = lvl.path;
  state.rung = 0;
  state.current = lvl.start;
  state.gold = goldenRungs(lvl.path, seed + 5);
  state.timeLeft = LEVEL_TIME;
  $('guess').value = '';
  $('guess').maxLength = len;
  $('guess').placeholder = `${len} LETTERS`;
  renderHud();
  renderLadder();
  say(`Change one letter of ${lvl.start} to climb.`);
  show('play');
  startTimer();
}

function startTimer() {
  stopTimer();
  state.timer = setInterval(() => {
    state.timeLeft -= 0.25;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      renderHud();
      gameOver();
      return;
    }
    renderHud();
  }, 250);
}
function stopTimer() {
  if (state.timer) clearInterval(state.timer);
  state.timer = null;
}

// ---- the climb ----
function tryClimb() {
  if (state.screen !== 'play') return;
  const input = $('guess');
  const guess = input.value.trim().toUpperCase();
  const must = state.gold.get(state.rung + 1);
  const problem = checkGuess(guess, state.current, state.set, must);
  if (problem) {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_COST);
    renderHud();
    say(`✗ ${problem}.`, 'bad');
    sfx.bad();
    const cur = document.querySelector('#ladder li.current');
    if (cur) {
      cur.classList.remove('shake');
      void cur.offsetWidth;
      cur.classList.add('shake');
    }
    input.select();
    return;
  }
  // A good climb.
  state.rung++;
  state.current = guess;
  state.path[state.rung] = guess;
  state.streak++;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const mult = 1 + Math.min(state.streak - 1, 4) * 0.5;
  let pts = Math.round(CLIMB_POINTS * mult);
  if (must) pts += GOLD_BONUS;
  state.score += pts;
  state.timeLeft = Math.min(LEVEL_TIME, state.timeLeft + CLIMB_TIME);
  input.value = '';
  renderHud();
  renderLadder();
  if (must) {
    say(`★ Gold rung! +${pts} — ${guess} holds ${must}.`, 'good');
    sfx.gold();
  } else {
    say(`✓ ${guess} — +${pts}${state.streak > 1 ? ` (streak ×${mult})` : ''}`, 'good');
    sfx.climb();
  }
  if (state.current === state.target) levelClear();
}

function levelClear() {
  stopTimer();
  const bonus = Math.round(state.timeLeft) * 2;
  state.score += bonus;
  $('clear-line').textContent =
    `You climbed ${state.start} → ${state.target} in ${state.path.length - 1} rungs.`;
  $('clear-bonus').textContent = `+${bonus}`;
  $('clear-total').textContent = state.score;
  renderHud();
  sfx.clear();
  show('clear');
}

function gameOver() {
  stopTimer();
  sfx.over();
  $('over-line').textContent =
    `You reached rung ${state.rung} of ${state.path.length - 1} on level ${state.level} (${state.start} → ${state.target}).`;
  $('over-score').textContent = state.score;
  $('over-streak').textContent = state.bestStreak;
  let best = 0;
  try { best = Number(localStorage.getItem('ladderup-best') ?? 0); } catch { /* private mode */ }
  if (state.score > best) {
    try { localStorage.setItem('ladderup-best', String(state.score)); } catch { /* private mode */ }
    $('over-best').textContent = '🏆 New best score!';
  } else {
    $('over-best').textContent = best > 0 ? `Best score so far: ${best}` : '';
  }
  show('over');
}

function newGame() {
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.seed = (state.seed + 1) % 100000;
  startLevel(1);
}

// ---- wiring ----
$('btn-start').addEventListener('click', newGame);
$('btn-next').addEventListener('click', () => startLevel(state.level + 1));
$('btn-again').addEventListener('click', newGame);
$('btn-climb').addEventListener('click', tryClimb);
$('guess').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') tryClimb();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'm' || e.key === 'M') {
    state.soundOn = !state.soundOn;
    say(state.soundOn ? 'Sound on.' : 'Sound off.');
  }
  if ((e.key === 'r' || e.key === 'R') && state.screen !== 'title') newGame();
});

// ---- screenshot poses: ?shot=start | play | end (seeded, deterministic) ----
function applyShot(shot) {
  state.seed = 1;
  state.soundOn = false;
  if (shot === 'play' || shot === 'end') {
    startLevel(1);
    stopTimer();
    if (shot === 'play') {
      // Climb the first two rungs of the shortest path, for a mid-game shot.
      const steps = Math.min(2, state.path.length - 1);
      for (let i = 0; i < steps; i++) {
        state.rung++;
        state.current = state.path[state.rung];
        state.streak++;
        state.score += CLIMB_POINTS;
      }
      state.timeLeft = 47;
      $('guess').value = state.path[Math.min(2, state.path.length - 1)].slice(0, 2);
      renderHud();
      renderLadder();
      say(`✓ ${state.current} — climb on!`, 'good');
    } else {
      state.rung = state.path.length - 1;
      state.current = state.target;
      state.timeLeft = 23;
      levelClear();
    }
  }
}

// ---- boot ----
buildKeys();
renderHud();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShot(shot);
else show('title');
