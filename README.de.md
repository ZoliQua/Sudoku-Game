# 🔳 Sudoku

[English](README.md) · **Deutsch** · [Magyar](README.hu.md)

Ein typsicheres Sudoku mit **React 18**, **Vite** und **TypeScript**: klassisches 9×9, vier Stufen, die sich nach **den menschlichen Techniken richten, die ein Rätsel
verlangt** (nicht nach der Zahl der Vorgaben), Bleistiftnotizen, Fehlerprüfung, Tipps und Rückgängig. Jedes Rätsel hat genau eine Lösung und
lässt sich logisch lösen. Die Engine ist ein reines, vollständig getestetes Modul (Löser, Techniken, Bewerter, Generator). Läuft eigenständig **und**
als eines der vierundzwanzig Spiele von **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Sudoku-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Sudoku-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Inhalt

- [Die Zoltan's-Arcade-Familie](#%EF%B8%8F-die-zoltans-arcade-familie)
- [Funktionen](#-funktionen)
- [Schnellstart](#-schnellstart)
- [Stufen](#-stufen)
- [Steuerung](#%EF%B8%8F-steuerung)
- [Wertung und Statistik](#-wertung-und-statistik)
- [Automatisches Speichern und Fortsetzen](#-automatisches-speichern-und-fortsetzen)
- [Einbindung in Arcade-Game-Center](#-einbindung-in-arcade-game-center)
- [Skripte](#-skripte)
- [Aufbau](#%EF%B8%8F-aufbau)
- [Mitmachen](#-mitmachen)
- [Lizenz](#%EF%B8%8F-lizenz)

## 🕹️ Die Zoltan's-Arcade-Familie

Jedes Spiel ist ein eigenständiges Repository, das sich auch in das Portal einfügt. Alle teilen über das mitgelieferte Kit [`src/arcade/`](./src/arcade) ein Designsystem, ein Wertungsmodell und ein Speicherformat.

| Spiel | Repository | Genre |
| --- | --- | --- |
| 🏠 **Arcade-Portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Alle Spiele an einem Ort, Live-Demos, Statistik, Bestenliste |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reaktion |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labyrinth |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategie |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duell |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Schläger |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duell |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sortieren |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Karten |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logik |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Karten |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Karten |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Karten |
| ♟️ Dame | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategie |
| 🔳 **Sudoku** (dieses Repository) | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logik |
| 🖼️ Nonogramm | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logik |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategie |
| 🀫 Mahjong-Solitär | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 Worträtsel | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Wortspiel |
| ⭕ Mühle | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategie |
| 🎲 Würfelpoker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Würfel |
| 🚀 Raketenabwehr | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Funktionen

- 🔳 **Klassisches 9×9-Sudoku**: Jede Zeile, Spalte und jeder 3×3-Block enthält 1–9 genau einmal; jedes Rätsel hat genau eine Lösung und braucht kein Raten
- 🧠 **Vier Stufen nach Technik bewertet**: Leicht (Einzelkandidaten), Mittel (Paare, Pointing, Block-Linie), Schwer (Tripel, X-Wing), Experte (schwerer als das); der Bewerter beginnt mit der leichtesten Technik, die Stufe ist die schwerste benötigte
- ✏️ **Bleistiftnotizen**: eine Notizmodus-Taste mit An-/Aus-Anzeige und **✓**-Symbol (auch **N**); eine gesetzte Ziffer verschwindet aus den Notizen ihrer Zeile, Spalte und ihres Blocks, Rückgängig bringt sie genau zurück
- ✅ **Fehler prüfen** (standardmäßig aus): Falsche Ziffern werden durchgestrichen und mit ⚠ markiert, jede kostet 100 Punkte
- 💡 **Tipps** (150 Punkte je Tipp) und unbegrenztes **Rückgängig** (**Z** / **Strg/Cmd+Z**)
- 👁️ **Farbenblind-freundlich**: Das gewählte Feld hat einen dicken Rahmen, gleiche Ziffern einen Unterstrich, falsche Ziffern Durchstreichung und ⚠, Zeile/Spalte/Block nur eine helle Tönung; nichts hängt allein an der Farbe
- 📱 **Handyfreundlich**: Zifferntasten und ein Notiz-Schalter, jedes Feld ist ein echter Button; der Rasterrahmen scrollt nie die Seite
- 📖 **Regeln**-Taste: Ziel mit Abbildung (eine Zeile, eine Spalte und ein Block, denen dieselbe Ziffer fehlt), So spielst du, die Regeln, Wertung mit allen Zahlen, Zahnmodus und auf dem Handy die Touch-Steuerung
- 🏁 **Vorzeitig beenden**: beendet das Rätsel nach Rückfrage; gewertet wird die angezeigte Punktzahl (0 bei ungelöstem Rätsel)
- ⛶ **Vollbild**: Das Spiel füllt den Bildschirm (auf dem iPhone ein Vollbild-Layout; Teilen → Zum Home-Bildschirm blendet die Browserleisten aus)
- 🏆 **Einheitliche Arcade-Wertung**: Ein gelöstes Rätsel wird einmal erfasst; Bestwert und Spielzahl teilt es mit dem Portal
- ⏸️ **Pause** (P / Esc, oder automatisch bei verborgenem Tab) verbirgt das Raster und hält die Uhr an
- 💾 **Automatisches Speichern**: Ziffern, Notizen, Fehler, Tipps und die Uhr überstehen Neuladen und Tab-Schließen
- 🌗 **Dunkles / helles Design**, geteilt mit allen Arcade-Spielen (**T**)
- 🌍 **Drei Sprachen**: Englisch, Ungarisch (Szudoku) und Deutsch (Sudoku); Wechsel in der oberen Leiste oder in den Einstellungen (auch `?lang=en|hu|de`); ein Wechsel mitten im Spiel behält das Rätsel
- 🦷 **Zahnmodus**: Schalter „Fogas mód“ / "Dental mode" / „Zahnmodus“ in den Einstellungen, standardmäßig aus (oder `?dental=1`), arcade-weit geteilt: In jedem 3×3-Block und wo sich die Blocklinien kreuzen sitzt ein Backenzahn, das Raster wird klinikblau; die Ziffern bleiben einfache Zahlen
- 🤖 **Demo-Modus** (`<SudokuDemo />`): löst ein leichtes Rätsel auf der echten Engine, alle 500 ms eine Ziffer, nachdem er kurz die Notizen zeigt
- ⌨️ **Tastatur zuerst und barrierefrei**: Pfeiltasten bewegen die Auswahl, jedes Feld hat ein Label (`Zeile 1, Spalte 3, Ziffer 4, vorgegeben`)
- 🧪 **Getestet**: Löser, Techniken, Bewerter, Generator, Rätselbank, Wertung, Spielzustand samt Rückgängig, der Speicher-Validator, Regeln, Zahnmodus, Sprachen, Touch und die Demo

## 🚀 Schnellstart

Benötigt **Node ≥ 20** und npm.

```bash
git clone https://github.com/ZoliQua/Sudoku-Game.git
cd Sudoku-Game
npm install
npm run dev          # http://localhost:5173
```

Produktions-Build: `npm run build && npm run preview`. Der Build nutzt relative Pfade, `dist/` lässt sich also aus jedem Unterordner ausliefern.

## 🧠 Stufen

| Stufe | Nötige Techniken | Vorgaben | Quelle |
| --- | --- | --- | --- |
| Leicht | Naked / Hidden Singles | 36–46 | live erzeugt |
| Mittel | + Paare, Pointing, Block-Linie | 30–35 | live erzeugt |
| Schwer | + Tripel, X-Wing | 24–32 | Bank mit 200 Rätseln |
| Experte | mehr als die obigen Techniken | 24–30 | Bank mit 200 Rätseln |

Schwere und Experten-Rätsel stammen aus einer vorab erzeugten, geprüften Bank (`npm run gen:bank` schreibt sie deterministisch neu, etwa 40 s).

## ⌨️ Steuerung

| Eingabe | Aktion |
| --- | --- |
| 🖱️ Feld anklicken | Auswählen |
| **← → ↑ ↓** | Auswahl bewegen |
| **1**–**9** | Ziffer eingeben (im Notizmodus eine Notiz) |
| **Backspace** / **Entf** / **0** | Löschen (erst die Ziffer, dann die Notizen) |
| **N** | Notizmodus an / aus (die Taste am Ziffernfeld tut dasselbe) |
| **Z** / **Strg/Cmd+Z** | Rückgängig |
| **H** | Tipp |
| **Leertaste** / **Enter** | Starten · fortsetzen · nochmal spielen |
| **P** / **Esc** | Pause / Fortsetzen |
| **R** | Neues Rätsel (fragt während eines Rätsels nach) |
| **T** | Dunkles / helles Design umschalten (eigenständige Seite) |

Tastenkürzel werden ignoriert, solange du in ein Formularfeld tippst oder Cmd/Strg/Alt hältst (außer Strg/Cmd+Z). **R** bleibt *Neues Rätsel*, deshalb öffnet nur die **Regeln**-Taste den Regeln-Dialog.

### 📱 Auf dem Handy

Tippe ein Feld an, dann eine Ziffer auf den Zifferntasten. **Notizmodus** stellt die Tasten auf kleine Bleistiftnotizen um (die Anzeige zeigt An / Aus). Rückgängig und Tipp findest du im Rätsel-Bereich; **Vollbild** blendet alles außer dem Spiel aus, und **Regeln** hat einen Abschnitt *Auf dem Handy* mit all dem.

## 🎯 Wertung und Statistik

Nur ein gelöstes Rätsel wird gewertet.

```
Punkte = runden(Basis × klemmen(Richtzeit ÷ Zeit, ¼, 1)) − 100 × Fehler − 150 × Tipps      (nie unter 0)
```

| Stufe | Basis | Richtzeit | Niedrigste Basis (sehr langsam) |
| --- | --- | --- | --- |
| Leicht | 500 | 8 Min. | 125 |
| Mittel | 1 000 | 15 Min. | 250 |
| Schwer | 2 000 | 25 Min. | 500 |
| Experte | 4 000 | 40 Min. | 1 000 |

Fehler zählen nur bei aktiver *Fehler prüfen*; wer sie mitten im Rätsel einschaltet, zahlt für jede schon eingetragene falsche Ziffer 100 Punkte (bei jedem Einschalten erneut), so lässt sich ein Lauf nicht kostenlos bereinigen. Vorzeitiges Beenden bringt 0 Punkte. Das arcade-weite Punktelimit für Sudoku ist 4 000 (ein fehlerfreier Experte).
**Beenden** schließt das Rätsel nach einer Rückfrage auf der Seite ab (Ergebnis `finished`); die Ergebniskarte zeigt *Vorzeitig beendet*, der Spielstand wird verworfen.

Die Statistikleiste zeigt **Punkte**, **Bestwert**, **Fehler**, **Tipps** und **Zeit**. Jedes beendete Rätsel erfasst das Kit unter `arcade.stats.sudoku`.

## 💾 Automatisches Speichern und Fortsetzen

Die Sitzung besteht aus dem Seed des Rätsels, den Ziffern, den Bleistiftnotizen, der Zahl der Fehler und Tipps und der Spielzeit (Schlüssel `arcade.session.sudoku`, schema-versioniert),
geprüft von einem strengen Validator. Gespeichert wird etwa einmal pro Sekunde, beim Verbergen der Seite und beim Unmount, aber erst nach der ersten Ziffer oder Notiz.
Nach dem Neuladen erscheint **Willkommen zurück**, das Rätsel pausiert. Ein gelöstes Rätsel wird nie wiederhergestellt und kann so nie doppelt erfasst werden; **Verwerfen** neben der Anzeige *Automatisch gespeichert* löscht den Spielstand.
Deine letzte Stufe und die Wahl der Fehlerprüfung bleiben erhalten (`sudoku.setup`).

## 🧩 Einbindung in Arcade-Game-Center

```tsx
import { SudokuGame, SudokuDemo } from '@arcade/sudoku';

<SudokuGame
  embedded                                   // Seitentitel ausblenden; das Portal zeigt ihn
  onGameOver={(score, info) => submitScore('sudoku', score, info)}  // läuft bei Punkten > 0 und bei jedem Beenden ({ finished: true }, auch bei 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // jedes beendete Rätsel
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<SudokuDemo active={cardIsVisible} />  // Demo-Modus für die Startseite
```

Beide Komponenten folgen dem gemeinsamen Vertrag `ArcadeGameProps` / `ArcadeDemoProps` aus `src/arcade/types.ts`.
Status: `idle` vor dem ersten Rätsel eines Besuchs (Startkarte), `running` während des Spiels, `paused` bei Unterbrechung
(oder nach Wiederherstellung, oder solange die Rückfrage oder der Regeln-Dialog offen ist), `gameOver`, sobald das Rätsel gelöst oder beendet ist.

## 🧪 Skripte

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Vite-Entwicklungsserver |
| `npm run build` | Typprüfung (`tsc -b`) und Produktions-Build |
| `npm run preview` | Den Produktions-Build ausliefern |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (Logik- und Komponententests) |
| `npm run check` | lint → typecheck → test → build (was die CI ausführt) |
| `npm run gen:bank` | Die Bank für Schwer / Experte neu schreiben (deterministisch, etwa 40 s; nicht Teil von `check`) |

## 🏗️ Aufbau

```
src/
  arcade/                 mitgeliefertes Zoltan's-Arcade-Kit — hier nicht ändern (siehe dessen README)
  logic/                  reine Spielregeln, kein React
    grid.ts               Grid (81 Zahlen), Einheiten, Nachbarn, Einlesen / Ausgeben
    solver.ts             countSolutions, solve (Bitmasken-DFS)
    techniques.ts         Bleistiftzustand und die menschlichen Techniken, findStep / applyStep
    grader.ts generator.ts rng.ts   Bewerter (Technikstufe eines Rätsels), Generator, Zufallszahlen mit Seed
    bank/                 geprüfte Rätsel für Schwer / Experte
    play.ts scoring.ts session.ts   Spielzustand mit Notizen und Rückgängig, Wertung, Speicherform und Validator
  components/             Grid, StaticGrid (Demo), MolarLayer, NumberPad, Setup, DentalToggle
  rules.tsx               Abschnitte des Regeln-Dialogs und die Einheiten-Abbildung (Zahlen aus den Wertungsfunktionen)
  demo/SudokuDemo.tsx     Demo-Modus für die Startseite
  SudokuGame.tsx          das einbettbare Spiel (ArcadeGameProps)
  i18n.ts                 en / hu / de Texte
  App.tsx                 eigenständige Seite: <ArcadeShell><SudokuGame/></ArcadeShell>
  main.tsx                Einstieg; lädt die gemeinsame arcade.css einmal
  index.ts                Paket-Einstieg für Arcade-Game-Center
```

## 🤝 Mitmachen

Siehe [CONTRIBUTING.md](./CONTRIBUTING.md), den [Verhaltenskodex](./CODE_OF_CONDUCT.md) und [SECURITY.md](./SECURITY.md).
Mitwirkende stehen in [CONTRIBUTORS.md](./CONTRIBUTORS.md), Änderungen in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ Lizenz

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Mit ❤️ gemacht von Zoltán Dul · Teil von <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
