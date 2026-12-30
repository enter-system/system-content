// Kicked Out — Ep. 9 "Day 9" (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// The relay tiebreaker in the church-hall gym: cones, a chalk line, the referee's stopwatch. Nana hands Dez her iced tea as the baton,
// Grandma hands Tank her lemonade. Dez sprints (the tea ends up in his headband), Tank tiptoes (not a drop). They reach the line at the
// exact same time and hand the drinks to the wrong grandmas. Hard music cut: "Too sweet." Nobody runs; the four walk the last lap together.
// Cliffhanger: the result card, "Tie. Again." Flipped: "Final tiebreaker: the garage." The grandmas lower their sunglasses at each other.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset } from './toon.js';
import { dez, tank, grandma, nana, referee, foldingChair, drink, cone, stopwatch, C } from './cast.js';
import { DUR, q, VO, VOSPLIT, CAPS, CAPEND, shotAt, T, SHOTS } from './story.js';

init(document.getElementById('c'));

function cam(cx, cy, z, rot = 0, shake = 0, t = 0) {
  reset(); translate(W / 2, H / 2);
  if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); }
  scale(z); if (rot) rotate(rot); translate(-cx, -cy);
}
const blink = (t, every = 2.7, ph = 0) => { const u = (t + ph) % every; return u < .1; };
const shakeAt = (t, t0, a = 18, d = .35) => t >= t0 && t < t0 + d ? a * (1 - (t - t0) / d) : 0;
function starburst(x, y, r, n, col, rot = 0) { const p = []; for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * TAU, rr_ = i % 2 ? r * .55 : r; p.push([x + Math.cos(a) * rr_, y + Math.sin(a) * rr_]); } shape(p, { fill: col, lw: 7 }); }
function pop_(t, t0, d = .28) { return t < t0 ? 0 : back(clamp((t - t0) / d), 1.7); }
const sipAt = (t, ts, hold = .6) => t > ts - .3 && t < ts + hold + .3 ? ss(seg(t, ts - .3, ts)) * (1 - ss(seg(t, ts + hold, ts + hold + .3))) : 0;
const twinkleStar = (x, y, r, col) => shape([[x, y - r], [x + r * .27, y - r * .27], [x + r, y], [x + r * .27, y + r * .27], [x, y + r], [x - r * .27, y + r * .27], [x - r, y], [x - r * .27, y - r * .27]], { fill: col, lw: 4 });
const loc = (x0, y0, s, face, wx, wy) => [(wx - x0) / (s * face), (wy - y0) / s];
const toW = (x0, y0, s, face, h) => [x0 + h[0] * s * face, y0 + h[1] * s];
const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

const PAL = { wall: '#e3d3a6', wallL: '#cdbb8c', pad: '#3f63b8', padS: '#33549e', floor: '#c08850', floorL: '#a87140', red: '#ff3b3b', gold: '#ffc23d', sky: '#9fd8ff', wood: '#8f5a2c', tea: '#a0632e' };
const FL = 1440, LINE = 540, RX = 540, RY = 1330;

// —— the set: the church-hall gym, now a track ——
function hall(t, { banner = 1, cones = 1, line = 1 } = {}) {
  screenRect(PAL.wall);
  shape(rect(-900, -1200, 3000, 2200), { fill: PAL.wall, lw: 0, line: null, shade: () => { for (let i = 0; i < 26; i++) fillOnly(rect(-900, -1100 + i * 80, 3000, 8), PAL.wallL, { boil: .2 }); } });
  for (const x0 of [110, 830]) {
    shape(rect(x0, 290, 260, 170), { fill: PAL.sky, lw: 8, shade: () => { fillOnly(ell(x0 + 70, 350, 50, 18, 16), '#fbf7ea', { boil: .3 }); } });
    stroke([[x0 + 130, 290], [x0 + 130, 460]], 6); stroke([[x0, 375], [x0 + 260, 375]], 6);
  }
  shape(rr(588, 360, 24, 120, 6), { fill: PAL.wood, lw: 5 }); shape(rr(560, 392, 80, 22, 6), { fill: PAL.wood, lw: 5 });
  if (banner) {
    stroke([[60, 556], [1140, 556]], 4);
    shape([[130, 566], [1070, 566], [1040, 636], [1070, 706], [130, 706], [160, 636]], { fill: '#e8453c', lw: 8, shade: () => fillOnly(rect(120, 680, 960, 30), '#c23128', { boil: .2 }) });
    text('CHAMPIONSHIP TIEBREAKER', 600, 600, { font: '400 34px "Bungee"', fill: '#fbf7ea' });
    text('RELAY RACE', 600, 660, { font: '400 62px "Bungee"', fill: '#ffe08a' });
  }
  shape(rect(-900, 960, 3000, 220), { fill: PAL.pad, lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900 + i * 200, 960, 10, 220), PAL.padS, { boil: .2 }); } });
  shape(rect(-900, 1180, 3000, 1400), { fill: PAL.floor, lw: 8, shade: () => { for (let i = 0; i < 12; i++) fillOnly(rect(-900, 1220 + i * 70, 3000, 6), PAL.floorL, { boil: .2 }); fillOnly(rect(-900, 1300, 3000, 12), '#fbf7ea', { boil: .2, alpha: .8 }); } });
  if (line) chalkLine(LINE);
  if (cones) for (const x of [-60, 1140]) cone(x, 1330, .8);
}
// chalk start/finish line: a stripe running into the depth of the floor, hand-drawn
function chalkLine(x) {
  fillOnly([[x - 26, 1200], [x + 6, 1200], [x + 40, 1640], [x - 10, 1640]], '#fbf7ea', { alpha: .85, boil: .8 });
  for (let i = 0; i < 6; i++) fillOnly(ell(x - 10 + i * 6 + hash(i) * 10, 1260 + i * 60, 6, 3, 8), '#e5dcc3', { boil: .5 });
}
// cones along the floor for tracking shots (scroll = world px the floor has slid left)
function coneRow(scroll, y = 1420, s = .9, gap = 640) { const m = ((scroll % gap) + gap) % gap; for (let i = -1; i < 5; i++) cone(i * gap - m + 80, y, s); }
function floorDashes(scroll, y = 1500) { const m = ((scroll % 260) + 260) % 260; for (let i = -2; i < 8; i++) fillOnly(rect(i * 260 - m, y, 120, 10), '#fbf7ea', { alpha: .6, boil: .3 }); }

