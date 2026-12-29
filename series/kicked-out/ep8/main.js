// Kicked Out — Ep. 8 "Day 8" (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// The corner men wrestle: Tank's pinky vs Dez's hands and feet; the grandmas' slurp duel; the pinky lift; "He's tougher than he looks."; a tie; the relay tiebreaker with swapped teams.
// Championship day in the church-hall gym. Nana arrives in a matching lawn chair with her own sunglasses. Dez fans Grandma with a paper plate,
// Tank "hides" behind the snack table. The grandmas lock hands: nothing moves, the clock spins, the referee falls asleep, Dez's fanning slows.
// They swap drinks: "Too sweet." A tie, a handshake, a rematch. Cliffhanger: the referee wakes up — in a tie, the corner men wrestle.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset } from './toon.js';
import { dez, tank, grandma, nana, referee, paperPlate, snackTable, foldingChair, wtable, clock, drink, C } from './cast.js';
import { DUR, q, VO, CAPS, CAPEND, shotAt, T, SHOTS } from './story.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = (await J('voices/dur.json')) || {}, LIPS = (await J('voices/lips.json')) || {};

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
const sweatDrop = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: C.sweat, lw: 5 });
const twinkleStar = (x, y, r, col) => shape([[x, y - r], [x + r * .27, y - r * .27], [x + r, y], [x + r * .27, y + r * .27], [x, y + r], [x - r * .27, y + r * .27], [x - r, y], [x - r * .27, y - r * .27]], { fill: col, lw: 4 });
const loc = (x0, y0, s, face, wx, wy) => [(wx - x0) / (s * face), (wy - y0) / s];

const PAL = { wall: '#e3d3a6', wallL: '#cdbb8c', pad: '#3f63b8', padS: '#33549e', floor: '#c08850', floorL: '#a87140', red: '#ff3b3b', gold: '#ffc23d', sky: '#9fd8ff', wood: '#8f5a2c' };

