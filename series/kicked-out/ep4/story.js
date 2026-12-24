// story.js — Kicked Out Ep. 4 (Day 4, Christmas Eve): the one timeline. Voice starts, shot cuts, hits.
// VO starts are timed to the real wav lengths (voices/dur.json): l1 2.67 l2 1.71 l3 2.35 l4 1.52 l5 1.97 l6 1.75 l7 1.14 l8 1.27 l9 2.15
export const DUR = 31.2;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { l1: 0.7, l2: 3.75, l3: 5.95, l4: 9.85, l5: 11.7, l6: 15.5, l7: 17.85, l8: 21.4, l9: 23.55 };
export const CAPS = {
  l1: 'Day four. Christmas Eve. Winner keeps the garage.',
  l2: 'Round one: carry in the groceries.',
  l3: 'I carried two bags. Tank carried the whole store.',
  l4: 'Round two: shovel the driveway.',
  l5: 'I cleared a path. He cleared the whole street.',
  l6: 'Round three: bring in the Christmas tree.',
  l7: "His tree didn't fit.",
  l8: 'Grandma called it a tie.',
  l9: 'Then she pulled out her arm-wrestling trophy.',
};
export const CAPEND = { l1: 3.5, l2: 5.65, l3: 8.55, l4: 11.5, l5: 13.95, l6: 17.4, l7: 19.85, l8: 23.1, l9: 26.0 };
export const SHOTS = [
  ['open', 0.0], ['r1', 3.6], ['groc', 5.85], ['tower', 7.0], ['react1', 8.65], ['r2', 9.7], ['path', 11.55], ['pile', 12.55],
  ['react2', 14.35], ['r3', 15.35], ['wedge', 17.45], ['react3', 19.9], ['tie', 21.2], ['trophy', 23.4], ['crack', 25.7], ['end', 27.2], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  band: 0.05, slurp1: 2.7,
  bell1: 3.8, bags: 6.1, tower: 7.05, tilt: 7.3, sway: 8.1,
  slurp2: 8.85,
  bell2: 9.9, scrape1: 11.75, scrape2: 12.1, pile: 12.6, ball: 13.3,
  gulp: 14.55,
  bell3: 15.6, drag: 15.9,
  cut: 17.45, tink1: 18.3, tink2: 18.75, creak: 19.3,
  slurp3: 20.1,
  signUp: 21.45, signFlip: 22.15,
  trophyUp: 24.3, gleam: 25.2,
  crack1: 25.9, crack2: 26.15, crack3: 26.4, sting: 26.65,
  day: 27.5, cta: 28.2, slurp4: 29.3,
};