function hookBar(t) {   // the TikTok hook, screen space
  g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); rotate(-.02);
  shape(rr(-470, -88, 940, 176, 26), { fill: '#fbf7ea', lw: 8 });
  text('WHEN GRANDMA HANDS YOU', 0, -34, { font: '800 62px "Baloo 2"', fill: INK });
  text('LEMONADE AS THE BATON', 0, 40, { font: '800 64px "Baloo 2"', fill: PAL.red });
  pop();
}
function speedLines(t, x0, y0, n, len, ang = 0, spread = 260) { for (let i = 0; i < n; i++) { const y = y0 + (hash(i + Math.floor(t * 12)) - .5) * spread, x = x0 + hash(i * 3.3) * 80; stroke([[x, y], [x + Math.cos(ang) * len, y + Math.sin(ang) * len]], 5); } }
function burst(t, t0, x, y, r, word, d = .5) { if (t < t0 || t > t0 + d) return; const k = pop_(t, t0, .12); push(); translate(x, y); rotate(hash(t0) - .5); scale(k); starburst(0, 0, r, 9, '#ffe08a'); if (word) text(word, 0, 4, { font: `400 ${Math.round(r * .42)}px "Bungee"`, fill: PAL.red }); pop(); }
function slurpWord(x, y, k, s = 1, nu = 0) { if (k <= 0 || k >= 1) return; const word = 'SL' + 'U'.repeat(nu || 1 + Math.floor(k * 3)) + 'RP'; push(); translate(x, y); rotate(-.06); scale(s); text(word, 0, 0, { font: '400 58px "Bungee"', fill: '#ffe08a', outlineW: 12, outlineCol: INK }); pop(); }
function smallWord(x, y, w, s = 1, a = -.08) { push(); translate(x, y); rotate(a); scale(s); text(w, 0, 0, { font: '400 34px "Bungee"', fill: '#fbf7ea', outlineW: 9, outlineCol: INK }); pop(); }

// —— the batons ——
// a drink held in a hand at world (wx, wy): the hand grips it around the middle
function held(wx, wy, kind, s = 1, tilt = 0) { push(); translate(wx, wy); rotate(tilt); scale(s); drink(0, kind === 'tea' ? 44 : 26, kind, 0); pop(); }
// iced tea sloshing out of the thermos top: drops on short arcs flying back (dir = -1 left)
function teaDrops(x, y, t, n = 5, amp = 1, dir = -1, spd = 2.2) {
  for (let i = 0; i < n; i++) {
    const u = (q(t) * spd + i / n) % 1, h0 = hash(i * 7.7);
    const px = x + dir * u * (90 + 90 * h0) * amp, py = y - Math.sin(u * Math.PI) * (70 + 60 * h0) * amp + u * 40;
    shape(spline([[px, py - 12], [px + 8, py + 4], [px, py + 10], [px - 8, py + 4]]), { fill: PAL.tea, lw: 4 });
  }
}
// running legs (side view): feet offsets for dez()
function runLegs(ph, a = 1) { return { legL: [Math.cos(ph) * 50 * a, -Math.max(0, Math.sin(ph)) * 46 * a], legR: [Math.cos(ph + Math.PI) * 50 * a, -Math.max(0, Math.sin(ph + Math.PI)) * 46 * a] }; }
const dezHandW = (x, face, h, s = 1.05, y = FL) => toW(x, y, s, face, h);

// —— cast blocks ——
function ref(t, P = {}) { referee({ x: RX, y: RY, s: 1, face: 1, look: [0, .3], ...P }); }
function gma(x, P = {}) { grandma({ x, y: FL, s: .92, face: -1, drink: 'lemon', ...P }); }
function nna(x, P = {}) { nana({ x, y: FL, s: .92, face: 1, drink: 'tea', shades: 1, look: [-.6, 0], ...P }); }
function tankStand(x, P = {}) { tank({ x, y: FL, s: .42, face: 1, sling: 1, lid: .45, look: [.8, .2], brow: -.6, mouth: { o: 0, w: .6, sm: -.2 }, armR: { h: [330, -640], bend: -40 }, ...P }); }

