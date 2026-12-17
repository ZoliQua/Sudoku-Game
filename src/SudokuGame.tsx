import { countGivens, parseGrid } from './logic/grid';

const SAMPLE = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

/** Placeholder: shows a sample puzzle's size until the real UI lands. */
export function SudokuGame() {
  const grid = parseGrid(SAMPLE);
  return (
    <main>
      <h1>Sudoku</h1>
      <p>
        9×9 · {countGivens(grid)}
      </p>
    </main>
  );
}

export default SudokuGame;
