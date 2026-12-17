# Sudoku Game — CLAUDE.md

## Project Facts

* **Repository**: https://github.com/ZoliQua/Sudoku-Game (package `sudoku-game`)
* **Portal**: https://github.com/ZoliQua/Arcade-Game-Center — arcade id **`sudoku`**; the same `src/` is mirrored into `Arcade-Game-Center/apps/sudoku/`.
* **Stack**: React 18.3, Vite 5.4, TypeScript 5.6, CSS Modules on the shared arcade tokens. No other runtime dependencies.
* **Package manager**: npm. **Node**: >=20.
* **Scripts**: `dev`, `build` (`tsc -b && vite build`), `typecheck`, `lint`, `test` (Vitest, jsdom), `check` (lint → typecheck → test → build, same as CI).
* **Engine** (`src/logic/`, pure, no React): `grid.ts` (`Grid` = 81 numbers, 0 empty; `Difficulty`; units, peers, `parseGrid`/`formatGrid`), `solver.ts` (`countSolutions`, `solve`: bitmask DFS, fewest-candidates cell first), `techniques.ts` (pencil-mark `Candidates`, `TECHNIQUES` easiest first — naked/hidden single, naked/hidden pair, pointing, box-line, naked/hidden triple, X-wing — `findStep`, `applyStep`).
* **Languages**: en / hu / de through the kit's `useMessages`. Never colour-only meaning.
* **Communication**: respond to the user in **Hungarian** in chat, even though this file and the codebase are in English.

**Priority order**: correctness → truthfulness → verification → small diffs → maintainability → polish.

The vendored kit in `src/arcade/` is never edited here; change it in Arcade-Game-Center and sync.

---

## Git & Commit Rules

- Commit **only** as `Zoltán Dul <zoltan.dul@gmail.com>` (the global git identity).
- **Never** add `Co-Authored-By: Claude …`, "Generated with Claude Code" or any AI attribution
  to commit messages or pull-request descriptions.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
