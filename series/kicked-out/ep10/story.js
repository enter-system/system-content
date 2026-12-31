// story.js — Kicked Out Ep. 10 (Day 10): the final tiebreaker, cleaning Grandma's garage. The one timeline.
// VO lengths (voices/dur.json): l1 3.20 l2 1.65 l3 2.13 l4 2.12 l5 2.33 l6 1.74 l7 1.74 l8 2.63 l9 1.86
// Split lines (VOSPLIT: [cut point in the wav, absolute start of the rest]):
//   l4 "I swept." | "Tank lifted the whole workbench."   l5 "...the lawnmower out." | "With his pinky."
//   l8 "Grandma looked at the floor." | (HARD MUSIC CUT) | "Then it's one garage."   l9 "Then the doorbell rang." | (ding-dong) | "Teams of four."
export const DUR = 33.5;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { 'ep10-l1': 0.8, 'ep10-l2': 4.35, 'ep10-l3': 6.45, 'ep10-l4': 8.75, 'ep10-l5': 12.1, 'ep10-l6': 17.2, 'ep10-l7': 19.15, 'ep10-l8': 21.2, 'ep10-l9': 27.0 };
export const VOSPLIT = { 'ep10-l4': [0.54, 9.7], 'ep10-l5': [1.4, 14.05], 'ep10-l8': [1.34, 22.85], 'ep10-l9': [0.95, 28.45] };
export const CAPS = {
  'ep10-l1': [[0, 'Day ten. The final tiebreaker.'], [1.66, "Back in Grandma's garage."]],
  'ep10-l2': 'Whoever cleaned it fastest would keep it.',
  'ep10-l3': [[0, "The grandmas didn't clean."], [1.25, 'They supervised.']],
  'ep10-l4': [[0, 'I swept.'], [0.95, 'Tank lifted the whole workbench.']],
  'ep10-l5': [[0, 'Then he carried the lawnmower out.'], [1.95, 'With his pinky.']],
  'ep10-l6': 'We finished at the exact same second.',
  'ep10-l7': 'We even swept away the chalk line.',
  'ep10-l8': [[0, 'Grandma looked at the floor.'], [1.65, '"Then it\'s one garage."']],
  'ep10-l9': [[0, 'Then the doorbell rang.'], [1.45, 'Teams of four.']],
};
export const CAPEND = { 'ep10-l1': 4.25, 'ep10-l2': 6.2, 'ep10-l3': 8.65, 'ep10-l4': 11.35, 'ep10-l5': 15.0, 'ep10-l6': 19.0, 'ep10-l7': 21.0, 'ep10-l8': 24.3, 'ep10-l9': 29.6 };
export const SHOTS = [
  ['open', 0.0], ['wide', 2.4], ['refcu', 4.3], ['sup', 6.4], ['sweep', 8.6], ['bench', 9.6], ['gcu', 11.35],
  ['mower', 12.0], ['pinky', 13.95], ['ncu', 15.0], ['cans', 15.7], ['done', 17.1], ['line', 19.0], ['look', 21.1],
  ['one', 22.7], ['together', 24.3], ['door', 27.0], ['flyer', 28.2], ['turn', 29.7], ['end', 31.0], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  whistle: 6.0,
  pointG: 6.9, pointN: 7.3, slurp1: 8.0,
  swish: [8.75, 9.05, 9.35],
  lift0: 9.75, lift1: 10.15, slurp2: 11.5,
  mowerUp: 12.2, pinkyGleam: 14.1, slurp3: 15.2,
  cans: [15.85, 16.05, 16.25, 16.45, 16.65, 16.85],
  ding: 17.6, wipe0: 19.55, wipe1: 20.6,
  cut: 22.7,             // HARD MUSIC CUT right before "Then it's one garage."
  music: 24.3, boop: 24.75, clink: 25.4, click: 26.0, sit: 26.3,
  bell: 27.95, door0: 28.25, unroll: 28.4,
  turn0: 29.9, turn1: 30.6, sting: 30.65,
  day: 31.4, cta: 31.9, slurpEnd: 32.5,
};
