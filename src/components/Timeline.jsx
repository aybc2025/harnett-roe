import styles from './Timeline.module.css';
import { timeline } from '../data/commission.js';

export default function Timeline() {
  return (
    <dl className={styles.timeline}>
      {timeline.map(({ stage, duration }) => (
        <div className={styles.row} key={stage}>
          <dt className={styles.stage}>{stage}</dt>
          <dd className={styles.duration}>{duration}</dd>
        </div>
      ))}
    </dl>
  );
}
