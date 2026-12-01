import { PAIRS } from './pairs.js';
import { MORE } from './pairs-more.js';
import { drawMarks } from './marks.js';

const STORE_KEY = 'acquired-taste:v1';
const PER_DAY = 10;
// Daily mix: 3 Easy, 4 Medium, 3 Hard, in this order.
const PATTERN = ['Easy', 'Medium', 'Easy', 'Medium', 'Hard', 'Easy', 'Medium', 'Hard', 'Medium', 'Hard'];

// Every principle has its first pair in pairs.js; more pairs of the same principle live in pairs-more.js
// and borrow the principle's text (name, rule, why, from, snob) through `of`.
const BASE = Object.fromEntries(PAIRS.map((p) => [p.id, p]));
const ALL = [
  ...PAIRS.map((p) => ({ ...p, principle: p.id })),
  ...MORE.map((v) => {
    const b = BASE[v.of];
    return { n: b.n, group: b.group, name: b.name, rule: b.rule, why: b.why, from: b.from, snob: b.snob, ...v, principle: v.of };
  }),
];
const BY_ID = Object.fromEntries(ALL.map((p) => [p.id, p]));

const SNIPPET_BASE = `
  :host { all: initial; }
  .snip { position: absolute; top: 0; left: 0; display: flex; flex-direction: column; align-items: center;
    font-family: Inter, system-ui, sans-serif; font-size: 14px; line-height: 20px; color: #1C1C1E;
    -webkit-font-smoothing: antialiased; }
  .snip * { box-sizing: border-box; }
`;

const ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

/* ---------- storage (browser only; the app still works if it fails) ---------- */

function load() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { days: {} }; } catch { return { days: {} }; }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* private mode: keep going */ }
}

/* ---------- dates and the daily pick ---------- */

const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const todayKey = () => keyOf(new Date());

function rngFor(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Same 10 for everyone on a given date. The whole pool is shuffled into a cycle of days and no pair
// comes back until the cycle ends. A day never has two pairs of one principle, and tries to avoid
// the principles of the day before. The seed includes the pool size, so adding pairs starts a new shuffle.
const EPOCH = Date.UTC(2026, 10, 29);
const cycles = new Map();

function dayIndex(key) {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - EPOCH) / 864e5);
}

function take(arr, ok) {
  const i = arr.findIndex(ok);
  return i < 0 ? null : arr.splice(i, 1)[0];
}

function cycleDays(c) {
  if (cycles.has(c)) return cycles.get(c);
  // Pairs from the second half of the last cycle go to the back of this one, so nothing returns within days.
  const late = new Set();
  if (c > 0) {
    const last = cycleDays(c - 1);
    last.slice(Math.ceil(last.length / 2)).flat().forEach((id) => late.add(id));
  }
  const rng = rngFor(`acquired-taste/cycle/${ALL.length}/${c}`);
  const pools = { Easy: [], Medium: [], Hard: [] };
  const mixed = shuffle(ALL, rng);
  [...mixed.filter((p) => !late.has(p.id)), ...mixed.filter((p) => late.has(p.id))].forEach((p) => pools[p.level].push(p));
  const n = cycleLength();
  const days = [];
  let prev = new Set();
  for (let k = 0; k < n; k++) {
    const used = new Set(), ids = [];
    const fresh = (p) => !used.has(p.principle) && !prev.has(p.principle);
    const notToday = (p) => !used.has(p.principle);
    for (const lvl of PATTERN) {
      const others = Object.values(pools).filter((a) => a !== pools[lvl]).sort((a, b) => b.length - a.length);
      const p = take(pools[lvl], fresh)
        || others.reduce((f, a) => f || take(a, fresh), null)
        || take(pools[lvl], notToday)
        || others.reduce((f, a) => f || take(a, notToday), null)
        || take(pools[lvl], () => true)
        || others.reduce((f, a) => f || take(a, () => true), null);
      // (the last two lines only run if every remaining pair shares a principle with today's)
      if (p) { ids.push(p.id); used.add(p.principle); }
    }
    days.push(ids);
    prev = used;
  }
  cycles.set(c, days);
  return days;
}

// About 10% of the pool sits out each cycle, which leaves room to keep principles apart.
function cycleLength() { return Math.max(1, Math.floor((ALL.length * 0.9) / PER_DAY)); }