// —— shots ——
function lineupScene(t, o = {}) {
  cam(560, 1060, .9, 0, o.shake || 0, t);
  hall(t);
  const w = t > T.whistle && t < T.whistle + .5;
  ref(t, { watch: 1, wsec: 0, look: [0, .1], mouth: w ? { o: .5, w: .4, sm: 0 } : { o: 0, w: .7, sm: .1 } });
  gma(120);
  nna(960);
  tankStand(380, { look: [.9, .1], brow: -.8 });
  dez({ x: 700, y: FL, s: 1.05, face: -1, lid: .1, look: [.9, -.4], brow: -.6, mouth: { o: 0, w: .6, sm: -.3 }, armR: { h: [90, -180], bend: 20 }, armL: { h: [-90, -180], bend: -20 } });
  burst(t, T.whistle, RX + 150, 760, 70, 'TWEET', .45);
}
function openShot(t) {
  lineupScene(t);
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(560, 1060, .9);
  if (by > -150) { shape(rect(-900, -1200, 3000, by + 1200), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900, by - 120 - i * 130, 3000, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(560, by - 1000); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 130px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 9', 0, 90, { font: '400 110px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  hookBar(t);
}
function lineupShot(t) { lineupScene(t, { shake: shakeAt(t, T.whistle, 6, .25) }); }

// Nana hands Dez her thermos of iced tea
function hand1Shot(t) {
  cam(580, 1100, 1.35);
  hall(t, { cones: 0 });
  const DX = 420, NX = 760, k = eio(seg(t, T.give1a, T.give1)), r = eio(seg(t, T.give1, T.give1 + .35)), lift = eio(seg(t, 5.1, 5.55));
  const hw = [546, 1157], nT = loc(NX, FL, .92, 1, ...hw), n0 = [-70, -300];
  let dh = L2([80, -160], [120, -270], k);
  if (t >= T.give1) dh = L2([120, -270], [100, -360], lift);
  const has = t >= T.give1;
  nna(NX, { glass: has ? L2(nT, n0, r) : L2(n0, nT, k), nodrink: has, look: [-.8, .2] });
  dez({ x: DX, y: FL, s: 1.05, face: 1, lid: has ? .1 : .3, look: has ? [.8, .2] : [.9, -.1], brow: has ? 1.1 : .2, mouth: { o: has ? .15 : 0, w: .5, sm: has ? -.4 : 0 }, armR: { h: dh, bend: -20 }, armL: { h: [-80, -160], bend: -10 } });
  if (has) { const w = dezHandW(DX, 1, dh); held(w[0], w[1], 'tea', 1, Math.sin(q(t) * 9) * .06 * (1 - lift * .5)); }
}
// reaction close-up: Dez holding the thermos like a relay baton
function dezlookShot(t) {
  cam(560, 1040, 2.0);
  hall(t, { cones: 0, banner: 0 });
  const sl = t > T.slosh1 ? Math.exp(-(t - T.slosh1) * 4) : 0, tilt = Math.sin((t - T.slosh1) * 22) * .18 * sl;
  const h = [105, -350], g2 = t > 6.45;
  dez({ x: 520, y: FL, s: 1.05, face: 1, lid: .45, look: g2 ? [.6, -.3] : [0, 0], brow: .1, mouth: { o: 0, w: .5, sm: -.15 }, blink: blink(t, 3, .9), armR: { h, bend: -20 }, armL: { h: [-80, -160], bend: -10 } });
  const w = dezHandW(520, 1, h); held(w[0], w[1], 'tea', 1, tilt);
  if (sl > .2) teaDrops(w[0], w[1] - 60, t - T.slosh1, 3, .6, 1, 1.5);
  if (t > T.slosh1 && t < T.slosh1 + .5) smallWord(w[0] + 120, w[1] - 150, 'SLOSH', 1.2);
}
// Grandma hands Tank her lemonade
function hand2Shot(t) {
  cam(540, 1060, 1.2);
  hall(t, { cones: 0 });
  const TX = 330, GXX = 760, k = eio(seg(t, T.give2a, T.give2)), r = eio(seg(t, T.give2, T.give2 + .35)), lift = eio(seg(t, 7.8, 8.35));
  const hw = [520, 1130], gT = loc(GXX, FL, .92, 1, ...hw), g0 = [-70, -300];
  const tH0 = [330, -640], tH1 = loc(TX, FL, .42, 1, ...hw), tH2 = loc(TX, FL, .42, 1, 575, 1060);
  const has = t >= T.give2;
  const th = has ? L2(tH1, tH2, lift) : L2(tH0, tH1, k);
  gma(GXX, { face: 1, glass: has ? L2(gT, g0, r) : L2(g0, gT, k), nodrink: has });
  tankStand(TX, { armR: { h: th, bend: -30 }, pinky: has ? 1 : 0, pinkyBend: -30, lid: has ? .1 : .4, look: has ? [.9, .5] : [.9, .2], brow: has ? 1.0 : -.2, mouth: { o: has ? .08 : 0, w: .4, sm: has ? -.1 : .1 } });
  if (has) {
    const w = toW(TX, FL, .42, 1, th); held(w[0], w[1] - 18, 'lemon', 1);
    if (lift > .9) for (let i = 0; i < 3; i++) { const a = q(t) * 2 + i * TAU / 3; push(); translate(w[0] + Math.cos(a) * 60, w[1] - 60 + Math.sin(a) * 30); twinkleStar(0, 0, 12, PAL.gold); pop(); }
  }
}
// Tank tiptoes the lap, the lemonade perfectly level; Dez zooms past
function tankrunShot(t) {
  const u = t - 8.6, TX = 380 + u * 45;
  cam(TX + 90, 1050, 1.15);
  hall(t, { cones: 0, banner: 1, line: 0 });
  coneRow(-400, 1400, .85, 700);
  const ph = u * 9, bob = -Math.abs(Math.sin(ph)) * 10, past = seg(t, T.past0, T.past1);
  const lk = past > 0 && past < 1 ? [.9, .4] : t > T.past1 && t < T.past1 + .5 ? [.95, .1] : [.85, .55];
  const th = loc(TX, FL, .42, 1, TX + 150, 1100);
  push(); translate(0, bob);
  tankStand(TX, { armR: { h: th, bend: -30 }, pinky: 1, pinkyBend: -30, lid: .15, look: lk, brow: 1.1, mouth: { o: .06, w: .35, sm: 0 } });
  const w = toW(TX, FL, .42, 1, th); held(w[0], w[1] - 18, 'lemon', 1);
  for (let i = 0; i < 3; i++) { const a = q(t) * 2 + i * TAU / 3; push(); translate(w[0] + Math.cos(a) * 60, w[1] - 60 + Math.sin(a) * 30); twinkleStar(0, 0, 12, PAL.gold); pop(); }
  pop();
  // tip / tap
  const st = Math.floor(ph / Math.PI);
  if (Math.sin(ph) > .6) smallWord(TX + (st % 2 ? 60 : -40), 1475, st % 2 ? 'tap' : 'tip', .8, st % 2 ? .1 : -.1);
  // Dez zooms past in the foreground, the thermos sloshing
  if (past > 0 && past < 1) {
    const dx = lerp(TX - 700, TX + 900, past);
    speedLines(t, dx - 420, 1150, 7, 260, 0, 300);
    dez({ x: dx, y: FL + 60, s: 1.15, face: 1, lid: 0, look: [1, 0], brow: -.8, mouth: { o: .5, w: .8, sm: .3 }, tilt: .15, ...runLegs(q(t) * 30), armR: { h: [140, -320], bend: -20 }, armL: { h: [-130, -200], bend: -10 } });
    const hw = dezHandW(dx, 1, [140, -320], 1.15, FL + 60); held(hw[0], hw[1], 'tea', 1.1, .3); teaDrops(hw[0], hw[1] - 70, t, 5, 1, -1, 3);
  }
}
// Grandma: a deadpan nod (no lemonade in her hand)
function gcuShot(t) {
  cam(320, 960, 2.2);
  hall(t, { cones: 0 });
  const n = t > T.nod && t < T.nod + .35 ? Math.sin((t - T.nod) / .35 * Math.PI) * .09 : 0;
  grandma({ x: 200, y: FL, s: .92, face: -1, head: n, nodrink: 1 });
}
// Dez sprints; the tea goes up and lands in his headband
function dezrunShot(t) {
  const u = t - 10.9, DX = 470 + Math.sin(u * 3) * 10;
  cam(560, 1040, 1.05);
  hall(t, { cones: 0, banner: 1, line: 0 });
  const scr = u * 1700;
  coneRow(scr, 1400, .85, 620); floorDashes(scr, 1520);
  speedLines(t, DX - 560, 1150, 9, 300, 0, 420);
  const ph = q(t) * 28, bob = -Math.abs(Math.sin(ph)) * 14, soaked = t >= T.splash;
  const h = [140, -320 + Math.sin(ph) * 14];
  dez({ x: DX, y: FL + bob, s: 1.05, face: 1, lid: soaked ? .35 : 0, look: [1, soaked ? -.4 : 0], brow: soaked ? .6 : -.9, mouth: soaked ? { o: .35, w: .5, sm: -.3 } : { o: .55, w: .85, sm: .35 }, tilt: .12, soak: soaked ? 1 : 0, drip: q(t) * 1.4, ...runLegs(ph), armR: { h, bend: -20 }, armL: { h: [-120 + Math.cos(ph) * 50, -210 + Math.sin(ph) * 30], bend: -10 } });
  const hw = dezHandW(DX, 1, h, 1.05, FL + bob), top = [hw[0], hw[1] - 70];
  held(hw[0], hw[1], 'tea', 1, .25 + Math.sin(ph) * .15);
  if (!soaked || t > T.splash + .3) teaDrops(top[0], top[1], t, 6, 1.1, -1, 3.2);
  // the big slosh: a stream from the thermos up and over, onto the headband
  const k = seg(t, T.splash0, T.splash);
  if ((k > 0 && k < 1) || (t >= T.splash && t < T.splash + .2)) {
    const band = [DX + 10, FL + bob - 382 * 1.05], P = [];
    const kk = t >= T.splash ? 1 : k;
    for (let i = 0; i <= 14; i++) { const v = i / 14 * kk; P.push([lerp(top[0], band[0], v), lerp(top[1], band[1], v) - Math.sin(v * Math.PI) * 220]); }
    stroke(P, 16, { line: PAL.tea });
  }
  if (t >= T.splash) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, d = seg(t, T.splash, T.splash + .3) * 70; dot(DX + 10 + Math.cos(a) * d, FL + bob - 400 + Math.sin(a) * d * .6, 9, PAL.tea); }
  burst(t, T.splash, DX + 160, 900, 70, 'SPLASH', .45);
}
// reaction close-up: Dez, headband soaked, deadpan
function dezcuShot(t) {
  cam(550, 1050, 2.3);
  hall(t, { cones: 0, banner: 0, line: 0 });
  dez({ x: 540, y: FL, s: 1.05, face: 1, lid: .5, look: [0, 0], brow: .1, mouth: { o: 0, w: .5, sm: -.2 }, blink: t > 13.35 && t < 13.45, soak: 1, drip: (t - 12.9) * 1.1, armR: { h: [80, -160], bend: 20 }, armL: { h: [-80, -160], bend: -10 } });
}
function ncuShot(t) {
  cam(940, 960, 2.2);
  hall(t, { cones: 0 });
  nana({ x: 1080, y: FL, s: .92, face: 1, nodrink: 1, shades: 1, look: [-.9, -.2] });
  if (t > 14.0 && t < 14.15) { push(); translate(960, 960); twinkleStar(0, 0, 30, '#fffbe6'); pop(); }
}
// both arrive at the line from opposite sides at the exact same moment
function arriveShot(t) {
  const fr = t >= T.arrive;
  cam(560, 1060, .9, 0, shakeAt(t, T.arrive, 12, .35), t);
  hall(t);
  ref(t, { watch: 1, wsec: (t - 3.75) * 4, look: fr ? [0, .4] : [(seg(t, 14.3, 15.9) - .5) * 1.6, .2] });
  gma(230, { nodrink: 1 }); nna(870, { nodrink: 1 });
  const e = fr ? 1 : seg(t, 14.3, T.arrive);
  const TX = lerp(-240, 380, e), DX = lerp(1340, 700, e);
  const ph = q(t) * 9, bob = fr ? 0 : -Math.abs(Math.sin(ph)) * 10;
  const th = [330, -900];
  push(); translate(0, bob);
  tankStand(TX, { armR: { h: th, bend: -30 }, pinky: 1, pinkyBend: -30, lid: fr ? 0 : .15, look: [.9, .4], brow: fr ? 1.4 : 1.1, mouth: { o: fr ? .2 : .06, w: .35, sm: 0 } });
  const tw = toW(TX, FL, .42, 1, th); held(tw[0], tw[1] - 18, 'lemon', 1);
  pop();
  const dph = q(t) * 28, dbob = fr ? 0 : -Math.abs(Math.sin(dph)) * 14, h = [140, -320];
  dez({ x: DX, y: FL + dbob, s: 1.05, face: -1, lid: 0, look: fr ? [-.6, -.8] : [1, 0], brow: fr ? 1.4 : -.9, mouth: fr ? { o: .3, w: .5, sm: -.4 } : { o: .55, w: .85, sm: .35 }, tilt: fr ? 0 : .12, soak: 1, drip: q(t), ...(fr ? {} : runLegs(dph)), armR: { h, bend: -20 }, armL: { h: [-110, -200], bend: -10 } });
  const dw = dezHandW(DX, -1, h, 1.05, FL + dbob); held(dw[0], dw[1], 'tea', 1, fr ? 0 : -.25);
  if (!fr) { teaDrops(dw[0], dw[1] - 70, t, 4, .9, 1, 3); speedLines(t, DX + 150, 1150, 5, 200, 0, 300); }
  else {
    const f = 1 - seg(t, T.arrive, T.arrive + .35);
    if (f > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .8 * f; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    reset(); cam(560, 1060, .9);
    burst(t, T.arrive + .05, LINE, 820, 90, 'TIE?!', .6);
  }
}
// the wrong hand-off: Dez crosses in front of Tank to Grandma, Tank reaches over to Nana
function wrongShot(t) {
  cam(560, 1060, .9);
  hall(t);
  const k = eio(seg(t, T.cross0, T.cross1)), gv = t >= T.cross1, r = eio(seg(t, T.cross1, T.cross1 + .4)), rz = t > T.realize;
  ref(t, { watch: 1, wsec: (t - 3.75) * 4, look: [-.3, .3] });
  const DX = lerp(700, 330, k), TX = lerp(380, 560, k);
  const dhA = [140, -320], dhB = [110, -250], dh = L2(dhA, dhB, k), dw = dezHandW(DX, -1, dh);
  const thA = [330, -900], thB = loc(560, FL, .42, 1, 800, 1150), th = L2(thA, thB, k), tw = toW(TX, FL, .42, 1, th);
  const gTake = loc(230, FL, .92, -1, ...dezHandW(330, -1, dhB)), nTake = loc(870, FL, .92, 1, 800, 1150 - 18);
  gma(230, gv ? { drink: 'tea', glass: L2(gTake, [-70, -300], r), look: [-.9, 0] } : { nodrink: 1 });
  nna(870, gv ? { drink: 'lemon', glass: L2(nTake, [-70, -300], r) } : { nodrink: 1 });
  tankStand(TX, { armR: { h: gv ? L2(thB, [330, -640], r) : th, bend: -30 }, pinky: gv ? 0 : 1, pinkyBend: -30, lid: rz ? 0 : .3, look: rz ? [-.9, .5] : [.9, .3], brow: rz ? 1.4 : .4, mouth: { o: rz ? .2 : 0, w: .4, sm: rz ? -.3 : .2 } });
  if (!gv) held(tw[0], tw[1] - 18, 'lemon', 1);
  dez({ x: DX, y: FL, s: 1.05, face: -1, lid: rz ? 0 : .2, look: rz ? [-.9, -.7] : [.9, .1], brow: rz ? 1.5 : .3, mouth: { o: rz ? .3 : 0, w: .5, sm: rz ? -.5 : .3 }, sweat: rz ? q(t) * 2 : 0, soak: 1, drip: q(t), ...(k > 0 && k < 1 ? runLegs(q(t) * 16, .6) : {}), armR: { h: gv ? L2(dhB, [90, -170], r) : dh, bend: -20 }, armL: { h: [-90, -180], bend: -10 } });
  if (!gv) held(dw[0], dw[1], 'tea', 1);
  burst(t, T.realize, 330, 820, 46, '!', .4); burst(t, T.realize + .08, 640, 700, 46, '!', .4);
}
// the two grandmas, close: Grandma (left) with the iced tea, Nana (right) with the lemonade
function grandmas2(t, z, cy, o = {}) {
  cam(540, cy, z);
  hall(t, { cones: 0, banner: 0, line: 0 });
  if (o.dim) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = o.dim; g.fillStyle = INK; g.fillRect(0, 0, W, H); g.globalAlpha = 1; reset(); cam(540, cy, z); }
  grandma({ x: 380, y: FL, s: 1, face: -1, drink: 'tea', sip: o.sip || 0, pucker: o.pk || 0, lower: o.lower || 0, look: [-.9, 0], head: o.head || 0 });
  nana({ x: 700, y: FL, s: 1, face: 1, drink: 'lemon', sip: o.sip || 0, pucker: o.pk || 0, lower: o.lower || 0, shades: 1, look: [-.9, 0], head: -(o.head || 0) });
}
function sipShot(t) {
  const s = sipAt(t, T.sip, 1.0);
  grandmas2(t, 1.55, 940, { sip: s });
  slurpWord(260, 760, seg(t, T.sip, T.sip + 1.1), .9, 2); slurpWord(820, 760, seg(t, T.sip + .05, T.sip + 1.15), .9, 2);
}
function tooShot(t) {
  const pk = t < T.sweet ? 0 : back(seg(t, T.sweet, T.sweet + .2), 2.2), sh = t > T.sweet && t < T.sweet + .9 ? Math.sin(q(t) * 60) * .03 : 0;
  grandmas2(t, 1.9, 960, { pk, head: sh });
  if (t > T.sweet) for (const x of [300, 780]) for (let i = 0; i < 3; i++) stroke([[x - 80 + i * 80, 820 - (i % 2) * 20], [x - 70 + i * 80, 780 - (i % 2) * 20]], 5);
}
// the last lap, together and slow: Grandma rides on Tank's good shoulder, Dez carries Nana's lawn chair (Nana in it)
function walkShot(t) {
  const u = t - T.music, TX = 250 + u * 45;
  cam(TX + 290, 960, 1.15);
  hall(t);
  coneRow(-300, 1420, .8, 700);
  const ph = u * 5, bob = -Math.abs(Math.sin(ph)) * 6;
  const DX = TX + 380;
  push(); translate(0, bob);
  tankStand(TX, { armL: { h: [-300, -1190], bend: 40 }, armR: { h: [330, -640], bend: -40 }, lid: .3, look: [.8, -.6], brow: -.3, mouth: { o: 0, w: .6, sm: .7 } });
  const gs = toW(TX, FL, .42, 1, [-210, -1110]);
  grandma({ x: gs[0], y: gs[1] + 55, s: .62, face: -1, drink: 'tea', sip: sipAt(t, 23.3, .5) });
  pop();
  const db = -Math.abs(Math.sin(ph + 1)) * 8;
  push(); translate(0, db);
  dez({ x: DX, y: FL, s: 1.05, face: 1, lid: .3, look: [-.6, -.8], brow: .7, mouth: { o: 0, w: .6, sm: .6 }, sweat: q(t) * 1.5, soak: 1, drip: q(t) * .8, ...runLegs(ph * 2, .35), armR: { h: [40, -470], bend: -20 }, armL: { h: [-40, -470], bend: 20 } });
  nana({ x: DX, y: FL - 470 * 1.05 + 80, s: .62, face: -1, drink: 'lemon', shades: 1, look: [.9, .3] });
  pop();
}
// the stopwatch keeps ticking
function watchShot(t) {
  cam(540, 960, 1);
  hall(t, { cones: 0 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .4; g.fillStyle = INK; g.fillRect(0, 0, W, H); g.globalAlpha = 1; reset(); cam(540, 960, 1);
  shape(noodle([760, 1700], [600, 1180], 30, 90, 70), { fill: '#fbf7ea', lw: 8, shade: () => { for (let i = 0; i < 6; i++) fillOnly(rect(560 + i * 50, 1100, 22, 700), INK, { boil: .2 }); } });
  shape(ell(590, 1150, 80, 70, 24), { fill: '#d9a57c', lw: 7 });
  stopwatch(540, 860, 3.0, 1267 + (t - 25.0) * 1, 0);
  if (Math.floor(t * 4) % 2) smallWord(840, 560, 'tick', 1.3, .1); else smallWord(250, 600, 'tock', 1.3, -.1);
}
// the result card: "TIE. AGAIN." → flipped: "FINAL TIEBREAKER: THE GARAGE."
function garageIcon(x, y, s) {
  push(); translate(x, y); scale(s);
  shape([[-90, 0], [-90, -80], [0, -140], [90, -80], [90, 0]], { fill: '#c99a66', lw: 6 });
  shape(rect(-60, -70, 120, 70), { fill: '#b9b4c6', lw: 5, shade: () => { for (let i = 0; i < 4; i++) fillOnly(rect(-60, -62 + i * 18, 120, 5), '#8c88a0', { boil: .2 }); } });
  pop();
}
function cardShot(t) {
  const st = t >= T.stop;
  cam(540, 900, 1.5);
  hall(t, { cones: 0 });
  referee({ x: RX, y: RY, s: 1, face: 1, look: st ? [0, .1] : [.4, -.6], watch: 1, wsec: st ? 1268.0 : 1267.8 + (t - 25.8), wpress: t > T.stop - .05 && t < T.stop + .15 ? 1 : 0, mouth: { o: 0, w: .7, sm: -.1 } });
  burst(t, T.stop, 720, 560, 50, 'CLICK', .35);
  const k = back(seg(t, T.cardUp - .05, T.cardUp + .2), 1.4);
  if (t < T.cardUp - .05) return;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .3; g.fillStyle = INK; g.fillRect(0, 1010, W, H); g.globalAlpha = 1;
  const u = seg(t, T.flip0, T.flip1), sx = Math.max(.02, Math.abs(Math.cos(u * Math.PI))), back_ = u >= .5;
  reset(); push(); translate(540, 1100); scale((.85 + .15 * k) * sx, .85 + .15 * k); rotate(-.02);
  shape(rr(-390, -270, 780, 540, 30), { fill: back_ ? '#ffe08a' : '#fbf7ea', lw: 9, shade: () => fillOnly(rect(250, -300, 160, 600), back_ ? '#f2c95a' : C.paperS, { boil: .3 }) });
  if (!back_) {
    text('RESULT:', 0, -180, { font: '400 52px "Bungee"', fill: INK });
    text('TIE.', 0, -40, { font: '400 160px "Bungee"', fill: PAL.red });
    text('AGAIN.', 0, 130, { font: '400 100px "Bungee"', fill: INK });
  } else {
    text('FINAL TIEBREAKER:', 0, -200, { font: '400 50px "Bungee"', fill: INK });
    garageIcon(0, -10, 1.05);
    text('THE GARAGE.', 0, 140, { font: '400 92px "Bungee"', fill: PAL.red });
  }
  pop();
  for (const s_ of [-1, 1]) shape(ell(540 + s_ * 345 * sx, 1180, 40, 34, 16), { fill: '#d9a57c', lw: 6 });
}
function shadesShot(t) {
  const lw = eio(seg(t, T.lower0, T.lower1));
  grandmas2(t, 1.7, 960, { lower: lw, dim: t > T.sting ? .22 : 0 });
  if (t > T.sting && t < T.sting + .2) for (const x of [233, 852]) { push(); translate(x, 760); twinkleStar(0, 0, 24, '#fffbe6'); pop(); }
}
function endShot(t) {
  cam(560, 1060, .95);
  hall(t);
  ref(t, { card: 1, look: [0, .2] });
  const s = sipAt(t, T.slurpEnd, .7);
  gma(230, { drink: 'tea', sip: s }); nna(870, { drink: 'lemon', sip: s });
  dez({ x: 430, y: FL, s: 1.0, face: 1, lid: .2, look: [.9, -.4], brow: 1.3, mouth: { o: .3, w: .5, sm: -.7 }, blink: blink(t, 2.5), soak: 1, drip: q(t), armR: { h: [90, -200], bend: 20 }, armL: { h: [-90, -200], bend: -20 } });
  tankStand(670, { face: -1, lid: .1, look: [.9, .1], brow: 1.1, mouth: { o: .1, w: .45, sm: -.2 } });
  const sk = pop_(t, T.day);
  if (sk > 0) { push(); translate(560, 600); rotate(-.06); scale(.5 * (.6 + .4 * sk)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 9', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 320); scale(c); rotate(-.03);
    shape(rr(-460, -90, 920, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 10', 0, 8, { font: '400 72px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
    pop();
  }
}
// —— captions (cartoon style: white, thick black outline) ——
function capAt(t) {
  for (const [id, t0] of Object.entries(VO)) {
    const t1 = CAPEND[id]; if (t < t0 - .05 || t >= t1) continue;
    const c = CAPS[id];
    if (typeof c === 'string') return { id, text: c, t0 };
    let cur = c[0]; for (const x of c) if (t >= t0 + x[0] - .05) cur = x;
    return { id: id + '_' + cur[0], text: cur[1], t0: t0 + cur[0] };
  }
  return null;
}
function captions(t) {
  const c = capAt(t); if (!c) return;
  const a = clamp((t - c.t0 + .05) / .12);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.font = '800 64px "Baloo 2"'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const lines = wrap(c.text, 900);
  lines.forEach((ln, i) => { const y = 1480 + (i - (lines.length - 1) / 2) * 74 - 8 * (1 - a); g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = INK; g.strokeText(ln, 540, y); g.fillStyle = '#ffffff'; g.fillText(ln, 540, y); });
  g.globalAlpha = 1;
}
function wrap(s, maxW) { const w = s.split(' '), out = []; let cur = ''; for (const x of w) { const tryS = cur ? cur + ' ' + x : x; if (g.measureText(tryS).width > maxW && cur) { out.push(cur); cur = x; } else cur = tryS; } if (cur) out.push(cur); return out; }

const SCN = { open: openShot, lineup: lineupShot, hand1: hand1Shot, dezlook: dezlookShot, hand2: hand2Shot, tankrun: tankrunShot, gcu: gcuShot, dezrun: dezrunShot, dezcu: dezcuShot, ncu: ncuShot,
  arrive: arriveShot, wrong: wrongShot, sip: sipShot, too: tooShot, walk: walkShot, watch: watchShot, card: cardShot, shades: shadesShot, end: endShot };
window.DUR = DUR;
window.render = t => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const [id] = shotAt(t); (SCN[id] || endShot)(t);
  captions(t);
};
window.TEXTS = t => {
  const out = [], c = capAt(t);
  if (c) out.push({ id: c.id, text: c.text, x0: 90, y0: 1400, x1: 990, y1: 1560 });
  const [s] = shotAt(t);
  if (s === 'open') out.push({ id: 'hook', text: 'WHEN GRANDMA HANDS YOU LEMONADE AS THE BATON', x0: 70, y0: 212, x1: 1010, y1: 388 });
  if (s === 'card' && t > T.cardUp && t < T.flip0) out.push({ id: 'card1', text: 'RESULT: TIE. AGAIN.', x0: 210, y0: 870, x1: 870, y1: 1330 });
  if (s === 'card' && t > T.flip1) out.push({ id: 'card2', text: 'FINAL TIEBREAKER: THE GARAGE.', x0: 210, y0: 870, x1: 870, y1: 1330 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 9', x0: 430, y0: 460, x1: 690, y1: 590 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 10', x0: 80, y0: 230, x1: 1000, y1: 410 });
  return out;
};
const ticks = (a, b, st, type) => { const o = []; for (let x = a; x < b - 1e-6; x += st) o.push({ t: +x.toFixed(3), type }); return o; };
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id, split: VOSPLIT[id] || null })),
  ...SHOTS.filter(s => s[1] > 0 && s[0] !== 'x').map(s => ({ t: s[1], type: 'cut' })),
  { t: .35, type: 'whoosh' }, { t: T.whistle, type: 'whistle' },
  { t: T.give1, type: 'slosh' }, { t: T.slosh1, type: 'slosh' },
  { t: T.give2, type: 'tink' }, { t: 8.35, type: 'twinkle' },
  ...ticks(8.75, 10.25, .35, 'tiptoe'),
  { t: T.past0, type: 'whoosh' }, { t: T.past0 + .1, type: 'slosh' }, { t: T.nod, type: 'blink' },
  ...ticks(10.95, 12.85, .14, 'patter'), { t: 11.3, type: 'slosh' }, { t: 11.8, type: 'slosh' }, { t: T.splash0, type: 'slosh' }, { t: T.splash, type: 'splash' },
  { t: 13.05, type: 'drip' }, { t: 13.4, type: 'blink' }, { t: 13.55, type: 'drip' }, { t: 14.02, type: 'tink' },
  ...ticks(14.35, 15.85, .14, 'patter'), ...ticks(14.4, 15.85, .35, 'tiptoe'), { t: T.arrive, type: 'slam' }, { t: T.arrive + .02, type: 'gleam' },
  { t: T.cross0, type: 'whoosh' }, { t: T.cross1, type: 'slosh' }, { t: T.cross1 + .03, type: 'tink' }, { t: T.realize, type: 'twitch' }, { t: T.realize + .25, type: 'gulp' },
  { t: T.sip, type: 'slurp' }, { t: T.sip + .03, type: 'slurpR' }, { t: T.sip + .12, type: 'longslurp' },
  { t: T.sweet + .05, type: 'shiver' },
  { t: 21.8, type: 'shuffle' }, { t: 22.8, type: 'shuffle' }, { t: 23.3, type: 'slurp' }, { t: 23.8, type: 'shuffle' },
  ...ticks(25.0, 25.95, .25, 'tick'), { t: T.stop, type: 'stamp' },
  { t: T.cardUp, type: 'paper' }, { t: T.flip0, type: 'paper' }, { t: T.flip1, type: 'thud' },
  { t: T.lower0, type: 'scrape' }, { t: T.sting, type: 'sting' },
  { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurpEnd, type: 'slurp' }, { t: T.slurpEnd + .03, type: 'slurpR' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
