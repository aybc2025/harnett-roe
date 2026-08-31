import PartialRow from './PartialRow.jsx';
import styles from './PartialLadder.module.css';
import { formatNumber } from '../lib/tuning.js';

/**
 * The signature element. Five rows, pitch descending — nominal at the top,
 * hum at the bottom — so the ladder reads as pitch.
 *
 * Bars are staggered 40ms apart across five rows: long enough to read as a
 * sequence, short enough that the last one arrives before the person has
 * moved on. Nothing is blocked while it runs.
 */
export default function PartialLadder({ cast, partials, reducedMotion, nonce }) {
  return (
    <div className={styles.ladder}>
      <div className={styles.head}>
        <h3 className={styles.title}>
          {cast.label}, {cast.place.split(', ').pop()}
        </h3>
        <span className={styles.axis}>cents from target</span>
      </div>

      <div className={styles.rows}>
        {/* Movement is off, so the change is announced with a single
            one-shot flash instead. Reduced motion means gentler, not
            silent — otherwise selecting a bell appears to do nothing. */}
        {reducedMotion ? <span key={nonce} className={styles.flash} aria-hidden="true" /> : null}

        {partials.map((partial, index) => (
          <PartialRow key={partial.key} partial={partial} index={index} />
        ))}
      </div>

      <div className={styles.foot}>
        <span>
          {formatNumber(cast.mouthMm)} mm · {formatNumber(cast.massKg)} kg
        </span>
        <span>cast {cast.year}</span>
      </div>

      <p className={styles.inscription}>{cast.inscription}</p>
    </div>
  );
}