// —— the set: church-hall gym ——
const GX = 300, NX = 780, FL = 1440, TBL = [540, 1215], CL = [540, 1180], RX = 540, RY = 1330, DX = 140, TKX = 1070, TKY = 1380, CLK = [200, 800];
function clockH(t) { return 10 + t / 600; }
function hall(t, { banner = 1, chairs = 1, clk = 1, flut = 0 } = {}) {
  screenRect(PAL.wall);
  shape(rect(-900, -1200, 3000, 2200), { fill: PAL.wall, lw: 0, line: null, shade: () => { for (let i = 0; i < 26; i++) fillOnly(rect(-900, -1100 + i * 80, 3000, 8), PAL.wallL, { boil: .2 }); } });
  // high gym windows (daylight)
  for (const x0 of [110, 830]) {
    shape(rect(x0, 290, 260, 170), { fill: PAL.sky, lw: 8, shade: () => { fillOnly(ell(x0 + 70, 350, 50, 18, 16), '#fbf7ea', { boil: .3 }); } });
    stroke([[x0 + 130, 290], [x0 + 130, 460]], 6); stroke([[x0, 375], [x0 + 260, 375]], 6);
  }
  // a small wooden cross between the windows
  shape(rr(588, 360, 24, 120, 6), { fill: PAL.wood, lw: 5 }); shape(rr(560, 392, 80, 22, 6), { fill: PAL.wood, lw: 5 });
  if (banner) {
    push(); translate(600, 556); rotate(flut * .05 * Math.sin(q(t) * 40)); scale(1, 1 + flut * .08 * Math.sin(q(t) * 33)); translate(-600, -556);
    stroke([[60, 556], [1140, 556]], 4);
    shape([[130, 566], [1070, 566], [1040, 636], [1070, 706], [130, 706], [160, 636]], { fill: '#e8453c', lw: 8, shade: () => fillOnly(rect(120, 680, 960, 30), '#c23128', { boil: .2 }) });
    text('SENIOR ARM WRESTLING', 600, 600, { font: '400 36px "Bungee"', fill: '#fbf7ea' });
    text('CHAMPIONSHIP', 600, 660, { font: '400 62px "Bungee"', fill: '#ffe08a' });
    pop();
  }
  if (clk) clock(CLK[0], CLK[1], .8, clockH(t));
  // blue gym wall pads
  shape(rect(-900, 960, 3000, 220), { fill: PAL.pad, lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900 + i * 200, 960, 10, 220), PAL.padS, { boil: .2 }); } });
  // wood floor + court lines
  shape(rect(-900, 1180, 3000, 1400), { fill: PAL.floor, lw: 8, shade: () => { for (let i = 0; i < 12; i++) fillOnly(rect(-900, 1220 + i * 70, 3000, 6), PAL.floorL, { boil: .2 }); fillOnly(rect(-900, 1300, 3000, 12), '#fbf7ea', { boil: .2, alpha: .8 }); } });
  stroke(arc(540, 1520, 420, 90, Math.PI, TAU, 30), 12, { line: '#e8453c', boil: .3 });
  if (chairs) for (const x of [-60, 70, 1180, 1310]) foldingChair(x, 1200, .85);
}
function hookBar(t) {   // the TikTok hook, screen space
  g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); rotate(-.02);
  shape(rr(-470, -88, 940, 176, 26), { fill: '#fbf7ea', lw: 8 });
  text('WHEN YOUR COUSIN', 0, -34, { font: '800 64px "Baloo 2"', fill: INK });
  text('WRESTLES WITH ONE PINKY', 0, 40, { font: '800 62px "Baloo 2"', fill: PAL.red });
  pop();
}
function speedLines(t, x0, y0, n, len, ang = 0) { for (let i = 0; i < n; i++) { const y = y0 + (hash(i + Math.floor(t * 12)) - .5) * 260, x = x0 + hash(i * 3.3) * 80; stroke([[x, y], [x + Math.cos(ang) * len, y + Math.sin(ang) * len]], 5); } }
function rays(x, y, r0, r1, k, t) {
  if (k <= 0) return;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + q(t) * .6; fillOnly([[x + Math.cos(a - .07) * r0, y + Math.sin(a - .07) * r0], [x + Math.cos(a - .12) * r1, y + Math.sin(a - .12) * r1], [x + Math.cos(a + .12) * r1, y + Math.sin(a + .12) * r1], [x + Math.cos(a + .07) * r0, y + Math.sin(a + .07) * r0]], '#fff2a8', { alpha: .45 * k, boil: 0 }); }
}
function burst(t, t0, x, y, r, word, d = .5) { if (t < t0 || t > t0 + d) return; const k = pop_(t, t0, .12); push(); translate(x, y); rotate(hash(t0) - .5); scale(k); starburst(0, 0, r, 9, '#ffe08a'); if (word) text(word, 0, 4, { font: `400 ${Math.round(r * .42)}px "Bungee"`, fill: PAL.red }); pop(); }
function zzz(x, y, t, s = 1) { for (let i = 0; i < 3; i++) { const u = (q(t) * .5 + i / 3) % 1; text('z', x + u * 60 * s + i * 6, y - u * 120 * s, { font: `400 ${Math.round((30 + 26 * u) * s)}px "Bungee"`, fill: `rgba(251,247,234,${1 - u})`, outlineW: 8, outlineCol: `rgba(27,20,34,${1 - u})` }); } }
function slurpWord(x, y, k, s = 1, nu = 0) { if (k <= 0 || k >= 1) return; const word = 'SL' + 'U'.repeat(nu || 1 + Math.floor(k * 3)) + 'RP'; push(); translate(x, y); rotate(-.06); scale(s); text(word, 0, 0, { font: '400 58px "Bungee"', fill: '#ffe08a', outlineW: 12, outlineCol: INK }); pop(); }

