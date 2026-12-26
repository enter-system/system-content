// Kicked Out — Ep. 5 "Day 5" (Christmas Day) (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// The tiebreaker is arm wrestling: Dez uses both hands, then his feet; Tank wins with his pinky while eating a candy cane.
// Grandma beats Tank without putting her lemonade down, keeps the garage and drafts them both: senior championship, 5 a.m.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset, bands } from './toon.js';
import { tx as TX } from './toon.js';
import { dez, tank, grandma, trophy, xtree, candyCane, jar, wtable, clock, alarm, C } from './cast.js';
import { DUR, q, VO, CAPS, CAPEND, shotAt, T, SHOTS } from './story.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = (await J('voices/dur.json')) || {}, LIPS = (await J('voices/lips.json')) || {};

function talk(t) {
  const tq = q(t);
  for (const [id, t0] of Object.entries(VO)) {
    const d = DURS[id] ?? 1.5;
    if (tq >= t0 && tq < t0 + d) { const k = Math.floor((tq - t0) * 24), lp = LIPS[id]; const o = lp ? (lp.o[k] ?? 0) : .4, b = lp ? (lp.b[k] ?? .5) : .5; return { o: o * .9, w: .8 + .45 * b - .2 * o, sm: 0 }; }
  }
  return { o: 0, w: 1, sm: 0 };
}
function cam(cx, cy, z, rot = 0, shake = 0, t = 0) {
  reset(); translate(W / 2, H / 2);
  if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); }
  scale(z); if (rot) rotate(rot); translate(-cx, -cy);
}
const blink = (t, every = 2.7, ph = 0) => { const u = (t + ph) % every; return u < .1; };
const shakeAt = (t, t0, a = 18, d = .35) => t >= t0 && t < t0 + d ? a * (1 - (t - t0) / d) : 0;
function starburst(x, y, r, n, col, rot = 0) { const p = []; for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * TAU, rr_ = i % 2 ? r * .55 : r; p.push([x + Math.cos(a) * rr_, y + Math.sin(a) * rr_]); } shape(p, { fill: col, lw: 7 }); }
function pop_(t, t0, d = .28) { return t < t0 ? 0 : back(clamp((t - t0) / d), 1.7); }
const sipAt = (t, ts) => t > ts - .3 && t < ts + .9 ? ss(seg(t, ts - .3, ts)) * (1 - ss(seg(t, ts + .6, ts + .9))) : 0;
const SLURPS = [T.slurp1, T.slurp2, T.slurp3];
const gSip = t => Math.max(...SLURPS.map(s => sipAt(t, s)));
const sweatDrop = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: C.sweat, lw: 5 });

const PAL = { beige: '#e9d8b8', beigeS: '#d6c19a', conc: '#b9aa8f', concS: '#a39377', wood: '#b0763f', woodS: '#8f5a2c', hall: '#ffd98a', red: '#ff3b3b', gold: '#ffc23d',
  snow: '#f4f1fc', snowS: '#dcd7ee', asph: '#77728a', asphS: '#625e74', roof: '#a8553f', roofS: '#87412f' };
const SKY = ['#1d1f4d', '#26285c', '#30336b', '#3d3f7a', '#4e4f8c', '#625e9c', '#7a6aa8', '#9479b2', '#b086b6', '#cc94b6', '#e6a5b2', '#f5bcae'];
const BULBS = ['#ff3b3b', '#ffc23d', '#5ee7ff', '#7be07a'];

