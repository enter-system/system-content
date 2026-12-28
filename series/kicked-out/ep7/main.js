// Kicked Out — Ep. 7 "Day 7" (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// Championship day in the church-hall gym. Nana arrives in a matching lawn chair with her own sunglasses. Dez fans Grandma with a paper plate,
// Tank "hides" behind the snack table. The grandmas lock hands: nothing moves, the clock spins, the referee falls asleep, Dez's fanning slows.
// They swap drinks: "Too sweet." A tie, a handshake, a rematch. Cliffhanger: the referee wakes up — in a tie, the corner men wrestle.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset } from './toon.js';
import { dez, tank, grandma, nana, referee, paperPlate, snackTable, foldingChair, wtable, clock, C } from './cast.js';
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
function clockH(t) { return 2 + (10 / 60) * ss(seg(t, T.spin0, T.spin1)) + Math.floor(Math.max(0, t - T.spin1) * 2) / 3600 * 20; }
function hall(t, { banner = 1, chairs = 1, clk = 1 } = {}) {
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
    stroke([[60, 556], [1140, 556]], 4);
    shape([[130, 566], [1070, 566], [1040, 636], [1070, 706], [130, 706], [160, 636]], { fill: '#e8453c', lw: 8, shade: () => fillOnly(rect(120, 680, 960, 30), '#c23128', { boil: .2 }) });
    text('SENIOR ARM WRESTLING', 600, 600, { font: '400 36px "Bungee"', fill: '#fbf7ea' });
    text('CHAMPIONSHIP', 600, 660, { font: '400 62px "Bungee"', fill: '#ffe08a' });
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
  text('WHEN BOTH GRANDMAS', 0, -34, { font: '800 64px "Baloo 2"', fill: INK });
  text('ARE UNDEFEATED', 0, 40, { font: '800 64px "Baloo 2"', fill: PAL.red });
  pop();
}
function speedLines(t, x0, y0, n, len, ang = 0) { for (let i = 0; i < n; i++) { const y = y0 + (hash(i + Math.floor(t * 12)) - .5) * 260, x = x0 + hash(i * 3.3) * 80; stroke([[x, y], [x + Math.cos(ang) * len, y + Math.sin(ang) * len]], 5); } }
function rays(x, y, r0, r1, k, t) {
  if (k <= 0) return;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + q(t) * .6; fillOnly([[x + Math.cos(a - .07) * r0, y + Math.sin(a - .07) * r0], [x + Math.cos(a - .12) * r1, y + Math.sin(a - .12) * r1], [x + Math.cos(a + .12) * r1, y + Math.sin(a + .12) * r1], [x + Math.cos(a + .07) * r0, y + Math.sin(a + .07) * r0]], '#fff2a8', { alpha: .45 * k, boil: 0 }); }
}
function burst(t, t0, x, y, r, word, d = .5) { if (t < t0 || t > t0 + d) return; const k = pop_(t, t0, .12); push(); translate(x, y); rotate(hash(t0) - .5); scale(k); starburst(0, 0, r, 9, '#ffe08a'); if (word) text(word, 0, 4, { font: `400 ${Math.round(r * .42)}px "Bungee"`, fill: PAL.red }); pop(); }
function zzz(x, y, t, s = 1) { for (let i = 0; i < 3; i++) { const u = (q(t) * .5 + i / 3) % 1; text('z', x + u * 60 * s + i * 6, y - u * 120 * s, { font: `400 ${Math.round((30 + 26 * u) * s)}px "Bungee"`, fill: `rgba(251,247,234,${1 - u})`, outlineW: 8, outlineCol: `rgba(27,20,34,${1 - u})` }); } }
function slurpWord(x, y, k, s = 1) { if (k <= 0 || k >= 1) return; const word = 'SL' + 'U'.repeat(1 + Math.floor(k * 3)) + 'RP'; push(); translate(x, y); rotate(-.06); scale(s); text(word, 0, 0, { font: '400 58px "Bungee"', fill: '#ffe08a', outlineW: 12, outlineCol: INK }); pop(); }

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
function ref(t, P = {}) {
  const nod = t > T.nod && t < T.asleep ? .25 + .25 * Math.sin((t - T.nod) * 9) : 0;
  const asleep = t >= T.asleep && t < T.jolt ? 1 : 0;
  referee({ x: RX, y: RY, s: 1, face: 1, sleep: Math.max(nod, asleep), look: [0, .3], ...P });
  if (asleep && !P.noZ) zzz(RX + 70, RY - 500, t, 1.1);
}