function makeDay(key) {
  const i = dayIndex(key), len = cycleLength();
  const c = Math.floor(i / len);
  const ids = cycleDays(c)[i - c * len];
  const rng = rngFor('acquired-taste/' + key);
  return { ids, betterA: ids.map(() => rng() < 0.5), answers: [] };
}

// How often this principle came up before this answer, and how many of those were right.
function seenBefore(principle, key, idx) {
  let n = 0, r = 0;
  for (const k of Object.keys(store.days).sort()) {
    if (k > key) break;
    const d = store.days[k];
    d.answers.forEach((a, i) => {
      if (k === key && i >= idx) return;
      if (BY_ID[d.ids[i]]?.principle !== principle) return;
      n++; if (a.correct) r++;
    });
  }
  return { n, r };
}

function getDay(key = todayKey()) {
  let d = store.days[key];
  const fresh = !(d && d.ids.every((id) => BY_ID[id]));
  if (fresh) d = store.days[key] = makeDay(key);
  if (fitPhone(d, key) || fresh) save();
  return d;
}

// Wide pairs (a page on a big monitor) only make their point at desktop width. On a phone both
// versions would wrap to the same short lines, so swap any unanswered wide pair for another pair
// of the same level whose principle is not already in today's set.
const WIDE = 600;
const isWide = (p) => (p.w || 400) > WIDE;
const isPhone = () => window.matchMedia('(max-width: 720px)').matches;
function fitPhone(d, key) {
  if (!isPhone()) return false;
  let changed = false;
  const rng = rngFor('acquired-taste/phone/' + key);
  d.ids.forEach((id, i) => {
    if (i < d.answers.length || !isWide(BY_ID[id])) return;
    const taken = new Set(d.ids.map((x) => BY_ID[x].principle));
    const ok = (p) => !isWide(p) && !d.ids.includes(p.id) && !taken.has(p.principle);
    const pool = shuffle(ALL, rng);
    const alt = pool.find((p) => ok(p) && p.level === BY_ID[id].level) || pool.find(ok);
    if (alt) { d.ids[i] = alt.id; changed = true; }
  });
  return changed;
}

const isDone = (d) => d && d.answers.length >= d.ids.length;

