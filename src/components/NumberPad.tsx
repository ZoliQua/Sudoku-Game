import { useMessages } from '../arcade';
import { MESSAGES } from '../i18n';
import styles from '../SudokuGame.module.css';

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export type NumberPadProps = {
  /** How many of each digit are on the grid (index = digit); nine means the digit is used up. */
  counts: readonly number[];
  disabled: boolean;
  noteMode: boolean;
  onDigit: (digit: number) => void;
  onErase: () => void;
  /** Given on touch devices, where there is no N key. */
  onToggleNotes?: () => void;
};

/** Digits 1–9, Erase and (on touch) the notes toggle. Clickable on desktop too. */
export function NumberPad({ counts, disabled, noteMode, onDigit, onErase, onToggleNotes }: NumberPadProps) {
  const t = useMessages(MESSAGES);
  return (
    <div className={styles.pad} role="group" aria-label={t('padLabel')} data-notes={noteMode}>
      {DIGITS.map((d) => (
        <button
          type="button"
          key={d}
          className={`arc-btn ${styles.padBtn}`}
          aria-label={t('padDigit', { d })}
          disabled={disabled || counts[d] >= 9}
          onClick={() => onDigit(d)}
        >
          <span aria-hidden="true">{d}</span>
        </button>
      ))}
      <button type="button" className={`arc-btn ${styles.padBtn} ${styles.padWide}`} disabled={disabled} onClick={onErase}>
        <span aria-hidden="true">⌫ </span>
        {t('padErase')}
      </button>
      {onToggleNotes && (
        <button
          type="button"
          className={`arc-btn ${styles.padBtn} ${styles.padWide}`}
          aria-pressed={noteMode}
          disabled={disabled}
          onClick={onToggleNotes}
        >
          <span aria-hidden="true">✎ </span>
          {t('padNotes')}
        </button>
      )}
    </div>
  );
}
