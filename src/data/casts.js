/**
 * The catalogue. Five records, version-controlled, changed by hand about
 * once a year — which is why there is no database in this project.
 *
 * `cents` is the measured deviation of each partial from true harmonic,
 * in order: hum, prime, tierce, quint, nominal. Everything else about a
 * bell's sound is derived from note + octave + these five numbers.
 * See src/lib/tuning.js.
 *
 * These bells are invented, like the foundry. The site says so in its
 * footer on every screen.
 */
export const casts = [
  {
    id: 'tenor-wells',
    label: 'Tenor',
    place: 'St Cuthbert, Wells',
    year: 2019,
    mouthMm: 1240,
    massKg: 1486,
    note: 'G♯',
    octave: 3,
    inscription: 'Vocem meam audiat qui me tangit',
    cents: [-2, 0, 1, -3, 0],
  },
  {
    id: 'second-ripon',
    label: 'Second',
    place: 'Holy Trinity, Ripon',
    year: 2021,
    mouthMm: 968,
    massKg: 712,
    note: 'C',
    octave: 4,
    inscription: 'I call the living, I mourn the dead',
    cents: [1, 0, -2, 4, -1],
  },
  {
    id: 'memorial-lowther',
    label: 'Memorial bell',
    place: 'Lowther Quay',
    year: 2024,
    mouthMm: 1020,
    massKg: 840,
    note: 'B',
    octave: 3,
    inscription: 'For those who did not come back up the river',
    cents: [0, -1, 2, -1, 1],
  },
  {
    id: 'treble-ghent',
    label: 'Treble',
    place: 'Sint-Baafs carillon, Ghent',
    year: 2023,
    mouthMm: 412,
    massKg: 58,
    note: 'G',
    octave: 5,
    inscription: 'Extension of the 1660 ring',
    cents: [-1, 1, -4, 2, 3],
  },
  {
    id: 'sanctus-kilmory',
    label: 'Sanctus bell',
    place: 'Kilmory',
    year: 2022,
    mouthMm: 386,
    massKg: 44,
    note: 'A',
    octave: 5,
    inscription: 'Small and heard everywhere',
    cents: [2, 1, 0, -5, -2],
  },
];

/** Ripon is the default: its quint came out +4, so both the tuned and the
 *  untuned state of the ladder are visible without touching anything. */
export const DEFAULT_CAST_ID = 'second-ripon';