function streak() {
  const d = new Date();
  if (!isDone(store.days[keyOf(d)])) d.setDate(d.getDate() - 1);
  let n = 0;
  while (isDone(store.days[keyOf(d)])) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const daysPlayed = () => Object.values(store.days).filter((d) => d.answers.length > 0).length;

/* ---------- state ---------- */

const store = load();
const app = document.getElementById('app');
const ui = { screen: 'today', sel: null, reason: '', revealIdx: 0, review: 0, showMarks: true, gray: false, share: false };

/* ---------- small helpers ---------- */

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dateLabel = () => new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
function untilMidnight() {
  const now = new Date(), next = new Date(now); next.setHours(24, 0, 0, 0);
  const mins = Math.max(1, Math.round((next - now) / 60000));
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}
const scoreOf = (d) => d.answers.filter((a) => a.correct).length;
function scoreLine(s) {
  if (s === 10) return 'Insufferable. In the best way.';
  if (s >= 8) return 'Acquired. Mostly.';
  if (s >= 5) return 'Developing a palate.';
  return 'Everyone starts somewhere. Same time tomorrow?';
}
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

const topbar = (right = '') => `<header class="wrap topbar"><button class="wordmark" data-act="home" aria-label="Acquired Taste, home">Acquired Taste<span>.</span></button>${right}</header>`;

/* ---------- screens ---------- */

function screenToday() {
  const d = getDay();
  const n = d.answers.length, total = d.ids.length, s = streak();
  const streakHtml = s > 0 ? `<span class="streak">${s} day streak</span>` : '';
  let card;
  if (isDone(d)) {
    card = `<div class="date">Today · ${dateLabel()}</div>
      <div class="big">${scoreOf(d)}/${total}</div>
      <div class="meta">${streakHtml}</div>
      <div class="actions"><button class="btn btn-primary" data-act="share">Share result</button><button class="btn btn-secondary" data-act="results">See today's pairs</button></div>
      <div class="note">New pairs in ${untilMidnight()}</div>`;
  } else if (n > 0) {
    card = `<div class="date">Today · ${dateLabel()}</div>
      <div class="big">You're on ${n + 1} of ${total}</div>
      <div class="meta">${streakHtml}</div>
      <div class="actions"><button class="btn btn-primary" data-act="start">Pick up where you left off</button></div>`;
  } else {
    card = `<div class="date">Today · ${dateLabel()}</div>
      <div class="big">${total} pairs</div>
      <div class="meta"><span>About 4 minutes</span>${streakHtml}</div>
      <div class="actions"><button class="btn btn-primary" data-act="start">Start today's ${total}</button></div>`;
  }
  return `${topbar()}
  <main class="wrap today">
    <div class="hero"><h1>Acquired Taste</h1><p>Nobody's born with taste. You pick it up one call at a time.</p></div>
    <section class="today-card" aria-label="Today's drill">${card}</section>
    <div class="how-link"><button class="link" data-act="how">How it works</button></div>
    <section class="how" id="how" aria-labelledby="how-title">
      <h2 id="how-title">How it works</h2>
      <ol>
        <li><span class="n">01</span><p>Two versions. One detail differs. Pick the better one.</p></li>
        <li><span class="n">02</span><p>Say why in a line. Saying it out loud is half the skill.</p></li>
        <li><span class="n">03</span><p>See the marks: the spacing, the contrast, the principle behind it.</p></li>
      </ol>
    </section>
  </main>`;
}

function sideHtml(letter, { tags = '', pickable = false, selected = false } = {}) {
  return `<div class="side">
    <div class="side-head"><span class="side-letter">${letter}</span>${tags}</div>
    <div class="frame${pickable ? ' pickable' : ''}${selected ? ' selected' : ''}" data-side="${letter}"
      ${pickable ? `role="button" tabindex="0" aria-pressed="${selected}" aria-label="Version ${letter}" data-act="pick"` : `aria-label="Version ${letter}"`}>
      <div class="host"></div><div class="marks" aria-hidden="true"></div>
    </div>
  </div>`;
}

function screenPair() {
  const d = getDay();
  const i = d.answers.length, p = BY_ID[d.ids[i]], total = d.ids.length;
  const nudge = daysPlayed() <= 3 ? 'Saying why is half the skill. Optional, but try it.' : 'Optional.';
  return `${topbar(`<div class="progress"><span>${i + 1} of ${total}</span><span class="progress-bar" aria-hidden="true"><i style="width:${(i / total) * 100}%"></i></span><button class="icon-btn" data-act="home" aria-label="Close and save progress">${ICON_X}</button></div>`)}
  <main class="wrap screen">
    <div class="prompt"><h1>Which one has better taste?</h1><p>${esc(p.context)}</p></div>
    <div class="pair${isWide(p) ? ' wide' : ''}">${sideHtml('A', { pickable: true })}${sideHtml('B', { pickable: true })}</div>
    <div class="reason" hidden>
      <label for="why">Why? One line.</label>
      <input id="why" type="text" maxlength="140" autocomplete="off" placeholder="e.g. the label is closer to its own field">
      <div class="hint">${nudge}</div>
    </div>
    <div class="bottom-bar sticky"><button class="btn btn-primary" data-act="lock" disabled>Lock it in</button></div>
  </main>`;
}

function revealBody(d, idx, mode) {
  const p = BY_ID[d.ids[idx]], a = d.answers[idx], betterA = d.betterA[idx];
  const betterLetter = betterA ? 'A' : 'B';
  const tagsFor = (L) => (L === betterLetter ? '<span class="tag tag-better">Better</span>' : '') + (L === a.pick ? '<span class="tag tag-pick">Your pick</span>' : '');
  const said = a.reason ? `<p class="said">You said: <q>${esc(a.reason)}</q></p>` : '';
  return `
    <div class="pair${isWide(p) ? ' wide' : ''}${ui.showMarks ? '' : ' hide-marks'}">${sideHtml('A', { tags: tagsFor('A') })}${sideHtml('B', { tags: tagsFor('B') })}</div>
    <div class="controls">
      <label class="switch"><input type="checkbox" data-act="marks" ${ui.showMarks ? 'checked' : ''}><span class="track"></span>Show marks</label>
      ${p.grayscale ? `<label class="switch"><input type="checkbox" data-act="gray" ${ui.gray ? 'checked' : ''}><span class="track"></span>View in grayscale</label>` : ''}
    </div>
    <section class="principle" aria-label="The principle">
      <div>
        <div class="group">${esc(p.group)}</div>
        <h2>${esc(p.name)}</h2>
        <p class="rule">${esc(p.rule)}</p>
        <p class="why">${esc(p.why)}</p>
      </div>
      <div>
        <p class="snob">${esc(p.note || p.snob)}</p>
        ${said}
        <p class="from">From: ${esc(p.from)}</p>
        ${seenLine(p, d, idx)}
      </div>
    </section>`;
}

function seenLine(p, d, idx) {
  const key = Object.keys(store.days).find((k) => store.days[k] === d);
  if (!key) return '';
  const { n, r } = seenBefore(p.principle, key, idx);
  if (!n) return '';
  return `<p class="seen">You've met this principle ${n === 1 ? 'once' : n + ' times'} before · ${r} right</p>`;
}

function screenReveal() {
  const d = getDay();
  const idx = ui.revealIdx, a = d.answers[idx], total = d.ids.length, last = idx === total - 1;
  return `${topbar(`<div class="progress"><span>${idx + 1} of ${total}</span><span class="progress-bar" aria-hidden="true"><i style="width:${((idx + 1) / total) * 100}%"></i></span><button class="icon-btn" data-act="home" aria-label="Close and save progress">${ICON_X}</button></div>`)}
  <main class="wrap screen">
    <h1 class="result-line">${a.correct ? 'Good eye.' : 'Not this time.'}</h1>
    ${revealBody(d, idx, 'reveal')}
    <div class="bottom-bar sticky"><button class="btn btn-primary" data-act="${last ? 'results' : 'next'}">${last ? 'See results' : 'Next pair'}</button></div>
  </main>`;
}

function screenResults() {
  const d = getDay();
  const s = scoreOf(d), total = d.ids.length, st = streak();
  const squares = d.answers.map((a) => `<span class="sq${a.correct ? ' right' : ''}"></span>`).join('');
  const rows = d.answers.map((a, i) => {
    const p = BY_ID[d.ids[i]];
    return `<li><button data-act="review" data-i="${i}">
      <span class="num">${String(i + 1).padStart(2, '0')}</span>
      <span>${esc(p.name)}</span>
      <span class="grp">${esc(p.group)}</span>
      <span class="res${a.correct ? ' right' : ''}"><span class="dot" aria-hidden="true"></span>${a.correct ? 'Right' : 'Missed'}</span>
    </button></li>`;
  }).join('');
  return `${topbar()}
  <main class="wrap screen">
    <p class="score">${s}/${total}</p>
    <p class="score-line">${scoreLine(s)}</p>
    ${st > 0 ? `<p class="streak" style="margin:4px 0 0">${st} day streak</p>` : ''}
    <div class="squares" role="img" aria-label="${s} right, ${total - s} missed">${squares}</div>
    <ul class="results-list">${rows}</ul>
    <div class="bottom-bar"><button class="btn btn-primary" data-act="share">Share result</button><button class="btn btn-secondary" data-act="home">Back to today</button></div>
  </main>`;
}

function screenReview() {
  const d = getDay();
  const i = ui.review, a = d.answers[i], total = d.ids.length;
  return `${topbar(`<div class="progress"><span>Pair ${i + 1} of ${total}</span></div>`)}
  <main class="wrap screen">
    <h1 class="result-line">${a.correct ? 'You got this one.' : 'You missed this one.'}</h1>
    ${revealBody(d, i, 'review')}
    <div class="bottom-bar">
      <button class="btn btn-secondary" data-act="prev" ${i === 0 ? 'disabled' : ''}>Previous</button>
      <button class="btn btn-secondary" data-act="next-review" ${i === total - 1 ? 'disabled' : ''}>Next</button>
      <button class="link" data-act="results">Back to results</button>
    </div>
  </main>`;
}

/* ---------- snippets in frames ---------- */

function mountFrames(d, idx, withMarks) {
  const p = BY_ID[d.ids[idx]], betterA = d.betterA[idx];
  app.querySelectorAll('.frame').forEach((frame) => {
    const isA = frame.dataset.side === 'A';
    const isBetter = isA === betterA;
    const host = frame.querySelector('.host');
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${SNIPPET_BASE}${p.css || ''}</style><div class="snip">${isBetter ? p.better : p.worse}</div>`;
    frame._root = root;
    frame._pair = p;
    frame._marks = withMarks ? [...(p.marks || []), ...((isBetter ? p.marksBetter : p.marksWorse) || [])] : [];
    if (ui.gray && p.grayscale) frame.classList.add('gray');
  });
  layoutFrames();
}

function layoutFrames() {
  app.querySelectorAll('.frame').forEach((frame) => {
    const root = frame._root, p = frame._pair;
    if (!root) return;
    const host = frame.querySelector('.host');
    const snip = root.querySelector('.snip');
    const cs = getComputedStyle(frame);
    const avail = frame.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const w = p.w || 400;
    const s = Math.min(1, avail / w);
    snip.style.width = w + 'px';
    snip.style.transformOrigin = '0 0';
    snip.style.transform = `scale(${s})`;
    host.style.width = w * s + 'px';
    host.style.height = snip.offsetHeight * s + 'px';
    frame.dataset.scale = String(s);
  });
  requestAnimationFrame(() => app.querySelectorAll('.frame').forEach((f) => f._marks && drawMarks(f, f._marks)));
}

/* ---------- render ---------- */

function render() {
  const d = getDay();
  if (ui.screen === 'pair' && isDone(d)) ui.screen = 'results';
  const html = { today: screenToday, pair: screenPair, reveal: screenReveal, results: screenResults, review: screenReview }[ui.screen]();
  app.innerHTML = html;
  if (ui.screen === 'pair') mountFrames(d, d.answers.length, false);
  if (ui.screen === 'reveal') mountFrames(d, ui.revealIdx, true);
  if (ui.screen === 'review') mountFrames(d, ui.review, true);
  if (ui.share) openShare();
  window.scrollTo(0, 0);
}

function go(screen) { ui.screen = screen; render(); }

/* ---------- pairing interactions ---------- */

function pick(letter) {
  ui.sel = letter;
  app.querySelectorAll('.frame').forEach((f) => {
    const on = f.dataset.side === letter;
    f.classList.toggle('selected', on);
    f.setAttribute('aria-pressed', String(on));
    const head = f.parentElement.querySelector('.side-head');
    head.querySelector('.tag')?.remove();
    if (on) head.insertAdjacentHTML('beforeend', '<span class="tag tag-pick">Your pick</span>');
  });
  const reason = app.querySelector('.reason');
  if (reason.hidden) {
    reason.hidden = false;
    const input = reason.querySelector('input');
    input.value = ui.reason;
    if (matchMedia('(min-width: 721px)').matches) input.focus({ preventScroll: true });
  }
  app.querySelector('[data-act="lock"]').disabled = false;
}

function lock() {
  if (!ui.sel) return;
  const d = getDay();
  const i = d.answers.length;
  const correct = (ui.sel === 'A') === d.betterA[i];
  d.answers.push({ pick: ui.sel, correct, reason: ui.reason.trim() });
  save();
  ui.revealIdx = i; ui.sel = null; ui.reason = ''; ui.gray = false;
  go('reveal');
}

/* ---------- share ---------- */

function shareImage() {
  const d = getDay();
  const s = scoreOf(d), total = d.ids.length, st = streak();
  const c = document.createElement('canvas');
  c.width = 1200; c.height = 627;
  const x = c.getContext('2d');
  x.fillStyle = '#F5F5F4'; x.fillRect(0, 0, 1200, 627);
  x.fillStyle = '#151515';
  x.font = '600 32px Geist, sans-serif';
  x.fillText('Acquired Taste', 80, 104);
  const wm = x.measureText('Acquired Taste').width;
  x.fillStyle = '#E0245E'; x.fillText('.', 80 + wm, 104);
  x.fillStyle = '#5C5C5A'; x.font = '400 28px Geist, sans-serif'; x.textAlign = 'right';
  x.fillText(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 1120, 104);
  x.textAlign = 'left'; x.fillStyle = '#151515';
  x.font = '600 200px Geist, sans-serif';
  x.fillText(`${s}/${total}`, 72, 340);
  const size = 56, gap = 16;
  d.answers.forEach((a, i) => {
    const sx = 80 + i * (size + gap), sy = 400;
    x.beginPath(); x.roundRect(sx + 2, sy + 2, size - 4, size - 4, 12);
    x.lineWidth = 4; x.strokeStyle = '#151515'; x.stroke();
    if (a.correct) { x.fillStyle = '#151515'; x.fill(); }
  });
  x.font = '500 28px Geist, sans-serif'; x.fillStyle = '#151515';
  x.fillText(`${scoreLine(s)}${st > 0 ? `  ·  ${st} day streak` : ''}`, 80, 540);
  x.fillStyle = '#5C5C5A'; x.font = '400 24px Geist, sans-serif'; x.textAlign = 'right';
  x.fillText(location.host || 'Acquired Taste', 1120, 540);
  return c.toDataURL('image/png');
}

function openShare() {
  ui.share = true;
  document.querySelector('.scrim')?.remove();
  const url = shareImage();
  const wrap = document.createElement('div');
  wrap.className = 'scrim';
  wrap.innerHTML = `<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="share-title">
    <div class="dialog-head"><h2 id="share-title">Share today's result</h2><button class="icon-btn" data-act="close-share" aria-label="Close">${ICON_X}</button></div>
    <img src="${url}" alt="Acquired Taste result card: ${scoreOf(getDay())} out of ${getDay().ids.length}">
    <div class="actions"><a class="btn btn-primary" href="${url}" download="acquired-taste-${todayKey()}.png" data-act="download">Download image</a><button class="btn btn-secondary" data-act="copy-link">Copy link</button></div>
  </div>`;
  document.body.appendChild(wrap);
  wrap.addEventListener('click', (e) => { if (e.target === wrap) closeShare(); });
  wrap.querySelector('[data-act="download"]').focus();
}

function closeShare() {
  ui.share = false;
  document.querySelector('.scrim')?.remove();
}

/* ---------- events ---------- */

document.addEventListener('click', async (e) => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;
  switch (act) {
    case 'home': closeShare(); go('today'); break;
    case 'start': go('pair'); break;
    case 'how': document.getElementById('how').scrollIntoView({ behavior: 'smooth' }); break;
    case 'pick': pick(t.dataset.side); break;
    case 'lock': lock(); break;
    case 'next': go('pair'); break;
    case 'results': go('results'); break;
    case 'review': ui.review = Number(t.dataset.i); go('review'); break;
    case 'prev': ui.review = Math.max(0, ui.review - 1); go('review'); break;
    case 'next-review': ui.review = Math.min(getDay().ids.length - 1, ui.review + 1); go('review'); break;
    case 'share': openShare(); break;
    case 'close-share': closeShare(); break;
    case 'copy-link':
      try { await navigator.clipboard.writeText(location.origin + location.pathname); toast('Link copied'); }
      catch { toast("Couldn't copy. Copy the address bar instead."); }
      break;
  }
});

document.addEventListener('change', (e) => {
  const act = e.target.dataset?.act;
  if (act === 'marks') {
    ui.showMarks = e.target.checked;
    app.querySelector('.pair')?.classList.toggle('hide-marks', !ui.showMarks);
  }
  if (act === 'gray') {
    ui.gray = e.target.checked;
    app.querySelectorAll('.frame').forEach((f) => f.classList.toggle('gray', ui.gray));
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'why') ui.reason = e.target.value;
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && ui.share) { closeShare(); return; }
  if (ui.share || e.metaKey || e.ctrlKey || e.altKey) return;
  const typing = e.target.tagName === 'INPUT';
  if (ui.screen === 'pair') {
    if (!typing && (e.key === 'a' || e.key === 'A' || e.key === 'b' || e.key === 'B')) { e.preventDefault(); pick(e.key.toUpperCase()); return; }
    if (!typing && (e.key === ' ' || e.key === 'Enter') && e.target.classList?.contains('frame')) { e.preventDefault(); pick(e.target.dataset.side); return; }
    if (e.key === 'Enter' && ui.sel) { e.preventDefault(); lock(); }
  } else if (ui.screen === 'reveal' && (e.key === 'Enter' || e.key === 'ArrowRight') && e.target.tagName !== 'BUTTON') {
    e.preventDefault();
    go(ui.revealIdx === getDay().ids.length - 1 ? 'results' : 'pair');
  }
});

let raf = 0;
window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layoutFrames); });

/* ---------- start ---------- */

render();
document.fonts?.ready.then(() => layoutFrames());

// Netlify injects a "Powered by Netlify" badge (bottom right, about 64px tall) on Free plan projects.
// On phones it sits on top of the sticky button bar, so lift the bar while the badge is showing.
function syncBadge() {
  const f = document.getElementById('nl-badge-frame');
  document.documentElement.classList.toggle('has-badge', !!(f && f.offsetHeight));
}
new MutationObserver(syncBadge).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'hidden'] });
syncBadge();
