import styles from './SectionHeading.module.css';

/**
 * One place, so section headings cannot drift apart across four sections.
 */
export default function SectionHeading({ id, eyebrow, title, lede }) {
  return (
    <div className={styles.wrap}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title} id={id}>
        {title}
      </h2>
      {lede ? <p className={styles.lede}>{lede}</p> : null}
    </div>
  );
}
