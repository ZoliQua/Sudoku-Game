# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.5] - 2027-01-01

### Changed

- Vendored kit (`src/arcade/`) updated: the registry knows the three new arcade games, Mill, Dice poker and Missile defence,
  with their accent colours and the new Dice tag.
- README (English, German, Hungarian): the Zoltan's Arcade family table lists all twenty-four games.

## [1.0.4] - 2026-12-27

### Fixed

- Vendored kit (`src/arcade/`) updated: on phones (up to 640 px) a long stat label wraps to two lines and its column widens to
  fit it, instead of being cut off with an ellipsis; the German “best” label is “Rekord” (“Bestwert” was cut off at 375 px).
- Enter did not confirm “New puzzle?” when it was opened with the keyboard from a difficulty button: the focused button stayed
  active and kept the key, so Enter only clicked it again. The difficulty buttons and the mistake check are now locked while
  the card waits, like the New game button, and a disabled button passes the key on to the card.

## [1.0.3] - 2026-12-26

### Changed

- Vendored kit (`src/arcade/`) updated: the registry knows the three new arcade games, Reversi, Mahjong solitaire and Word guess,
  with their accent colours.
- README (English, German, Hungarian): the Zoltan's Arcade family table lists all twenty-one games.

## [1.0.2] - 2026-12-22

### Fixed
- Keyboard-only play: with keyboard focus on a cell, the card's shortcut (Space / Enter) works while a card is shown (the
  locked board ignored the key, so e.g. Space after P did not resume). Setup buttons reached with the keyboard keep their key.
- A button that already had keyboard focus and is then clicked counts as clicked: the card takes Space / Enter.
- Number pad: with *Check mistakes* off no digit is disabled (a disabled digit told that its ninth copy was right). With
  the check on, a digit is disabled once all nine copies are right; never in notes mode.

## [1.0.1] - 2026-12-21

### Fixed
- Landing-page demo: the grid follows the height of the portal's 16 : 10 card, so all nine rows show (it was cut off at
  the bottom).
- A save holding a wrong digit that clashes with another digit is kept on reload (it was discarded, losing the puzzle).
- Switching *Check mistakes* on mid-puzzle charges a mistake for every wrong digit already on the grid, each time it is
  switched on (it used to mark them for free).
- Ctrl/Cmd+Z typed in an editable element is left to that element; the generator speed test allows 1 s per puzzle on slow
  runners; the note-digit helper lives in its own module (fast-refresh lint warning).
- A digit button is disabled only when all nine copies are in their right place: a wrong ninth copy no longer locks the
  digit the player still needs; in notes mode no digit is ever disabled.
- The overlay shortcuts (Start and Play again with Space, the confirm card with Enter) work after a mouse click on a
  setup button or a grid cell: the card takes the key instead of the clicked control (Space no longer switches the
  mistake check off). A control reached with the keyboard, or one inside the card, still answers the key itself.

## [1.0.0] - 2026-12-18

First release.

### Added
- Engine: 9×9 grid model, a bitmask solver (`countSolutions`, `solve`), pencil-mark solving techniques (naked/hidden singles, naked/hidden
  pairs, pointing, box-line, naked/hidden triples, X-wing), a grader that tries the easiest technique first (the level is the hardest one
  needed) and a seeded generator. Easy and Medium are generated live, Hard and Expert come from a verified bank of 200 puzzles each
  (`npm run gen:bank`). Every puzzle has exactly one solution.
- Play state with digits, pencil notes, hints, a mistake check and undo: placing a digit clears it from the notes of its row, column and
  box, and undo restores digits and notes exactly.
- Scoring: base 500 / 1 000 / 2 000 / 4 000 by level × clamp(par time ÷ time, ¼, 1), minus 100 per mistake (check on) and 150 per hint;
  capped at 4 000. An unsolved puzzle and Finish early score 0.
- Autosave and resume (`arcade.session.sudoku`) with a strict validator; a solved puzzle is never restored. Setup is remembered in `sudoku.setup`.
- UI: selectable grid with arrow-key movement, a label on every cell, a number pad and an always-visible **Notes mode** button (also **N**)
  with an aria-pressed state, an On / Off tag and a ✓ icon. Selection, equal digits and wrong digits are marked by outline, underline,
  strike-through and ⚠, never by colour alone.
- **Rules** dialog (kit `RulesButton`): goal with a diagram of a row, a column and a box that all miss the same digit (follows dental mode),
  how to play (keys or touch), the rules and levels, scoring with every number computed from the scoring helpers, dental mode and, on touch
  screens, an *On mobile* section. Opening it pauses a live puzzle. **R** stays *New puzzle*.
- **Finish early** (kit `FinishButton`), touch controls, full screen (kit `FullscreenButton` / `useImmersive`).
- Dental mode (shared `arcade.dental`, toggle in the settings): a faint molar in every 3×3 box and where the box lines cross, a clinic-blue
  grid; presentation only, the digits stay plain numbers (`data-dental="on"` on the grid).
- Languages: English, Hungarian (Szudoku) and German (Sudoku); numbers follow the locale; switching mid-game keeps the puzzle.
- `<SudokuDemo />` for the portal landing page: solves an easy puzzle by the singles techniques, one placement per 500 ms, showing the
  notes briefly first; no input, no stats, no saves, frozen while inactive.
- `README.md`, `README.hu.md`, `README.de.md`, community files and CI.

