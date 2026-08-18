/* =====================================================================
   K25-09 Kreuzworträtsel · Logik
   ===================================================================== */

const ACCENTS = {
  'AP1':     { c: 'var(--ap1)',  s: 'var(--ap1-soft)',  label: 'AP Teil 1' },
  'AP2':     { c: 'var(--ap2)',  s: 'var(--ap2-soft)',  label: 'AP Teil 2' },
  'AP1+AP2': { c: 'var(--both)', s: 'var(--both-soft)', label: 'Teil 1 + Teil 2' },
  'WISO':    { c: 'var(--wiso)', s: 'var(--wiso-soft)', label: 'WISO' }
};

/* ---------- Speicher mit Rückfallebene ---------- */
const Store = (() => {
  let mem = {};
  let ok = true;
  try { const t = '__kw'; localStorage.setItem(t, '1'); localStorage.removeItem(t); }
  catch (e) { ok = false; }
  return {
    get(k) {
      try { return ok ? localStorage.getItem(k) : (mem[k] ?? null); }
      catch (e) { return mem[k] ?? null; }
    },
    set(k, v) {
      try { if (ok) localStorage.setItem(k, v); else mem[k] = v; }
      catch (e) { mem[k] = v; }
    }
  };
})();

const KEY = 'k2509-kreuzwort-v1';

function loadAll() {
  try { return JSON.parse(Store.get(KEY) || '{}'); } catch (e) { return {}; }
}
function saveAll(obj) { Store.set(KEY, JSON.stringify(obj)); }

/* ---------- Zustand ---------- */
let P = null;               // aktuelles Rätsel
let cellMap = new Map();    // "r,c" -> { sol, num, a, d }
let letters = {};           // "r,c" -> eingegebener Buchstabe
let revealed = {};          // "r,c" -> true
let cur = { r: 0, c: 0, dir: 'A' };
let autoCheck = true;

const $ = id => document.getElementById(id);
const K = (r, c) => r + ',' + c;

/* =====================================================================
   ÜBERSICHT
   ===================================================================== */
function renderLegend() {
  const seen = [];
  PUZZLES.forEach(p => { if (!seen.includes(p.exam)) seen.push(p.exam); });
  $('legend').innerHTML = seen.map(e =>
    `<span><span class="dot" style="background:${ACCENTS[e].c}"></span>${ACCENTS[e].label}</span>`
  ).join('') + `<span style="margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:11.5px">${PUZZLES.length} Rätsel · ${PUZZLES.reduce((s, p) => s + p.entries.length, 0)} Begriffe</span>`;
}

function progressOf(pid) {
  const all = loadAll();
  const st = all[pid];
  const pz = PUZZLES.find(p => p.id === pid);
  if (!st) return { solved: 0, total: pz.entries.length };
  let solved = 0;
  pz.entries.forEach(e => {
    let hit = true;
    for (let i = 0; i < e.w.length; i++) {
      const k = K(e.r + (e.d === 'D' ? i : 0), e.c + (e.d === 'A' ? i : 0));
      if ((st.l || {})[k] !== e.w[i]) { hit = false; break; }
    }
    if (hit) solved++;
  });
  return { solved, total: pz.entries.length };
}

function renderList() {
  $('puzzle-list').innerHTML = PUZZLES.map(p => {
    const a = ACCENTS[p.exam];
    const pr = progressOf(p.id);
    const pct = Math.round(pr.solved / pr.total * 100);
    const done = pr.solved === pr.total;
    return `
    <button class="p-card" data-id="${p.id}" style="--card-accent:${a.c};--card-accent-soft:${a.s}">
      <div class="p-nr">${p.nr}</div>
      <div>
        <div class="p-title">${p.title}</div>
        <div class="p-sub">${p.subtitle}</div>
        <div class="p-meta">
          <span class="badge">${a.label}</span>
          <span>${p.lf}</span>
          <span>${p.entries.length} Begriffe</span>
        </div>
      </div>
      <div class="p-progress">
        <div class="p-ring ${done ? 'p-done' : ''}">${done ? 'gelöst' : pr.solved + '/' + pr.total}</div>
        <div class="p-bar"><span style="width:${pct}%"></span></div>
      </div>
    </button>`;
  }).join('');

  document.querySelectorAll('.p-card').forEach(el => {
    el.addEventListener('click', () => openPuzzle(el.dataset.id));
  });
}

/* =====================================================================
   RÄTSEL AUFBAUEN
   ===================================================================== */
