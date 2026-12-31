// Kicked Out — Ep. 10 "Day 10" (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// Back in Grandma's garage: the chalk line from Ep. 3, the WINNER KEEPS THE GARAGE sign, the referee with his stopwatch.
// Final tiebreaker: whoever cleans fastest keeps it. Grandma (with Tank) and Nana (with Dez) "supervise" from their lawn chairs.
// Dez sweeps a small pile; Tank lifts the whole workbench; Tank carries the lawnmower out with one pinky; Dez stacks the paint cans.
// They finish at the exact same second and even sweep away the chalk line. Hard music cut: "Then it's one garage."
// Pinky fist-bump, the grandmas clink, the referee finally sits. Cliffhanger: the doorbell, a flyer, "TEAMS OF FOUR".
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset } from './toon.js';
import { dez, tank, grandma, nana, referee, paintCan, mower, tire, drink, stopwatch, C } from './cast.js';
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
const toW = (x0, y0, s, face, h) => [x0 + h[0] * s * face, y0 + h[1] * s];
const loc = (x0, y0, s, face, wx, wy) => [(wx - x0) / (s * face), (wy - y0) / s];

const PAL = { beige: '#e9d8b8', beigeS: '#d6c19a', conc: '#b9aa8f', concS: '#a39377', wood: '#b0763f', woodS: '#8f5a2c', hall: '#ffd98a', red: '#ff3b3b', gold: '#ffc23d', dust: '#cbbd9f' };
const FL = 1440, RX = 540, RY = 1300, DOOR = [70, 500, 250, 680];

