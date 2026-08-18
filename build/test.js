#!/usr/bin/env node
/* =====================================================================
   Test: lädt die gebaute index.html headless und prüft
   Aufbau, Eingabe, Prüflogik und Lösbarkeit jedes Rätsels.
   Aufruf:  npm test
   ===================================================================== */

const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const file = path.join(ROOT, 'index.html');
if (!fs.existsSync(file)) {
  console.error('index.html fehlt - zuerst "npm run build" ausführen.');
  process.exit(1);
}

const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  // scrollTo ist in jsdom nicht implementiert und im Browser unkritisch
  if (!/scrollTo/.test(e.message)) errors.push('Laufzeitfehler: ' + e.message);
});

const dom = new JSDOM(fs.readFileSync(file, 'utf8'), { runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
const win = dom.window, doc = win.document;
const ALL = win.eval('PUZZLES');

function ok(cond, msg) {
  console.log((cond ? '  ok    ' : '  FEHLT ') + msg);
  if (!cond) errors.push(msg);
}
const call = (fn, ...args) => win.eval(`${fn}(${args.map(a => typeof a === 'string' ? `'${a}'` : a).join(',')})`);

/* --- Übersicht --- */
const cards = doc.querySelectorAll('.p-card');
ok(cards.length === ALL.length, `Übersicht zeigt ${ALL.length} Rätselkarten`);

/* --- Gitteraufbau --- */
cards[0].dispatchEvent(new win.MouseEvent('click', { bubbles: true }));
ok(!doc.getElementById('screen-puzzle').classList.contains('hidden'), 'Rätsel öffnet sich per Klick');

const P = ALL[0];
const need = new Set();
P.entries.forEach(e => { for (let i = 0; i < e.w.length; i++) need.add((e.r + (e.d === 'D' ? i : 0)) + ',' + (e.c + (e.d === 'A' ? i : 0))); });
ok(doc.querySelectorAll('.cell.on').length === need.size, `Gitterzellen stimmen (${need.size})`);
ok(doc.querySelectorAll('.cell').length === P.rows * P.cols, `Gitterfläche ${P.rows}x${P.cols}`);
ok(doc.querySelectorAll('#clues-a .clue-item').length + doc.querySelectorAll('#clues-d .clue-item').length === P.entries.length, 'Hinweisliste vollständig');

/* --- Eingabe --- */
const inp = doc.getElementById('hidden-input');
const type = ch => { inp.value = ' ' + ch; inp.dispatchEvent(new win.Event('input', { bubbles: true })); };
const first = P.entries[0];
for (const ch of first.w) type(ch);
const typed = Array.from({ length: first.w.length }, (_, i) =>
  doc.querySelector(`.cell[data-r="${first.r + (first.d === 'D' ? i : 0)}"][data-c="${first.c + (first.d === 'A' ? i : 0)}"]`).querySelector('.ch').textContent
).join('');
ok(typed === first.w, `Tastatureingabe landet im Gitter (${typed})`);
ok(doc.getElementById('st-solved').textContent.includes('1/'), 'Zähler erkennt das gelöste Wort');

/* --- Fehlermarkierung --- */
const second = P.entries.find(e => e !== first && !e.w.startsWith(first.w[0]));
call('setCursor', second.r, second.c, second.d);
type('X');
call('checkWord');
ok(doc.querySelector(`.cell[data-r="${second.r}"][data-c="${second.c}"]`).classList.contains('bad'), 'Falscher Buchstabe wird markiert');

/* --- Lösbarkeit aller Rätsel --- */
console.log('\n  Lösbarkeit:');
ALL.forEach(pz => {
  call('openPuzzle', pz.id);
  pz.entries.forEach(e => { call('setCursor', e.r, e.c, e.d); call('revealWord'); });
  const done = !doc.getElementById('done-banner').classList.contains('hidden');
  ok(done && doc.getElementById('st-solved').textContent === `gelöst: ${pz.entries.length}/${pz.entries.length}`,
    `${pz.nr} ${pz.title} (${pz.entries.length} Begriffe)`);
});

/* --- Fortschritt bleibt erhalten --- */
doc.getElementById('btn-back').dispatchEvent(new win.MouseEvent('click', { bubbles: true }));
ok([...doc.querySelectorAll('.p-card .p-ring')].every(el => el.textContent.trim() === 'gelöst'), 'Fortschritt wird gespeichert und angezeigt');

console.log('\n' + (errors.length ? errors.length + ' Problem(e):\n' + errors.join('\n') : 'Alle Tests bestanden.'));
process.exit(errors.length ? 1 : 0);
