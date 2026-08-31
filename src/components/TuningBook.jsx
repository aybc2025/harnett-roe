import SectionHeading from './SectionHeading.jsx';
import CastList from './CastList.jsx';
import PartialLadder from './PartialLadder.jsx';
import styles from './TuningBook.module.css';

export default function TuningBook({
  casts,
  selectedId,
  selectedCast,
  partials,
  select,
  nonce,
  reducedMotion,
}) {
  return (
    <section className={styles.section}>
      <SectionHeading
        id="tuning-book"
        eyebrow="The tuning book"
        title="Where each one landed"
        lede="Every bell leaves with its five partials measured against true harmonic. Including the ones that came out a few cents wide."
      />

      <div className={styles.grid}>
        <CastList casts={casts} selectedId={selectedId} onSelect={select} />
        <PartialLadder
          cast={selectedCast}
          partials={partials}
          reducedMotion={reducedMotion}
          nonce={nonce}
        />
      </div>
    </section>
  );
}
