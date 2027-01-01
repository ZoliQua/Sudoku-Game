# 🔳 Sudoku

**English** · [Deutsch](README.de.md) · [Magyar](README.hu.md)

A type-safe Sudoku built with **React 18**, **Vite** and **TypeScript**: classic 9×9, four levels **graded by the human techniques a puzzle
needs** (not by counting givens), pencil notes, a mistake check, hints and undo. Every puzzle has exactly one solution and can be solved
by logic alone. The engine is a pure, fully tested module (solver, solving techniques, grader, generator). Runs on its own **and** as one of
the twenty-four games of **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Sudoku-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Sudoku-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Table of contents

- [The Zoltan's Arcade family](#%EF%B8%8F-the-zoltans-arcade-family)
- [Features](#-features)
- [Quick start](#-quick-start)
- [Levels](#-levels)
- [Controls](#%EF%B8%8F-controls)
- [Scoring & stats](#-scoring--stats)
- [Autosave & resume](#-autosave--resume)
- [Embedding in Arcade-Game-Center](#-embedding-in-arcade-game-center)
- [Scripts](#-scripts)
- [Architecture](#%EF%B8%8F-architecture)
- [Contributing](#-contributing)
- [License](#%EF%B8%8F-license)

## 🕹️ The Zoltan's Arcade family

Every game is a standalone repo that also plugs into the portal. They share one design system, one scoring model and one save format through the vendored [`src/arcade/`](./src/arcade) kit.

| Game | Repo | Genre |
| --- | --- | --- |
| 🏠 **Arcade portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | All games in one place, live demos, stats, leaderboard |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Maze |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategy |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duel |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Paddle |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duel |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sorting |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Cards |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logic |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Cards |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Cards |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Cards |
| ♟️ Checkers | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategy |
| 🔳 **Sudoku** (this repo) | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logic |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logic |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategy |
| 🀫 Mahjong Solitaire | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 Word Guess | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Word |
| ⭕ Mill | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategy |
| 🎲 Dice Poker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Dice |
| 🚀 Missile Defence | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Features

- 🔳 **Classic 9×9 Sudoku**: every row, column and 3×3 box holds 1–9 once; every puzzle has exactly one solution and needs no guessing
- 🧠 **Four levels graded by technique**: Easy (single candidates), Medium (pairs, pointing, box-line), Hard (triples, X-wing), Expert (harder than those); the grader tries the easiest technique first and the level is the hardest one needed
- ✏️ **Pencil notes**: a notes-mode button with an On / Off tag and a **✓** icon (also **N**); placing a digit removes it from the notes of its row, column and box, and Undo brings them back exactly
- ✅ **Check mistakes** (off by default): wrong digits get a strike-through and a ⚠, each costs 100 points
- 💡 **Hints** (150 points each) and unlimited **Undo** (**Z** / **Ctrl/Cmd+Z**)
- 👁️ **Colour-blind friendly**: the selected cell has a thick outline, equal digits an underline bar, wrong digits a strike-through and ⚠, the row/column/box only a light shade; nothing relies on colour alone
- 📱 **Phone-friendly**: a number pad and a notes toggle, every cell is a real button; the grid frame never scrolls the page
- 📖 **Rules** button: goal with a diagram (a row, a column and a box that all miss the same digit), how to play, the rules, scoring with every number, dental mode and, on phones, the touch controls
- 🏁 **Finish early**: ends the puzzle after a confirm; it ranks the score shown (0 for an unsolved puzzle)
- ⛶ **Full screen**: the game fills the screen (on iPhone a full-screen layout; Share → Add to Home Screen hides the browser bars)
- 🏆 **Unified arcade scoring**: a solved puzzle is recorded once; Best and plays are shared with the portal
- ⏸️ **Pause** (P / Esc, or automatically when the tab is hidden) hides the grid and freezes the clock
- 💾 **Autosave & resume**: digits, notes, mistakes, hints and the clock survive reloads and tab closes
- 🌗 **Dark / light theme** shared with every arcade game (press **T**)
- 🌍 **Three languages**: English, Hungarian (Szudoku) and German (Sudoku); switch in the top bar or in the settings (also `?lang=en|hu|de`); switching mid-game keeps the puzzle
- 🦷 **Dental mode**: a „Fogas mód” / "Dental mode" / „Zahnmodus” toggle in the settings, off by default (or `?dental=1`), shared across the whole arcade: a molar sits in every 3×3 box and where the box lines cross, the grid turns clinic-blue; the digits stay plain numbers
- 🤖 **Attract-mode demo** (`<SudokuDemo />`): solves an easy puzzle on the real engine, one placement every 500 ms after showing the notes for a moment
- ⌨️ **Keyboard-first and accessible**: arrow keys move the selection, every cell has a label (`Row 1, column 3, digit 4, given`)
- 🧪 **Tested**: solver, techniques, grader, generator, bank, scoring, play state and its undo, the save validator, rules, dental, languages, touch and the demo

## 🚀 Quick start

Requires **Node ≥ 20** and npm.

```bash
git clone https://github.com/ZoliQua/Sudoku-Game.git
cd Sudoku-Game
npm install
npm run dev          # http://localhost:5173
```

Production build: `npm run build && npm run preview`. The build uses relative asset paths, so `dist/` can be served from any sub-folder.

## 🧠 Levels

| Level | Techniques needed | Givens | Source |
| --- | --- | --- | --- |
| Easy | naked / hidden singles | 36–46 | generated live |
| Medium | + naked / hidden pairs, pointing, box-line | 30–35 | generated live |
| Hard | + naked / hidden triples, X-wing | 24–32 | bank of 200 puzzles |
| Expert | more than the techniques above | 24–30 | bank of 200 puzzles |

Hard and Expert puzzles come from a pre-generated, verified bank (`npm run gen:bank` rewrites it deterministically, about 40 s).

## ⌨️ Controls

| Input | Action |
| --- | --- |
| 🖱️ Click a cell | Select it |
| **← → ↑ ↓** | Move the selection |
| **1**–**9** | Enter a digit (a note in notes mode) |
| **Backspace** / **Delete** / **0** | Erase (a digit first, then the notes) |
| **N** | Notes mode on / off (the button on the pad does the same) |
| **Z** / **Ctrl/Cmd+Z** | Undo |
| **H** | Hint |
| **Space** / **Enter** | Start · resume · play again |
| **P** / **Esc** | Pause / resume |
| **R** | New puzzle (asks first during a puzzle) |
| **T** | Toggle dark / light theme (standalone page) |

Hotkeys are ignored while you type in a form field or hold Cmd/Ctrl/Alt (except Ctrl/Cmd+Z). **R** stays *New puzzle*, so the **Rules** dialog opens with its button only.

### 📱 On a phone

Tap a cell, then a digit on the number pad. **Notes mode** switches the pad to small pencil notes (the tag reads On / Off). Undo and Hint are in the Game panel; **Full screen** hides everything but the game, and **Rules** has an *On mobile* section with all of this.

## 🎯 Scoring & stats

Only a solved puzzle is ranked.

```
score = round(base × clamp(par ÷ time, ¼, 1)) − 100 × mistakes − 150 × hints      (never below 0)
```

| Level | Base | Par time | Lowest base (very slow) |
| --- | --- | --- | --- |
| Easy | 500 | 8 min | 125 |
| Medium | 1 000 | 15 min | 250 |
| Hard | 2 000 | 25 min | 500 |
| Expert | 4 000 | 40 min | 1 000 |

Mistakes count only while *Check mistakes* is on; switching it on mid-puzzle charges 100 points for every wrong digit already on the grid (again on each switch-on), so it cannot be used to clean up a run for free. Finishing early scores 0. The arcade-wide score cap for Sudoku is 4 000 (a perfect Expert).
**Finish** ends the puzzle after an in-page confirm (outcome `finished`); the result card says *Finished early* and the save is dropped.

The stat strip shows **Score**, **Best**, **Mistakes**, **Hints** and **Time**. Every finished puzzle is recorded by the kit under `arcade.stats.sudoku`.

## 💾 Autosave & resume

The session is the puzzle's seed, the digits, the pencil notes, the mistake and hint counts and the play time (key `arcade.session.sudoku`, schema-versioned),
checked by a strict validator. It is saved about once a second, whenever the page is hidden and when the game unmounts, but only once you have entered a digit or a note.
Reloading shows **Welcome back** with the puzzle paused. A solved puzzle is never restored, so it can never be recorded twice; **Discard** next to the *Autosaved* badge drops the save.
Your last level and mistake-check choice are remembered (`sudoku.setup`).

## 🧩 Embedding in Arcade-Game-Center

```tsx
import { SudokuGame, SudokuDemo } from '@arcade/sudoku';

<SudokuGame
  embedded                                   // hide the page title; the portal shows it
  onGameOver={(score, info) => submitScore('sudoku', score, info)}  // runs with points > 0, and every Finish ({ finished: true }, even at 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // every finished puzzle
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<SudokuDemo active={cardIsVisible} />  // landing-page attract mode
```

Both components follow the shared `ArcadeGameProps` / `ArcadeDemoProps` contract from `src/arcade/types.ts`.
Status mapping: `idle` before the first puzzle of a visit (Start card), `running` while a puzzle is played, `paused` while suspended
(or restored, or while the in-page confirmation or the Rules dialog is open), `gameOver` once the puzzle is solved or finished.

## 🧪 Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logic + component tests) |
| `npm run check` | lint → typecheck → test → build (what CI runs) |
| `npm run gen:bank` | Rewrite the Hard / Expert puzzle banks (deterministic, about 40 s; not part of `check`) |

## 🏗️ Architecture

```
src/
  arcade/                 vendored Zoltan's Arcade kit — do not edit here (see its README)
  logic/                  pure game rules, no React
    grid.ts               Grid (81 numbers), units, peers, parse / format
    solver.ts             countSolutions, solve (bitmask DFS)
    techniques.ts         pencil-mark state and the human techniques, findStep / applyStep
    grader.ts generator.ts rng.ts   grader (the technique level of a puzzle), generator, seeded random numbers
    bank/                 verified Hard / Expert puzzles
    play.ts scoring.ts session.ts   play state with notes and undo, scoring, save shape and its validator
  components/             Grid, StaticGrid (demo), MolarLayer, NumberPad, Setup, DentalToggle
  rules.tsx               Rules dialog sections and the units diagram (numbers from the scoring helpers)
  demo/SudokuDemo.tsx     landing-page attract mode
  SudokuGame.tsx          the embeddable game (ArcadeGameProps)
  i18n.ts                 en / hu / de strings
  App.tsx                 standalone page: <ArcadeShell><SudokuGame/></ArcadeShell>
  main.tsx                entry; loads the shared arcade.css once
  index.ts                package entry used by Arcade-Game-Center
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md), the [Code of Conduct](./CODE_OF_CONDUCT.md) and [SECURITY.md](./SECURITY.md).
Contributors are listed in [CONTRIBUTORS.md](./CONTRIBUTORS.md); changes in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ License

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Made with ❤️ by Zoltán Dul · part of <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
