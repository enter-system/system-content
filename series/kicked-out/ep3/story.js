// story.js — Kicked Out Ep. 3 (Day 3): the one timeline. Voice starts, shot cuts, hits.
export const DUR = 30.0;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { l1: 0.6, l2: 3.6, l3: 6.4, l4: 9.1, l5: 11.8, l6: 14.6, l6b: 16.85, l7: 20.8, l8: 23.5 };
export const CAPS = {
  l1: 'Day three. Turns out Tank is my cousin.',
  l2: 'The restraining order says 500 feet.',
  l3: "Grandma's garage is twenty.",
  l4: 'So Grandma drew a line.',
  l5: 'I did ten push-ups. He did twenty.',
  l6: 'I did fifty. He did fifty…',
  l6b: '…with Grandma on his back.',
  l7: 'Then Grandma held up a sign.',
  l8: 'Winner keeps the garage.',
};
export const CAPEND = { l1: 3.3, l2: 6.15, l3: 8.4, l4: 11.5, l5: 14.35, l6: 16.55, l6b: 19.15, l7: 22.6, l8: 25.9 };
export const SHOTS = [
  ['open', 0.0], ['paper', 3.4], ['tiny', 6.2], ['react1', 8.4], ['line', 8.95], ['push1', 11.6], ['push2', 14.4],
  ['reveal', 16.65], ['react2', 19.2], ['sign', 20.6], ['glare', 23.3], ['end', 26.0], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  doorUp: 0.05, wave: 1.2, slurp1: 2.6,
  paperUp: 3.55, stamp: 4.9,
  bonk: 7.0, tape: 7.5,
  gulp1: 8.6,
  chalk0: 9.5, chalk1: 11.0, slurp2: 11.05,
  d10: 12.3, t20: 13.4,
  d50: 15.0, t50: 15.9,
  cut: 16.6,
  slurp3: 18.2,
  gulp2: 19.6,
  signUp: 21.2, signFlip: 22.6,
  sting: 23.35,
  day: 26.3, cta: 27.0, slurp4: 28.0,
};
