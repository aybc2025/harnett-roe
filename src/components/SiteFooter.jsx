import styles from './SiteFooter.module.css';
import { CONTACT_EMAIL } from '../data/commission.js';

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.disclosure}>
          Harnett &amp; Roe is a fictional foundry, built as a design demonstration. The bells,
          the commissions and the address below do not exist.
        </p>
        <p className={styles.colophon}>
          <a className={styles.link} href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <span className={styles.sep} aria-hidden="true">
            ·
          </span>
          Set in Fraunces, Archivo and IBM Plex Mono
        </p>
      </div>
    </footer>
  );
}