// —— Christmas lights: sagging wire through anchor points, bulbs that chase ——
function lights(pts, t, every = 70, sag = 26) {
  let k = 0; const ph = Math.floor(t * 3);
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag];
    stroke(quad(a, m, b, 16), 4);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / every));
    for (let j = 0; j < n; j++) {
      const u = (j + .5) / n, v = 1 - u, p = [v * v * a[0] + 2 * v * u * m[0] + u * u * b[0], v * v * a[1] + 2 * v * u * m[1] + u * u * b[1]];
      const col = BULBS[(k + ph) % 4], on = (k + ph) % 4 !== 3; k++;
      if (on) fillOnly(ell(p[0], p[1] + 14, 26, 26, 14), col, { alpha: .3, boil: 0 });
      shape(ell(p[0], p[1] + 14, 9, 13, 10), { fill: on ? col : '#5b5770', lw: 4 });
    }
  }
}
// —— Grandma's garage, Christmas Day: lights, a tree, a window with snow, the wall clock ——
// hole: the Tank-shaped hole in the wall (after the slam). broken: the table lies in two halves
const TBL = [540, 1215];
function garage(t, { hole = 0, clockH = 9, table = 1, broken = 0, window_ = 1 } = {}) {
  screenRect(PAL.beige);
  shape(rect(-600, -900, 2400, 2080), { fill: PAL.beige, lw: 0, line: null, shade: () => { for (let i = 0; i < 8; i++) fillOnly(rect(-600 + i * 330, -900, 14, 2080), PAL.beigeS, { boil: .2 }); } });
  // window with snow falling outside
  if (window_) {
    shape(rect(860, 560, 300, 260), { fill: '#3d3f7a', lw: 8, shade: () => { fillOnly(rect(860, 740, 300, 90), PAL.snow, { boil: .3 }); for (let i = 0; i < 10; i++) dot(870 + hash(i * 3.1) * 280, 570 + ((hash(i) * 260 + q(t) * 60) % 170), 5, '#fbf7ea'); } });
    stroke([[1010, 560], [1010, 820]], 7); stroke([[860, 690], [1160, 690]], 7);
  }
  // pegboard + tool outlines
  shape(rect(330, 640, 440, 400), { fill: PAL.beigeS, lw: 7, shade: () => { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) dot(370 + i * 90, 680 + j * 90, 6, '#b79f78'); } });
  for (const [x, y, w, h] of [[380, 700, 50, 170], [470, 720, 130, 44], [640, 700, 44, 200], [470, 820, 90, 90]]) shape(rr(x, y, w, h, 14), { fill: null, lw: 4, line: '#b79f78' });
  clock(200, 700, .9, clockH);
  lights([[-500, 470], [-100, 470], [300, 470], [700, 470], [1100, 470], [1500, 470]], t, 80, 40);
  // Christmas tree in the corner
  xtree(-40, 1190, .55, 0, 'big');
  if (hole) {   // Tank went through the wall
    shape(spline([[1010, 1170], [990, 960], [930, 900], [960, 820], [1000, 800], [1040, 760], [1110, 750], [1160, 780], [1200, 830], [1230, 900], [1180, 960], [1160, 1170]]), { fill: '#3d3f7a', lw: 8, shade: () => { fillOnly(rect(900, 1080, 400, 120), PAL.snow, { boil: .3 }); } });
    for (const [x, y, a] of [[960, 1120, .4], [1180, 1110, -.3], [1100, 1150, 1.1]]) { push(); translate(x, y); rotate(a); shape(rr(-30, -12, 60, 24, 4), { fill: PAL.beigeS, lw: 5 }); pop(); }
  }
  shape(rect(-600, 1180, 2400, 1200), { fill: PAL.conc, lw: 8, shade: () => { fillOnly(ell(300, 1560, 240, 44, 30), PAL.concS, { boil: .3 }); fillOnly(ell(1000, 1700, 260, 44, 30), PAL.concS, { boil: .3 }); } });
  if (table) wtable(TBL[0], TBL[1], 1, broken);
}
function signBoard(x, y, flip, s, rows) {   // flip 0 = back (blank cardboard), 1 = front. rows: [[text, px, colour], …]
  push(); translate(x, y); scale(s * Math.max(.06, Math.abs(flip * 2 - 1)), s);
  stroke([[0, 160], [0, 380]], 16, { line: PAL.woodS });
  shape(spline([[-340, -190], [340, -200], [350, 180], [-340, 190]]), { fill: '#d6a86c', lw: 9, shade: () => fillOnly(rect(170, -210, 190, 410), '#c4935a', { boil: .3 }) });
  if (flip > .5) { const n = rows.length; rows.forEach(([s_, px, col], i) => text(s_, 0, (i - (n - 1) / 2) * 112, { font: `400 ${px}px "Bungee"`, fill: col })); }
  pop();
}
const SIGN = [['SENIOR', 76, INK], ['CHAMPIONSHIP', 54, INK], ['TRAINING 5 AM', 56, PAL.red]];
function hookBar(t) {   // the TikTok hook, screen space
  g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); rotate(-.02);
  shape(rr(-470, -88, 940, 176, 26), { fill: '#fbf7ea', lw: 8 });
  text('WHEN GRANDMA SETTLES', 0, -34, { font: '800 64px "Baloo 2"', fill: INK });
  text('THE TIE HERSELF', 0, 40, { font: '800 64px "Baloo 2"', fill: PAL.red });
  pop();
}
function speedLines(t, x0, y0, n, len, ang = 0) { for (let i = 0; i < n; i++) { const y = y0 + (hash(i + Math.floor(t * 12)) - .5) * 260, x = x0 + hash(i * 3.3) * 80; stroke([[x, y], [x + Math.cos(ang) * len, y + Math.sin(ang) * len]], 5); } }
function rays(x, y, r0, r1, k, t) {
  if (k <= 0) return;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + q(t) * .6; fillOnly([[x + Math.cos(a - .07) * r0, y + Math.sin(a - .07) * r0], [x + Math.cos(a - .12) * r1, y + Math.sin(a - .12) * r1], [x + Math.cos(a + .12) * r1, y + Math.sin(a + .12) * r1], [x + Math.cos(a + .07) * r0, y + Math.sin(a + .07) * r0]], '#fff2a8', { alpha: .55 * k, boil: 0 }); }
}
function burst(t, t0, x, y, r, word, d = .5) { if (t < t0 || t > t0 + d) return; const k = pop_(t, t0, .12); push(); translate(x, y); rotate(hash(t0) - .5); scale(k); starburst(0, 0, r, 9, '#ffe08a'); if (word) text(word, 0, 4, { font: `400 ${Math.round(r * .42)}px "Bungee"`, fill: PAL.red }); pop(); }
// Tank's hand at the table: local coordinates of a world point
const tankLocal = (x0, y0, s, face, wx, wy) => [(wx - x0) / (s * face), (wy - y0) / s];
const CLASP = [535, 1110];
const TANK = [800, 1440, .45];
function tankAtTable(t, extra = {}) {
  const h = tankLocal(TANK[0], TANK[1], TANK[2], -1, ...(extra.clasp || CLASP));
  tank({ x: TANK[0], y: TANK[1], s: TANK[2], face: -1, lid: .6, look: [-.2, .6], brow: .4, mouth: { o: .1 + .1 * Math.abs(Math.sin(q(t) * 8)), w: .6, sm: .3 }, armR: { h, bend: -50 }, armL: { h: [-60, -1110], bend: 60 }, cane: 1, caneS: 1.8, caneA: -.15, ...extra });
}
// Dez clinging to Tank's forearm, hands (and later feet) on the clasp
function dezCling(t, { feet = 0, x = 270, rot = 0, jit = 0, ...extra } = {}) {
  const s = 1.05, y = 1440 - feet * 150;
  const hl = [(CLASP[0] - x) / s, (CLASP[1] - y) / s];
  push(); translate(CLASP[0], CLASP[1]); rotate(rot); translate(-CLASP[0], -CLASP[1]);
  const ft = feet ? [[hl[0] - 30 - 20, hl[1] + 30], [hl[0] - 10 - 26, hl[1] + 46]] : null;   // [off for L, off for R]
  dez({ x: x + jit, y, s, face: 1, lid: 0, look: [.9, -.3], brow: 1.4, mouth: { o: .45, w: .9, sm: -.8 }, sweat: q(t) * 3, sq: .97 + .03 * Math.sin(q(t) * 30),
    armR: { h: [hl[0], hl[1] - 4], bend: -20 }, armL: { h: [hl[0] - 6, hl[1] + 10], bend: 20 },
    legL: ft ? [ft[0][0] + 26, ft[0][1] + 14] : [0, 0], legR: ft ? [ft[1][0] - 26, ft[1][1] + 14] : [0, 0], ...extra });
  pop();
}

