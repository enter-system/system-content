// story.js — Kicked Out Ep. 2 (Day 2): the one timeline. Voice starts, shot cuts, hits.
export const DUR = 30.0;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { l1: 0.55, l2: 4.5, l3: 6.8, l4: 9.2, l5: 12.6, l6: 16.8, l7: 19.7, l8: 21.6, l9: 23.0 };
export const CAPS = {
  l1: "Day two in Grandma's garage.",
  l2: 'No weights. So I got creative.',
  l3: 'Paint cans? Too light.',
  l4: 'A tire? Better.',
  l5: "Grandma's lawnmower? New personal record.",
  l6: "Grandma didn't even look up.",
  l7: 'Then the doorbell rang.',
  l8: 'It was Tank.',
  l9: 'And he said… "Hi, Grandma."',
};
export const CAPEND = { l1: 4.3, l2: 6.6, l3: 9.0, l4: 11.5, l5: 15.6, l6: 18.75, l7: 20.95, l8: 22.9, l9: 24.95 };
export const SHOTS = [
  ['open', 0.0], ['empty', 4.3], ['cans', 6.6], ['tire', 9.0], ['sip', 11.6], ['mower', 12.4], ['shake', 15.8],
  ['gran', 16.6], ['bell', 18.8], ['door', 21.0], ['gulp', 25.0], ['end', 26.2], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  doorUp: 0.05, flex: 2.2,
  scratch: 4.9,
  can0: 7.1, can1: 7.6, toss: 8.1, canLand: 8.75,
  tire0: 9.4, tireUp: 10.35,
  slurp1: 11.75,
  mowUp: 13.0, mowStart: 14.7, pr: 14.85,
  slurp2: 18.2,
  bell: 18.85, mowStop: 18.9,
  doorOpen: 21.05, wave: 23.6,
  gulp: 25.45,
  day: 26.35, cta: 27.0, slurp3: 27.8,
};