// —— Dez's paper-plate fan: 3 Hz, slowing to 0.45 Hz during the standstill (the escalation) ——
function fanRate(t) { if (t < T.fan0) return 0; if (t < 15.6) return 3; return lerp(3, .45, ss(seg(t, 15.6, 18.6))); }
function fanPhase(t) { let p = 0; for (let x = T.fan0; x < t; x += 1 / 48) p += fanRate(x) / 48; return p; }
function dezFan(t, P = {}, fanning = true) {
  const ph = fanning ? fanPhase(t) : 0, w = Math.sin(ph * TAU);
  const h = fanning ? [lerp(112, 132, w * .5 + .5), lerp(-340, -230, w * .5 + .5)] : [80, -160];
  dez({ x: DX, y: FL, s: 1.05, face: 1, lid: .45, look: [.8, -.3], brow: .2, mouth: { o: 0, w: .6, sm: -.1 }, armR: { h, bend: 20 }, armL: { h: [-80, -160], bend: -10 }, ...P });
  const [wx, wy] = [DX + h[0] * 1.05, FL + h[1] * 1.05];
  if (fanning) paperPlate(wx + 30, wy - 30, .75, -.4 + w * .5, .55 + .35 * w);
  else paperPlate(wx + 10, wy - 10, .75, .2, .1);
  if (fanning && fanRate(t) > 1.5) for (let i = 0; i < 3; i++) stroke([[wx + 80, wy - 70 + i * 40], [wx + 140, wy - 80 + i * 40]], 4, { line: '#fbf7ea', boil: .8 });
  return w;
}
// —— the two grandmas at the table. o = { lock 0..1 (hands meet), gGlass/nGlass drink positions (world), drinks, sips, pucker } ——
function grandmas(t, o = {}) {
  const k = o.lock ?? 1, tr = o.tremble ?? 1;
  const cl = [CL[0] + (hash(Math.floor(t * 12)) - .5) * 4 * tr, CL[1] + (o.pump || 0)];
  const gw = [lerp(GX + 70, cl[0] - 8, k), lerp(1130, cl[1], k)], nw = [lerp(NX - 70, cl[0] + 8, k), lerp(1130, cl[1], k)];
  const gl = o.gGlass ? loc(GX, FL, 1.05, -1, ...o.gGlass) : null, nl = o.nGlass ? loc(NX, FL, 1.05, 1, ...o.nGlass) : null;
  grandma({ x: GX, y: FL, s: 1.05, face: -1, sip: o.gSip || 0, head: o.gHead || 0, wrestle: loc(GX, FL, 1.05, -1, ...gw), wrestleBend: 30, glass: gl, drink: o.gDrink || 'lemon', pucker: o.pucker || 0 });
  nana({ x: NX, y: FL, s: 1.05, face: 1, sip: o.nSip || 0, head: o.nHead || 0, wrestle: loc(NX, FL, 1.05, 1, ...nw), wrestleBend: 30, glass: nl, drink: o.nDrink || 'tea', shades: o.shades ?? 1, look: [-.6, 0], pucker: o.pucker || 0 });
  if (k >= 1) { shape(ell(cl[0], cl[1] - 6, 34, 30, 16), { fill: C.gSkin, lw: 6 }); for (let i = 0; i < 3; i++) stroke([[cl[0] - 16 + i * 14, cl[1] - 30], [cl[0] - 14 + i * 14, cl[1] - 16]], 3); }   // the clasp
}
function tankStand(t, P = {}) { tank({ x: TKX, y: TKY, s: .42, face: -1, sling: 1, lid: .4, look: [-.8, .1], brow: .4, mouth: { o: 0, w: .6, sm: -.2 }, armR: { h: [200, -760], bend: -40 }, ...P }); }
// Tank "hiding": a crouch behind the snack table, a paper plate held over his tiny face (peek 0 = covering, 1 = lowered to peek over it)
function tankHide(t, peek = 0, P = {}) {
  const hy = lerp(-1215, -1105, peek), sq = P.sq ?? .94;
  tank({ x: TKX, y: TKY + 20, s: .42, sq, face: -1, sling: 1, lid: .3, look: [-.9, 0], brow: .9, mouth: { o: 0, w: .5, sm: -.3 }, armR: { h: [200, -760], bend: -40 }, armL: { h: [-30, hy], bend: 60 }, ...P });
  paperPlate(TKX + 30 * .42, TKY + 20 + hy * .42 * sq, .52, 0, 0);
}
function snacks() { snackTable(TKX + 20, 1240, .85, 165); }
function ref(t, P = {}) { referee({ x: RX, y: RY, s: 1, face: 1, sleep: 0, look: [0, .3], ...P }); }