function openPuzzle(id) {
  P = PUZZLES.find(p => p.id === id);
  const a = ACCENTS[P.exam];
  document.documentElement.style.setProperty('--accent', a.c);
  document.documentElement.style.setProperty('--accent-soft', a.s);

  cellMap = new Map();
  P.entries.forEach((e, idx) => {
    for (let i = 0; i < e.w.length; i++) {
      const r = e.r + (e.d === 'D' ? i : 0);
      const c = e.c + (e.d === 'A' ? i : 0);
      const k = K(r, c);
      const cell = cellMap.get(k) || { sol: e.w[i], num: null, a: null, d: null };
      cell.sol = e.w[i];
      if (i === 0) cell.num = e.n;
      if (e.d === 'A') cell.a = idx; else cell.d = idx;
      cellMap.set(k, cell);
    }
  });

  const all = loadAll();
  const st = all[P.id] || {};
  letters = Object.assign({}, st.l || {});
  revealed = Object.assign({}, st.rv || {});

  $('crumb-now').textContent = P.nr + ' · ' + P.title;
  $('pz-title').textContent = P.title;
  $('pz-sub').innerHTML = `${P.subtitle} &nbsp;·&nbsp; <span style="font-family:'JetBrains Mono',monospace;font-size:13px">${P.examLabel} · ${P.lf}</span>`;

  $('screen-list').classList.add('hidden');
  $('screen-puzzle').classList.remove('hidden');
  window.scrollTo(0, 0);

  renderClues();
  renderGrid();
  const first = P.entries[0];
  setCursor(first.r, first.c, first.d);
  sizeGrid();
  updateStatus();
}

function renderGrid() {
  const g = $('grid');
  g.style.gridTemplateColumns = `repeat(${P.cols}, var(--cs, 34px))`;
  let html = '';
  for (let r = 0; r < P.rows; r++) {
    for (let c = 0; c < P.cols; c++) {
      const cell = cellMap.get(K(r, c));
      if (!cell) { html += `<div class="cell"></div>`; continue; }
      html += `<div class="cell on" data-r="${r}" data-c="${c}" role="gridcell">
        ${cell.num ? `<span class="num">${cell.num}</span>` : ''}
        <span class="ch"></span>
      </div>`;
    }
  }
  g.innerHTML = html;
  g.querySelectorAll('.cell.on').forEach(el => {
    el.addEventListener('mousedown', ev => {
      ev.preventDefault();
      const r = +el.dataset.r, c = +el.dataset.c;
      const same = (cur.r === r && cur.c === c);
      const cell = cellMap.get(K(r, c));
      let dir = cur.dir;
      if (same) dir = (dir === 'A' ? 'D' : 'A');
      if (dir === 'A' && cell.a === null) dir = 'D';
      if (dir === 'D' && cell.d === null) dir = 'A';
      setCursor(r, c, dir);
      focusInput();
    });
  });
  paint();
}

function sizeGrid() {
  const avail = $('grid').parentElement.clientWidth - 6;
  let cs = Math.floor(avail / P.cols);
  cs = Math.max(21, Math.min(38, cs));
  document.documentElement.style.setProperty('--cs', cs + 'px');
}
window.addEventListener('resize', () => { if (P && !$('screen-puzzle').classList.contains('hidden')) sizeGrid(); });

function entryCells(e) {
  const out = [];
  for (let i = 0; i < e.w.length; i++) {
    out.push(K(e.r + (e.d === 'D' ? i : 0), e.c + (e.d === 'A' ? i : 0)));
  }
  return out;
}

function currentEntry() {
  const cell = cellMap.get(K(cur.r, cur.c));
  if (!cell) return null;
  const idx = cur.dir === 'A' ? cell.a : cell.d;
  return idx === null || idx === undefined ? null : P.entries[idx];
}

function isSolved(e) {
  return entryCells(e).every((k, i) => letters[k] === e.w[i]);
}

/* ---------- Darstellung ---------- */
function paint(badKeys) {
  const e = currentEntry();
  const inWord = e ? new Set(entryCells(e)) : new Set();
  const bad = badKeys || new Set();

  document.querySelectorAll('.cell.on').forEach(el => {
    const k = K(+el.dataset.r, +el.dataset.c);
    const ch = letters[k] || '';
    el.querySelector('.ch').textContent = ch;
    el.classList.toggle('inword', inWord.has(k));
    el.classList.toggle('focus', k === K(cur.r, cur.c));
    el.classList.toggle('revealed', !!revealed[k]);
    el.classList.toggle('bad', bad.has(k));
    el.classList.toggle('ok', !bad.has(k) && !!ch && isCellInSolvedEntry(k));
  });

  if (e) {
    $('ac-n').textContent = e.n + (e.d === 'A' ? ' waagerecht' : ' senkrecht');
    $('ac-txt').textContent = e.clue;
    $('ac-src').textContent = e.w.length + ' Buchstaben · ' + e.s;
  }
  document.querySelectorAll('.clue-item').forEach(el => {
    const entry = P.entries[+el.dataset.idx];
    if (!entry) return;
    el.classList.toggle('active', e === entry);
    el.classList.toggle('solved', isSolved(entry));
  });
}

