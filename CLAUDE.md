# Sudoku Game — CLAUDE.md

## Project Facts

* **Repository**: https://github.com/ZoliQua/Sudoku-Game (package `sudoku-game`)
* **Portal**: https://github.com/ZoliQua/Arcade-Game-Center — arcade id **`sudoku`**; the same `src/` is mirrored into `Arcade-Game-Center/apps/sudoku/`.
* **Stack**: React 18.3, Vite 5.4, TypeScript 5.6, CSS Modules on the shared arcade tokens. No other runtime dependencies.
* **Package manager**: npm. **Node**: >=20.
* **Scripts**: `dev`, `build` (`tsc -b && vite build`), `typecheck`, `lint`, `test` (Vitest, jsdom), `check` (lint → typecheck → test → build, same as CI), `gen:bank` (rewrites the hard/expert puzzle banks via vite-node, deterministic, ~40 s; not part of `check`).
* **Engine** (`src/logic/`, pure, no React): `grid.ts` (`Grid` = 81 numbers, 0 empty; `Difficulty`; units, peers, `parseGrid`/`formatGrid`), `solver.ts` (`countSolutions`, `solve`: bitmask DFS, fewest-candidates cell first), `techniques.ts` (pencil-mark `Candidates`, `TECHNIQUES` easiest first — naked/hidden single, naked/hidden pair, pointing, box-line, naked/hidden triple, X-wing — `findStep`, `applyStep`), `grader.ts` (`grade`: easiest technique first, repeatedly; the grade is the hardest one needed, `expert` when they cannot finish, null unless unique), `generator.ts` (`generate(seed, difficulty)`: easy/medium live from a seeded full grid with mirrored removal, givens 36–46 / 30–35; hard/expert from `bank/*.json` by `seed mod 200`, givens 24–32 / 24–30), `rng.ts` (`seededRng`, mulberry32).
* **UI**: `SudokuGame.tsx`, `components/` (`Grid`, `StaticGrid` for the demo, `MolarLayer` for dental mode, `NumberPad` with the notes toggle, `Setup`, `DentalToggle`), `rules.tsx` (Rules dialog sections and the units diagram), `demo/SudokuDemo.tsx` (attract mode; no storage), `i18n.ts`.
* **Tests**: engine tests next to the logic; `SudokuGame`, `dental`, `finish`, `i18n`, `rules`, `touch` and `demo/SudokuDemo` component tests; `src/test/` holds the fixture puzzle and helpers.
* **Languages**: en / hu / de through the kit's `useMessages`. Dental mode via `useDental()`. Never colour-only meaning.
* **Communication**: respond to the user in **Hungarian** in chat, even though this file and the codebase are in English.

**Priority order**: correctness → truthfulness → verification → small diffs → maintainability → polish.

The vendored kit in `src/arcade/` is never edited here; change it in Arcade-Game-Center and sync.

---

## Git & Commit Rules

- Commit **only** as `Zoltán Dul <zoltan.dul@gmail.com>` (the global git identity).
- **Never** add `Co-Authored-By: Claude …`, "Generated with Claude Code" or any AI attribution
  to commit messages or pull-request descriptions.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
