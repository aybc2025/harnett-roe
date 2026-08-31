import SectionHeading from './SectionHeading.jsx';
import Stage from './Stage.jsx';
import { stages } from '../data/stages.js';
import styles from './CastingSequence.module.css';

/**
 * Numbered markers are on the anti-defaults list because they are usually
 * decoration pretending to be structure. The exception applies here: this
 * content genuinely is a sequence, stage 06 cannot precede 05, and the
 * order carries information a committee needs. Rendered as an <ol> so
 * that is true for assistive technology too, not just visually.
 *
 * No scroll-reveal. Seven staggered entrances is the exact tic that makes
 * a page read as generated, and the content gains nothing from it.
 */
export default function CastingSequence() {
  return (
    <section className={styles.section}>
      <SectionHeading
        id="how"
        eyebrow="From board to belfry"
        title="Seven stages, in order"
        lede="Loam moulding has not changed much since the fourteenth century, and the reasons it has not are all in this list."
      />
      <ol className={styles.list}>
        {stages.map((stage) => (
          <Stage key={stage.n} {...stage} />
        ))}
      </ol>
    </section>
  );
}