function isCellInSolvedEntry(k) {
  const cell = cellMap.get(k);
  if (!cell) return false;
  const list = [];
  if (cell.a !== null) list.push(P.entries[cell.a]);
  if (cell.d !== null) list.push(P.entries[cell.d]);
  return list.some(e => e && isSolved(e));
}

function renderClues() {
  const build = dir => P.entries
    .map((e, idx) => ({ e, idx }))
    .filter(x => x.e.d === dir)
    .map(x => `<li class="clue-item" data-idx="${x.idx}">
        <span class="ci-n">${x.e.n}</span>
        <span class="ci-txt">${x.e.clue} <span class="ci-len">(${x.e.w.length})</span></span>
      </li>`).join('');
  $('clues-a').innerHTML = build('A');
  $('clues-d').innerHTML = build('D');
  document.querySelectorAll('.clue-item').forEach(el => {
    el.addEventListener('click', () => {
      const e = P.entries[+el.dataset.idx];
      setCursor(e.r, e.c, e.d);
      focusInput();
    });
  });
}

/* ---------- Cursor & Eingabe ---------- */
function setCursor(r, c, dir) {
  const cell = cellMap.get(K(r, c));
  if (!cell) return;
  if (dir === 'A' && cell.a === null) dir = 'D';
  if (dir === 'D' && cell.d === null) dir = 'A';
  cur = { r, c, dir };
  paint();
}

function focusInput() {
  const inp = $('hidden-input');
  inp.value = ' ';
  inp.focus({ preventScroll: true });
  setTimeout(() => { inp.setSelectionRange(1, 1); }, 0);
}

function step(delta) {
  const e = currentEntry();
  if (!e) return;
  const cells = entryCells(e);
  let i = cells.indexOf(K(cur.r, cur.c));
  i = Math.min(cells.length - 1, Math.max(0, i + delta));
  const [r, c] = cells[i].split(',').map(Number);
  cur = { r, c, dir: cur.dir };
  paint();
}

function typeLetter(ch) {
  const k = K(cur.r, cur.c);
  if (revealed[k]) { step(1); return; }
  letters[k] = ch;
  save();
  const e = currentEntry();
  step(1);
  if (autoCheck && e) {
    const filled = entryCells(e).every(kk => letters[kk]);
    if (filled) {
      if (isSolved(e)) { paint(); nextUnsolved(); return; }
      flashBad(e);
      return;
    }
  }
  paint();
}

function backspace() {
  const k = K(cur.r, cur.c);
  if (letters[k] && !revealed[k]) { delete letters[k]; save(); paint(); return; }
  step(-1);
  const k2 = K(cur.r, cur.c);
  if (!revealed[k2]) { delete letters[k2]; save(); }
  paint();
}

function flashBad(e) {
  const bad = new Set();
  entryCells(e).forEach((k, i) => { if (letters[k] && letters[k] !== e.w[i]) bad.add(k); });
  paint(bad);
  setTimeout(() => paint(), 1100);
}

function nextUnsolved() {
  const start = P.entries.findIndex(e => e === currentEntry());
  for (let i = 1; i <= P.entries.length; i++) {
    const e = P.entries[(start + i) % P.entries.length];
    if (!isSolved(e)) { setCursor(e.r, e.c, e.d); return; }
  }
  paint();
}

function move(dr, dc) {
  const wantDir = dr !== 0 ? 'D' : 'A';
  if (cur.dir !== wantDir) {
    const cell = cellMap.get(K(cur.r, cur.c));
    if ((wantDir === 'A' && cell.a !== null) || (wantDir === 'D' && cell.d !== null)) {
      cur.dir = wantDir; paint(); return;
    }
  }
  let r = cur.r + dr, c = cur.c + dc;
  while (r >= 0 && r < P.rows && c >= 0 && c < P.cols) {
    if (cellMap.has(K(r, c))) { setCursor(r, c, cur.dir); return; }
    r += dr; c += dc;
  }
}

function nextEntry(back) {
  const idx = P.entries.findIndex(e => e === currentEntry());
  const n = P.entries.length;
  const e = P.entries[((idx + (back ? -1 : 1)) % n + n) % n];
  setCursor(e.r, e.c, e.d);
}

/* ---------- Werkzeuge ---------- */
function checkWord() {
  const e = currentEntry(); if (!e) return;
  const bad = new Set();
  entryCells(e).forEach((k, i) => { if (letters[k] && letters[k] !== e.w[i]) bad.add(k); });
  paint(bad);
  setTimeout(() => paint(), 1600);
}

