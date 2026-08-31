import styles from './Placeholder.module.css';

/**
 * An honest gap. A placeholder says "real material goes here"; a fake
 * says "this was good enough". Two variants:
 *
 *   ratio   — an image slot that declares its aspect ratio and subject,
 *             so whoever supplies the photograph knows the brief
 *   content — a block that names what belongs there and why it is empty
 */
export default function Placeholder({ variant = 'content', label, ratio = '16 / 9', children }) {
  if (variant === 'ratio') {
    return (
      <div className={styles.ratio} style={{ aspectRatio: ratio }} role="img" aria-label={label}>
        <span className={styles.ratioLabel}>{label}</span>
      </div>
    );
  }

  return (
    <div className={styles.content}>
      <p className={styles.label}>{label}</p>
      <p className={styles.body}>{children}</p>
    </div>
  );
}
