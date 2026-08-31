/**
 * Loam moulding, in order. This content genuinely is a sequence — stage 06
 * cannot precede 05 — which is the reason numbered markers are allowed
 * here at all. See CLAUDE.md.
 *
 * `figure` is omitted where no real number exists. Nothing invented to
 * fill the slot.
 */
export const stages = [
  {
    n: '01',
    title: 'Draw the profile',
    body: 'A strickle board is cut to the bell’s own section. Every curve downstream comes off this one edge.',
    figure: '1 board · 1 bell',
  },
  {
    n: '02',
    title: 'Raise the core',
    body: 'Loam is turned up in layers around a brick core, dried between each one.',
    figure: '5 layers · 9 days',
  },
  {
    n: '03',
    title: 'Model the thickness',
    body: 'A false bell in clay stands in for the metal, and carries the inscription in reverse.',
    figure: 'letters cut mirrored',
  },
  {
    n: '04',
    title: 'Build the cope',
    body: 'The outer mould goes up over the false bell, is lifted clear, and the clay stripped out. The gap left behind is the bell.',
  },
  {
    n: '05',
    title: 'Melt and pour',
    body: 'Seventy-seven copper to twenty-three tin. The pour itself is over quickly.',
    figure: '1 150 °C · ~4 min',
  },
  {
    n: '06',
    title: 'Break out',
    body: 'Four days in the pit before the mould comes off. Cooling it faster cracks the bell.',
    figure: '96 h',
  },
  {
    n: '07',
    title: 'Tune on the lathe',
    body: 'Metal comes off the inside wall, a little at a time, until all five partials agree. Nothing can be put back.',
    figure: 'target ± 2 cents',
  },
];