function checkAll() {
  const bad = new Set();
  cellMap.forEach((cell, k) => { if (letters[k] && letters[k] !== cell.sol) bad.add(k); });
  paint(bad);
  setTimeout(() => paint(), 2200);
}

function revealLetter() {
  const k = K(cur.r, cur.c);
  const cell = cellMap.get(k); if (!cell) return;
  letters[k] = cell.sol;
  revealed[k] = true;
  save(); step(1); paint(); updateStatus();
}

function revealWord() {
  const e = currentEntry(); if (!e) return;
  entryCells(e).forEach((k, i) => { letters[k] = e.w[i]; revealed[k] = true; });
  save(); paint(); updateStatus();
}

function clearPuzzle() {
  if (!confirm('Alle Eingaben in diesem Rätsel löschen?')) return;
  letters = {}; revealed = {};
  save(); paint(); updateStatus();
}

function save() {
  const all = loadAll();
  all[P.id] = { l: letters, rv: revealed };
  saveAll(all);
  updateStatus();
}

function updateStatus() {
  const solved = P.entries.filter(isSolved).length;
  const helped = Object.keys(revealed).length;
  $('st-solved').textContent = `gelöst: ${solved}/${P.entries.length}`;
  $('st-help').textContent = helped ? `aufgedeckte Buchstaben: ${helped}` : 'ohne Hilfe bisher';
  const banner = $('done-banner');
  if (solved === P.entries.length) {
    banner.classList.remove('hidden');
    banner.innerHTML = helped
      ? `Rätsel vollständig. <span>${helped} Buchstaben kamen aus der Hilfe &ndash; die betreffenden Kapitel lohnen eine zweite Runde.</span>`
      : `Rätsel vollständig gelöst, ohne einen einzigen Hinweis aufzudecken.<span>Sitzt.</span>`;
  } else {
    banner.classList.add('hidden');
  }
}

/* ---------- Eingabefeld ---------- */
const inp = $('hidden-input');
inp.addEventListener('input', () => {
  const v = inp.value;
  if (v.length > 1) {
    const chars = v.replace(/\s/g, '').toUpperCase();
    for (const ch of chars) if (/[A-ZÄÖÜ]/.test(ch)) {
      const map = { 'Ä': 'A', 'Ö': 'O', 'Ü': 'U' };
      typeLetter(map[ch] || ch);
    }
  } else if (v.length === 0) {
    backspace();
  }
  inp.value = ' ';
  setTimeout(() => inp.setSelectionRange(1, 1), 0);
});

inp.addEventListener('keydown', ev => {
  if (!P) return;
  const k = ev.key;
  if (k === 'ArrowLeft') { ev.preventDefault(); move(0, -1); }
  else if (k === 'ArrowRight') { ev.preventDefault(); move(0, 1); }
  else if (k === 'ArrowUp') { ev.preventDefault(); move(-1, 0); }
  else if (k === 'ArrowDown') { ev.preventDefault(); move(1, 0); }
  else if (k === 'Tab') { ev.preventDefault(); nextEntry(ev.shiftKey); }
  else if (k === 'Enter') { ev.preventDefault(); nextEntry(false); }
  else if (k === 'Backspace' && inp.value.length <= 1) { ev.preventDefault(); backspace(); }
  else if (k === ' ') { ev.preventDefault(); cur.dir = cur.dir === 'A' ? 'D' : 'A'; setCursor(cur.r, cur.c, cur.dir); }
});

/* ---------- Bedienelemente ---------- */
$('btn-back').addEventListener('click', () => {
  $('screen-puzzle').classList.add('hidden');
  $('screen-list').classList.remove('hidden');
  document.documentElement.style.setProperty('--accent', 'var(--ap1)');
  document.documentElement.style.setProperty('--accent-soft', 'var(--ap1-soft)');
  renderList();
  window.scrollTo(0, 0);
});
$('t-check-word').addEventListener('click', () => { checkWord(); focusInput(); });
$('t-check-all').addEventListener('click', () => { checkAll(); focusInput(); });
$('t-letter').addEventListener('click', () => { revealLetter(); focusInput(); });
$('t-word').addEventListener('click', () => { revealWord(); focusInput(); });
$('t-clear').addEventListener('click', () => { clearPuzzle(); focusInput(); });
$('t-auto').addEventListener('change', ev => { autoCheck = ev.target.checked; });
$('btn-print').addEventListener('click', () => window.print());

const themeKey = 'k2509-kw-theme';
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  Store.set(themeKey, t);
}
$('btn-theme').addEventListener('click', () => {
  const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(now);
});
applyTheme(Store.get(themeKey) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

/* ---------- Start ---------- */
renderLegend();
renderList();
