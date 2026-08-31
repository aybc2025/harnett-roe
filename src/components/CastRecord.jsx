import { forwardRef } from 'react';
import styles from './CastRecord.module.css';
import { formatNumber, strikeNote } from '../lib/tuning.js';

/**
 * One catalogue record. A real button with aria-pressed, not a div with a
 * click handler — this is the only interactive control on the page and it
 * has to be reachable from a keyboard.
 */
const CastRecord = forwardRef(function CastRecord({ cast, selected, onSelect, onKeyDown }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.record}
      aria-pressed={selected}
      tabIndex={selected ? 0 : -1}
      onClick={() => onSelect(cast.id)}
      onKeyDown={onKeyDown}
    >
      <span className={styles.top}>
        <span className={styles.name}>{cast.label}</span>
        <span className={styles.note}>{strikeNote(cast)}</span>
      </span>
      <span className={styles.meta}>
        {cast.place} · {cast.year} · {formatNumber(cast.massKg)} kg
      </span>
    </button>
  );
});

export default CastRecord;
