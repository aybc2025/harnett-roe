import styles from './Stage.module.css';

export default function Stage({ n, title, body, figure }) {
  return (
    <li className={styles.stage}>
      <span className={styles.n} aria-hidden="true">
        {n}
      </span>
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.body}>{body}</p>
        {figure ? <span className={styles.figure}>{figure}</span> : null}
      </div>
    </li>
  );
}
