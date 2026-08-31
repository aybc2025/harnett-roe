import BellDrawing from './BellDrawing.jsx';
import styles from './Hero.module.css';

export default function Hero({ animate }) {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <h1 className={styles.title}>Every bell rings five notes at once.</h1>
        <p className={styles.sub}>
          Tuning one means bringing all five into agreement — hum, prime, tierce, quint, nominal.
          We cut metal from the inside of the bell until they do.
        </p>
        <a className={styles.cta} href="#commissioning">
          Start a commission
        </a>
      </div>

      <figure className={styles.figure}>
        <BellDrawing animate={animate} />
        <figcaption className={styles.caption}>
          Tenor · St Cuthbert, Wells · 2019 · G♯3
        </figcaption>
      </figure>
    </section>
  );
}
