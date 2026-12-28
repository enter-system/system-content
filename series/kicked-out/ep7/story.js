// story.js — Kicked Out Ep. 7 (Day 7): the championship. The one timeline. Voice starts, shot cuts, hits.
// VO starts are timed to the real wav lengths (voices/dur.json): l1 3.09 l2 3.18 l3 3.56 l4 2.46 l5 1.29 l6 2.51 l7 3.00 l8 2.51 l9 3.09
// (ep7-l7 is two TTS takes with a 0.55 s beat before "Too sweet." — Nahum's recording replaces it with his own timing)
export const DUR = 34.9;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { 'ep7-l1': 0.75, 'ep7-l2': 4.2, 'ep7-l3': 9.3, 'ep7-l4': 13.25, 'ep7-l5': 16.1, 'ep7-l6': 18.85, 'ep7-l7': 21.6, 'ep7-l8': 25.7, 'ep7-l9': 28.45 };
// a caption is one string, or [[offset from the line's start, text], …] for a long line (splits at the real pauses in the wavs)
export const CAPS = {
  'ep7-l1': [[0, 'Day seven. Championship day.'], [1.75, 'Grandma versus Nana.']],
  'ep7-l2': [[0, 'Nana brought her own lawn chair.'], [1.75, 'And her own sunglasses.']],
  'ep7-l3': [[0, 'I fanned Grandma with a paper plate.'], [1.9, 'Tank hid behind the snacks.']],
  'ep7-l4': [[0, 'They locked hands.'], [.9, 'Nobody moved for ten minutes.']],
  'ep7-l5': 'The referee fell asleep.',
  'ep7-l6': 'Then Grandma offered Nana a sip of her lemonade.',
  'ep7-l7': [[0, 'They swapped drinks.'], [.9, 'Both said,'], [2.15, '"Too sweet."']],
  'ep7-l8': [[0, 'It was a tie.'], [.78, 'They shook hands and booked a rematch.']],
  'ep7-l9': [[0, 'Then the referee woke up.'], [1.25, 'In a tie, the corner men wrestle.']],
};
export const CAPEND = { 'ep7-l1': 4.0, 'ep7-l2': 7.45, 'ep7-l3': 12.95, 'ep7-l4': 15.75, 'ep7-l5': 17.55, 'ep7-l6': 21.45, 'ep7-l7': 24.75, 'ep7-l8': 28.3, 'ep7-l9': 31.6 };
export const SHOTS = [
  ['open', 0.0], ['arrive', 4.0], ['shades', 5.85], ['gcu', 7.0], ['slurp2', 7.6], ['dezcu', 8.75],
  ['fan', 9.2], ['snacks', 11.1], ['dezlook', 12.45],
  ['lock', 13.05], ['clock', 14.1], ['still', 15.6], ['dezslow', 17.6],
  ['offer', 18.7], ['swap', 21.5], ['sweet', 23.55], ['tankcu', 24.8],
  ['shake', 25.55], ['wake', 28.3], ['rule', 29.55], ['versus', 30.75], ['end', 32.6], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  slurp0: 2.6,
  scoot: 4.15, park: 5.2,
  shades: 6.2, ting: 6.3,
  gsip: 7.25, both: 7.85,
  dart: 8.8,
  fan0: 9.2,
  hide: 11.2,
  blink: 12.6,
  lock: 13.4,
  spin0: 14.3, spin1: 15.5,
  nod: 16.3, asleep: 16.9,
  slow: 17.6,
  offer: 19.6, offer2: 20.5,
  swap: 21.95, sip2: 22.65,
  cut: 23.5,          // HARD MUSIC CUT right before "Too sweet."
  sweet: 23.75,
  nod2: 25.0,
  clasp: 25.75, pump: 26.3, warm: 26.3,
  jolt: 28.4, tweet: 28.45, book: 28.9,
  page: 29.6,
  vs: 30.8, sting: 31.4, gulp: 31.6, crackP: 31.9,
  day: 32.9, cta: 33.5, slurp3: 34.0,
};
