/**
 * Bell tuning maths. Pure, no React, no DOM — the one place frequencies
 * are worked out.
 *
 * Why derive instead of storing: if the Hz values were typed into
 * casts.js by hand, a wrong digit would sit there looking plausible
 * forever. Deriving them means the only hand-entered numbers are the
 * five cent deviations — which are the numbers a foundry actually
 * measures off the bell.
 */

const A4_HZ = 440;
const A4_MIDI = 69;

const NOTE_NAMES = [
  'C', 'C♯', 'D', 'D♯', 'E', 'F',
  'F♯', 'G', 'G♯', 'A', 'A♯', 'B',
];

/**
 * The five principal partials of a true-harmonic bell, as ratios to the
 * prime, low to high. A bell is "in tune" when all five sit where this
 * table says they should.
 *
 * semitones is used only for naming the partial's note — 1.2 is a just
 * minor third (315.6 cents) and 1.5 a just fifth (702 cents), which name
 * as +3 and +7 semitones respectively.
 */
export const PARTIALS = [
  { key: 'hum', ratio: 0.5, semitones: -12, gloss: 'an octave below the prime' },
  { key: 'prime', ratio: 1, semitones: 0, gloss: 'the fundamental — the note you name the bell by' },
  { key: 'tierce', ratio: 1.2, semitones: 3, gloss: 'a minor third above the prime' },
  { key: 'quint', ratio: 1.5, semitones: 7, gloss: 'a fifth above the prime' },
  { key: 'nominal', ratio: 2, semitones: 12, gloss: 'an octave above the prime' },
];

/** Anything inside this window counts as tuned. */
export const TUNED_CENTS = 3;

/** How many cents map to a full-width deviation bar. */
export const CENTS_FULL_SCALE = 8;

const midiToHz = (midi) => A4_HZ * 2 ** ((midi - A4_MIDI) / 12);

const noteToMidi = (note, octave) => 12 * (octave + 1) + NOTE_NAMES.indexOf(note);

const midiToName = (midi) => `${NOTE_NAMES[((midi % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`;

/** Cents shift a frequency by 2^(cents/1200). */
const applyCents = (hz, cents) => hz * 2 ** (cents / 1200);

/**
 * Turn a stored cast record into its five measured partials, high to low
 * so the ladder can render straight down the array — pitch at the top,
 * the way pitch is drawn.
 */
export function derivePartials(cast) {
  const primeMidi = noteToMidi(cast.note, cast.octave);
  const primeHz = midiToHz(primeMidi);

  return PARTIALS.map((partial, i) => {
    const cents = cast.cents[i];
    const targetHz = primeHz * partial.ratio;
    return {
      key: partial.key,
      gloss: partial.gloss,
      noteName: midiToName(primeMidi + partial.semitones),
      targetHz,
      hz: applyCents(targetHz, cents),
      cents,
      inTune: Math.abs(cents) <= TUNED_CENTS,
    };
  })
    .slice()
    .reverse();
}

/** The bell's own note, e.g. "C4". */
export function strikeNote(cast) {
  return midiToName(noteToMidi(cast.note, cast.octave));
}

/** Round to one decimal, the precision a tuning book is written to. */
export const formatHz = (hz) => hz.toFixed(1);

/** Signed cents with a real minus sign, not a hyphen. */
export const formatCents = (cents) => {
  if (cents === 0) return '0';
  return cents > 0 ? `+${cents}` : `−${Math.abs(cents)}`;
};

/** Thin-space thousands, so 1240 reads as 1 240 the way a drawing sets it. */
export const formatNumber = (n) => n.toLocaleString('en-GB').replace(/,/g, '\u2009');
