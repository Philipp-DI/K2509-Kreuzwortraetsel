# K25-09 Kreuzworträtsel · IT-Berufe

Interaktive Kreuzworträtsel zur Vorbereitung auf die IHK-Abschlussprüfung der IT-Berufe. Acht Rätsel, 127 Begriffe, geschnitten entlang der Prüfungsbereiche statt entlang der Lernfelder.

**→ [philipp-di.github.io/K2509-Kreuzwortraetsel](https://philipp-di.github.io/K2509-Kreuzwortraetsel/)**

Schwesterprojekt: [K25-09 Westermann-Quiz](https://philipp-di.github.io/K2509-Westermann-Quiz/)

---

## Die Rätsel

| Nr. | Titel | Prüfungsbereich | Lernfelder |
|---|---|---|---|
| 01 | Netze, Protokolle & Adressierung | AP Teil 1 | LF 3, 9 |
| 02 | IT-Sicherheit & Datenschutz | Teil 1 + Teil 2 | LF 4, 9 |
| 03 | Hardware, Systeme & Virtualisierung | AP Teil 1 | LF 2, 9 |
| 04 | Programmierung & Software-Entwicklung | AP Teil 2 | LF 5, 8, 11a |
| 05 | Datenbanken & SQL | Teil 1 + Teil 2 | LF 5, 8 |
| 06 | Wirtschaft, Recht & Ausbildung | WISO | LF 1, 2, 6 |
| 07 | Projektmanagement & Qualität | AP Teil 2 | LF 2, 5, 8, 12a |
| 08 | IT-Service, Cloud & vernetzte Systeme | AP Teil 2 | LF 6, 7, 9 |

Jeder Hinweis nennt sein Kapitel in der Westermann-Reihe. Wer hängen bleibt, weiß dadurch, wo nachzuschlagen ist — das unterscheidet die Rätsel von reinem Vokabeldrill.

## Bedienung

| Eingabe | Wirkung |
|---|---|
| Klick auf Zelle | Wort auswählen; erneuter Klick dreht die Richtung |
| Pfeiltasten | Im Gitter bewegen, Richtung wechseln |
| Leertaste | Zwischen waagerecht und senkrecht umschalten |
| Tab / Enter | Zum nächsten Begriff springen |
| Rücktaste | Buchstabe löschen |

Vervollständigte Wörter werden sofort geprüft (abschaltbar). Einzelne Buchstaben und ganze Wörter lassen sich aufdecken; die Zahl der Hilfen wird mitgezählt und am Ende ausgewiesen. Der Fortschritt liegt in `localStorage` und übersteht das Schließen des Browsers.

**Schreibweise im Gitter:** Umlaute als `AE` / `OE` / `UE`, `ß` als `SS`. Bindestriche und Leerzeichen entfallen. Bei betroffenen Begriffen steht der Hinweis dabei.

## Aufbau

```
index.html                        gebaute App, Einstiegspunkt der GitHub Page
docs/Kreuzwortraetsel_Docmost.md  Druck- und Nachschlagefassung für Docmost
build/
  words.js        Begriffsdatenbank — hier wird inhaltlich gearbeitet
  layout.js       Gittergenerator mit Validierung
  template.html   Markup und Styles
  app.js          Logik (Gitter, Eingabe, Prüfung, Fortschritt)
  build.js        erzeugt index.html und die Docmost-Fassung
  test.js         Headless-Tests über jsdom
  layouts.json    generiertes Zwischenprodukt, nicht von Hand bearbeiten
```

`index.html` ist bewusst eine einzelne, in sich geschlossene Datei ohne Abhängigkeiten zur Laufzeit — sie funktioniert offline und lässt sich auch per USB-Stick verteilen. Die einzige externe Ressource sind die Google Fonts; fehlen sie, greifen Systemschriften.

## Weiterentwickeln

Alles Inhaltliche passiert in `build/words.js`. Ein Begriff sieht so aus:

```js
{ w: 'SUBNETZMASKE',
  clue: 'Trennt in einer IPv4-Adresse den Netz- vom Hostanteil ab.',
  s: 'LF 3.4' }
```

- `w` — das Lösungswort, ausschließlich `A`–`Z`
- `clue` — der Hinweis, möglichst so formuliert, dass er auch als Prüfungsfrage taugt
- `s` — Kapitelverweis, erscheint unter dem aktiven Hinweis

Danach:

```bash
npm install     # einmalig, zieht jsdom für die Tests
npm run check   # baut neu und testet in einem Rutsch
```

Der Generator probiert je Rätsel 900 Anordnungen durch und nimmt das kompakteste Gitter, in dem alle Begriffe kreuzen. Er bricht ab, wenn ein Wort nicht platzierbar ist, ein Begriff doppelt vorkommt oder im Gitter eine Buchstabenfolge entstünde, die zu keinem deklarierten Begriff gehört.

Ein neues Rätsel braucht einen Eintrag mit `id`, `nr`, `title`, `subtitle`, `exam` (`AP1`, `AP2`, `AP1+AP2` oder `WISO`), `examLabel`, `lf` und der Wortliste. Zwölf bis achtzehn Begriffe ergeben ein gut lösbares Gitter; darunter wird es dünn, darüber unhandlich auf dem Handy.

Lokal ansehen:

```bash
npm run serve   # oder index.html einfach im Browser öffnen
```

## Veröffentlichen

GitHub Pages bedient `index.html` im Wurzelverzeichnis. Nach einem Push auf `main` ist die neue Fassung nach ein bis zwei Minuten live. `.nojekyll` verhindert, dass Jekyll dazwischenfunkt.

## Inhaltliche Grundlage

Die Begriffe stammen aus dem Fragenpool des Westermann-Quiz (517 Fragen über 13 Lernfeld-Tracks) und sind um Prüfungsklassiker ergänzt, die dort nur als Multiple Choice vorlagen.

Quellen: Westermann IT-Berufe — Grundstufe (2020), Fachstufe I (2022), Fachstufe II (2023). Die Kapitelangaben folgen der Lernfeldzählung, nicht den Buchkapitelnummern der Fachstufenbände.

Unterrichts- und Lernmaterial, nicht für die Weitergabe an Dritte bestimmt.
