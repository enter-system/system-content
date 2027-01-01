// story.js — Kicked Out Ep. 11 (Day 11, New Year's Day): the team of four, Grandma's knitted headbands, the three-legged race, "THE GARAGE". The one timeline.
// VO lengths (voices/dur.json): l1 2.30 l2 1.32 l3 1.71 l4 1.68 l5 1.88 l6 1.52 l7 2.13 l8 1.94 l9 1.46
// Split lines (VOSPLIT: [cut point in the wav, absolute start of the rest]):
//   l4 "Mine was huge." | (Nana close-up) | "Tank's was tiny."   l6 "Tank walked." | "I mostly dangled."   l7 "The grandmas named us." | (sign flips) | "The Garage."
//   HARD MUSIC CUT at 22.2, right after the flip, before "Then the referee read the other team's name." The reveal (the Pump House logo) lands at 24.65.
export const DUR = 31.6;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { 'ep11-l1': 0.7, 'ep11-l2': 3.2, 'ep11-l3': 4.7, 'ep11-l4': 6.6, 'ep11-l5': 12.9, 'ep11-l6': 15.0, 'ep11-l7': 18.95, 'ep11-l8': 22.45, 'ep11-l9': 24.85 };
export const VOSPLIT = { 'ep11-l4': [0.76, 8.35], 'ep11-l6': [0.47, 16.1], 'ep11-l7': [1.27, 20.6] };
export const CAPS = {
  'ep11-l1': [[0, "Day eleven. New Year's Day."], [1.03, 'We were a team now.']],
  'ep11-l2': 'Teams of four needed a name.',
  'ep11-l3': 'Grandma knitted matching headbands.',
  'ep11-l4': [[0, 'Mine was huge.'], [1.75, "Tank's was tiny."]],
  'ep11-l5': 'Then we practiced the three-legged race.',
  'ep11-l6': [[0, 'Tank walked.'], [1.1, 'I mostly dangled.']],
  'ep11-l7': [[0, 'The grandmas named us.'], [1.65, '"The Garage."']],
  'ep11-l8': "Then the referee read the other team's name.",
  'ep11-l9': 'It was the gym that kicked me out.',
};
export const CAPEND = { 'ep11-l1': 3.1, 'ep11-l2': 4.6, 'ep11-l3': 6.5, 'ep11-l4': 9.4, 'ep11-l5': 14.85, 'ep11-l6': 17.5, 'ep11-l7': 21.9, 'ep11-l8': 24.5, 'ep11-l9': 26.6 };
export const SHOTS = [
  ['open', 0.0], ['sign', 3.1], ['knit', 4.6], ['huge', 6.5], ['ncu', 7.55], ['tiny', 8.2], ['gcu', 9.4], ['flag', 10.0],
  ['ankles', 12.8], ['ready', 13.6], ['walk', 14.9], ['dangle', 16.0], ['gcu2', 17.55], ['ncu2', 18.15], ['name', 18.75],
  ['flip', 20.3], ['ref', 22.2], ['bracket', 24.6], ['shock', 26.4], ['glare', 27.6], ['end', 28.5], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  knit0: 4.7, knit1: 5.85, knitUp: 5.95,
  drop: 6.55, mmf: 6.9, peek0: 7.15, peek1: 7.35, slurpN1: 7.7,
  ting: 8.45, slurpG1: 9.55,
  f1: 10.15, f2: 10.7, f3: 11.25, f4: 11.85, drain: 12.4,
  tie: 12.95, go: 14.45,
  step0: 15.0, yank: 15.1, jing: [16.15, 16.6, 17.05],
  slurpG2: 17.7, slurpN2: 18.3,
  point: 19.3, flip: 20.5,
  cut: 22.2,             // HARD MUSIC CUT
  door: 22.3, unroll0: 22.9, unroll1: 23.9,
  reveal: 24.65, logo: 25.0,
  jaw: 26.5, slide0: 27.0, slide1: 27.25,
  lower: 27.75, sting2: 27.95,
  day: 28.9, cta: 29.4, peekEnd: 29.9, slurpEnd: 30.4,
};