// —— Ep. 8 staging: Dez (left) vs Tank (right) at the table; the grandmas coach from the corners ——
const CLASP = [540, 1150], TANK = [790, 1440, .45], GC = [40, .92], NC = [1080, .92];
const tankLocal = (x0, y0, s, face, wx, wy) => [(wx - x0) / (s * face), (wy - y0) / s];
const tankWorld = (h) => [TANK[0] - h[0] * TANK[2], TANK[1] + h[1] * TANK[2]];
function tankAt(t, extra = {}) {
  const h = extra.h || tankLocal(TANK[0], TANK[1], TANK[2], -1, ...(extra.clasp || CLASP));
  tank({ x: TANK[0], y: TANK[1], s: TANK[2], face: -1, sling: 1, lid: .55, look: [-.6, .5], brow: .2, mouth: { o: 0, w: .6, sm: .3 }, armR: { h, bend: -50 }, armL: { h: [-60, -760], bend: 60 }, pinky: 1, ...extra });
}
// the pinky tip in world space for a hand at local h
const pinkyTip = (h) => tankWorld([h[0] - 40, h[1] - 130]);
// Dez clinging: hands on the pinky/clasp, feet hooked up on it too (feet 0..1)
function dezCling(t, { feet = 0, x = 285, rot = 0, jit = 0, at = CLASP, ...extra } = {}) {
  const s = 1.05, y = 1440 - feet * 150;
  const hl = [(at[0] - x) / s, (at[1] - y) / s];
  push(); translate(at[0], at[1]); rotate(rot); translate(-at[0], -at[1]);
  const ft = feet ? [[hl[0] - 50, hl[1] + 30], [hl[0] - 36, hl[1] + 46]] : null;
  dez({ x: x + jit, y, s, face: 1, lid: 0, look: [.9, -.3], brow: 1.4, mouth: { o: .45, w: .9, sm: -.8 }, sweat: q(t) * 3, sq: .97 + .03 * Math.sin(q(t) * 30),
    armR: { h: [hl[0], hl[1] - 4], bend: -20 }, armL: { h: [hl[0] - 6, hl[1] + 10], bend: 20 },
    legL: ft ? [ft[0][0] + 26, ft[0][1] + 14] : [0, 0], legR: ft ? [ft[1][0] - 26, ft[1][1] + 14] : [0, 0], ...extra });
  pop();
}
// Dez dangling from a point (hands up on it, legs curled)
function dezHang(t, P, extra = {}) {
  const s = 1.05, x = P[0] - 4 * s, y = P[1] + 430 * s, sw = Math.sin(q(t) * 3) * .06;
  push(); translate(P[0], P[1]); rotate(sw); translate(-P[0], -P[1]);
  dez({ x, y, s, face: 1, lid: 0, look: [.3, -.9], brow: 1.3, mouth: { o: .35, w: .6, sm: -.5 }, armR: { h: [14, -425], bend: -10 }, armL: { h: [-6, -415], bend: 10 }, legL: [24, -40], legR: [-10, -54], ...extra });
  pop();
}
function corners(t, o = {}) {
  grandma({ x: GC[0], y: FL, s: GC[1], face: -1, sip: o.gSip || 0, head: o.gHead || 0, drink: 'lemon', ...(o.g || {}) });
  nana({ x: NC[0], y: FL, s: NC[1], face: 1, sip: o.nSip || 0, head: o.nHead || 0, drink: 'tea', shades: 1, look: [-.6, 0], ...(o.n || {}) });
}
function wide(t, z = .9, o = {}) {
  cam(560, 1060, z, 0, o.shake || 0, t);
  hall(t, { flut: o.flut || 0, chairs: 0 });
  ref(t, o.ref || {});
  wtable(TBL[0], TBL[1], 1);
}
function openShot(t) {
  wide(t, .9);
  corners(t);
  tankAt(t, { pinky: 0 });
  dez({ x: 285, y: FL, s: 1.05, face: 1, lid: .1, look: [.9, -.2], brow: 1.2, mouth: { o: .2, w: .5, sm: -.6 }, armR: { h: [110, -200], bend: 20 }, armL: { h: [-90, -200], bend: -20 } });
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(560, 1060, .9);
  if (by > -150) { shape(rect(-900, -1200, 3000, by + 1200), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900, by - 120 - i * 130, 3000, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(560, by - 1000); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 130px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 8', 0, 90, { font: '400 110px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  hookBar(t);
}
function refcuShot(t) {
  cam(RX, 900, 2.0, 0, shakeAt(t, T.tweet, 8, .25), t);
  hall(t, { chairs: 0 });
  const w = t > T.tweet && t < T.tweet + .5;
  ref(t, { look: [0, -.1], book: 0, mouth: w ? { o: .5, w: .4, sm: 0 } : { o: 0, w: .7, sm: .1 } });
  burst(t, T.tweet, RX - 150, 800, 70, 'TWEET', .45);
}
function pinkyShot(t) {
  cam(720, 960, 1.9, 0, 0, t);
  hall(t, { chairs: 0 });
  const k = back(seg(t, T.pinkyUp - .1, T.pinkyUp + .2), 1.6);
  tankAt(t, { pinky: t > T.pinkyUp - .1 ? 1 : 0, pinkyBend: (1 - Math.min(1, k)) * 40, lid: .5, look: [-.9, .2], brow: -.2, mouth: { o: 0, w: .6, sm: .5 } });
  wtable(TBL[0], TBL[1], 1);
  const [px, py] = pinkyTip(tankLocal(TANK[0], TANK[1], TANK[2], -1, ...CLASP));
  if (t > T.pinkyUp) for (let i = 0; i < 3; i++) { const a = q(t) * 2 + i * TAU / 3; push(); translate(px + Math.cos(a) * 50, py + Math.sin(a) * 30); twinkleStar(0, 0, 14, PAL.gold); pop(); }
  burst(t, T.pinkyWord, px - 120, py - 80, 60, 'PINKY', .5);
}
function gripShot(t) {
  wide(t, 1.15, { shake: t > T.slap ? 2 : 0 });
  tankAt(t);
  dezCling(t, { jit: (hash(Math.floor(t * 24)) - .5) * 8 });
  burst(t, T.slap, CLASP[0], CLASP[1], 50, '', .25);
}
function feetShot(t) {
  wide(t, 1.15, { shake: shakeAt(t, T.feet, 8, .25) });
  tankAt(t, { lid: .65, look: [-.6, .7], brow: .6, mouth: { o: .08, w: .5, sm: .2 } });
  const k = ss(seg(t, 7.3, T.feet + .15));
  dezCling(t, { feet: k, x: lerp(285, 315, k), rot: -.95 * k, jit: (hash(Math.floor(t * 24)) - .5) * 8 });
}
// slurp duel: the glasses, the words, and the world shaking more each time
function slurp1Shot(t) {
  cam(GC[0] + 120, 960, 2.0, 0, 0, t);
  hall(t, { chairs: 0, flut: .2 });
  const s = sipAt(t, T.sip1, .8);
  grandma({ x: GC[0], y: FL, s: GC[1], face: -1, sip: s, drink: 'lemon' });
  slurpWord(GC[0] + 190, 820, seg(t, T.sip1, T.sip1 + 1.0), .8, 1);
}
function slurp2Shot(t) {
  cam(NC[0] - 140, 960, 2.0, 0, t > T.sip2 && t < T.sip2 + 1 ? 4 : 0, t);
  hall(t, { chairs: 0, flut: .5 });
  const s = sipAt(t, T.sip2, .9);
  nana({ x: NC[0], y: FL, s: NC[1], face: 1, sip: s, drink: 'tea', shades: 1, look: [-.6, 0] });
  slurpWord(NC[0] - 260, 800, seg(t, T.sip2, T.sip2 + 1.1), 1.2, 3);
}
function slurp3Shot(t) {
  const on = t > T.sip3;
  wide(t, .9, { flut: on ? 1 : .4, shake: on ? 6 : 0, ref: { comb: on ? .5 + .5 * Math.sin(q(t) * 30) : 0, look: [0, -.2], mouth: { o: on ? .3 : 0, w: .5, sm: -.3 } } });
  const s = sipAt(t, T.sip3, 1.2);
  corners(t, { gSip: s, nSip: s });
  tankAt(t, { lid: .3, look: [-.4, -.4], brow: .9, mouth: { o: .15, w: .5, sm: -.1 } });
  dezCling(t, { feet: 1, x: 315, rot: -.95 });
  const k = seg(t, T.sip3, T.sip3 + 1.1);
  if (k > 0 && k < 1) { push(); translate(560, 820); rotate(-.05 + Math.sin(q(t) * 25) * .02); scale(1.5 + k * .4); text('SLUUUUUURP', 0, 0, { font: '400 58px "Bungee"', fill: '#ffe08a', outlineW: 12, outlineCol: INK }); pop(); }
}
function gurgleShot(t) {
  cam(540, 1000, 2.4, 0, shakeAt(t, T.gurgle, 6, .3), t);
  hall(t, { chairs: 0 });
  wtable(TBL[0], TBL[1], 1);
  // the two empty drinks side by side, straws at the bottom
  push(); translate(450, 1160); scale(1.6); drink(0, 0, 'lemon', 1); pop();
  push(); translate(630, 1160); scale(1.6); drink(0, 0, 'tea', 1); pop();
  if (t > T.gurgle) for (let i = 0; i < 8; i++) { const u = ((t - T.gurgle) * 1.6 + i / 8) % 1; dot(470 + (i % 2 ? 150 : 0) + Math.sin(i * 3 + u * 6) * 12, 1080 - u * 140, 8 * (1 - u) + 2, '#fbf7ea'); }
  burst(t, T.gurgle, 540, 900, 90, 'GURGLE', .45);
}
function silenceShot(t) {
  wide(t, .9);
  corners(t);
  tankAt(t, { lid: .5, look: [-.7, .6], brow: .2, mouth: { o: 0, w: .5, sm: .2 } });
  dezCling(t, { feet: 1, x: 315, rot: -.95 });
}
function liftH(t) {
  const h0 = tankLocal(TANK[0], TANK[1], TANK[2], -1, ...CLASP), h1 = tankLocal(TANK[0], TANK[1], TANK[2], -1, 560, 820);
  const u = eio(seg(t, T.lift0, T.lift1));
  return [lerp(h0[0], h1[0], u), lerp(h0[1], h1[1], u)];
}
function liftShot(t) {
  wide(t, .9, { shake: shakeAt(t, T.lift1, 6, .25) });
  corners(t);
  const h = liftH(t), u = seg(t, T.lift0, T.lift1);
  tankAt(t, { h, lid: .45, look: [-.7, -.3], brow: .1, mouth: { o: 0, w: .6, sm: .5 } });
  if (u <= 0) dezCling(t, { feet: 1, x: 315, rot: -.95 });
  else dezHang(t, pinkyTip(h), { pj: t > T.lift1 ? (hash(Math.floor(t * 12)) - .5) * 4 : 0 });
  burst(t, T.wordPinky, 300, 760, 60, 'PINKY', .45);
}
function gcuShot(t) {
  cam(GC[0] + 120, 960, 2.2);
  hall(t, { chairs: 0 });
  grandma({ x: GC[0], y: FL, s: GC[1], face: -1, sip: sipAt(t, T.gsip, .3), drink: 'lemon', head: 0 });
}
function ncuShot(t) {
  cam(NC[0] - 140, 960, 2.2);
  hall(t, { chairs: 0 });
  nana({ x: NC[0], y: FL, s: NC[1], face: 1, drink: 'tea', shades: 1, look: [-.9, -.4] });
  const b = t > 18.25 && t < 18.4; if (b) { push(); translate(NC[0] - 120, 830); twinkleStar(0, 0, 30, '#fffbe6'); pop(); }
}
function downShot(t) {
  wide(t, 1.0);
  corners(t);
  const hTop = tankLocal(TANK[0], TANK[1], TANK[2], -1, 560, 820), hDown = tankLocal(TANK[0], TANK[1], TANK[2], -1, 470, 1240);
  const d = eio(seg(t, T.set0, T.set1));
  const h = [lerp(hTop[0], hDown[0], d), lerp(hTop[1], hDown[1], d)];
  if (t < T.set1) {
    tankAt(t, { h, lid: .45, look: [-.8, .3], brow: -.2, mouth: { o: 0, w: .6, sm: .6 } });
    dezHang(t, pinkyTip(h));
  } else {   // Dez on his feet; Tank raises Dez's arm with his pinky hooked under Dez's wrist
    const r = eo(seg(t, T.raise, T.raise + .35)), dx = 430;
    const wrist = [dx + 40 * 1.05, FL - lerp(250, 460, r) * 1.05];
    tankAt(t, { h: tankLocal(TANK[0], TANK[1], TANK[2], -1, wrist[0] + 70, wrist[1] + 10), lid: .3, look: [-.9, .2], brow: -.4, mouth: { o: 0, w: .6, sm: .8 }, pinky: 0 });
    dez({ x: dx, y: FL, s: 1.05, face: 1, lid: .1 + .4 * r, look: [.4, -.6], brow: .6 - r, mouth: { o: .1, w: .6, sm: r * .6 }, armR: { h: [40, -lerp(250, 460, r)], bend: -10 }, armL: { h: [-90, -170], bend: -20 } });
    if (r > .5) for (let i = 0; i < 3; i++) { const a = q(t) * 2 + i * TAU / 3; push(); translate(wrist[0] + Math.cos(a) * 70, wrist[1] - 40 + Math.sin(a) * 30); twinkleStar(0, 0, 16, PAL.gold); pop(); }
  }
}
function tankcuShot(t) {
  cam(TANK[0] - 20, 880, 2.1);
  hall(t, { chairs: 0 });
  const b = t > 21.6 && t < 21.72;
  tankAt(t, { h: [-150, -900], pinky: 0, lid: b ? 1 : .2, look: [-.9, .1], brow: -.5, mouth: { o: t > T.smile && t < 22.1 ? .12 + .1 * Math.abs(Math.sin(q(t) * 9)) : 0, w: .6, sm: .8 } });
}
function bumpShot(t) {
  wide(t, 1.15);
  const k = eo(seg(t, T.bump - .35, T.bump));
  const fist = [lerp(420, 525, k), 1070];
  tankAt(t, { h: tankLocal(TANK[0], TANK[1], TANK[2], -1, lerp(680, 575, k), 1090), lid: .2, look: [-.9, .2], brow: -.4, mouth: { o: 0, w: .6, sm: .7 }, pinkyBend: 70 });
  dez({ x: 285, y: FL, s: 1.05, face: 1, lid: .2, look: [.9, -.2], brow: -.2, mouth: { o: .1, w: .6, sm: .7 }, armR: { h: [(fist[0] - 285) / 1.05, (fist[1] - FL) / 1.05], bend: -20 }, armL: { h: [-90, -170], bend: -20 } });
  burst(t, T.bump, 550, 1060, 70, 'BUMP', .45);
}
function yesShot(t) {
  wide(t, .9, { ref: { look: [-.4, 0] } });
  const s = sipAt(t, T.yes, .8);
  corners(t, { gSip: s, nSip: s, gHead: t > T.nod && t < T.nod + .4 ? Math.sin((t - T.nod) * 16) * .06 : 0, nHead: t > T.nod && t < T.nod + .4 ? Math.sin((t - T.nod) * 16) * .06 : 0 });
  tankAt(t, { h: [-150, -900], pinky: 0, lid: .2, look: [.6, .2], brow: -.3, mouth: { o: 0, w: .6, sm: .6 } });
  dez({ x: 285, y: FL, s: 1.05, face: 1, lid: .2, look: [-.8, .1], brow: .3, mouth: { o: 0, w: .6, sm: .5 }, armR: { h: [90, -170], bend: 20 }, armL: { h: [-90, -170], bend: -20 } });
  slurpWord(GC[0] + 190, 830, seg(t, T.yes, T.yes + .9), .8, 2); slurpWord(NC[0] - 220, 830, seg(t, T.yes, T.yes + .9), .8, 2);
}
function refbookShot(t) {
  cam(540, 900, 1.5);
  hall(t, { chairs: 0 });
  referee({ x: RX, y: RY, s: 1, face: 1, look: [0, .4], book: ss(seg(t, T.book, T.book + .25)), mouth: { o: 0, w: .7, sm: -.1 } });
  wtable(TBL[0], TBL[1], 1);
}
function relayShot(t) {
  cam(540, 900, 2.2);
  hall(t, { chairs: 0 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(27,20,34,.35)'; g.fillRect(0, 0, W, H);
  const k = back(seg(t, T.page - .05, T.page + .2), 1.4);
  reset(); push(); translate(540, 930); scale(.85 + .15 * k); rotate(-.02);
  shape(rr(-470, -380, 940, 760, 30), { fill: '#2f62c9', lw: 9 });
  shape(spline([[-440, -350], [-10, -330], [-10, 350], [-440, 340]]), { fill: '#fbf7ea', lw: 7, shade: () => fillOnly(rect(-80, -360, 80, 720), C.paperS, { boil: .3 }) });
  shape(spline([[10, -330], [440, -350], [440, 340], [10, 350]]), { fill: '#fbf7ea', lw: 7, shade: () => fillOnly(rect(10, -360, 70, 720), C.paperS, { boil: .3 }) });
  text('RULE 8', -225, -230, { font: '400 64px "Bungee"', fill: INK });
  for (let i = 0; i < 6; i++) stroke([[-390, -120 + i * 60], [-60 - (i % 3) * 40, -120 + i * 60]], 6, { line: '#c9c0aa' });
  text('TIEBREAKER:', 225, -230, { font: '800 52px "Baloo 2"', fill: INK });
  text('RELAY', 225, -120, { font: '400 80px "Bungee"', fill: PAL.red });
  text('RACE', 225, -20, { font: '400 80px "Bungee"', fill: PAL.red });
  text('TEAMS', 225, 90, { font: '400 60px "Bungee"', fill: INK });
  text('OF TWO.', 225, 170, { font: '400 60px "Bungee"', fill: INK });
  if (t > 28.6) stroke(quad([90, 200], [225, 215], [370, 195], 12), 8, { line: PAL.red });
  pop();
  for (const sx of [-1, 1]) { push(); translate(540 + sx * 470, 1000); shape(ell(0, 0, 40, 34, 16), { fill: '#d9a57c', lw: 6 }); pop(); }
}
function pickShot(t) {
  wide(t, .9, { ref: { book: 1, look: [0, 0] } });
  const gp = eo(seg(t, T.gpoint, T.gpoint + .2)), np = eo(seg(t, T.npoint, T.npoint + .2));
  const gl = (wx, wy) => [(wx - GC[0]) / (GC[1] * -1), (wy - FL) / GC[1]], nl = (wx, wy) => [(wx - NC[0]) / NC[1], (wy - FL) / NC[1]];
  corners(t, {
    g: gp > 0 ? { hold: gl(lerp(GC[0] + 60, GC[0] + 230, gp), lerp(1150, 1020, gp)), holdBend: 10 } : {},
    n: np > 0 ? { wrestle: nl(lerp(NC[0] - 60, NC[0] - 230, np), lerp(1150, 1020, np)), wrestleBend: 10 } : {},
  });
  tankAt(t, { h: [-150, -900], pinky: 0, lid: t > T.gpoint ? 0 : .2, look: [-.9, .4], brow: t > T.gpoint ? 1 : -.2, mouth: { o: t > T.gpoint ? .2 : 0, w: .5, sm: t > T.gpoint ? -.3 : .5 } });
  dez({ x: 285, y: FL, s: 1.05, face: 1, lid: t > T.npoint ? 0 : .2, look: [.9, .1], brow: t > T.npoint ? 1.3 : .3, mouth: { o: t > T.npoint ? .3 : 0, w: .5, sm: -.4 }, armR: { h: [90, -170], bend: 20 }, armL: { h: [-90, -170], bend: -20 } });
  burst(t, T.gpoint, 640, 820, 46, '!', .35);
  burst(t, T.npoint, 330, 900, 46, '!', .35);
}
function swapShot(t) {
  cam(540, 1000, 1.25, 0, shakeAt(t, T.huh, 16, .35), t);
  hall(t, { chairs: 0 });
  const s = pop_(t, T.huh, .25);
  if (s > 0) fillOnly([[-400, -400], [2000, -400], [2000, 2600], [-400, 2600]], '#ffe08a', { alpha: .18 * s, boil: 0 });
  dez({ x: 330, y: FL, s: 1.05, face: 1, lid: 0, look: [.9, -.4], brow: 1.5, mouth: { o: .3, w: .5, sm: -.5 }, sweat: t > T.huh ? q(t) * 2 : 0, armR: { h: [90, -200], bend: 20 }, armL: { h: [-90, -200], bend: -20 } });
  tank({ x: 810, y: FL, s: .45, face: -1, sling: 1, lid: 0, look: [-.9, .3], brow: 1.2, mouth: { o: .2, w: .45, sm: -.3 }, armR: { h: [200, -760], bend: -40 }, armL: { h: [-300, -760], bend: 60 } });
  if (s > 0) { push(); translate(560, 640); scale(s); rotate(-.05); text('?!', 0, 0, { font: '400 170px "Bungee"', fill: '#ffe08a', outlineW: 16, outlineCol: INK }); pop(); }
}
function endShot(t) {
  wide(t, .95, { ref: { book: 1, look: [0, 0] } });
  const s = sipAt(t, T.slurpEnd, .7);
  corners(t, { gSip: s, nSip: s });
  dez({ x: 285, y: FL, s: 1.0, face: 1, lid: .2, look: [.9, -.2], brow: 1.3, mouth: { o: .3, w: .5, sm: -.7 }, blink: blink(t, 2.5), armR: { h: [90, -200], bend: 20 }, armL: { h: [-90, -200], bend: -20 } });
  tank({ x: 790, y: FL, s: .42, face: -1, sling: 1, lid: .1, look: [-.9, .1], brow: 1.1, mouth: { o: .1, w: .45, sm: -.2 }, armR: { h: [200, -760], bend: -40 } });
  const sk = pop_(t, T.day);
  if (sk > 0) { push(); translate(560, 860); rotate(-.06); scale(.5 * (.6 + .4 * sk)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 8', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 320); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 9', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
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


const SCN = { open: openShot, refcu: refcuShot, pinky: pinkyShot, grip: gripShot, feet: feetShot, slurp1: slurp1Shot, slurp2: slurp2Shot, slurp3: slurp3Shot, gurgle: gurgleShot, silence: silenceShot,
  lift: liftShot, gcu: gcuShot, ncu: ncuShot, down: downShot, tankcu: tankcuShot, bump: bumpShot, yes: yesShot, refbook: refbookShot, relay: relayShot, pick: pickShot, swap: swapShot, end: endShot };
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
  if (s === 'open') out.push({ id: 'hook', text: 'WHEN YOUR COUSIN WRESTLES WITH ONE PINKY', x0: 70, y0: 212, x1: 1010, y1: 388 });
  if (s === 'relay' && t > T.page) out.push({ id: 'rule', text: 'RULE 8 TIEBREAKER: RELAY RACE TEAMS OF TWO.', x0: 140, y0: 600, x1: 940, y1: 1260 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 8', x0: 430, y0: 780, x1: 690, y1: 940 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 9', x0: 100, y0: 230, x1: 980, y1: 410 });
  return out;
};
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  ...SHOTS.filter(s => s[1] > 0 && s[0] !== 'x').map(s => ({ t: s[1], type: 'cut' })),
  { t: .35, type: 'whoosh' }, { t: T.tweet, type: 'whistle' },
  { t: T.pinkyUp, type: 'boing' }, { t: T.pinkyWord, type: 'twinkle' },
  { t: T.slap, type: 'clap' }, { t: T.slap + .1, type: 'strain' }, { t: T.feet, type: 'clap' }, { t: T.feet + .1, type: 'strain' },
  { t: T.sip1, type: 'slurp' }, { t: T.sip2, type: 'longslurp' }, { t: T.sip3, type: 'slurp' }, { t: T.sip3 + .02, type: 'slurpR' }, { t: T.sip3 + .1, type: 'longslurp' },
  { t: T.gurgle, type: 'drain' }, { t: T.gurgle, type: 'rattle' },
  { t: T.lift0, type: 'strain' }, { t: T.lift1, type: 'thud' }, { t: T.wordPinky, type: 'pop' },
  { t: T.gsip, type: 'slurp' }, { t: 18.25, type: 'tink' },
  { t: T.set1, type: 'thud' }, { t: T.raise, type: 'gleam' },
  { t: T.bump, type: 'clap' }, { t: T.yes, type: 'slurp' }, { t: T.yes + .02, type: 'slurpR' },
  { t: T.book, type: 'paper' }, { t: T.page, type: 'paper' },
  { t: T.gpoint, type: 'flick' }, { t: T.npoint, type: 'flick' },
  { t: T.huh, type: 'sting' }, { t: T.huh + .3, type: 'gulp' },
  { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurpEnd, type: 'slurp' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