// —— the garage (Ep. 2/3 set) ——
// mess 1 = the junk is everywhere, 0 = spotless.  line 1 = the chalk line from Ep. 3, 0 = swept away
function garage(t, { mess = 1, line = 1, sign = 1, doorA = 0, bench = 1 } = {}) {
  screenRect(PAL.beige);
  shape(rect(-600, -800, 2280, 1980), { fill: PAL.beige, lw: 0, line: null, shade: () => { for (let i = 0; i < 8; i++) fillOnly(rect(-600 + i * 330, -800, 14, 1980), PAL.beigeS, { boil: .2 }); } });
  // pegboard (empty tool outlines)
  shape(rect(420, 600, 560, 300), { fill: PAL.beigeS, lw: 7, shade: () => { for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) dot(460 + i * 95, 640 + j * 90, 6, '#b79f78'); } });
  for (const [x, y, w, h] of [[470, 650, 60, 180], [580, 670, 140, 50], [770, 650, 50, 200], [870, 690, 80, 80]]) shape(rr(x, y, w, h, 14), { fill: null, lw: 4, line: '#b79f78' });
  if (sign) { push(); translate(700, 470); rotate(.03); scale(.42); shape(spline([[-300, -150], [300, -160], [310, 140], [-300, 150]]), { fill: '#d6a86c', lw: 9, shade: () => fillOnly(rect(150, -170, 170, 330), '#c4935a', { boil: .3 }) }); text('WINNER KEEPS', 0, -50, { font: '400 74px "Bungee"', fill: INK }); text('THE GARAGE', 0, 60, { font: '400 82px "Bungee"', fill: PAL.red }); pop(); }
  // door into the house (left)
  const [dx, dy, dw, dh] = DOOR;
  shape(rect(dx - 18, dy - 18, dw + 36, dh + 18), { fill: PAL.woodS, lw: 7 });
  shape(rect(dx, dy, dw, dh), { fill: PAL.hall, lw: 7 });
  if (doorA < 1) { push(); translate(dx, dy); scale(lerp(1, .12, doorA), 1); shape(rect(0, 0, dw, dh), { fill: PAL.wood, lw: 7, shade: () => fillOnly(rect(dw * .6, 0, dw * .4, dh), PAL.woodS, { boil: .3 }) }); dot(dw - 34, dh * .55, 12, '#ffc23d'); pop(); }
  // floor
  shape(rect(-600, 1180, 2280, 1200), { fill: PAL.conc, lw: 8, shade: () => { if (mess > .3) for (let i = 0; i < 7; i++) fillOnly(ell(100 + hash(i * 3.1) * 900, 1260 + hash(i * 1.7) * 500, 90, 22, 20), PAL.concS, { boil: .3, alpha: mess }); } });
  if (line > 0) chalkLine(line);
  // workbench (right wall)
  if (bench) workbench(820, 1250, 1);
  // junk on both sides
  if (mess > 0) {
    push();
    for (let i = 0; i < 10; i++) { const x = hash(i * 9.1) * 1000 + 40, y = 1300 + hash(i * 4.3) * 380; fillOnly(ell(x, y, 26 * mess, 12 * mess, 10), '#8c7d62', { boil: .4 }); }
    tire(250, 1265, .1, .45 * Math.min(1, mess * 1.3));
    pop();
  }
}
function chalkLine(k, x = 540) { const y0 = 1185, y1 = 2000; push(); stroke([[x - 4, y0], [x + 3, (y0 + y1) / 2], [x - 2, y1]], 16, { line: '#fbf7ea', alpha: k }); pop(); }
function workbench(x, y, s = 1, a = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rect(-170, -40, 340, 40), { fill: PAL.wood, lw: 7, shade: () => fillOnly(rect(-170, -14, 340, 14), PAL.woodS, { boil: .2 }) });
  for (const lx of [-150, 130]) shape(rect(lx, 0, 22, 170), { fill: PAL.woodS, lw: 6 });
  shape(rect(-150, 110, 300, 14), { fill: PAL.woodS, lw: 5 });
  shape(rr(-120, -90, 90, 50, 8), { fill: '#e8453c', lw: 5 });   // toolbox
  shape(rect(40, -70, 70, 30), { fill: '#4a4558', lw: 5 });      // vise
  pop();
}
function broom(x, y, a = 0, s = 1) {   // grip at (x, y), bristles down
  push(); translate(x, y); rotate(a); scale(s);
  stroke([[0, -30], [0, 300]], 12, { line: PAL.woodS });
  shape([[-60, 300], [60, 300], [80, 400], [-80, 400]], { fill: '#e8c56a', lw: 6, shade: () => { for (let i = -3; i <= 3; i++) fillOnly(rect(i * 20 - 3, 310, 6, 90), '#c9a24a', { boil: .3 }); } });
  pop();
}
function dustCloud(x, y, k, r = 120) { if (k <= 0 || k >= 1) return; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + hash(i), d = k * r; fillOnly(ell(x + Math.cos(a) * d, y + Math.sin(a) * d * .5, 40 + k * 60, 30 + k * 40, 16), PAL.dust, { boil: .6, alpha: .8 * (1 - k) }); } }
function burst(t, t0, x, y, r, word, d = .5) { if (t < t0 || t > t0 + d) return; const k = pop_(t, t0, .12); push(); translate(x, y); rotate(hash(t0) - .5); scale(k); starburst(0, 0, r, 9, '#ffe08a'); if (word) text(word, 0, 4, { font: `400 ${Math.round(r * .42)}px "Bungee"`, fill: PAL.red }); pop(); }
function slurpWord(x, y, k, s = 1, nu = 0) { if (k <= 0 || k >= 1) return; const word = 'SL' + 'U'.repeat(nu || 1 + Math.floor(k * 3)) + 'RP'; push(); translate(x, y); rotate(-.06); scale(s); text(word, 0, 0, { font: '400 58px "Bungee"', fill: '#ffe08a', outlineW: 12, outlineCol: INK }); pop(); }
function smallWord(x, y, w, s = 1, a = -.08) { push(); translate(x, y); rotate(a); scale(s); text(w, 0, 0, { font: '400 34px "Bungee"', fill: '#fbf7ea', outlineW: 9, outlineCol: INK }); pop(); }
function speedLines(t, x0, y0, n, len, ang = 0, spread = 260) { for (let i = 0; i < n; i++) { const y = y0 + (hash(i + Math.floor(t * 12)) - .5) * spread, x = x0 + hash(i * 3.3) * 80; stroke([[x, y], [x + Math.cos(ang) * len, y + Math.sin(ang) * len]], 5); } }
function hookBar(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); rotate(-.02);
  shape(rr(-480, -88, 960, 176, 26), { fill: '#fbf7ea', lw: 8 });
  text('WHEN THE TIEBREAKER IS', 0, -34, { font: '800 62px "Baloo 2"', fill: INK });
  text("CLEANING GRANDMA'S GARAGE", 0, 40, { font: '800 58px "Baloo 2"', fill: PAL.red });
  pop();
}

