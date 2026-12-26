// story.js — Kicked Out Ep. 5 (Day 5, Christmas Day): the one timeline. Voice starts, shot cuts, hits.
// VO starts are timed to the real wav lengths (voices/dur.json): l1 3.86 l2 3.59 l3 1.88 l4 1.45 l5 2.79 l6 1.90 l7 1.84 l8 1.39 l9 5.17
export const DUR = 33.0;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { l1: 0.75, l2: 4.8, l3: 8.55, l4: 10.75, l5: 12.45, l6: 16.5, l7: 19.75, l8: 22.5, l9: 24.2 };
// a caption is one string, or [[offset from the line's start, text], …] for a long line
export const CAPS = {
  l1: 'Day five. Christmas. Grandma said the tiebreaker is arm wrestling.',
  l2: [[0, 'I warmed up for two hours.'], [1.6, 'Tank warmed up by opening a jar.']],
  l3: [[0, 'So I used both hands.'], [1.45, 'Then my feet.']],
  l4: "Tank asked if I'd started yet.",
  l5: [[0, 'He beat me with his pinky.'], [1.27, 'While eating a candy cane.']],
  l6: 'Then Grandma said, "My turn, sweetie."',
  l7: "She didn't even put her lemonade down.",
  l8: 'Tank said that was his good arm.',
  l9: [[0, 'She kept the garage.'], [1.15, "Now we're her training partners for the senior championship."], [4.15, 'Five a.m.']],
};
export const CAPEND = { l1: 4.7, l2: 8.5, l3: 10.55, l4: 12.3, l5: 15.4, l6: 18.5, l7: 21.65, l8: 24.0, l9: 29.7 };
export const SHOTS = [
  ['open', 0.0], ['warm', 4.7], ['jar', 6.4], ['grip', 8.45], ['feet', 9.95], ['bored', 10.6], ['pinky', 12.35], ['candy', 13.7],
  ['daze', 15.4], ['myturn', 16.4], ['slam', 18.55], ['slurp', 19.6], ['goodarm', 22.35], ['champ', 24.05], ['fiveam', 28.35], ['end', 29.8], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  band: 0.05, slurp1: 3.4,
  jacks: 4.75, lid: 7.55,
  slap: 8.6, strain: 8.9, feet: 10.0,
  lick: 11.4,
  flick: 13.15, land: 13.5, crunch1: 13.95, crunch2: 14.55,
  stars: 15.45,
  cut: 16.4, glint: 17.2, scoot: 17.9,
  slam: 18.95, slurp2: 21.7,
  sniff: 23.2,
  trophyUp: 24.4, signUp: 25.6, signFlip: 26.3,
  ring: 28.45, sting: 28.45,
  day: 30.1, cta: 30.8, slurp3: 31.7,
};