// —— shots ——
function openShot(t) {
  cam(600, 1040, .88);
  hall(t);
  ref(t);
  snacks(); tankStand(t);
  wtable(TBL[0], TBL[1], 1);
  dezFan(t, { look: [.9, -.1] }, false);
  grandma({ x: GX, y: FL, s: 1.05, face: -1, sip: sipAt(t, T.slurp0), head: Math.sin(q(t) * 1.3) * .02 });
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(600, 1040, .88);
  if (by > -150) { shape(rect(-900, -1200, 3000, by + 1200), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900, by - 120 - i * 130, 3000, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(600, by - 1000); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 130px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 7', 0, 90, { font: '400 110px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  hookBar(t);
}
function arriveShot(t) {
  cam(700, 1060, 1.0, 0, shakeAt(t, T.park, 12, .3), t);
  hall(t);
  ref(t);
  snacks(); tankStand(t, { look: [.9, .2], brow: 1.2, mouth: { o: .3, w: .5, sm: -.5 } });
  wtable(TBL[0], TBL[1], 1);
  grandma({ x: GX, y: FL, s: 1.05, face: -1, head: 0 });
  const u = eo(seg(t, T.scoot, T.park)), x = lerp(1500, NX, u);
  nana({ x, y: FL, s: 1.05, face: 1, shades: 0, look: [-.8, 0] });
  if (u < 1) speedLines(t, x + 150, 1250, 5, 220, 0);
  if (t > T.park && t < T.park + .6) for (let i = 0; i < 5; i++) { const k = seg(t, T.park, T.park + .6); fillOnly(ell(NX + 60 + i * 50 * (1 + k), 1430 - k * 40, 36 * (1 - k * .5), 20, 14), '#e5dcc3', { alpha: .8 * (1 - k), boil: .4 }); }
}
function shadesShot(t) {
  cam(NX, 950, 2.3, 0, 2, t);
  hall(t, { chairs: 0 });
  const k = ss(seg(t, T.shades, T.shades + .18));
  nana({ x: NX, y: FL, s: 1.05, face: 1, shades: k, look: [-.8, 0] });
  if (t > T.ting && t < T.ting + .6) { const s = pop_(t, T.ting, .15) * (1 - seg(t, T.ting + .3, T.ting + .6)); push(); translate(NX - 40, 940); scale(s); twinkleStar(0, 0, 40, '#fffbe6'); pop(); }
}
function gcuShot(t) {
  cam(GX, 950, 2.3, 0, 2, t);
  hall(t, { chairs: 0 });
  grandma({ x: GX, y: FL, s: 1.05, face: -1, sip: ss(seg(t, T.gsip, T.gsip + .3)), head: 0 });
}
function slurp2Shot(t) {
  cam(540, 1000, 1.3);
  hall(t, { chairs: 0 });
  ref(t);
  wtable(TBL[0], TBL[1], 1);
  const s = sipAt(t, T.both, .55);
  grandma({ x: GX, y: FL, s: 1.05, face: -1, sip: Math.max(s, t < T.both ? 1 - seg(t, 7.6, 7.75) : 0), head: 0 });
  nana({ x: NX, y: FL, s: 1.05, face: 1, sip: s, shades: 1 });
  const k = seg(t, T.both, T.both + .75);
  slurpWord(GX + 20, 780, k, .9); slurpWord(NX - 20, 780, k, .9);
}
function dezCU(t, look, lid = .45) {
  cam(DX + 20, 1090, 3.0, 0, 2, t);
  hall(t, { chairs: 0 });
  dez({ x: DX, y: FL, s: 1.05, face: 1, lid, look, brow: .5, mouth: { o: 0, w: .55, sm: -.3 }, armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
}
function dezcuShot(t) { const d = Math.floor((t - T.dart) / .14); dezCU(t, [t < T.dart ? 0 : (d % 2 ? -.9 : .9), 0], .2); }
function fanShot(t) {
  cam(260, 1070, 1.4);
  hall(t);
  wtable(TBL[0], TBL[1], 1);
  dezFan(t);
  grandma({ x: GX, y: FL, s: 1.05, face: -1, head: Math.sin(fanPhase(t) * TAU) * .03 });
}
function snacksShot(t) {
  cam(1060, 1070, 1.3);
  hall(t);
  nana({ x: NX, y: FL, s: 1.05, face: 1, shades: 1 });
  const h = ss(seg(t, T.hide, T.hide + .25));
  if (h < 1) tankStand(t, { look: [.2, -.3], brow: 1.3, mouth: { o: .3, w: .5, sm: -.6 } });
  else tankHide(t, 0);
  snacks();
  if (h > 0 && h < 1) speedLines(t, TKX - 60, 900, 4, 120, -Math.PI / 2);
}
function dezlookShot(t) { const b = t > T.blink && t < T.blink + .25 ? 1 : .55; dezCU(t, [.95, -.1], b); }
function lockShot(t) {
  cam(540, 1080, 1.15, 0, shakeAt(t, T.lock, 18, .35), t);
  hall(t);
  ref(t);
  wtable(TBL[0], TBL[1], 1);
  grandmas(t, { lock: eio(seg(t, 13.1, T.lock)), tremble: t > T.lock ? 1 : 0 });
  burst(t, T.lock, CL[0], CL[1] - 30, 90, 'LOCK', .45);
}
function clockShot(t) {
  cam(CLK[0], CLK[1], 3.2);
  hall(t, { chairs: 0 });
  if (t > T.spin0 && t < T.spin1) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 7; stroke([[CLK[0] + Math.cos(a) * 80, CLK[1] + Math.sin(a) * 80], [CLK[0] + Math.cos(a + .3) * 92, CLK[1] + Math.sin(a + .3) * 92]], 4); }
}
function stillShot(t) {
  cam(560, 1050, .95);
  hall(t);
  ref(t);
  snacks(); tankHide(t, .25);
  wtable(TBL[0], TBL[1], 1);
  dezFan(t, { lid: lerp(.45, .75, seg(t, 16, 17.6)) });
  grandmas(t);
}
function dezslowShot(t) {
  cam(DX + 80, 1060, 1.9, 0, 0, t);
  hall(t, { chairs: 0 });
  dezFan(t, { lid: .85, look: [.6, .4], brow: -.2, mouth: { o: .05, w: .5, sm: -.3 } });
  if (t > 18.1) zzz(DX + 70, 860, t, .8);
}
// the offer/swap: drink positions in world space
function drinkPos(t) {
  const gRest = [GX + 66, 1100], nRest = [NX - 66, 1100];
  const gOut = [CL[0] - 40, 990], nOut = [CL[0] + 40, 990];
  const go = eo(seg(t, T.offer, T.offer + .3)), no = eo(seg(t, T.offer2, T.offer2 + .3));
  let gp = [lerp(gRest[0], gOut[0], go), lerp(gRest[1], gOut[1], go)], np = [lerp(nRest[0], nOut[0], no), lerp(nRest[1], nOut[1], no)];
  const sw = eio(seg(t, T.swap, T.swap + .35)), bk = eio(seg(t, T.swap + .35, T.swap + .7));
  const swapped = t >= T.swap + .17;
  if (t >= T.swap) { gp = [lerp(gOut[0], CL[0] - 6, sw), lerp(gOut[1], 960, sw)]; np = [lerp(nOut[0], CL[0] + 6, sw), gp[1]]; }
  if (t >= T.swap + .35) { const gm = [GX + 70, FL - 300 * 1.05 - 70 * 1.05], nm = [NX - 70, FL - 300 * 1.05 - 70 * 1.05]; gp = [lerp(CL[0] - 6, gm[0], bk), lerp(960, gm[1], bk)]; np = [lerp(CL[0] + 6, nm[0], bk), lerp(960, nm[1], bk)]; }
  return { gp, np, swapped };
}
function offerShot(t) {
  cam(540, 1010, lerp(1.3, 1.4, seg(t, 18.7, 21.5)));
  hall(t, { chairs: 0 });
  ref(t);
  wtable(TBL[0], TBL[1], 1);
  const { gp, np } = drinkPos(t);
  grandmas(t, { gGlass: gp, nGlass: np });
}
function swapShot(t) {
  cam(540, 990, 1.45);
  hall(t, { chairs: 0 });
  ref(t);
  wtable(TBL[0], TBL[1], 1);
  const { gp, np, swapped } = drinkPos(t);
  const s = sipAt(t, T.sip2, 2);
  grandmas(t, { gGlass: gp, nGlass: np, gDrink: swapped ? 'tea' : 'lemon', nDrink: swapped ? 'lemon' : 'tea', gSip: s, nSip: s });
  slurpWord(GX + 10, 770, seg(t, T.sip2, T.sip2 + .7), .8); slurpWord(NX - 10, 770, seg(t, T.sip2, T.sip2 + .7), .8);
}
function sweetShot(t) {
  cam(540, 960, 1.7, 0, t > T.sweet ? 4 : 0, t);
  hall(t, { chairs: 0 });
  const pk = ss(seg(t, T.sweet - .1, T.sweet + .1));
  const { gp, np } = drinkPos(t);
  grandmas(t, { gGlass: gp, nGlass: np, gDrink: 'tea', nDrink: 'lemon', pucker: pk, gHead: pk * Math.sin(t * 60) * .03, nHead: -pk * Math.sin(t * 60) * .03 });
  if (pk > 0) for (const [x, sx] of [[GX, -1], [NX, 1]]) for (let i = 0; i < 3; i++) stroke([[x + sx * (80 + i * 18), 880 + i * 40], [x + sx * (100 + i * 18), 900 + i * 40]], 5, { boil: .9 });
}
function tankcuShot(t) {
  cam(TKX, 880, 2.1, 0, 0, t);
  hall(t, { chairs: 0 });
  const b = t > T.nod2 + .3 && t < T.nod2 + .45;
  tankHide(t, .9, { lid: b ? 1 : .2, look: [-.9, .1], brow: .3, mouth: { o: 0, w: .5, sm: .3 }, sq: .94 + (t > T.nod2 && t < T.nod2 + .5 ? Math.sin(seg(t, T.nod2, T.nod2 + .5) * TAU) * .012 : 0) });
  snacks();
}
function shakeShot(t) {
  cam(560, 1060, 1.05);
  hall(t);
  ref(t);
  snacks(); tankHide(t, .9, { mouth: { o: 0, w: .6, sm: .6 } });
  wtable(TBL[0], TBL[1], 1);
  const pm = t > T.pump ? Math.sin((t - T.pump) * TAU * 2.2) * 24 * (1 - seg(t, 27.6, 28.2)) : 0;
  rays(CL[0], CL[1] - 20, 60, 420, ss(seg(t, T.warm, T.warm + .4)), t);
  dezFan(t, { lid: .5, look: [.8, -.1], mouth: { o: 0, w: .6, sm: .5 } });
  grandmas(t, { tremble: 0, pump: pm, gDrink: 'tea', nDrink: 'lemon' });
  if (t > T.warm) for (let i = 0; i < 3; i++) { const a = q(t) * 3 + i * TAU / 3; push(); translate(CL[0] + Math.cos(a) * 90, CL[1] - 60 + Math.sin(a) * 30); twinkleStar(0, 0, 18, PAL.gold); pop(); }
}
function wakeShot(t) {
  cam(540, 900, 1.5, 0, shakeAt(t, T.jolt, 16, .3), t);
  hall(t, { chairs: 0 });
  const j = t > T.jolt ? back(seg(t, T.jolt, T.jolt + .15), 2) * (1 - seg(t, T.jolt + .3, T.jolt + .6)) : 0;
  referee({ x: RX, y: RY, s: 1, face: 1, sleep: t < T.jolt ? 1 : 0, jolt: j, look: [0, -.2], book: ss(seg(t, T.book, T.book + .25)), mouth: t > T.jolt && t < T.book ? { o: .7, w: .5, sm: 0 } : { o: 0, w: .7, sm: -.2 } });
  if (t < T.jolt) zzz(RX + 70, RY - 500, t, 1.1);
  wtable(TBL[0], TBL[1], 1);
  grandmas(t, { tremble: 0, gDrink: 'tea', nDrink: 'lemon' });
  burst(t, T.jolt, RX + 110, 700, 60, '!', .4);
  burst(t, T.tweet, RX - 120, 880, 70, 'TWEET', .4);
}
function ruleShot(t) {
  cam(540, 900, 2.2);
  hall(t, { chairs: 0 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(27,20,34,.35)'; g.fillRect(0, 0, W, H);
  const k = back(seg(t, T.page - .05, T.page + .2), 1.4);
  reset(); push(); translate(540, 930); scale(.85 + .15 * k); rotate(-.02);
  shape(rr(-470, -380, 940, 760, 30), { fill: '#2f62c9', lw: 9 });
  shape(spline([[-440, -350], [-10, -330], [-10, 350], [-440, 340]]), { fill: '#fbf7ea', lw: 7, shade: () => fillOnly(rect(-80, -360, 80, 720), C.paperS, { boil: .3 }) });
  shape(spline([[10, -330], [440, -350], [440, 340], [10, 350]]), { fill: '#fbf7ea', lw: 7, shade: () => fillOnly(rect(10, -360, 70, 720), C.paperS, { boil: .3 }) });
  text('RULE 7', -225, -230, { font: '400 64px "Bungee"', fill: INK });
  for (let i = 0; i < 6; i++) stroke([[-390, -120 + i * 60], [-60 - (i % 3) * 40, -120 + i * 60]], 6, { line: '#c9c0aa' });
  text('IN A TIE,', 225, -220, { font: '800 56px "Baloo 2"', fill: INK });
  text('THE', 225, -130, { font: '800 56px "Baloo 2"', fill: INK });
  text('CORNER', 225, -30, { font: '400 72px "Bungee"', fill: PAL.red });
  text('MEN', 225, 60, { font: '400 72px "Bungee"', fill: PAL.red });
  text('WRESTLE.', 225, 170, { font: '400 64px "Bungee"', fill: INK });
  if (t > 30.1) stroke(quad([90, 110], [225, 125], [370, 105], 12), 8, { line: PAL.red });
  pop();
  for (const sx of [-1, 1]) { push(); translate(540 + sx * 470, 1000); shape(ell(0, 0, 40, 34, 16), { fill: '#d9a57c', lw: 6 }); pop(); }   // the referee's thumbs
}
function versusShot(t) {
  cam(560, 1020, 1.25, 0, shakeAt(t, T.sting, 20, .4), t);
  hall(t, { chairs: 0 });
  const vs = pop_(t, T.vs, .25);
  if (vs > 0) {   // red split + lightning
    fillOnly([[560, -400], [2000, -400], [2000, 2600], [560, 2600]], PAL.red, { alpha: .22 * vs, boil: 0 });
    push(); translate(560, 900); scale(vs); shape([[-30, -260], [40, -60], [-10, -50], [50, 170], [-40, -20], [10, -30]], { fill: '#ffe08a', lw: 7 }); pop();
  }
  const gl = t > T.gulp && t < T.gulp + .3;
  dez({ x: 330, y: FL, s: 1.05, face: 1, lid: 0, look: [.9, -.3], brow: 1.5, mouth: { o: gl ? 0 : .25, w: .5, sm: -.6 }, sweat: t > T.vs ? q(t) * 2 : 0, pj: t > T.sting ? (hash(Math.floor(t * 12)) - .5) * 5 : 0, armR: { h: [90, -200], bend: 20 }, armL: { h: [-90, -200], bend: -20 } });
  tank({ x: 810, y: FL, s: .45, face: -1, sling: 1, lid: .1, look: [-.9, .3], brow: 1.3, mouth: { o: .2, w: .45, sm: -.6 }, armR: { h: [200, -760], bend: -40 }, armL: { h: [-300, -760], bend: 60 } });
  if (t > T.vs) for (let i = 0; i < 2; i++) sweatDrop(790 + i * 50, 820 + ((q(t) * 1.5 + i * .4) % 1) * 30, .8);
  burst(t, T.gulp, 410, 1010, 50, 'GULP', .4);
  burst(t, T.crackP, 925, 860, 44, 'GULP', .4);
  if (vs > 0) { push(); translate(560, 640); scale(vs); rotate(-.05); text('VS', 0, 0, { font: '400 150px "Bungee"', fill: '#ffe08a', outlineW: 16, outlineCol: INK }); pop(); }
}
function endShot(t) {
  cam(600, 1060, 1.0);
  hall(t);
  referee({ x: RX, y: RY, s: 1, face: 1, look: [0, 0], book: 1 });
  wtable(TBL[0], TBL[1], 1);
  const s = sipAt(t, T.slurp3, .7);
  grandma({ x: GX, y: FL, s: 1.05, face: -1, sip: s, drink: 'tea', head: Math.sin(q(t) * 1.3) * .02 });
  nana({ x: NX, y: FL, s: 1.05, face: 1, sip: s, drink: 'lemon', shades: 1 });
  dez({ x: 110, y: FL, s: 1.0, face: 1, lid: .2, look: [.9, -.2], brow: 1.3, mouth: { o: .3, w: .5, sm: -.7 }, blink: blink(t, 2.5), armR: { h: [90, -200], bend: 20 }, armL: { h: [-90, -200], bend: -20 } });
  snacks();
  tank({ x: 980, y: FL, s: .4, face: -1, sling: 1, lid: .1, look: [-.9, .1], brow: 1.3, mouth: { o: .2, w: .45, sm: -.6 }, armR: { h: [200, -760], bend: -40 } });
  const sk = pop_(t, T.day);
  if (sk > 0) { push(); translate(880, 830); rotate(-.06); scale(.5 * (.6 + .4 * sk)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 7', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 320); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 8', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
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

const SCN = { open: openShot, arrive: arriveShot, shades: shadesShot, gcu: gcuShot, slurp2: slurp2Shot, dezcu: dezcuShot, fan: fanShot, snacks: snacksShot, dezlook: dezlookShot,
  lock: lockShot, clock: clockShot, still: stillShot, dezslow: dezslowShot, offer: offerShot, swap: swapShot, sweet: sweetShot, tankcu: tankcuShot, shake: shakeShot,
  wake: wakeShot, rule: ruleShot, versus: versusShot, end: endShot };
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
  if (s === 'open') out.push({ id: 'hook', text: 'WHEN BOTH GRANDMAS ARE UNDEFEATED', x0: 70, y0: 212, x1: 1010, y1: 388 });
  if (s === 'rule' && t > T.page) out.push({ id: 'rule', text: 'RULE 7 IN A TIE, THE CORNER MEN WRESTLE.', x0: 140, y0: 600, x1: 940, y1: 1260 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 7', x0: 750, y0: 640, x1: 1010, y1: 800 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 8', x0: 100, y0: 230, x1: 980, y1: 410 });
  return out;
};
// sound events for the mixer (music is written last, in mix.py, from these same times)
const ticks = []; for (let x = 15.6; x < 18.7; x += .5) ticks.push({ t: +x.toFixed(2), type: 'tick' });
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  ...SHOTS.filter(s => s[1] > 0 && s[0] !== 'x').map(s => ({ t: s[1], type: 'cut' })),
  { t: .35, type: 'whoosh' }, { t: T.slurp0, type: 'slurp' },
  { t: T.scoot, type: 'scrape' }, { t: T.park, type: 'thud' },
  { t: T.shades, type: 'flick' }, { t: T.ting, type: 'tink' },
  { t: T.gsip, type: 'slurp' }, { t: T.both, type: 'slurp' }, { t: T.both + .02, type: 'slurpR' },
  { t: T.dart, type: 'twitch' },
  { t: T.hide, type: 'whoosh' }, { t: T.hide + .2, type: 'paper' }, { t: T.blink, type: 'blink' },
  { t: T.lock, type: 'clap' }, { t: T.lock, type: 'thud' },
  { t: T.spin0, type: 'spin' },
  ...ticks,
  { t: T.nod, type: 'breath' }, { t: T.asleep, type: 'snore' }, { t: T.asleep + 1.3, type: 'snore' },
  { t: T.offer, type: 'whoosh' }, { t: T.offer2, type: 'whoosh' },
  { t: T.swap, type: 'whoosh' }, { t: T.swap + .17, type: 'tink' }, { t: T.sip2, type: 'slurp' }, { t: T.sip2 + .02, type: 'slurpR' },
  { t: T.sweet - .05, type: 'shiver' },
  { t: T.nod2, type: 'boing' },
  { t: T.clasp, type: 'clap' }, { t: T.warm, type: 'gleam' },
  { t: T.jolt, type: 'snort' }, { t: T.tweet, type: 'whistle' }, { t: T.book, type: 'paper' },
  { t: T.page, type: 'paper' },
  { t: T.vs, type: 'rise' }, { t: T.sting, type: 'sting' }, { t: T.gulp, type: 'gulp' }, { t: T.crackP, type: 'gulp' },
  { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurp3, type: 'slurp' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
