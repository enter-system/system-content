// Kicked Out — Ep. 4 "Day 4" (Christmas Eve) (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// The contest for the garage: groceries (Tank carries the whole store), driveway (he clears the street), the tree (it doesn't fit).
// Grandma calls it a tie… then pulls out her arm-wrestling trophy.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset, bands } from './toon.js';
import { tx as TX } from './toon.js';
import { dez, tank, grandma, trophy, bag, shovel, xtree, C } from './cast.js';
import { DUR, q, VO, CAPS, CAPEND, shotAt, T } from './story.js';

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
const SLURPS = [T.slurp1, T.slurp2, T.slurp3, T.slurp4];
const gSip = t => Math.max(...SLURPS.map(s => sipAt(t, s)));
const sweatDrop = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: C.sweat, lw: 5 });

const PAL = { beige: '#e9d8b8', beigeS: '#d6c19a', conc: '#b9aa8f', concS: '#a39377', wood: '#b0763f', woodS: '#8f5a2c', hall: '#ffd98a', red: '#ff3b3b', gold: '#ffc23d',
  snow: '#f4f1fc', snowS: '#dcd7ee', asph: '#77728a', asphS: '#625e74', roof: '#a8553f', roofS: '#87412f' };
const SKY = ['#1d1f4d', '#26285c', '#30336b', '#3d3f7a', '#4e4f8c', '#625e9c', '#7a6aa8', '#9479b2', '#b086b6', '#cc94b6', '#e6a5b2', '#f5bcae'];
const BULBS = ['#ff3b3b', '#ffc23d', '#5ee7ff', '#7be07a'];
const DEZ = [300, 1440], GRAN = [860, 1440];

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
// —— the outside: Grandma's house + garage on Christmas Eve, snow ——
// drive: 0 deep snow, 1 Dez's one-shovel path, 2 cleared. street: the whole street cleared + Tank's pile
function outside(t, { drive = 0, street = 0, pileK = 0 } = {}) {
  screenRect(SKY[SKY.length - 1]);
  bands(SKY, -4200, 1180);
  for (let i = 0; i < 40; i++) dot(-600 + hash(i * 2.3) * 2400, -4100 + hash(i * 5.7) * 2600, 4 + hash(i) * 4, '#fbf7ea');
  shape(spline([[-900, 1180], [-500, 1080], [0, 1120], [500, 1060], [1100, 1110], [1700, 1050], [2300, 1180], [2300, 1300], [-900, 1300]]), { fill: '#e4e0f4', lw: 6 });   // far snowy hills
  // house (right)
  shape(rect(680, 560, 900, 620), { fill: PAL.beige, lw: 8, shade: () => fillOnly(rect(1300, 540, 300, 660), PAL.beigeS, { boil: .3 }) });
  shape([[640, 580], [1130, 270], [1620, 580]], { fill: PAL.roof, lw: 8, shade: () => fillOnly([[1130, 260], [1640, 590], [1400, 600]], PAL.roofS, { boil: .3 }) });
  shape(spline([[630, 582], [800, 470], [1130, 262], [1460, 470], [1630, 582], [1560, 600], [1130, 330], [700, 600]]), { fill: PAL.snow, lw: 6 });
  shape(rect(800, 720, 220, 190), { fill: PAL.hall, lw: 7 }); stroke([[910, 720], [910, 910]], 6); stroke([[800, 815], [1020, 815]], 6);
  shape(rect(1180, 820, 170, 360), { fill: PAL.wood, lw: 7, shade: () => fillOnly(rect(1290, 800, 80, 400), PAL.woodS, { boil: .3 }) });
  stroke(arc(1265, 940, 46, 46, 0, TAU, 24), 16, { line: '#3f8f4a' }); stroke(arc(1265, 940, 46, 46, 0, TAU, 24), 5); shape(spline([[1240, 890], [1265, 900], [1290, 890], [1278, 915], [1252, 915]]), { fill: '#e8453c', lw: 4 });   // wreath
  lights([[640, 580], [890, 422], [1130, 270], [1375, 425], [1620, 580]], t + .3);
  // garage (left)
  shape(rect(40, 660, 640, 520), { fill: PAL.beige, lw: 8, shade: () => fillOnly(rect(520, 640, 180, 560), PAL.beigeS, { boil: .3 }) });
  shape(rect(100, 790, 520, 390), { fill: '#c9b48e', lw: 7, shade: () => { fillOnly(rect(100, 1080, 520, 110), PAL.conc, { boil: .3 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) dot(200 + i * 100, 880 + j * 70, 6, '#a8946e'); } });
  shape(rect(92, 770, 536, 44), { fill: '#d8d2e4', lw: 6 });   // the rolled-up door
  shape([[0, 680], [360, 480], [720, 680]], { fill: PAL.roof, lw: 8, shade: () => fillOnly([[360, 470], [740, 690], [560, 700]], PAL.roofS, { boil: .3 }) });
  shape(spline([[-10, 682], [180, 575], [360, 472], [540, 575], [730, 682], [660, 690], [360, 530], [60, 690]]), { fill: PAL.snow, lw: 6 });
  lights([[0, 680], [180, 580], [360, 480], [540, 580], [720, 680]], t);
  // ground
  shape(rect(-1400, 1180, 3800, 1600), { fill: PAL.snow, lw: 8, shade: () => { fillOnly(ell(-100, 1700, 300, 50, 30), PAL.snowS, { boil: .3 }); fillOnly(ell(1300, 1560, 360, 50, 30), PAL.snowS, { boil: .3 }); } });
  if (street) shape([[-1400, 1520], [2400, 1520], [2400, 2200], [-1400, 2200]], { fill: PAL.asph, lw: 7, shade: () => { for (let i = 0; i < 12; i++) fillOnly(rect(-1300 + i * 320, 1850, 160, 22), '#f2e04a', { boil: .2 }); } });
  if (drive === 2) shape([[100, 1180], [620, 1180], [940, 2200], [-200, 2200]], { fill: PAL.asph, lw: 7, shade: () => fillOnly([[460, 1180], [620, 1180], [940, 2200], [600, 2200]], PAL.asphS, { boil: .3 }) });
  if (drive === 1) shape([[335, 1180], [385, 1180], [420, 2200], [300, 2200]], { fill: PAL.asph, lw: 6 });
  if (drive === 0) for (const [x, y, w] of [[260, 1300, 200], [620, 1260, 160], [80, 1640, 260], [760, 1700, 240]]) stroke(quad([x - w, y], [x, y - 30], [x + w, y]), 5, { line: PAL.snowS });
  if (pileK > 0) {   // Tank's pile: taller than the house
    const pk = lerp(1100, 120, pileK);
    shape(spline([[880, 1540], [960, 1200], [1100, 700], [1250, pk + 120], [1400, pk], [1560, pk + 140], [1720, 700], [1860, 1200], [1960, 1540]]), { fill: '#fbf9ff', lw: 8, shade: () => { fillOnly(ell(1600, 1000, 240, 600, 30), PAL.snowS, { boil: .3 }); } });
  }
}
// screen-space snowfall (drawn on twos, in front of everything outside)
function snowfall(t, dens = 1) {
  const tq = q(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#ffffff';
  for (let i = 0; i < 70 * dens; i++) {
    const sp = 80 + hash(i + 3.3) * 110, r = 4 + hash(i + 7.1) * 7;
    const y = ((hash(i + .5) * 2100 + tq * sp) % 2100) - 90, x = hash(i * 1.7) * 1080 + Math.sin(tq * .9 + i) * 26;
    g.globalAlpha = .55 + .4 * hash(i + 11); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
  g.globalAlpha = 1;
}
// —— the garage inside (end card), with lights strung up ——
function garageBG(t, { sign = 0 } = {}) {
  screenRect(PAL.beige);
  shape(rect(-400, -600, 1880, 1780), { fill: PAL.beige, lw: 0, line: null, shade: () => { for (let i = 0; i < 6; i++) fillOnly(rect(-400 + i * 330, -600, 14, 1780), PAL.beigeS, { boil: .2 }); } });
  shape(rect(400, 620, 600, 480), { fill: PAL.beigeS, lw: 7, shade: () => { for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) dot(440 + i * 100, 660 + j * 90, 6, '#b79f78'); } });
  for (const [x, y, w, h] of [[450, 680, 60, 200], [560, 700, 140, 50], [760, 680, 50, 220], [860, 720, 90, 90]]) shape(rr(x, y, w, h, 14), { fill: null, lw: 4, line: '#b79f78' });
  lights([[-120, 470], [200, 470], [540, 470], [880, 470], [1200, 470]], t, 80, 40);
  if (sign > 0) { push(); translate(870, 760); rotate(-.06); scale(.5 * (.6 + .4 * sign)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 4', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  shape(rect(-400, 1180, 1880, 1000), { fill: PAL.conc, lw: 8, shade: () => fillOnly(ell(300, 1520, 200, 44, 30), PAL.concS, { boil: .3 }) });
}
function gran(t, extra = {}) { grandma({ x: GRAN[0], y: GRAN[1], s: 1.05, face: 1 * -1, sip: gSip(t), head: Math.sin(q(t) * 1.3) * .02, ...extra }); }
function signBoard(x, y, flip, s, l1, l2, c1 = INK, c2 = PAL.red) {   // flip 0 = back (blank cardboard), 1 = front
  push(); translate(x, y); scale(s * Math.max(.06, Math.abs(flip * 2 - 1)), s);
  stroke([[0, 120], [0, 330]], 16, { line: PAL.woodS });
  shape(spline([[-300, -150], [300, -160], [310, 140], [-300, 150]]), { fill: '#d6a86c', lw: 9, shade: () => fillOnly(rect(150, -170, 170, 330), '#c4935a', { boil: .3 }) });
  if (flip > .5) { text(l1, 0, l2 ? -50 : 0, { font: `400 ${l2 ? 74 : 150}px "Bungee"`, fill: l2 ? c1 : c2 }); if (l2) text(l2, 0, 60, { font: '400 82px "Bungee"', fill: c2 }); }
  pop();
}
function roundCard(t, n, t0) {   // screen space, Grandma's boxing-match card
  const k = pop_(t, t0, .3); if (k <= 0) return;
  g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 420); scale(k); rotate(-.05 + Math.sin(q(t) * 5) * .015);
  starburst(0, 0, 230, 14, PAL.gold);
  text('ROUND', 0, -40, { font: '400 70px "Bungee"', fill: INK });
  text(String(n), 0, 50, { font: '400 110px "Bungee"', fill: PAL.red, outlineW: 12, outlineCol: INK });
  pop();
}
// Dez carrying: arms straight down with a bag in each hand
function dezBags(x, y, s, t, extra = {}) {
  const st = Math.sin(q(t) * 14), up = Math.abs(st) * 6;
  dez({ x, y: y - up, s, face: 1, legL: [st * 10, 0], legR: [-st * 10, 0], armR: { h: [92, -112], bend: -6 }, armL: { h: [-88, -112], bend: 6 }, ...extra });
  for (const sx of [1, -1]) bag(x + sx * 90 * s, y - up - 112 * s + 92 * s, .62 * s, sx * .05 + st * .03, sx > 0 ? 0 : 1);
}

// —— shots ——
function openShot(t) {
  const u = ss(seg(t, .3, 3.6));
  cam(540, lerp(1010, 1030, u), lerp(1.0, 1.06, u), 0, shakeAt(t, .9, 10, .3), t);
  outside(t);
  stroke([[380, 1000], [384, 1210]], 16, { line: PAL.woodS }); signBoard(380, 890, 1, .38, 'WINNER KEEPS', 'THE GARAGE');
  gran(t);
  tank({ x: 650, y: 1440, s: .45, face: -1, lid: .5, look: [.9, .1], brow: -1.3, nostril: Math.abs(Math.sin(q(t) * 6)), mouth: { o: 0, w: .7, sm: -.3 } });
  const m = talk(t);
  dez({ x: 240, y: 1440, s: 1.05, face: 1, lid: .35, look: [.9, -.1], brow: -1, mouth: m.o > .05 ? { ...m, sm: -.2 } : { o: 0, w: .7, sm: -.5 }, blink: blink(t, 2.6), armR: { h: [90, -200], bend: 30 }, armL: { h: [-90, -200], bend: -30 } });
  snowfall(t);
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(540, lerp(1010, 1030, u), lerp(1.0, 1.06, u));
  if (by > -150) { shape(rect(-400, -800, 1880, by + 800), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 14; i++) fillOnly(rect(-400, by - 120 - i * 130, 1880, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(540, by - 900); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 120px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 4', 0, 80, { font: '400 100px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  if (t > .9 && t < 1.6) fillOnly(rect(-400, -800, 1880, 3000), `rgba(255,236,190,${.5 * (1 - seg(t, .9, 1.6))})`, { boil: 0 });
}
function r1Shot(t) {
  cam(540, 1030, 1.0);
  outside(t);
  for (let i = 0; i < 5; i++) bag(420 + i * 70, 1300 + (i % 2) * 14, .7, (hash(i) - .5) * .2, i % 3);
  gran(t);
  const st = Math.sin(q(t) * 8);
  tank({ x: 640, y: 1440, s: .45, face: -1, lid: .5, look: [.9, .1], brow: -1.2, mouth: { o: 0, w: .7, sm: .3 }, armR: { h: [120 + st * 30, -1420], bend: -40 }, armL: { h: [-120 - st * 30, -1420], bend: 40 } });
  dez({ x: 220, y: 1440, s: 1.05, face: 1, lid: .3, look: [.9, -.2], brow: -.9, mouth: { o: .1, w: .6, sm: -.3 }, blink: blink(t, 2.4), armR: { h: [40 + st * 20, -420], bend: -20 }, armL: { h: [-40, -420], bend: 20 } });
  snowfall(t);
  roundCard(t, 1, T.bell1);
}
function grocShot(t) {
  const x = lerp(260, 360, seg(t, 5.85, 7.0));
  cam(x + 60, 1160, 1.55);
  outside(t);
  dezBags(x, 1440, 1.1, t, { lid: .3, look: [.9, .1], brow: .9, mouth: { o: .2, w: .5, sm: -.6 }, sweat: q(t) * 2.5, blink: blink(t, 2.2) });
  snowfall(t);
}
function towerShot(t) {
  const u = eio(seg(t, T.tilt, 8.15));
  cam(540, lerp(1000, -1950, u), 1.0, 0, shakeAt(t, T.tower, 12, .3), t);
  outside(t);
  const sway = Math.sin(q(t) * 2.4) * (t > T.sway ? 1 : .4);
  // the stack: bags all the way up, the store's own sign on top
  const N = 26, base = 1440 - 1420 * .45, xk = k => 540 + sway * 34 * (k / N) ** 2 + 30 * (k / N) ** 2;
  for (let k = N - 1; k >= 0; k--) bag(xk(k) + (hash(k) - .5) * 40, base - k * 108, .8 + hash(k + 2) * .15, (hash(k + 5) - .5) * .25, k % 3);
  push(); translate(xk(N), base - N * 108 + 10); rotate(sway * .06);
  stroke([[-120, 0], [-120, -120]], 12, { line: '#4a4558' }); stroke([[120, 0], [120, -120]], 12, { line: '#4a4558' });
  shape(rr(-230, -260, 460, 150, 20), { fill: '#e8453c', lw: 8 }); text('GROCERY', 0, -183, { font: '400 76px "Bungee"', fill: '#fbf7ea' });
  pop();
  const strain = Math.sin(q(t) * 20) * 6;
  tank({ x: 540 + strain * .3, y: 1440, s: .45, face: 1, lid: .2, look: [0, -.8], brow: -1.4, mouth: { o: .3, w: .7, sm: -.6 }, armR: { h: [200, -1420], bend: -40 }, armL: { h: [-200, -1420], bend: 40 } });
  sweatDrop(470, 840 + (q(t) * 60) % 30, 1.1); sweatDrop(612, 830 + (q(t) * 60 + 15) % 30, 1);
  snowfall(t);
}
function reactGran(t, z, sl) {
  cam(810, 990, z, 0, 3, t);
  outside(t, { drive: t > 20 ? 2 : 0 });
  grandma({ x: GRAN[0], y: GRAN[1], s: 1.05, face: -1, sip: sipAt(t, sl), head: 0 });
  snowfall(t, .6);
}
function react1Shot(t) { reactGran(t, 2.3, T.slurp2); }
function r2Shot(t) {
  cam(540, 1030, 1.0);
  outside(t);
  gran(t);
  tank({ x: 620, y: 1440, s: .45, face: -1, lid: .5, look: [.9, .1], brow: -1.2, mouth: { o: 0, w: .7, sm: .3 }, armR: { h: [300, -760], bend: -40 }, armL: { h: [-200, -900], bend: 40 } });
  shovel(520, 960, .12, 1.3);
  dez({ x: 220, y: 1440, s: 1.05, face: 1, lid: .3, look: [.9, -.2], brow: -.9, mouth: { o: .1, w: .6, sm: -.3 }, blink: blink(t, 2.4), armR: { h: [80, -190], bend: 10 }, armL: { h: [40, -250], bend: -10 } });
  shovel(305, 1180, -.12, .5);
  snowfall(t);
  roundCard(t, 2, T.bell2);
}
function pathShot(t) {
  cam(420, 1150, 1.15);
  outside(t, { drive: 1 });
  shovel(410, 1150, .05, .62);
  dez({ x: 300, y: 1440, s: 1.05, face: 1, lid: .35, look: [-.3, -.1], brow: .4, mouth: { o: 0, w: .8, sm: .8 }, blink: blink(t, 2.3), armR: { h: [110, -210], bend: 10 }, armL: { h: [-90, -150], bend: -10 } });
  snowfall(t);
}
function pileShot(t) {
  const u = eo(seg(t, T.pile, T.pile + .45));
  cam(lerp(420, 820, u), lerp(1150, 760, u), lerp(1.15, .62, u), 0, shakeAt(t, T.pile, 10, .3), t);
  outside(t, { drive: 2, street: 1, pileK: 1 });
  const bk = seg(t, T.ball, T.ball + .9);   // a snowball rolls down the pile
  if (bk > 0 && bk < 1) { push(); translate(lerp(1400, 1900, bk), lerp(140, 1480, ei(bk))); rotate(bk * 12); shape(ell(0, 0, 40, 40, 16), { fill: '#fbf9ff', lw: 6 }); pop(); }
  tank({ x: 520, y: 1440, s: .45, face: -1, lid: .55, look: [-.9, 0], brow: -.6, mouth: { o: 0, w: .8, sm: .7 }, armR: { h: [330, -640], bend: -40 }, armL: { h: [-200, -1100], bend: 40 } });
  shovel(610, 900, -2.6, 1.2);
  dez({ x: 180, y: 1440, s: 1.05, face: 1, lid: 0, look: [.9, -.6], brow: 1.3, mouth: { o: 1, w: .5, sm: -.4 }, armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  snowfall(t);
}
function react2Shot(t) {
  cam(DEZ[0] + 20, DEZ[1] - 420, 2.4, 0, 4, t);
  outside(t, { drive: 2, street: 1 });
  const g_ = t >= T.gulp && t < T.gulp + .25;
  dez({ x: DEZ[0], y: DEZ[1], s: 1.1, face: 1, lid: 0, look: [.9, -.6], brow: 1.5, mouth: { o: g_ ? .2 : 1, w: .55, sm: -.5 }, sweat: q(t) * 3, pj: (hash(Math.floor(t * 12)) - .5) * 8, armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  snowfall(t, .6);
}
function r3Shot(t) {
  cam(480, 1050, 1.0);
  outside(t, { drive: 2 });
  gran(t);
  const x = lerp(160, 330, seg(t, 15.35, 17.45)), st = Math.sin(q(t) * 12);
  xtree(x + 190, 1445, 2.0, -.45 + st * .04, 'tiny');
  dez({ x, y: 1440 - Math.abs(st) * 5, s: 1.05, face: 1, lid: .3, look: [-.2, -.2], brow: .2, mouth: { o: 0, w: .8, sm: .7 }, blink: blink(t, 2.4), legL: [st * 10, 0], legR: [-st * 10, 0], armR: { h: [150, -120], bend: -10 }, armL: { h: [-80, -160], bend: -10 } });
  snowfall(t);
  roundCard(t, 3, T.bell3);
}
function wedgeShot(t) {
  cam(360, 1060, .92, 0, shakeAt(t, T.cut, 26, .45), t);
  outside(t, { drive: 2 });
  const tw = Math.sin(q(t) * 22) * 4;
  tank({ x: 360 + tw, y: 1440, s: .45, face: 1, lid: .1, look: [0, 0], brow: -1.6, mouth: { o: .45, w: .6, sm: -.7 }, armR: { h: [300, -800], bend: -40 }, armL: { h: [-300, -800], bend: 40 } });
  sweatDrop(300, 850 + (q(t) * 60) % 30, 1.2); sweatDrop(425, 845 + (q(t) * 60 + 15) % 30, 1.1);
  xtree(-560, 1215, 1.35, Math.PI / 2, 'big');
  // jammed against both sides of the door frame
  for (const [x, y, r] of [[96, 1000, 60], [628, 1080, 50]]) { const k = pop_(t, T.cut, .15); if (k > 0) { push(); translate(x, y); scale(k * (1 + .05 * Math.sin(q(t) * 30))); starburst(0, 0, r, 8, '#ffe08a'); pop(); } }
  stroke([[628, 900], [610, 960], [640, 1010]], 5); stroke([[96, 860], [110, 920], [90, 980]], 5);
  for (const [t0, x0, col] of [[T.tink1, 520, '#ffc23d'], [T.tink2, 760, '#5ee7ff']]) { const k = seg(t, t0 - .35, t0); if (t > t0 - .35) { const y = lerp(1100, 1520, ei(k)) - (t > t0 ? Math.max(0, Math.sin((t - t0) * 9)) * 50 * Math.exp(-(t - t0) * 4) : 0); shape(ell(x0 + (t > t0 ? (t - t0) * 60 : 0), y, 17, 17, 12), { fill: col, lw: 4 }); } }
  snowfall(t);
}
function react3Shot(t) { reactGran(t, 2.7, T.slurp3); }
function tieShot(t) {
  cam(560, 1020, 1.0);
  outside(t, { drive: 2 });
  gran(t);
  const up = ss(seg(t, T.signUp, T.signUp + .45)), fl = ss(seg(t, T.signFlip, T.signFlip + .25));
  if (up > 0) signBoard(800, lerp(1500, 690, up), fl, .5, 'TIE');
  const pant = Math.abs(Math.sin(q(t) * 7));
  tank({ x: 560, y: 1440, s: .45, face: -1, lid: .5, look: [.9, .1], brow: -1.3, nostril: pant, mouth: { o: .2 * pant, w: .7, sm: -.3 } });
  dez({ x: 220, y: 1440, s: 1.05, face: 1, lid: .45, look: [.9, 0], brow: -1.1, mouth: { o: .25 * pant, w: .6, sm: -.4 }, sweat: q(t) * 2, armR: { h: [90, -200], bend: 30 }, armL: { h: [-90, -200], bend: -30 } });
  snowfall(t);
}
function rays(x, y, r0, r1, k, t) {
  if (k <= 0) return;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + q(t) * .6; fillOnly([[x + Math.cos(a - .07) * r0, y + Math.sin(a - .07) * r0], [x + Math.cos(a - .12) * r1, y + Math.sin(a - .12) * r1], [x + Math.cos(a + .12) * r1, y + Math.sin(a + .12) * r1], [x + Math.cos(a + .07) * r0, y + Math.sin(a + .07) * r0]], '#fff2a8', { alpha: .55 * k, boil: 0 }); }
}
function trophyShot(t) {
  cam(830, 1000, lerp(1.45, 1.6, seg(t, 23.4, 25.7)));
  outside(t, { drive: 2 });
  const up = back(seg(t, T.trophyUp, T.trophyUp + .4), 1.4), gk = pop_(t, T.gleam, .2) * (t > T.gleam ? .8 + .2 * Math.sin(q(t) * 9) : 0);
  rays(905, 600, 120, 700, gk, t);
  if (up > 0) gran(t, { trophy: clamp(up, 0, 1.15), gleam: gk, sip: 0 }); else gran(t);
  snowfall(t, .6);
}
function crackShot(t) {
  const z = lerp(1.7, 1.95, seg(t, 25.7, 27.2));
  cam(800, 1130, z, 0, shakeAt(t, T.sting, 14, .35), t);
  outside(t, { drive: 2 });
  const tg = .7 + .3 * Math.sin(q(t) * 9);
  rays(640, 1260, 60, 360, .7, t);
  trophy(640, 1445, .5, tg);
  const cp = Math.max(...[T.crack1, T.crack2, T.crack3].map(c => t >= c && t < c + .3 ? 1 - (t - c) / .3 : 0));
  grandma({ x: GRAN[0], y: GRAN[1], s: 1.05, face: -1, crack: 1, crackPush: cp, head: 0 });
  for (const c of [T.crack1, T.crack2, T.crack3]) if (t >= c && t < c + .3) { const k = pop_(t, c, .1); push(); translate(980, 1080); rotate(hash(c) - .5); scale(k); starburst(0, 0, 54, 7, '#ffe08a'); text('CRACK', 0, 2, { font: '400 26px "Bungee"', fill: PAL.red }); pop(); }
  if (t > T.sting) { const k = pop_(t, T.sting, .15); push(); translate(GRAN[0] - 22, GRAN[1] - 390 * 1.05 - 72); scale(k); shape([[0, -40], [8, -8], [40, 0], [8, 8], [0, 40], [-8, 8], [-40, 0], [-8, -8]], { fill: '#fffbe6', lw: 4 }); pop(); }
  if (t > T.sting && t < T.sting + .8) fillOnly(rect(-400, -800, 1880, 3000), `rgba(255,59,59,${.25 * (1 - seg(t, T.sting, T.sting + .8))})`, { boil: 0 });
  snowfall(t, .6);
}
function endShot(t) {
  cam(540, 1060, 1.04);
  garageBG(t, { sign: pop_(t, T.day) });
  rays(745, 1200, 60, 320, .6, t);
  trophy(745, 1445, .45, .7 + .3 * Math.sin(q(t) * 9));
  gran(t);
  dez({ x: 250, y: 1430, s: 1.0, face: 1, lid: 0, look: [.9, -.2], brow: 1.3, mouth: { o: .3, w: .5, sm: -.7 }, sweat: q(t) * 2, blink: blink(t, 2.5), armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  tank({ x: 530, y: 1440, s: .4, face: -1, lid: 0, look: [.9, -.1], brow: 1.2, mouth: { o: .3, w: .5, sm: -.6 } });
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 5', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
    pop();
  }
}

// —— captions (cartoon style: white, thick black outline) ——
function captions(t) {
  for (const [id, t0] of Object.entries(VO)) {
    const t1 = CAPEND[id];
    if (t >= t0 - .05 && t < t1) {
      const a = clamp((t - t0 + .05) / .12);
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.font = '800 64px "Baloo 2"'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const lines = wrap(CAPS[id], 900);
      lines.forEach((ln, i) => { const y = 1480 + (i - (lines.length - 1) / 2) * 74 - 8 * (1 - a); g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = INK; g.strokeText(ln, 540, y); g.fillStyle = '#ffffff'; g.fillText(ln, 540, y); });
      g.globalAlpha = 1;
    }
  }
}
function wrap(s, maxW) { const w = s.split(' '), out = []; let cur = ''; for (const x of w) { const tryS = cur ? cur + ' ' + x : x; if (g.measureText(tryS).width > maxW && cur) { out.push(cur); cur = x; } else cur = tryS; } if (cur) out.push(cur); return out; }

const SCN = { open: openShot, r1: r1Shot, groc: grocShot, tower: towerShot, react1: react1Shot, r2: r2Shot, path: pathShot, pile: pileShot, react2: react2Shot, r3: r3Shot, wedge: wedgeShot, react3: react3Shot, tie: tieShot, trophy: trophyShot, crack: crackShot, end: endShot };
window.DUR = DUR;
window.render = t => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const [id] = shotAt(t); (SCN[id] || endShot)(t);
  captions(t);
};
window.TEXTS = t => {
  const out = [];
  for (const [id, t0] of Object.entries(VO)) if (t >= t0 && t < CAPEND[id]) out.push({ id, text: CAPS[id], x0: 90, y0: 1400, x1: 990, y1: 1560 });
  const [s] = shotAt(t);
  if (['r1', 'r2', 'r3'].includes(s)) out.push({ id: 'round', text: 'ROUND', x0: 310, y0: 190, x1: 770, y1: 650 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 4', x0: 750, y0: 580, x1: 1020, y1: 720 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 5', x0: 100, y0: 210, x1: 980, y1: 390 });
  return out;
};
// sound events for the mixer
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  { t: T.band, type: 'rattle' }, { t: .9, type: 'thud' }, { t: T.slurp1, type: 'slurp' },
  { t: 3.6, type: 'cut' }, { t: T.bell1, type: 'bell' },
  { t: 5.85, type: 'cut' }, { t: T.bags, type: 'paper' },
  { t: 7.0, type: 'cut' }, { t: T.tower, type: 'thud' }, { t: T.tilt, type: 'rise' }, { t: T.sway, type: 'creak' },
  { t: 8.65, type: 'cut' }, { t: T.slurp2, type: 'slurp' },
  { t: 9.7, type: 'cut' }, { t: T.bell2, type: 'bell' },
  { t: 11.55, type: 'cut' }, { t: T.scrape1, type: 'scrape' }, { t: T.scrape2, type: 'scrape' },
  { t: 12.55, type: 'cut' }, { t: T.pile, type: 'thud' }, { t: T.ball, type: 'slidewhistle' },
  { t: 14.35, type: 'cut' }, { t: T.gulp, type: 'boing' },
  { t: 15.35, type: 'cut' }, { t: T.bell3, type: 'bell' }, { t: T.drag, type: 'scrape' },
  { t: T.cut, type: 'crunch' }, { t: T.tink1, type: 'tink' }, { t: T.tink2, type: 'tink' }, { t: T.creak, type: 'creak' },
  { t: 19.9, type: 'cut' }, { t: T.slurp3, type: 'slurp' },
  { t: 21.2, type: 'cut' }, { t: T.signUp, type: 'whoosh' }, { t: T.signFlip, type: 'whoosh' },
  { t: 23.4, type: 'cut' }, { t: T.trophyUp, type: 'whoosh' }, { t: T.gleam, type: 'gleam' },
  { t: 25.7, type: 'cut' }, { t: T.crack1, type: 'crack' }, { t: T.crack2, type: 'crack' }, { t: T.crack3, type: 'crack' }, { t: T.sting, type: 'sting' },
  { t: 27.2, type: 'cut' }, { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurp4, type: 'slurp' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