// —— shots ——
function openShot(t) {
  const u = ss(seg(t, .3, 4.7));
  cam(640, lerp(1030, 1050, u), lerp(.85, .9, u), 0, shakeAt(t, .9, 10, .3), t);
  garage(t);
  trophy; // (held by Grandma)
  const gk = .7 + .3 * Math.sin(q(t) * 9);
  rays(1150, 640, 90, 520, .6, t);
  grandma({ x: 1180, y: 1440, s: 1.05, face: 1, trophy: 1, gleam: gk, head: Math.sin(q(t) * 1.3) * .02 });
  tank({ x: 900, y: 1440, s: .45, face: -1, lid: .5, look: [.9, .1], brow: -1.2, nostril: Math.abs(Math.sin(q(t) * 6)), mouth: { o: 0, w: .7, sm: -.3 } });
  const m = talk(t);
  dez({ x: 220, y: 1440, s: 1.05, face: 1, lid: .35, look: [.9, -.1], brow: -1, mouth: m.o > .05 ? { ...m, sm: -.2 } : { o: 0, w: .7, sm: -.5 }, blink: blink(t, 2.6), armR: { h: [90, -200], bend: 30 }, armL: { h: [-90, -200], bend: -30 } });
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(640, lerp(1030, 1050, u), lerp(.85, .9, u));
  if (by > -150) { shape(rect(-600, -1000, 2400, by + 1000), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-600, by - 120 - i * 130, 2400, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(640, by - 1000); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 130px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 5', 0, 90, { font: '400 110px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  if (t > .9 && t < 1.6) fillOnly(rect(-600, -1000, 2400, 3400), `rgba(255,236,190,${.5 * (1 - seg(t, .9, 1.6))})`, { boil: 0 });
  hookBar(t);
}
function warmShot(t) {
  cam(330, 1130, 1.45);
  garage(t, { clockH: 9 + seg(t, 4.7, 6.4) * 2 });
  const ph = Math.floor((t - T.jacks) * 8) % 2, bob = ph ? 18 : 0;
  dez({ x: 300, y: 1440 - bob, s: 1.05, face: 1, lid: .2, look: [.6, -.4], brow: 1, mouth: { o: .5, w: .7, sm: -.4 }, sweat: q(t) * 3,
    armR: ph ? { h: [110, -440], bend: -20 } : { h: [90, -160], bend: 10 }, armL: ph ? { h: [-110, -440], bend: 20 } : { h: [-90, -160], bend: -10 },
    legL: ph ? [-34, 0] : [0, 0], legR: ph ? [34, 0] : [0, 0] });
  for (let i = 0; i < 4; i++) sweatDrop(300 + (hash(i + ph) - .5) * 300, 960 + hash(i * 2 + ph) * 120, 1);
}
function jarShot(t) {
  cam(640, 930, 1.9);
  garage(t, { clockH: 11 });
  const lk = seg(t, T.lid, T.lid + .5);
  tank({ x: 700, y: 1440, s: .45, face: -1, lid: .55, look: [.4, .8], brow: .2, mouth: { o: 0, w: .6, sm: .2 }, armR: { h: [180, -1000], bend: -50 }, armL: { h: [-330, -640], bend: 40 }, pinky: t > T.lid, pinkyBend: 0 });
  jar(700 - 180 * .45, 1440 - 1000 * .45 + 14, .55, ei(lk));
  burst(t, T.lid, 600, 860, 60, 'POP', .4);
}
function gripShot(t) {
  cam(540, 1080, 1.12, 0, t > T.slap ? 2 : 0, t);
  garage(t);
  tankAtTable(t);
  dezCling(t, { jit: (hash(Math.floor(t * 24)) - .5) * 8 });
  burst(t, T.slap, CLASP[0], CLASP[1], 50, '', .25);
}
function feetShot(t) {
  cam(540, 1080, 1.12, 0, shakeAt(t, T.feet, 8, .25), t);
  garage(t);
  tankAtTable(t);
  const k = ss(seg(t, 9.95, T.feet + .15));
  dezCling(t, { feet: k, x: lerp(270, 300, k), rot: -.95 * k, jit: (hash(Math.floor(t * 24)) - .5) * 8 });
}
function boredShot(t) {
  cam(800, 930, 2.5);
  garage(t);
  const lick = t > T.lick && t < T.lick + .5;
  tankAtTable(t, { lid: .65, look: [-.6, .7], brow: lick ? -.2 : .8, mouth: { o: lick ? .5 : .12, w: .5, sm: .1 }, caneA: -.35 });
  dezCling(t, { feet: 1, x: 300, rot: -.95 });
  const k = pop_(t, 11.2, .25); if (k > 0) { push(); translate(880, 770); scale(k); shape(ell(0, 0, 44, 50, 20), { fill: '#fbf7ea', lw: 6 }); text('?', 0, 4, { font: '400 60px "Bungee"', fill: INK }); pop(); }
}
function pinkyShot(t) {
  cam(480, 1100, 1.3, 0, shakeAt(t, T.land, 20, .35), t);
  garage(t);
  const fl = t >= T.flick;
  tankAtTable(t, { pinky: 1, pinkyBend: fl && t < T.flick + .12 ? 60 : 0, clasp: [CLASP[0], CLASP[1] + 30] });
  if (!fl) dezCling(t, { feet: 1, x: 300, rot: -.95, armR: { h: [0, 0] } });
  else {   // flying arc, spinning, lands flat on the floor
    const u = clamp((t - T.flick) / (T.land - T.flick)), x = lerp(500, 170, u), y = lerp(1000, 1390, u) - Math.sin(u * Math.PI) * 300;
    push(); translate(x, y); rotate(t < T.land ? -u * 7 : -Math.PI / 2); translate(0, 200);
    dez({ x: 0, y: 0, s: 1.05, face: 1, lid: 0, look: [0, -.8], brow: 1.5, mouth: { o: 1, w: .6, sm: -.5 }, armR: { h: [100, -420], bend: 0 }, armL: { h: [-100, -420], bend: 0 }, legL: [-30, 0], legR: [30, 0] });
    pop();
    if (t < T.land) speedLines(t, x + 80, y, 5, 160, -.3);
  }
  burst(t, T.flick, CLASP[0] - 10, CLASP[1] - 40, 44, 'FLICK', .3);
  burst(t, T.land, 200, 1360, 90, 'THUD', .45);
}
function candyShot(t) {
  cam(800, 900, 2.6);
  garage(t);
  const b = (t > T.crunch1 ? .45 : 0) + (t > T.crunch2 ? .45 : 0), ch = Math.max(...[T.crunch1, T.crunch2].map(c => t > c && t < c + .25 ? 1 : 0));
  tankAtTable(t, { pinky: 1, lid: .55, look: [.2, .4], brow: .6, mouth: { o: ch ? .45 : .08, w: .55, sm: ch ? 0 : .5 }, caneBite: b, caneA: -.5, armL: { h: [-40, -1150], bend: 60 } });
  for (const c of [T.crunch1, T.crunch2]) if (t > c && t < c + .5) { const k = (t - c) / .5; for (let i = 0; i < 6; i++) { const a = -2.4 + i * .35; dot(790 + Math.cos(a) * 80 * k, 880 + Math.sin(a) * 60 * k + 60 * k * k, 5, i % 2 ? '#e8453c' : '#fbf7ea'); } }
  burst(t, T.crunch1, 900, 800, 46, 'CRUNCH', .35); burst(t, T.crunch2, 700, 790, 46, 'CRUNCH', .35);
}
function dazeShot(t) {
  cam(260, 1300, 2.1);
  garage(t, { table: 1 });
  push(); translate(560, 1380); rotate(-Math.PI / 2);
  dez({ x: 0, y: 0, s: 1.05, face: 1, lid: .2, look: [Math.cos(q(t) * 9) * .8, Math.sin(q(t) * 9) * .8], brow: .6, mouth: { o: .2, w: .7, sm: -.3, skew: Math.sin(q(t) * 6) * .3 }, armR: { h: [100, -200], bend: 10 }, armL: { h: [-100, -200], bend: -10 } });
  pop();
  for (let i = 0; i < 3; i++) { const a = q(t) * 4 + i * TAU / 3; push(); translate(150 + Math.cos(a) * 90, 1290 + Math.sin(a) * 26); shape([[0, -22], [6, -6], [22, 0], [6, 6], [0, 22], [-6, 6], [-22, 0], [-6, -6]], { fill: PAL.gold, lw: 4 }); pop(); }
}
function myturnShot(t) {
  const sc = seg(t, T.scoot, T.scoot + .4);
  cam(880, 1000, 2.3);
  garage(t);
  grandma({ x: 900 - ei(sc) * 700, y: 1440, s: 1.05, face: 1, sip: 0, head: 0 });
  const gk = pop_(t, T.glint, .2) * (t < T.glint + .7 ? 1 : 0);
  if (gk > 0) { push(); translate(862, 955); scale(gk); shape([[0, -40], [8, -8], [40, 0], [8, 8], [0, 40], [-8, 8], [-40, 0], [-8, -8]], { fill: '#fffbe6', lw: 4 }); pop(); }
  if (sc > 0 && sc < 1) speedLines(t, 980, 1000, 6, 260, 0);
}
function slamShot(t) {
  const hit = t >= T.slam;
  cam(560, 1080, 1.1, 0, shakeAt(t, T.slam, 30, .5), t);
  garage(t, { broken: hit ? 1 : 0, hole: t > T.slam + .3 ? 1 : 0 });
  const gw = hit ? [575, 1200] : [CLASP[0] + Math.sin(q(t) * 30) * 2, CLASP[1]];
  grandma({ x: 300, y: 1440, s: 1.05, face: -1, sip: 1, head: 0, wrestle: [(gw[0] - 300) / -1.05, (gw[1] - 1440) / 1.05], wrestleBend: hit ? -10 : 30 });
  if (!hit) tankAtTable(t, { clasp: gw, lid: .4, look: [-.6, .3], brow: -.6, mouth: { o: 0, w: .7, sm: .6 }, cane: 0 });
  else {
    const u = clamp((t - T.slam) / .3);
    if (u < 1) { push(); translate(lerp(800, 1150, u), lerp(1440, 1100, u) - Math.sin(u * Math.PI) * 200); rotate(-u * 2.6); translate(0, 0);
      tank({ x: 0, y: 0, s: .45, face: -1, lid: 0, look: [0, -.8], brow: 1.6, mouth: { o: 1, w: .6, sm: -.6 } }); pop();
      speedLines(t, 700, 1000, 6, -200, 0); }
  }
  burst(t, T.slam, 575, 1180, 120, 'SLAM', .5);
  burst(t, T.slam + .3, 1020, 950, 110, 'CRASH', .5);
}
function slurpShot(t) {
  cam(330, 1000, 2.4, 0, 2, t);
  garage(t, { broken: 1, hole: 1 });
  grandma({ x: 300, y: 1440, s: 1.05, face: -1, sip: Math.max(.5, sipAt(t, T.slurp2)), head: 0, wrestle: [(575 - 300) / -1.05, (1200 - 1440) / 1.05], wrestleBend: -10 });
}
function goodarmShot(t) {
  cam(1000, 1190, 1.8);
  garage(t, { broken: 1, hole: 1, window_: 0 });
  push(); translate(1060, 700); rotate(Math.PI);
  tank({ x: 0, y: 0, s: .45, face: 1, lid: .45, look: [0, -.3], brow: -1.2, mouth: { o: 0, w: .7, sm: .7 }, armR: { h: [300, -500], bend: 10 }, armL: { h: [-300, -760], bend: 30 } });
  pop();
  const k = seg(t, T.sniff, T.sniff + .8); if (k > 0 && k < 1) sweatDrop(1078, 1238 + k * 60, 1);
  for (let i = 0; i < 3; i++) { const a = q(t) * 4 + i * TAU / 3; push(); translate(1060 + Math.cos(a) * 80, 1330 + Math.sin(a) * 20); shape([[0, -18], [5, -5], [18, 0], [5, 5], [0, 18], [-5, 5], [-18, 0], [-5, -5]], { fill: PAL.gold, lw: 4 }); pop(); }
}
function champShot(t) {
  cam(600, 1000, 1.05);
  garage(t, { broken: 1, hole: 1 });
  const up = back(seg(t, T.trophyUp, T.trophyUp + .4), 1.4), gk = .75 + .25 * Math.sin(q(t) * 9);
  rays(830, 640, 100, 600, up > 0 ? .6 : 0, t);
  grandma({ x: 890, y: 1440, s: 1.05, face: 1, trophy: clamp(.3 + up * .7, 0, 1.15), gleam: gk, head: 0 });
  const su = ss(seg(t, T.signUp, T.signUp + .45)), fl = ss(seg(t, T.signFlip, T.signFlip + .25));
  if (su > 0) signBoard(400, lerp(1800, 860, su), fl, .82, SIGN);
}
function fiveShot(t) {
  cam(540, 1000, 1.25, 0, shakeAt(t, T.sting, 16, .4), t);
  garage(t, { broken: 1, hole: 1 });
  const ring = t > T.ring ? Math.sin(q(t) * 40) : 0;
  dez({ x: 300, y: 1440, s: 1.05, face: 1, lid: 0, look: [.3, -.3], brow: 1.5, mouth: { o: 1, w: .5, sm: -.5 }, pj: (hash(Math.floor(t * 12)) - .5) * 8, armR: { h: [80, -470], bend: 0 }, armL: { h: [-80, -470], bend: 0 } });
  tank({ x: 780, y: 1440, s: .45, face: -1, lid: 0, look: [.3, -.3], brow: 1.5, mouth: { o: 1, w: .5, sm: -.6 }, sling: 1, armR: { h: [120, -880], bend: -40 }, armL: { h: [-300, -1400], bend: 30 } });
  if (t > T.ring) { const k = pop_(t, T.ring, .2); push(); translate(545, 1290); scale(k); alarm(0, 0, 1.1, ring); pop(); for (const sx of [-1, 1]) stroke([[545 + sx * 120, 1080 - (hash(Math.floor(t * 12)) * 20)], [545 + sx * 170, 1050]], 6); }
  if (t > T.sting && t < T.sting + .8) fillOnly(rect(-600, -1000, 2400, 3400), `rgba(255,59,59,${.25 * (1 - seg(t, T.sting, T.sting + .8))})`, { boil: 0 });
}
function endShot(t) {
  cam(540, 1060, 1.04);
  garage(t, { broken: 1, hole: 1, table: 0, window_: 0 });
  const sk = pop_(t, T.day);
  if (sk > 0) { push(); translate(900, 690); rotate(-.06); scale(.5 * (.6 + .4 * sk)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 5', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  rays(560, 1200, 60, 320, .6, t);
  trophy(560, 1445, .45, .7 + .3 * Math.sin(q(t) * 9));
  grandma({ x: 800, y: 1440, s: 1.05, face: 1, sip: gSip(t), head: Math.sin(q(t) * 1.3) * .02 });
  dez({ x: 200, y: 1430, s: 1.0, face: 1, lid: .4, look: [.9, -.2], brow: 1.3, mouth: { o: .3, w: .5, sm: -.7 }, sweat: q(t) * 2, blink: blink(t, 2.5), armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  tank({ x: 420, y: 1440, s: .4, face: -1, lid: .4, look: [-.9, -.1], brow: 1.2, mouth: { o: .3, w: .5, sm: -.6 }, sling: 1, armR: { h: [120, -880], bend: -40 } });
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 320); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 6', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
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

const SCN = { open: openShot, warm: warmShot, jar: jarShot, grip: gripShot, feet: feetShot, bored: boredShot, pinky: pinkyShot, candy: candyShot, daze: dazeShot, myturn: myturnShot, slam: slamShot, slurp: slurpShot, goodarm: goodarmShot, champ: champShot, fiveam: fiveShot, end: endShot };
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
  if (s === 'open') out.push({ id: 'hook', text: 'WHEN GRANDMA SETTLES THE TIE HERSELF', x0: 70, y0: 212, x1: 1010, y1: 388 });
  if (s === 'champ' && t > T.signFlip + .25) out.push({ id: 'sign', text: 'SENIOR CHAMPIONSHIP TRAINING 5 AM', x0: 37, y0: 650, x1: 623, y1: 1030 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 5', x0: 770, y0: 600, x1: 1040, y1: 760 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 6', x0: 100, y0: 230, x1: 980, y1: 410 });
  return out;
};
// sound events for the mixer (music is written last, in mix.py, from these same times)
const CUTS = ['warm', 'jar', 'grip', 'feet', 'bored', 'pinky', 'candy', 'daze', 'myturn', 'slam', 'slurp', 'goodarm', 'champ', 'fiveam', 'end'];

window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  ...SHOTS.filter(s => CUTS.includes(s[0]) && s[0] !== 'myturn').map(s => ({ t: s[1], type: 'cut' })),
  { t: T.band, type: 'rattle' }, { t: .9, type: 'thud' }, { t: T.slurp1, type: 'slurp' },
  { t: T.jacks, type: 'jacks' }, { t: 4.7, type: 'tick' },
  { t: T.lid, type: 'pop' },
  { t: T.slap, type: 'clap' }, { t: T.strain, type: 'strain' }, { t: T.feet, type: 'clap' }, { t: T.feet + .1, type: 'strain' },
  { t: T.lick, type: 'lick' },
  { t: T.flick, type: 'flick' }, { t: T.flick + .02, type: 'fallwhistle' }, { t: T.land, type: 'bonk' },
  { t: T.crunch1, type: 'crunch' }, { t: T.crunch2, type: 'crunch' },
  { t: T.stars, type: 'twinkle' },
  { t: T.glint, type: 'gleam' }, { t: T.scoot, type: 'whoosh' },
  { t: T.slam, type: 'slam' }, { t: T.slam + .3, type: 'crash' }, { t: T.slurp2, type: 'slurp' },
  { t: T.sniff, type: 'sniff' },
  { t: T.trophyUp, type: 'whoosh' }, { t: T.trophyUp + .3, type: 'gleam' }, { t: T.signUp, type: 'whoosh' }, { t: T.signFlip, type: 'whoosh' },
  { t: T.ring, type: 'ring' }, { t: T.sting, type: 'sting' },
  { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurp3, type: 'slurp' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
