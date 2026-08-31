/**
 * Commissioning content. Split out of Commissioning.jsx to keep that
 * component under the line limit and to keep copy editable without
 * touching JSX. (Addition to the approved spec — noted in CLAUDE.md.)
 */
export const decisions = [
  {
    title: 'Weight and note',
    body: 'Where the bell sits against what is already in the tower. Usually the first conversation and the longest.',
  },
  {
    title: 'The inscription',
    body: 'Cast into the waist, in reverse, at stage three. It cannot be changed afterwards.',
  },
  {
    title: 'Fittings and frame',
    body: 'Headstock, gudgeons, wheel — and whether the existing frame will take the load.',
  },
  {
    title: 'The tower survey',
    body: 'We measure before we quote. If the tower cannot take it, you hear that from us first.',
  },
];

export const timeline = [
  { stage: 'Tower survey', duration: '1 day' },
  { stage: 'Profile and mould', duration: '5 weeks' },
  { stage: 'Casting', duration: '1 day' },
  { stage: 'Cooling', duration: '4 days' },
  { stage: 'Tuning', duration: '2 weeks' },
  { stage: 'Hanging', duration: '3 days' },
];

export const CONTACT_EMAIL = 'foundry@harnettandroe.example';