// —— cast blocks (teams: Nana + Dez on the left, Grandma + Tank on the right) ——
const NX = 150, GX = 930;
function nna(P = {}) { nana({ x: NX, y: FL + 40, s: .8, face: -1, drink: 'tea', shades: 1, look: [.6, 0], ...P }); }
function gma(P = {}) { grandma({ x: GX, y: FL + 40, s: .8, face: 1, drink: 'lemon', ...P }); }
function ref(t, P = {}) { referee({ x: RX, y: RY, s: .78, face: 1, look: [0, .3], watch: 1, wsec: Math.max(0, t - T.whistle) * 1, ...P }); }
function tankStand(x, P = {}) { tank({ x, y: FL, s: .42, face: -1, sling: 1, lid: .45, look: [.8, .2], brow: -.6, mouth: { o: 0, w: .6, sm: -.2 }, armR: { h: [330, -640], bend: -40 }, ...P }); }
function dezStand(x, P = {}) { dez({ x, y: FL, s: 1.0, face: 1, lid: .2, look: [.8, -.3], brow: -.4, mouth: { o: 0, w: .6, sm: -.2 }, armR: { h: [90, -180], bend: 20 }, armL: { h: [-90, -180], bend: -20 }, ...P }); }
// Dez sweeping: both hands on the broom, the broom swings with ph
function dezSweep(x, t, ph, P = {}) {
  const sw = Math.sin(ph) * .35;
  const gr = toW(x, FL, 1, 1, [110, -230]);
  dez({ x, y: FL, s: 1.0, face: 1, lid: .1, look: [.6, .8], brow: -.8, mouth: { o: .1, w: .6, sm: -.3 }, armR: { h: [110, -230], bend: -10 }, armL: { h: [90, -160], bend: -10 }, ...P });
  broom(gr[0], gr[1], -.35 + sw, .7);
}

