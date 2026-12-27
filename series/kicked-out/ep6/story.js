// story.js — Kicked Out Ep. 6 (Day 6, 5 a.m.): the one timeline. Voice starts, shot cuts, hits.
// VO starts are timed to the real wav lengths (voices/dur.json): l1 2.99 l2 2.41 l3 1.84 l4 1.48 l5 1.61 l6 2.09 l7 1.58 l8 3.90 l9 2.10
export const DUR = 32.5;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { l1: 0.75, l2: 4.25, l3: 6.95, l4: 10.55, l5: 12.5, l6: 15.0, l7: 18.4, l8: 22.2, l9: 26.6 };
// a caption is one string, or [[offset from the line's start, text], …] for a long line (splits at the real pauses in the wavs)
export const CAPS = {
  l1: [[0, 'Day six. Five a.m.'], [1.3, 'Grandma was already warmed up.']],
  l2: [[0, 'Tank showed up in pajamas.'], [1.4, 'Still bandaged.']],
  l3: 'First drill: I held the punching bag.',
  l4: "I landed in the neighbor's yard.",
  l5: 'Then Tank spotted her bench press.',
  l6: [[0, 'She lifted the bench.'], [.95, 'With him still on it.']],
  l7: 'Her whistle was just her lemonade.',
  l8: [[0, 'Then she read us the flyer.'], [1.45, 'First round: the only woman who ever beat her.']],
  l9: [[0, 'Tank went pale.'], [.85, "It's his other grandma."]],
};
export const CAPEND = { l1: 4.0, l2: 6.85, l3: 9.0, l4: 12.3, l5: 14.35, l6: 17.1, l7: 20.05, l8: 26.4, l9: 28.95 };
export const SHOTS = [
  ['open', 0.0], ['pajamas', 4.0], ['bag', 6.9], ['launch', 9.05], ['yard', 10.2], ['bench', 12.35], ['lift', 14.4],
  ['gasp', 17.1], ['whistle', 18.3], ['attn', 21.2], ['flyer', 22.0], ['pale', 26.5], ['end', 29.0], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  band: 0.05, slap: 1.25, bulb: .9, slurp1: 3.3,
  shuffle: 4.05, yawn: 5.3,
  crack1: 7.4, crack2: 7.75, punch: 8.8,
  fly: 9.1, land: 10.25, popup: 10.9, twinkle: 11.0,
  rep1: 12.8, rep2: 13.5,
  grab: 14.45, heave: 14.75,
  gasp: 17.15,
  sip: 19.95, longslurp: 20.05,
  snap: 21.25,
  unroll: 22.1, push: 24.4, sting: 25.65,
  pale: 27.25, gulp: 27.9, bubble: 27.6,
  day: 29.3, cta: 30.0, slurp3: 31.0,
};
