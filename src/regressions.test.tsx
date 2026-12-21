import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applyDental, applyLang } from './arcade';
import { SudokuGame } from './SudokuGame';
import { EMPTY_CELLS, PUZZLE, SOLUTION } from './test/fixture';
import { cell, key } from './test/ui';

vi.mock('./logic/generator', async () => {
  const f = await import('./test/fixture');
  return { generate: () => ({ puzzle: [...f.PUZZLE], solution: [...f.SOLUTION] }) };
});

beforeEach(() => {
  localStorage.clear();
  applyDental(false, { silent: true });
  applyLang('en', { silent: true });
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

const click = (el: Element) => act(() => void fireEvent.click(el));
const press = (k: string) => act(() => key(k));
const padDigit = (d: number) => screen.getByRole('button', { name: `Digit ${d}` }) as HTMLButtonElement;
function start() {
  const view = render(<SudokuGame />);
  press(' ');
  return view;
}

describe('number pad', () => {
  it('a digit with nine copies on the grid stays enabled while one of them is wrong', () => {
    const { container } = start();
    // the one digit still missing most often: fill every copy of it but one, then put it once more in a wrong cell
    const d = SOLUTION[EMPTY_CELLS[0]];
    const homes = EMPTY_CELLS.filter((c) => SOLUTION[c] === d);
    const stranger = EMPTY_CELLS.find((c) => SOLUTION[c] !== d)!;
    for (const c of homes.slice(1)) {
      click(cell(container, c));
      press(String(d));
    }
    click(cell(container, stranger));
    press(String(d));
    expect(container.querySelectorAll(`[data-value="${d}"]`)).toHaveLength(9);
    expect(padDigit(d).disabled).toBe(false);
    click(cell(container, homes[0]));
    click(padDigit(d));
    expect(cell(container, homes[0]).dataset.value).toBe(String(d));
  });

  it('a digit is used up once all nine copies are right; in notes mode it never is', () => {
    const { container } = start();
    const d = PUZZLE.find((v) => v !== 0)!;
    for (const c of EMPTY_CELLS.filter((x) => SOLUTION[x] === d)) {
      click(cell(container, c));
      press(String(d));
    }
    expect(padDigit(d).disabled).toBe(true);
    press('n');
    expect(padDigit(d).disabled).toBe(false);
  });
});