// —— shots ——
function wideScene(t, o = {}) {
  cam(540, 1130, 1.05, 0, o.shake || 0, t);
  garage(t, { mess: o.mess ?? 1, line: o.line ?? 1 });
  ref(t, o.ref || {});
  nna(o.n || {}); gma(o.g || {});
  dezStand(360, o.d || {}); tankStand(760, o.tk || {});
}
function openShot(t) {
  wideScene(t);
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(540, 1130, 1.05);
  if (by > -150) { shape(rect(-900, -1200, 3000, by + 1200), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900, by - 120 - i * 130, 3000, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(540, by - 1000); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 130px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 10', 0, 90, { font: '400 110px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  hookBar(t);
}
function wideShot(t) { wideScene(t, { d: { look: [.9, -.1], brow: -.9 }, tk: { look: [.9, .3], brow: -.9 } }); }
// the referee, close: stopwatch up, then the whistle
function refcuShot(t) {
  cam(540, 960, 2.0);
  garage(t, { sign: 1 });
  const w = t > T.whistle && t < T.whistle + .5;
  referee({ x: RX, y: RY, s: .78, face: 1, look: [0, .1], watch: 1, wsec: 0, wpress: t > T.whistle - .05 && t < T.whistle + .15 ? 1 : 0, mouth: w ? { o: .5, w: .4, sm: 0 } : { o: 0, w: .7, sm: .1 } });
  burst(t, T.whistle, RX + 120, 760, 60, 'GO!', .45);
}
// the grandmas supervise: they point with their drinks, then a synchronized slurp
function grandmas2(t, z, cy, o = {}) {
  cam(540, cy, z);
  garage(t, { sign: 0, bench: 0, line: t > T.wipe1 ? 0 : 1, mess: t > 17 ? 0 : 1 });
  if (o.dim) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = o.dim; g.fillStyle = INK; g.fillRect(0, 0, W, H); g.globalAlpha = 1; reset(); cam(540, cy, z); }
  grandma({ x: 380, y: FL, s: 1, face: -1, drink: 'lemon', sip: o.sip || 0, pucker: 0, lower: o.lower || 0, look: o.lookG || [-.9, 0], head: o.head || 0, glass: o.glassG });
  nana({ x: 700, y: FL, s: 1, face: 1, drink: 'tea', sip: o.sip || 0, lower: o.lower || 0, shades: 1, look: o.lookN || [-.9, 0], head: -(o.head || 0), glass: o.glassN });
}
function supShot(t) {
  const pg = eio(seg(t, T.pointG - .2, T.pointG)) * (1 - eio(seg(t, 7.7, 7.9))), pn = eio(seg(t, T.pointN - .2, T.pointN)) * (1 - eio(seg(t, 7.7, 7.9)));
  const g0 = [-70, -300], gp = [-230, -420];
  grandmas2(t, 1.5, 950, { sip: sipAt(t, T.slurp1, .5), glassG: [lerp(g0[0], gp[0], pg), lerp(g0[1], gp[1], pg)], glassN: [lerp(g0[0], gp[0], pn), lerp(g0[1], gp[1], pn)] });
  if (pg > .9 && t < 7.7) smallWord(300, 640, 'THERE.', 1.3, -.1);
  if (pn > .9 && t < 7.7) smallWord(780, 640, 'AND THERE.', 1.3, .1);
  slurpWord(300, 700, seg(t, T.slurp1, T.slurp1 + .7), .9, 2); slurpWord(800, 700, seg(t, T.slurp1 + .03, T.slurp1 + .73), .9, 2);
}
// Dez sweeps a small, proud pile
function sweepShot(t) {
  cam(420, 1180, 1.55);
  garage(t, { sign: 0 });
  const ph = (t - 8.6) * 11;
  dezSweep(330, t, ph);
  const pile = seg(t, 8.7, 9.5);
  fillOnly(ell(560, 1430, 30 + pile * 40, 12 + pile * 14, 16), '#8c7d62', { boil: .4 });
  for (const s of T.swish) if (t > s && t < s + .25) smallWord(600, 1250, 'swish', 1, .1);
}
// Tank lifts the whole workbench with one arm and sweeps under it with his foot
function benchShot(t) {
  cam(700, 1050, 1.0, 0, shakeAt(t, T.lift1, 10, .3), t);
  garage(t, { bench: 0 });
  const k = eio(seg(t, T.lift0, T.lift1));
  const h = [lerp(330, 260, k), lerp(-640, -1250, k)];
  tankStand(760, { face: 1, armR: { h, bend: -20 }, lid: .2, look: [.3, -.8], brow: .2, mouth: { o: 0, w: .5, sm: .3 } });
  const w = toW(760, FL, .42, 1, h);
  workbench(w[0], w[1] - 10, 1, Math.sin(q(t) * 3) * .03 * k);
  if (k > .95) for (let i = 0; i < 3; i++) { const a = q(t) * 2 + i * TAU / 3; push(); translate(w[0] + Math.cos(a) * 200, w[1] - 120 + Math.sin(a) * 40); twinkleStar(0, 0, 14, PAL.gold); pop(); }
  dezStand(250, { look: [.9, -.9], brow: 1.3, mouth: { o: .3, w: .5, sm: -.4 }, armR: { h: [90, -200], bend: 20 } });
  broom(toW(250, FL, 1, 1, [90, -200])[0], toW(250, FL, 1, 1, [90, -200])[1], -.2, .7);
  burst(t, T.lift1, w[0] - 150, w[1] - 220, 60, 'HUP', .4);
}
// reaction close-ups: deadpan, a slurp
function gcuShot(t) { cam(320, 960, 2.2); garage(t, { sign: 0, bench: 0 }); grandma({ x: 200, y: FL, s: .92, face: -1, drink: 'lemon', sip: sipAt(t, T.slurp2, .3) }); slurpWord(420, 760, seg(t, T.slurp2, T.slurp2 + .5), .9, 2); }
function ncuShot(t) { cam(860, 960, 2.2); garage(t, { sign: 0, bench: 0 }); nana({ x: 1000, y: FL, s: .92, face: 1, drink: 'tea', shades: 1, look: [-.9, -.2], sip: sipAt(t, T.slurp3, .3) }); if (t > 15.05 && t < 15.18) { push(); translate(880, 960); twinkleStar(0, 0, 30, '#fffbe6'); pop(); } slurpWord(700, 760, seg(t, T.slurp3, T.slurp3 + .45), .9, 2); }
// Tank carries the lawnmower out of the garage, hanging from one hand
const mowerH = [220, -1480];
function mowerShot(t) {
  const u = t - 12.0, TX = 700 - u * 120;
  cam(560, 1050, .95);
  garage(t, { bench: 0, mess: .6 });
  const k = eio(seg(t, 12.0, T.mowerUp));
  const h = [lerp(330, mowerH[0], k), lerp(-640, mowerH[1], k)];
  const bob = -Math.abs(Math.sin(u * 5)) * 8;
  push(); translate(0, bob);
  tankStand(TX, { armR: { h, bend: -20 }, pinky: 1, pinkyBend: -30, lid: .2, look: [.9, -.2], brow: .3, mouth: { o: 0, w: .45, sm: .2 } });
  const w = toW(TX, FL, .42, -1, [h[0] - 40, h[1] - 130]);
  hangMower(w, k, Math.sin(u * 5) * .05);
  pop();
  dezStand(260, { face: 1, look: [.9, -.7], brow: 1.2, mouth: { o: .35, w: .5, sm: -.4 } });
}
// the mower hangs from the pinky tip by its handle grip (k 0 = still on the floor)
function hangMower(tip, k, sway) {
  const a = .48 + sway, d = 320;
  const deck = [tip[0] + Math.sin(sway) * 0, tip[1] + d];
  const floor = [tip[0] + 60, FL - 10];
  const x = lerp(floor[0], deck[0], k), y = lerp(floor[1], deck[1], k);
  mower(x, y, lerp(0, a, k), .9);
}
// close on the pinky (the Ep. 8 callback)
function pinkyShot(t) {
  const TX = 700 - (t - 12.0) * 120;
  const w = toW(TX, FL, .42, -1, mowerH);
  cam(w[0] + 40, w[1] + 200, 2.0);
  garage(t, { bench: 0, mess: .6 });
  tankStand(TX, { armR: { h: mowerH, bend: -20 }, pinky: 1, pinkyBend: -30, lid: .1, look: [.9, -.2], brow: .3, mouth: { o: 0, w: .45, sm: .2 } });
  const tip = toW(TX, FL, .42, -1, [mowerH[0] - 40, mowerH[1] - 130]);
  hangMower(tip, 1, 0);
  if (t > T.pinkyGleam) { for (let i = 0; i < 4; i++) { const a = q(t) * 2 + i * TAU / 4; push(); translate(w[0] + Math.cos(a) * 60, w[1] - 20 + Math.sin(a) * 40); twinkleStar(0, 0, 10, PAL.gold); pop(); } }
  burst(t, T.pinkyGleam, w[0] - 110, w[1] - 90, 44, 'PINKY', .6);
}
// Dez stacks the Ep. 2 paint cans into a tower, fast; dust flies on both sides of the line
function cansShot(t) {
  cam(540, 1130, 1.05);
  garage(t, { mess: lerp(.6, .2, seg(t, 15.7, 17.0)), bench: 1 });
  ref(t); nna(); gma();
  const ph = q(t) * 30;
  dezStand(330, { look: [.6, -.8], brow: -.8, mouth: { o: .4, w: .8, sm: .3 }, armR: { h: [100 + Math.sin(ph) * 30, -330], bend: -10 }, armL: { h: [-60, -320 + Math.cos(ph) * 30], bend: 10 } });
  const n = T.cans.filter(c => t >= c).length;
  for (let i = 0; i < n; i++) paintCan(470 - (i % 2) * 6, 1440 - i * 92, (hash(i) - .5) * .08, .7, ['#3fa7a0', '#e8453c', '#ffc23d'][i % 3]);
  tankStand(760, { look: [.6, .6], brow: -.6, mouth: { o: .1, w: .6, sm: .2 }, armR: { h: [300 + Math.sin(ph) * 60, -700], bend: -40 } });
  broom(toW(760, FL, .42, -1, [300 + Math.sin(ph) * 60, -700])[0], toW(760, FL, .42, -1, [300 + Math.sin(ph) * 60, -700])[1], .3 + Math.sin(ph) * .3, 1.0);
  for (const [x, ph0] of [[380, 0], [720, .5]]) dustCloud(x, 1400, ((t - 15.7) * 1.6 + ph0) % 1, 160);
  speedLines(t, 380, 1100, 4, 180, -1.57, 300);
}
// done: spotless, both frozen mid-pose at the line, the stopwatch
function doneShot(t) {
  wideScene(t, { mess: 0, line: 1, shake: shakeAt(t, T.ding, 8, .25),
    d: { look: [.9, -.6], brow: 1.1, mouth: { o: .2, w: .5, sm: .3 }, armR: { h: [110, -230], bend: -10 } },
    tk: { look: [.9, .4], brow: 1.1, mouth: { o: .1, w: .5, sm: .3 } },
    ref: { wpress: t > T.ding - .05 && t < T.ding + .15 ? 1 : 0 } });
  const gr = toW(360, FL, 1, 1, [110, -230]); broom(gr[0], gr[1], -.4, .7);
  if (t > T.ding) for (let i = 0; i < 8; i++) { const x = 100 + hash(i * 2.2) * 900, y = 1250 + hash(i * 3.7) * 500; const k = Math.sin(clamp((t - T.ding - i * .08) / .5) * Math.PI); if (k > 0) { push(); translate(x, y); scale(k); twinkleStar(0, 0, 26, '#fffbe6'); pop(); } }
  burst(t, T.ding, 540, 860, 70, 'DING', .55);
}
// the chalk line, close: two brooms from both sides wipe it away
function lineShot(t) {
  cam(540, 1500, 1.6);
  garage(t, { mess: 0, line: 1 - seg(t, T.wipe0, T.wipe1), sign: 0 });
  const k = seg(t, T.wipe0 - .3, T.wipe1);
  const sw = Math.sin(q(t) * 22) * 40;
  broom(lerp(250, 470, k) + sw, 1120, -.3, 1.1);
  broom(lerp(830, 610, k) - sw, 1120, .3, 1.1);
  dustCloud(540, 1560, seg(t, T.wipe0, T.wipe1 + .3), 140);
  if (t > T.wipe0 && t < T.wipe1) smallWord(540, 1300, 'swish swish', 1.3, 0);
}
// everyone looks down at the floor: no line, no sides
function lookShot(t) {
  wideScene(t, { mess: 0, line: 0,
    d: { look: [.2, 1], brow: .6, mouth: { o: 0, w: .5, sm: 0 } }, tk: { look: [.2, 1], brow: .6, mouth: { o: 0, w: .5, sm: 0 } },
    ref: { look: [0, 1] }, g: { look: [.2, .8], nodrink: 0 }, n: { look: [.2, .8] } });
  if (t > 21.6) for (let i = 0; i < 3; i++) smallWord(540 + (i - 1) * 60, 1560 - i * 10, '?', 1.2, (i - 1) * .2);
}
// Grandma, close, deadpan: "Then it's one garage."
function oneShot(t) {
  cam(540, 950, 2.0);
  garage(t, { mess: 0, line: 0, sign: 0, bench: 0 });
  grandma({ x: 650, y: FL, s: 1, face: -1, drink: 'lemon', look: [-.2, 0], head: 0 });
}
// the kind ending: pinky fist-bump, the grandmas clink, the referee stops the watch and sits
function togetherShot(t) {
  cam(540, 1130, 1.05);
  garage(t, { mess: 0, line: 0 });
  const st = t >= T.click;
  const sitk = eio(seg(t, T.sit, T.sit + .5));
  referee({ x: RX, y: RY + sitk * 120, s: .78, face: 1, look: [0, .2], watch: 1, wsec: st ? 74.0 : 73.4 + (t - 24.3), wpress: t > T.click - .05 && t < T.click + .15 ? 1 : 0, mouth: { o: 0, w: .7, sm: .5 } });
  if (sitk > 0) paintCan(RX, RY + 125, 0, .8, '#3fa7a0');
  const ck = eio(seg(t, T.clink - .3, T.clink)) * (1 - eio(seg(t, T.clink + .5, T.clink + .8)));
  nna({ glass: [lerp(-70, -260, ck), lerp(-300, -360, ck)] }); gma({ glass: [lerp(-70, -260, ck), lerp(-300, -360, ck)] });
  const bk = eio(seg(t, T.boop - .3, T.boop)) * (1 - eio(seg(t, T.boop + .6, T.boop + .9)));
  dezStand(400, { lid: .1, look: [.9, -.5], brow: .6, mouth: { o: .1, w: .6, sm: .7 }, armR: { h: [lerp(90, 170, bk), lerp(-180, -300, bk)], bend: -10 } });
  tankStand(700, { lid: .1, look: [.9, .5], brow: .6, mouth: { o: 0, w: .6, sm: .7 }, armR: { h: [lerp(330, 400, bk), lerp(-640, -760, bk)], bend: -20 }, pinky: bk > .5 ? 1 : 0, pinkyBend: -30 });
  burst(t, T.boop, 560, 1010, 40, 'BOOP', .4);
  if (t > T.clink && t < T.clink + .3) for (const x of [260, 820]) { push(); translate(x, 1010); twinkleStar(0, 0, 22, '#fffbe6'); pop(); }
  burst(t, T.click, 680, 900, 40, 'CLICK', .35);
}
// the doorbell; Dez opens the door
function doorShot(t) {
  cam(300, 1000, 1.4);
  garage(t, { mess: 0, line: 0, doorA: 0, sign: 0 });
  dezStand(500, { face: -1, look: [.9, -.2], brow: t > T.bell ? 1.2 : .3, mouth: { o: t > T.bell ? .25 : 0, w: .5, sm: 0 } });
  if (t > T.bell && t < T.bell + 1.0) { smallWord(190, 560, 'DING', 1.4, -.1); if (t > T.bell + .45) smallWord(260, 640, 'DONG', 1.4, .1); }
}
// the flyer on the doorstep: FAMILY FITNESS CHALLENGE, TEAMS OF FOUR
function flyerShot(t) {
  cam(300, 1000, 1.4);
  garage(t, { mess: 0, line: 0, doorA: 1, sign: 0 });
  const k = pop_(t, T.unroll, .3);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .3; g.fillStyle = INK; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
  reset(); push(); translate(540, 1000); rotate(-.03); scale(.9 * Math.max(.05, k), .9 * Math.max(.05, k));
  shape(spline([[-330, -400], [330, -410], [338, 400], [-332, 408]]), { fill: '#fbf7ea', lw: 9, shade: () => { fillOnly(rect(-360, -420, 720, 170), '#2f62c9', { boil: .2 }); fillOnly(rect(200, -420, 150, 840), '#e5dcc3', { boil: .3 }); } });
  text('FAMILY FITNESS', 0, -350, { font: '400 54px "Bungee"', fill: '#fbf7ea' });
  text('CHALLENGE', 0, -284, { font: '400 54px "Bungee"', fill: '#ffe08a' });
  for (let i = 0; i < 4; i++) { const x = -210 + i * 140; shape(ell(x, -80, 44, 44, 18), { fill: ['#9a5f3d', '#e7a67c', '#f2c9a0', '#d9b48f'][i], lw: 6 }); shape(rr(x - 50, -30, 100, 150, 30), { fill: ['#f6f2e6', '#7b8191', '#9fd8c1', '#e8453c'][i], lw: 6 }); }
  text('TEAMS OF FOUR', 0, 220, { font: '400 72px "Bungee"', fill: PAL.red });
  text('NEXT SATURDAY', 0, 310, { font: '800 44px "Baloo 2"', fill: INK });
  pop();
}
// the grandmas slowly turn their lawn chairs to face the boys
function turnShot(t) {
  const k = eio(seg(t, T.turn0, T.turn1));
  grandmas2(t, 1.6, 960, { lower: eio(seg(t, T.turn1 - .1, T.turn1 + .3)), dim: t > T.sting ? .2 : 0, lookG: [lerp(-.9, .9, k), 0], lookN: [lerp(-.9, .9, k), 0], head: Math.sin(k * Math.PI) * .05 });
  if (t > T.sting && t < T.sting + .2) for (const x of [253, 832]) { push(); translate(x, 760); twinkleStar(0, 0, 24, '#fffbe6'); pop(); }
}
function endShot(t) {
  cam(540, 1130, 1.05);
  garage(t, { mess: 0, line: 0 });
  ref(t, { look: [0, .2], wsec: 74 });
  const s = sipAt(t, T.slurpEnd, .6);
  nna({ sip: s }); gma({ sip: s });
  dezStand(380, { look: [.9, -.6], brow: 1.3, mouth: { o: .3, w: .5, sm: -.5 }, blink: blink(t, 2.5) });
  tankStand(720, { lid: .1, look: [.9, .1], brow: 1.1, mouth: { o: .1, w: .45, sm: -.2 } });
  const sk = pop_(t, T.day);
  if (sk > 0) { push(); translate(540, 880); rotate(-.06); scale(.5 * (.6 + .4 * sk)); shape(spline([[-300, -120], [290, -130], [310, 110], [-290, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 10', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  const c = pop_(t, T.cta, .3);
  if (c > 0) { g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 320); scale(c); rotate(-.03); shape(rr(-460, -90, 920, 180, 40), { fill: C.band, lw: 9 }); text('FOLLOW FOR DAY 11', 0, 8, { font: '400 72px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK }); pop(); }
}
// —— captions ——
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

const SCN = { open: openShot, wide: wideShot, refcu: refcuShot, sup: supShot, sweep: sweepShot, bench: benchShot, gcu: gcuShot, mower: mowerShot, pinky: pinkyShot, ncu: ncuShot,
  cans: cansShot, done: doneShot, line: lineShot, look: lookShot, one: oneShot, together: togetherShot, door: doorShot, flyer: flyerShot, turn: turnShot, end: endShot };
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
  if (s === 'open') out.push({ id: 'hook', text: "WHEN THE TIEBREAKER IS CLEANING GRANDMA'S GARAGE", x0: 60, y0: 212, x1: 1020, y1: 388 });
  if (s === 'flyer' && t > T.unroll + .2) out.push({ id: 'flyer', text: 'FAMILY FITNESS CHALLENGE TEAMS OF FOUR', x0: 240, y0: 630, x1: 840, y1: 1370 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 10', x0: 380, y0: 640, x1: 700, y1: 800 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 11', x0: 80, y0: 230, x1: 1000, y1: 410 });
  return out;
};
const ticks = (a, b, st, type) => { const o = []; for (let x = a; x < b - 1e-6; x += st) o.push({ t: +x.toFixed(3), type }); return o; };
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id, split: VOSPLIT[id] || null })),
  ...SHOTS.filter(s => s[1] > 0 && s[0] !== 'x').map(s => ({ t: s[1], type: 'cut' })),
  { t: .35, type: 'whoosh' }, { t: T.whistle, type: 'whistle' },
  { t: T.pointG, type: 'flick' }, { t: T.pointN, type: 'flick' }, { t: T.slurp1, type: 'slurp' }, { t: T.slurp1 + .03, type: 'slurpR' },
  ...T.swish.map(t => ({ t, type: 'shuffle' })),
  { t: T.lift0, type: 'strain' }, { t: T.lift1, type: 'thud' }, { t: T.lift1 + .05, type: 'twinkle' }, { t: T.slurp2, type: 'slurp' },
  { t: T.mowerUp, type: 'clang' }, ...ticks(12.3, 13.9, .4, 'patter'), { t: T.pinkyGleam, type: 'gleam' }, { t: T.slurp3, type: 'slurpR' },
  ...T.cans.map(t => ({ t, type: 'tink' })), { t: 15.75, type: 'whoosh' }, { t: 16.4, type: 'whoosh' },
  { t: T.ding, type: 'stamp' }, { t: T.ding + .02, type: 'gleam' },
  { t: T.wipe0, type: 'chalk' }, { t: 21.65, type: 'blink' },
  { t: T.boop, type: 'pop' }, { t: T.clink, type: 'tink' }, { t: T.click, type: 'stamp' }, { t: T.sit, type: 'creak' },
  { t: T.bell, type: 'dingdong' }, { t: T.door0, type: 'creak' }, { t: T.unroll, type: 'paper' },
  { t: T.turn0, type: 'scrape' }, { t: T.sting, type: 'sting' },
  { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurpEnd, type: 'slurp' }, { t: T.slurpEnd + .03, type: 'slurpR' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
