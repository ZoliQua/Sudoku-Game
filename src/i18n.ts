import type { Messages } from './arcade';
import type { Difficulty } from './logic/grid';

/** English is the source of truth; a key missing in `hu` or `de` fails `typecheck`. */
const en = {
  subtitle: 'Fill every row, column and box with 1–9',
  panelGame: 'Puzzle',
  panelSetup: 'Difficulty',
  panelKeys: 'Keys',
  difficultyGroup: 'Difficulty',
  diffEasy: 'Easy',
  diffMedium: 'Medium',
  diffHard: 'Hard',
  diffExpert: 'Expert',
  checkMistakes: 'Check mistakes',
  checkMistakesNote: 'On: wrong digits are marked, but each one costs 100 points.',
  noteScore: 'Solve the puzzle for up to {max} points: faster is better; mistakes (check on) cost 100 and hints 150.',
  statMistakes: 'Mistakes',
  statHints: 'Hints',
  boardLabel: 'Sudoku grid',
  cellLabel: 'Row {r}, column {c}, {what}',
  cellEmpty: 'empty',
  cellGiven: 'given',
  cellDigit: 'digit {d}',
  cellNotes: 'notes {n}',
  cellSelected: 'selected',
  cellWrong: 'wrong',
  padLabel: 'Number pad',
  padDigit: 'Digit {d}',
  padErase: 'Erase',
  padNotes: 'Notes mode',
  undo: 'Undo',
  hint: 'Hint',
  newPuzzle: 'New puzzle',
  idleBody: 'A fresh {difficulty} puzzle is ready.',
  pausedBody: 'The grid is hidden while the game is paused.',
  welcomeBody: 'Your {difficulty} puzzle is waiting with {filled} cells filled.',
  resultSolved: 'Solved!',
  resultSolvedBody: '{difficulty} puzzle solved in {time}. You scored {score}; best {best}.',
  resultSolvedBest: '{difficulty} puzzle solved in {time}. New best: {score}!',
  resultFinished: 'The puzzle was not solved, so 0 points are ranked.',
  playAgain: 'Play again',
  viewBoard: 'View grid',
  confirmTitle: 'Start a new puzzle?',
  confirmBody: 'The puzzle in progress is lost.',
  confirmYes: 'New puzzle',
  confirmNo: 'Cancel',
  noticeFull: 'The grid is full but some digits are wrong. Turn on Check mistakes to find them.',
  keyMove: 'Move',
  keyDigit: 'Enter digit',
  keyNote: 'Notes mode',
  keyErase: 'Erase',
  keyUndo: 'Undo',
  keyHint: 'Hint',
  keyNew: 'New puzzle',
  touchTap: 'Tap a cell',
  touchTapAction: 'Select it',
  touchPad: 'Number pad',
  touchPadAction: 'Enter a digit (or a note in notes mode)',
  touchNotes: 'Notes mode button',
  touchNotesAction: 'Pencil notes instead of digits',
};

export type SudokuMessageKey = keyof typeof en;

/** Task 9 translates these; until then hu and de show the English text. */
const hu: Record<SudokuMessageKey, string> = { ...en };
const de: Record<SudokuMessageKey, string> = { ...en };

export const MESSAGES: Messages<SudokuMessageKey> = { en, hu, de };

export const DIFFICULTY_KEY: Record<Difficulty, SudokuMessageKey> = {
  easy: 'diffEasy',
  medium: 'diffMedium',
  hard: 'diffHard',
  expert: 'diffExpert',
};
