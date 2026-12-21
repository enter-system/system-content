// story.js — the one timeline: voice starts, shot cuts, hits. Everything else reads from here.
export const DUR = 28.0;
export const q = t => Math.floor(t * 12 + 1e-6) / 12;   // drawings on twos
// voice line start times
export const VO = { l1: 0.55, l2: 4.75, l3: 6.85, l4: 8.95, l5: 11.65, l6: 14.85, l7: 18.1, l8: 21.75 };
export const CAPS = {
  l1: 'I got kicked out of the gym today… and got a restraining order.',
  l2: 'All I did was drop a dumbbell.',
  l3: "On a guy's foot.",
  l4: 'The biggest guy in the gym.',
  l5: 'So now I have to stay 500 feet away from him.',
  l6: 'Problem is… he goes to every gym in town.',
  l7: "So there's only one place left to train.",
  l8: 'Day one.',
};
// caption end times (≥ max(1.8 s, speech + 0.6 s); clipped before silent beats)
export const CAPEND = { l1: 4.45, l2: 6.75, l3: 8.75, l4: 10.75, l5: 14.82, l6: 17.95, l7: 20.2, l8: 23.85 };
export const SHOTS = [
  ['sidewalk', 0.0], ['order', 3.35], ['flash', 4.6], ['foot', 6.7], ['giant', 8.75], ['gulp', 10.8],
  ['lot', 11.5], ['map', 14.7], ['window', 18.0], ['garage', 21.4], ['end', DUR],
];
export const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x[1]) s = x; return s; };
export const T = {
  doorBang: 0.08, land: 0.55, paperLand: 2.95,
  slip: 6.2, impact: 8.05, silence0: 7.75,
  twitch: 10.25, gulp: 11.0,
  arrow0: 12.2, arrow1: 12.95,
  circles: [15.9, 16.55, 16.95, 17.15, 17.3, 17.42, 17.52], youPush: 17.6,
  fog0: 20.0, cold0: 20.2, cold1: 21.35,
  curl: [22.3, 23.4, 24.6, 25.8, 27.0], slurp: 23.9, cta: 24.3,
};
