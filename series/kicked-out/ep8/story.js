// story.js — Kicked Out Ep. 8 (Day 8): the corner men wrestle. The one timeline. Voice starts, shot cuts, hits.
// VO starts timed to the real wav lengths (voices/dur.json): l1 1.37 l2 2.87 l3 1.93 l4 3.80 l5 2.34 l6 3.32 l7 2.92 l8 3.61 l9 1.88
export const DUR = 35.0;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { 'ep8-l1': 0.9, 'ep8-l2': 3.0, 'ep8-l3': 6.4, 'ep8-l4': 9.0, 'ep8-l5': 15.0, 'ep8-l6': 18.8, 'ep8-l7': 22.7, 'ep8-l8': 26.1, 'ep8-l9': 30.2 };
export const CAPS = {
  'ep8-l1': 'Day eight. Me versus Tank.',
  'ep8-l2': [[0, 'His good arm was still bandaged,'], [1.6, 'so he used his pinky.']],
  'ep8-l3': [[0, 'I used both hands.'], [.95, 'And both feet.']],
  'ep8-l4': [[0, "Grandma's only advice was a slurp."], [2.2, "Nana's was a louder slurp."]],
  'ep8-l5': [[0, 'Then he lifted me off the ground.'], [1.54, 'With the pinky.']],
  'ep8-l6': [[0, 'He put me down and raised my arm.'], [2.04, '"He\'s tougher than he looks."']],
  'ep8-l7': [[0, 'We called it a tie.'], [1.0, 'Both grandmas slurped.'], [2.1, 'That means yes.']],
  'ep8-l8': [[0, 'Then the referee read the tiebreaker.'], [1.94, 'A relay race, teams of two.']],
  'ep8-l9': [[0, 'Grandma picked Tank.'], [.95, 'Nana picked me.']],
};
export const CAPEND = { 'ep8-l1': 2.6, 'ep8-l2': 6.1, 'ep8-l3': 8.6, 'ep8-l4': 13.0, 'ep8-l5': 17.6, 'ep8-l6': 22.4, 'ep8-l7': 25.9, 'ep8-l8': 29.9, 'ep8-l9': 32.4 };
export const SHOTS = [
  ['open', 0.0], ['refcu', 2.3], ['pinky', 3.0], ['grip', 6.4], ['feet', 7.25],
  ['slurp1', 9.0], ['slurp2', 11.1], ['slurp3', 12.8], ['gurgle', 14.0], ['silence', 14.6],
  ['lift', 15.0], ['gcu', 17.4], ['ncu', 18.0], ['down', 18.6], ['tankcu', 20.65],
  ['bump', 22.6], ['yes', 23.9], ['refbook', 25.9], ['relay', 27.8], ['pick', 30.0], ['swap', 31.9], ['end', 32.8], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  tweet: 2.55, pinkyUp: 3.5, pinkyWord: 5.5,
  slap: 6.55, feet: 7.55,
  sip1: 9.4, sip2: 11.4, sip3: 12.95, gurgle: 14.15,
  lift0: 15.3, lift1: 16.0, wordPinky: 16.6,
  gsip: 17.55,
  set0: 18.9, set1: 19.4, raise: 19.85,
  cut: 20.65,            // HARD MUSIC CUT right before "He's tougher than he looks."
  smile: 20.9,
  bump: 23.3, yes: 24.0, nod: 24.9,
  book: 26.0, page: 27.85,
  gpoint: 30.3, npoint: 31.2,
  huh: 32.0,
  day: 33.1, cta: 33.6, slurpEnd: 34.0,
};
