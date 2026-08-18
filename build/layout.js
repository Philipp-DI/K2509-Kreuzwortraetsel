/* =====================================================================
   Gittergenerator
   Platziert die Begriffe aus words.js kreuzend, prüft auf ungewollte
   Buchstabenfolgen und wählt aus vielen Versuchen das kompakteste Gitter.
   ===================================================================== */

const rng = seed => () => {
  seed |= 0; seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};

const key = (r, c) => r + ',' + c;

function tryPlace(grid, word, r, c, dir) {
  const dr = dir === 'D' ? 1 : 0;
  const dc = dir === 'A' ? 1 : 0;
  let crossings = 0;

  if (grid.has(key(r - dr, c - dc))) return null;
  if (grid.has(key(r + dr * word.length, c + dc * word.length))) return null;

  for (let i = 0; i < word.length; i++) {
    const rr = r + dr * i, cc = c + dc * i;
    const cur = grid.get(key(rr, cc));
    if (cur !== undefined) {
      if (cur !== word[i]) return null;
      crossings++;
    } else {
      const sr = dir === 'A' ? 1 : 0;
      const sc = dir === 'A' ? 0 : 1;
      if (grid.has(key(rr - sr, cc - sc))) return null;
      if (grid.has(key(rr + sr, cc + sc))) return null;
    }
  }
  return crossings === 0 ? null : crossings;
}

function attempt(words, seed) {
  const rand = rng(seed);
  const list = words.slice().sort((a, b) => b.w.length - a.w.length || (rand() - 0.5));

  const grid = new Map();
  const placed = [];
  const first = list[0];
  for (let i = 0; i < first.w.length; i++) grid.set(key(0, i), first.w[i]);
  placed.push({ ...first, r: 0, c: 0, dir: 'A' });

  const pending = list.slice(1);
  let progress = true;

  while (pending.length && progress) {
    progress = false;
    for (let pi = 0; pi < pending.length; pi++) {
      const word = pending[pi];
      let best = null;

      for (let i = 0; i < word.w.length; i++) {
        for (const [k, v] of grid) {
          if (v !== word.w[i]) continue;
          const [gr, gc] = k.split(',').map(Number);
          for (const dir of ['A', 'D']) {
            const r = dir === 'D' ? gr - i : gr;
            const c = dir === 'A' ? gc - i : gc;
            const cross = tryPlace(grid, word.w, r, c, dir);
            if (cross === null) continue;

            let minR = r, maxR = r + (dir === 'D' ? word.w.length - 1 : 0);
            let minC = c, maxC = c + (dir === 'A' ? word.w.length - 1 : 0);
            for (const kk of grid.keys()) {
              const [rr, cc] = kk.split(',').map(Number);
              if (rr < minR) minR = rr; if (rr > maxR) maxR = rr;
              if (cc < minC) minC = cc; if (cc > maxC) maxC = cc;
            }
            const h = maxR - minR + 1, wd = maxC - minC + 1;
            const score = cross * 120 - h * wd * 0.55 - Math.abs(h - wd) * 6 + rand() * 4;
            if (!best || score > best.score) best = { r, c, dir, score };
          }
        }
      }

      if (best) {
        for (let i = 0; i < word.w.length; i++) {
          grid.set(key(best.r + (best.dir === 'D' ? i : 0), best.c + (best.dir === 'A' ? i : 0)), word.w[i]);
        }
        placed.push({ ...word, r: best.r, c: best.c, dir: best.dir });
        pending.splice(pi, 1); pi--; progress = true;
      }
    }
  }

  if (pending.length) return null;

  let minR = Infinity, minC = Infinity, maxR = -Infinity, maxC = -Infinity;
  for (const k of grid.keys()) {
    const [r, c] = k.split(',').map(Number);
    minR = Math.min(minR, r); maxR = Math.max(maxR, r);
    minC = Math.min(minC, c); maxC = Math.max(maxC, c);
  }
  placed.forEach(p => { p.r -= minR; p.c -= minC; });
  return { placed, rows: maxR - minR + 1, cols: maxC - minC + 1, area: (maxR - minR + 1) * (maxC - minC + 1) };
}

function numberEntries(placed) {
  const uniq = [];
  placed.forEach(p => { if (!uniq.some(u => u.r === p.r && u.c === p.c)) uniq.push({ r: p.r, c: p.c }); });
  uniq.sort((a, b) => a.r - b.r || a.c - b.c);
  const num = new Map();
  uniq.forEach((u, i) => num.set(key(u.r, u.c), i + 1));
  placed.forEach(p => { p.n = num.get(key(p.r, p.c)); });
  placed.sort((a, b) => a.n - b.n || (a.dir === 'A' ? -1 : 1));
  return placed;
}

/* Sicherheitsnetz: keine Buchstabenfolge im Gitter, die nicht als Begriff deklariert ist */
function validate(res, words) {
  const grid = new Map();
  res.placed.forEach(p => {
    for (let i = 0; i < p.w.length; i++) {
      const k = key(p.r + (p.dir === 'D' ? i : 0), p.c + (p.dir === 'A' ? i : 0));
      const cur = grid.get(k);
      if (cur !== undefined && cur !== p.w[i]) throw new Error('Buchstabenkonflikt bei ' + p.w);
      grid.set(k, p.w[i]);
    }
  });

  const declared = new Set(res.placed.map(p => p.w));
  const seqs = [];
  for (let r = 0; r < res.rows; r++) {
    let run = '';
    for (let c = 0; c <= res.cols; c++) {
      const ch = grid.get(key(r, c));
      if (ch) run += ch; else { if (run.length > 1) seqs.push(run); run = ''; }
    }
  }
  for (let c = 0; c < res.cols; c++) {
    let run = '';
    for (let r = 0; r <= res.rows; r++) {
      const ch = grid.get(key(r, c));
      if (ch) run += ch; else { if (run.length > 1) seqs.push(run); run = ''; }
    }
  }
  const stray = seqs.filter(s => !declared.has(s));
  if (stray.length) throw new Error('Ungewollte Buchstabenfolge: ' + stray.join(', '));
  if (res.placed.length !== words.length) throw new Error('Nicht alle Begriffe platziert');
  return true;
}

/* Ein Rätsel layouten. tries = Anzahl der Versuche, aus denen das kompakteste gewinnt. */
function layout(puzzle, tries = 900) {
  const seen = new Set();
  puzzle.words.forEach(w => {
    if (!/^[A-Z]+$/.test(w.w)) throw new Error(`"${w.w}" (${puzzle.id}): nur A-Z erlaubt, Umlaute als AE/OE/UE`);
    if (seen.has(w.w)) throw new Error(`"${w.w}" kommt in ${puzzle.id} doppelt vor`);
    seen.add(w.w);
  });

  let best = null;
  for (let s = 1; s <= tries; s++) {
    const res = attempt(puzzle.words, s * 7919 + puzzle.id.length);
    if (!res) continue;
    try { validate(res, puzzle.words); } catch (e) { continue; }
    if (!best || res.area < best.area) best = res;
  }
  if (!best) throw new Error('Kein gültiges Gitter für ' + puzzle.id + ' gefunden');
  numberEntries(best.placed);

  return {
    id: puzzle.id, nr: puzzle.nr, title: puzzle.title, subtitle: puzzle.subtitle,
    exam: puzzle.exam, examLabel: puzzle.examLabel, lf: puzzle.lf,
    rows: best.rows, cols: best.cols,
    entries: best.placed.map(e => ({ n: e.n, r: e.r, c: e.c, d: e.dir, w: e.w, clue: e.clue, s: e.s }))
  };
}

module.exports = { layout };
