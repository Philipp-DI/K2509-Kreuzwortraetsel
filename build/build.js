#!/usr/bin/env node
/* =====================================================================
   Build: words.js -> Gitter -> index.html + docs/Kreuzwortraetsel_Docmost.md
   Aufruf aus dem Repo-Wurzelverzeichnis:  npm run build
   ===================================================================== */

const fs = require('fs');
const path = require('path');
const { layout } = require('./layout.js');
const PUZZLES = require('./words.js');

const ROOT = path.join(__dirname, '..');
const EXAM = {
  'AP1': 'Abschlussprüfung Teil 1',
  'AP2': 'Abschlussprüfung Teil 2',
  'AP1+AP2': 'Abschlussprüfung Teil 1 und Teil 2',
  'WISO': 'Prüfungsbereich Wirtschafts- und Sozialkunde'
};

/* ---------- 1. Gitter ---------- */
console.log('Gitter berechnen ...');
const layouts = PUZZLES.map(p => {
  const l = layout(p);
  console.log(`  ${p.nr} ${p.id.padEnd(10)} ${l.rows}x${l.cols}  ${l.entries.length} Begriffe`);
  return l;
});
fs.writeFileSync(path.join(__dirname, 'layouts.json'), JSON.stringify(layouts, null, 1));

/* ---------- 2. index.html ---------- */
const head = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const html = head
  + '\n<script>\nconst PUZZLES = ' + JSON.stringify(layouts, null, 1) + ';\n\n'
  + app + '\n</' + 'script>\n</body>\n</html>\n';
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log('\nindex.html geschrieben (' + Math.round(html.length / 1024) + ' KB)');

/* ---------- 3. Docmost-Fassung ---------- */
function gridAscii(p) {
  const map = new Map();
  p.entries.forEach(e => {
    for (let i = 0; i < e.w.length; i++) {
      const k = (e.r + (e.d === 'D' ? i : 0)) + ',' + (e.c + (e.d === 'A' ? i : 0));
      const cur = map.get(k) || { n: null };
      if (i === 0) cur.n = e.n;
      map.set(k, cur);
    }
  });
  const lines = [];
  for (let r = 0; r < p.rows; r++) {
    let row = '';
    for (let c = 0; c < p.cols; c++) {
      const cell = map.get(r + ',' + c);
      row += !cell ? '    ' : (cell.n ? '[' + String(cell.n).padStart(2, ' ') + ']' : '[  ]');
    }
    lines.push(row.replace(/\s+$/, ''));
  }
  return lines.join('\n');
}

const total = layouts.reduce((s, p) => s + p.entries.length, 0);
let md = `# Kreuzworträtsel IT-Berufe - Druck- und Nachschlagefassung

:::info
Begleitmaterial zur interaktiven Fassung. ${layouts.length} Rätsel, ${total} Begriffe, sortiert nach Prüfungsbereichen der IHK-Abschlussprüfung.

Schreibweise im Gitter: Umlaute werden als AE, OE, UE geschrieben, ß als SS. Bindestriche und Leerzeichen entfallen.

Jeder Hinweis nennt sein Kapitel in der Westermann-Reihe - so lässt sich gezielt nachschlagen, statt zu raten.
:::

`;

layouts.forEach(p => {
  md += `---

## ${p.nr} - ${p.title}

*${p.subtitle}*

| | |
|---|---|
| Prüfungsbereich | ${EXAM[p.exam]} |
| Lernfelder | ${p.lf} |
| Begriffe | ${p.entries.length} |
| Gitter | ${p.rows} Zeilen x ${p.cols} Spalten |

### Gitter

\`\`\`
${gridAscii(p)}
\`\`\`

### Waagerecht

| Nr. | Hinweis | Länge | Kapitel |
|---:|---|---:|---|
`;
  p.entries.filter(e => e.d === 'A').forEach(e => { md += `| ${e.n} | ${e.clue} | ${e.w.length} | ${e.s} |\n`; });

  md += `
### Senkrecht

| Nr. | Hinweis | Länge | Kapitel |
|---:|---|---:|---|
`;
  p.entries.filter(e => e.d === 'D').forEach(e => { md += `| ${e.n} | ${e.clue} | ${e.w.length} | ${e.s} |\n`; });

  md += `
:::success
**Lösungen ${p.nr}**

Waagerecht: ${p.entries.filter(e => e.d === 'A').map(e => e.n + ' ' + e.w).join(' · ')}

Senkrecht: ${p.entries.filter(e => e.d === 'D').map(e => e.n + ' ' + e.w).join(' · ')}
:::

`;
});

md += `---

## Begriffsregister

Alle Begriffe alphabetisch, mit Kapitelverweis - als Kurzglossar für die Wiederholung.

| Begriff | Rätsel | Kapitel |
|---|---|---|
`;

const all = [];
layouts.forEach(p => p.entries.forEach(e => all.push({ w: e.w, nr: p.nr, s: e.s })));
all.sort((a, b) => a.w.localeCompare(b.w, 'de'));
const seen = new Set();
all.forEach(e => {
  const k = e.w + e.nr;
  if (seen.has(k)) return;
  seen.add(k);
  md += `| ${e.w} | ${e.nr} | ${e.s} |\n`;
});

md += `
:::info
Quellen: Westermann IT-Berufe - Grundstufe (2020), Fachstufe I (2022), Fachstufe II (2023). Die Kapitelangaben beziehen sich auf die Lernfeldzählung, nicht auf die Buchkapitelnummern der Fachstufenbände.
:::
`;

fs.writeFileSync(path.join(ROOT, 'docs', 'Kreuzwortraetsel_Docmost.md'), md);
console.log('docs/Kreuzwortraetsel_Docmost.md geschrieben (' + total + ' Begriffe)');
