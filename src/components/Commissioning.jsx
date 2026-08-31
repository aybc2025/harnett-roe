import SectionHeading from './SectionHeading.jsx';
import Timeline from './Timeline.jsx';
import Placeholder from './Placeholder.jsx';
import { CONTACT_EMAIL, decisions } from '../data/commission.js';
import styles from './Commissioning.module.css';

export default function Commissioning() {
  return (
    <section className={styles.section}>
      <SectionHeading
        id="commissioning"
        eyebrow="Commissioning"
        title="What your committee decides"
        lede="Four decisions are yours. The rest is ours, and we will walk you through each one before it is fixed."
      />

      <div className={styles.grid}>
        <div>
          <ul className={styles.decisions}>
            {decisions.map(({ title, body }) => (
              <li className={styles.decision} key={title}>
                <h3 className={styles.decisionTitle}>{title}</h3>
                <p className={styles.decisionBody}>{body}</p>
              </li>
            ))}
          </ul>

          <a className={styles.cta} href={`mailto:${CONTACT_EMAIL}`}>
            Write to the foundry
          </a>
          {/* Honest about what the button does. A form with no server
              behind it is a button that lies. */}
          <p className={styles.ctaNote}>
            Opens your mail app. There is no form, because there is no server behind this site to
            receive one.
          </p>
        </div>

        <div className={styles.aside}>
          <p className={styles.asideLabel}>Roughly nine weeks</p>
          <Timeline />

          <Placeholder variant="ratio" label="16:9 photograph — the pour, from the gantry" />

          <Placeholder label="References">
            Past commissions, and what those committees said about the work. Needs real names, real
            words, and their permission — nothing goes here until it exists.
          </Placeholder>
        </div>
      </div>
    </section>
  );
}
