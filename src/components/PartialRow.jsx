import styles from './PartialRow.module.css';
import { CENTS_FULL_SCALE, formatCents, formatHz } from '../lib/tuning.js';

const describe = (cents) => {
  if (cents === 0) return 'on target';
  const unit = Math.abs(cents) === 1 ? 'cent' : 'cents';
  return `${Math.abs(cents)} ${unit} ${cents > 0 ? 'sharp' : 'flat'}`;
};

export default function PartialRow({ partial, index }) {
  // A zero-deviation bar still shows a hairline nub at the centre, so the
  // row reads as measured-and-correct rather than empty or broken.
  const ratio = Math.max(Math.abs(partial.cents) / CENTS_FULL_SCALE, 0.012);

  return (
    <div className={styles.row} data-tuned={partial.inTune}>
      <div>
        <span className={styles.label}>{partial.key}</span>
        <span className={styles.hz}>
          {partial.noteName} · {formatHz(partial.hz)} Hz
        </span>
      </div>

      <div className={styles.track} aria-hidden="true">
        <div
          className={styles.fill}
          data-sign={partial.cents < 0 ? 'flat' : 'sharp'}
          style={{
            '--ratio': Math.min(ratio, 1),
            '--delay': `calc(var(--stagger-bar) * ${index})`,
          }}
        />
      </div>

      <span className={styles.cents} aria-label={describe(partial.cents)}>
        {formatCents(partial.cents)}
      </span>
    </div>
  );
}
