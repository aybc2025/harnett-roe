import styles from './BellDrawing.module.css';

/* Half-section of a bell, mirrored about the centreline. The numbers are
   the Wells tenor's: 1 240 mm mouth, 1 015 mm high, 92 mm at the soundbow. */
const OUTER_RIGHT =
  'M0,4 L24,4 C42,6 54,20 58,42 C62,64 64,78 70,98 C78,122 90,132 95,146 L98,158 L98,164 L82,164';
const OUTER_LEFT =
  'M0,4 L-24,4 C-42,6 -54,20 -58,42 C-62,64 -64,78 -70,98 C-78,122 -90,132 -95,146 L-98,158 L-98,164 L-82,164';
const INNER_RIGHT =
  'M82,164 C80,148 72,132 64,112 C56,90 52,70 48,48 C44,28 36,18 20,16 L0,16';
const INNER_LEFT =
  'M-82,164 C-80,148 -72,132 -64,112 C-56,90 -52,70 -48,48 C-44,28 -36,18 -20,16 L0,16';

const LABELS = [
  { x: -56, y: -16, text: 'crown' },
  { x: -100, y: 31, text: 'shoulder' },
  { x: -104, y: 89, text: 'waist' },
  { x: -108, y: 130, text: 'soundbow' },
];

/**
 * The hero's thesis, drawn rather than photographed: a stock photograph of
 * a bell says less than a dimensioned section does.
 *
 * `animate` is decided once at the top of the tree and passed in — this
 * component never reads the reduced-motion preference itself.
 */
export default function BellDrawing({ animate }) {
  const cls = (base) => (animate ? `${styles[base]} ${styles.draw}` : styles[base]);

  return (
    <svg
      className={styles.svg}
      viewBox="0 0 340 250"
      role="img"
      aria-label="Dimensioned section drawing of a tenor bell: 1 240 mm at the mouth, 1 015 mm tall, 92 mm thick at the soundbow."
    >
      <g transform="translate(160,26)">
        <path className={`${cls('centre')} ${styles.d4}`} d="M0,-18 L0,196" />

        <g className={`${cls('outer')} ${styles.d1}`}>
          <path d={OUTER_RIGHT} />
          <path d={OUTER_LEFT} />
        </g>

        <g className={`${cls('inner')} ${styles.d2}`}>
          <path d={INNER_RIGHT} />
          <path d={INNER_LEFT} />
        </g>

        <g className={`${cls('inner')} ${styles.d3}`}>
          <path d="M-13,4 C-13,-8 13,-8 13,4" />
          <path d="M0,14 L0,142" />
          <circle cx="0" cy="150" r="7" />
        </g>

        <g className={`${cls('dim')} ${styles.d5}`}>
          <path d="M-98,186 L98,186" />
          <path d="M-98,180 L-98,192" />
          <path d="M98,180 L98,192" />
          <path d="M124,-6 L124,164" />
          <path d="M118,-6 L130,-6" />
          <path d="M118,164 L130,164" />
          <path d="M95,152 L134,176" />
          <path d="M-58,40 L-96,28" />
          <path d="M-68,94 L-100,86" />
          <path d="M-90,140 L-104,132" />
          <path d="M-6,0 L-52,-14" />
        </g>

        <g className={animate ? styles.fade : undefined}>
          <text className={styles.figure} x="0" y="178" textAnchor="middle">
            Ø 1 240 mm
          </text>
          <text
            className={styles.figure}
            transform="rotate(-90 121 79)"
            x="121"
            y="79"
            textAnchor="middle"
          >
            1 015 mm
          </text>
          <text className={styles.label} x="137" y="180">
            92 mm
          </text>
          {LABELS.map(({ x, y, text }) => (
            <text key={text} className={styles.label} x={x} y={y} textAnchor="end">
              {text}
            </text>
          ))}
        </g>
      </g>
    </svg>
  );
}
