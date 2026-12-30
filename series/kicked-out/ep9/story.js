// story.js — Kicked Out Ep. 9 (Day 9): the relay. The one timeline. Voice starts, shot cuts, hits.
// VO starts timed to the real wav lengths (voices/dur.json): l1 3.24 l2 2.59 l3 2.94 l4 2.56 l5 2.07 l6 2.06 l7 1.73 l8 1.84 l9 2.97
// Two lines are split in the mix for comic timing (VOSPLIT: [cut point in the wav, absolute start of the rest]):
//   l7 "They both took a sip." | (silence, hard music cut) | "Too sweet."     l9 "...Then he flipped the card." | (flip) | "The garage."
export const DUR = 34.0;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
export const VO = { 'ep9-l1': 0.8, 'ep9-l2': 4.3, 'ep9-l3': 7.0, 'ep9-l4': 11.0, 'ep9-l5': 14.4, 'ep9-l6': 16.6, 'ep9-l7': 18.8, 'ep9-l8': 21.9, 'ep9-l9': 26.1 };
export const VOSPLIT = { 'ep9-l7': [1.0, 20.4], 'ep9-l9': [2.12, 28.8] };
export const CAPS = {
  'ep9-l1': [[0, 'Day nine. The relay.'], [1.22, 'Me and Nana against Tank and Grandma.']],
  'ep9-l2': [[0, 'Nana handed me her iced tea.'], [1.5, 'That was the baton.']],
  'ep9-l3': [[0, 'Grandma gave Tank her lemonade.'], [1.66, "He didn't spill a drop."]],
  'ep9-l4': 'I ran so fast the tea ended up in my headband.',
  'ep9-l5': 'We got to the line at the exact same time.',
  'ep9-l6': 'And handed the drinks to the wrong grandmas.',
  'ep9-l7': [[0, 'They both took a sip.'], [1.6, '"Too sweet."']],
  'ep9-l8': 'So we all walked the last lap together.',
  'ep9-l9': [[0, 'The referee said tie.'], [.72, 'Then he flipped the card.'], [2.7, 'The garage.']],
};
export const CAPEND = { 'ep9-l1': 4.2, 'ep9-l2': 6.95, 'ep9-l3': 10.2, 'ep9-l4': 13.8, 'ep9-l5': 16.5, 'ep9-l6': 18.7, 'ep9-l7': 21.5, 'ep9-l8': 24.6, 'ep9-l9': 29.9 };
export const SHOTS = [
  ['open', 0.0], ['lineup', 2.4], ['hand1', 4.2], ['dezlook', 5.8], ['hand2', 6.9], ['tankrun', 8.6], ['gcu', 10.3],
  ['dezrun', 10.9], ['dezcu', 12.9], ['ncu', 13.8], ['arrive', 14.3], ['wrong', 16.5], ['sip', 18.7], ['too', 20.3],
  ['walk', 21.6], ['watch', 25.0], ['card', 25.8], ['shades', 29.6], ['end', 31.6], ['x', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  whistle: 3.75,
  give1a: 4.4, give1: 4.85, slosh1: 6.2,
  give2a: 7.1, give2: 7.55,
  past0: 9.25, past1: 9.6, nod: 10.55,
  splash0: 12.1, splash: 12.45,
  arrive: 15.9,
  cross0: 16.9, cross1: 17.45, realize: 18.1,
  sip: 19.0,
  cut: 20.3,             // HARD MUSIC CUT right before "Too sweet."
  sweet: 20.4,
  music: 21.6,
  stop: 25.95, cardUp: 26.1, flip0: 27.9, flip1: 28.25,
  lower0: 29.9, lower1: 30.9, sting: 30.95,
  day: 31.9, cta: 32.4, slurpEnd: 32.9,
};
