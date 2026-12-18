import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applyDental, applyLang } from './arcade';
import { SudokuGame } from './SudokuGame';
import { EMPTY_CELLS, SOLUTION } from './test/fixture';
import { setCoarsePointer } from './test/touchEnv';
import { cell, key } from './test/ui';

vi.mock('./logic/generator', async () => {
  const f = await import('./test/fixture');
  return { generate: () => ({ puzzle: [...f.PUZZLE], solution: [...f.SOLUTION] }) };
});

const [A] = EMPTY_CELLS;
const tap = (el: Element) =>
  act(() => {
    fireEvent.pointerDown(el, { pointerId: 1, pointerType: 'touch', button: 0 });
    fireEvent.pointerUp(el, { pointerId: 1, pointerType: 'touch', button: 0 });
    fireEvent.click(el);
  });
const pad = (name: string) => screen.getByRole('button', { name });

beforeEach(() => {
  localStorage.clear();
  applyDental(false, { silent: true });
  applyLang('en', { silent: true });
  vi.useFakeTimers();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function started(coarse: boolean) {
  setCoarsePointer(coarse);
  const view = render(<SudokuGame />);
  act(() => key(' '));
  return view;
}

describe('Sudoku touch controls', () => {
  it('the number pad enters the selected digit', () => {
    const { container } = started(true);
    tap(cell(container, A));
    tap(pad(`Digit ${SOLUTION[A]}`));
    expect(cell(container, A).dataset.value).toBe(String(SOLUTION[A]));
    tap(pad('Erase'));
    expect(cell(container, A).dataset.value).toBe('0');
  });

  it('the note toggle stands in for N on a touch device', () => {
    const { container } = started(true);
    tap(cell(container, A));
    const toggle = pad('Notes mode');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    tap(toggle);
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    tap(pad('Digit 2'));
    tap(pad('Digit 6'));
    expect(cell(container, A).dataset.notes).toBe('26');
    expect(cell(container, A).dataset.value).toBe('0');
  });

  it('no note toggle on a mouse device, but the pad is still there', () => {
    started(false);
    expect(screen.queryByRole('button', { name: 'Notes mode' })).toBeNull();
    expect(pad('Digit 1')).toBeTruthy();
  });

  it('the pad greys out a digit once all nine are placed', () => {
    const { container } = started(true);
    for (const c of EMPTY_CELLS.filter((c) => SOLUTION[c] === 1)) {
      tap(cell(container, c));
      tap(pad('Digit 1'));
    }
    expect((pad('Digit 1') as HTMLButtonElement).disabled).toBe(true);
  });

  it('the board sits in a tap frame', () => {
    started(true);
    expect(screen.getByTestId('sudoku-frame').classList.contains('arc-board-tap')).toBe(true);
  });
});
