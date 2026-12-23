// Kicked Out — Ep. 3 "Day 3" (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// Tank is Dez's cousin. 500 ft order, 20 ft garage: Grandma draws a line. Push-up war, Grandma rides Tank's back. Sign: WINNER KEEPS THE GARAGE.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset, bands } from './toon.js';
import { tx as TX } from './toon.js';
import { dez, tank, paintCan, grandma, tire, mower, C } from './cast.js';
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
const land = (t, tl) => { const u = t - tl; if (u < 0 || u > .5) return 1; return 1 - .22 * Math.exp(-u * 9) * Math.cos(u * 30); };
const shakeAt = (t, t0, a = 18, d = .35) => t >= t0 && t < t0 + d ? a * (1 - (t - t0) / d) : 0;
function starburst(x, y, r, n, col, rot = 0) { const p = []; for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * TAU, rr_ = i % 2 ? r * .55 : r; p.push([x + Math.cos(a) * rr_, y + Math.sin(a) * rr_]); } shape(p, { fill: col, lw: 7 }); }
function pop_(t, t0, d = .28) { return t < t0 ? 0 : back(clamp((t - t0) / d), 1.7); }
const sipAt = (t, ts) => t > ts - .3 && t < ts + .9 ? ss(seg(t, ts - .3, ts)) * (1 - ss(seg(t, ts + .6, ts + .9))) : 0;
const SLURPS = [T.slurp1, T.slurp2, T.slurp3, T.slurp4];
const gSip = t => Math.max(...SLURPS.map(s => sipAt(t, s)));

const PAL = { beige: '#e9d8b8', beigeS: '#d6c19a', conc: '#b9aa8f', concS: '#a39377', wood: '#b0763f', woodS: '#8f5a2c', hall: '#ffd98a', red: '#ff3b3b', gold: '#ffc23d', sky: ['#ffd38a', '#ffc27a', '#ffb06c', '#ff9f5e'] };
const DEZ = [520, 1420], GRAN = [850, 1430], DOOR = [90, 500, 250, 680];   // door x, y, w, h

// —— the garage ——
function garageBG(t, { open = 0, sign = 0, doorA = 0 } = {}) {
  screenRect(PAL.beige);
  shape(rect(-400, -600, 1880, 1780), { fill: PAL.beige, lw: 0, line: null, shade: () => { for (let i = 0; i < 6; i++) fillOnly(rect(-400 + i * 330, -600, 14, 1780), PAL.beigeS, { boil: .2 }); } });
  // pegboard with empty tool outlines (someone took the tools)
  shape(rect(400, 620, 600, 480), { fill: PAL.beigeS, lw: 7, shade: () => { for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) dot(440 + i * 100, 660 + j * 90, 6, '#b79f78'); } });
  for (const [x, y, w, h] of [[450, 680, 60, 200], [560, 700, 140, 50], [760, 680, 50, 220], [860, 720, 90, 90]]) shape(rr(x, y, w, h, 14), { fill: null, lw: 4, line: '#b79f78' });
  // DAY 3 sign
  if (sign > 0) { push(); translate(870, 700); rotate(-.06); scale(.5 * (.6 + .4 * sign)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 3', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  // inner door to the house (left)
  const [dx, dy, dw, dh] = DOOR;
  shape(rect(dx - 18, dy - 18, dw + 36, dh + 18), { fill: PAL.woodS, lw: 7 });
  shape(rect(dx, dy, dw, dh), { fill: PAL.hall, lw: 7 });
  if (doorA < 1) { push(); translate(dx, dy); scale(lerp(1, .12, doorA), 1); shape(rect(0, 0, dw, dh), { fill: PAL.wood, lw: 7, shade: () => fillOnly(rect(dw * .6, 0, dw * .4, dh), PAL.woodS, { boil: .3 }) }); dot(dw - 34, dh * .55, 12, '#ffc23d'); pop(); }
  // floor
  shape(rect(-400, 1180, 1880, 1000), { fill: PAL.conc, lw: 8, shade: () => fillOnly(ell(300, 1520, 200, 44, 30), PAL.concS, { boil: .3 }) });
}
function tankInDoor(t, { wave = 0, sm = .5 } = {}) {
  const [dx, dy, dw, dh] = DOOR;
  push();
  // crouched to fit: head just under the lintel
  const sTank = .52;
  const wv = wave ? Math.sin(q(t) * 14) * 30 : 0;
  clipRect(dx + 4, dy + 4, dw - 8, dh - 4, () => {
    tank({ x: dx + dw / 2, y: dy + 1160 * sTank + 140, s: sTank, lid: .35, look: [.6, .2], brow: .6, mouth: { o: .1, w: .9, sm }, armR: wave ? { h: [200, -1300 + wv], bend: -30 } : { h: [330, -640], bend: -40 }, armL: { h: [-330, -640], bend: 40 } });
  });
  pop();
}
function clipRect(x, y, w, h, fn) {
  const a = TX(x, y), b = TX(x + w, y + h);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.clip();
  fn(); g.restore();
}
function gran(t, extra = {}) { grandma({ x: GRAN[0], y: GRAN[1], s: 1.05, face: 1, sip: gSip(t), head: Math.sin(q(t) * 1.3) * .02, ...extra }); }


// —— Ep. 3 props ——
function chalkLine(k, x = 540) {
  if (k <= 0) return;
  const y0 = 1185, y1 = lerp(y0, 2000, k);
  stroke([[x - 4, y0], [x + 3, (y0 + y1) / 2], [x - 2, y1]], 16, { line: '#fbf7ea' });
}
function counter(x, y, n, k, col = PAL.gold) {
  if (k <= 0) return;
  push(); translate(x, y); scale(k); rotate(-.05);
  starburst(0, 0, 120, 10, col);
  text(String(n), 0, 6, { font: '400 92px "Bungee"', fill: PAL.red, outlineW: 0 });
  pop();
}
function orderPaper(x, y, a = 0, s = 1) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-150, -200, 300, 400, 10), { fill: C.paper, lw: 7, shade: () => fillOnly(rect(60, -210, 100, 420), C.paperS, { boil: .3 }) });
  text('RESTRAINING', 0, -140, { font: '800 38px "Baloo 2"', fill: INK });
  text('ORDER', 0, -96, { font: '800 38px "Baloo 2"', fill: INK });
  for (let i = 0; i < 3; i++) stroke([[-110, -40 + i * 30], [110, -40 + i * 30]], 4, { line: '#b9b0a0' });
  text('500 FT', 0, 100, { font: '400 70px "Bungee"', fill: PAL.red });
  pop();
}
function sign(x, y, flip = 1, s = 1) {   // flip 0 = back (blank cardboard), 1 = front
  push(); translate(x, y); scale(s * Math.max(.06, Math.abs(flip * 2 - 1)), s);
  stroke([[0, 120], [0, 330]], 16, { line: PAL.woodS });
  shape(spline([[-300, -150], [300, -160], [310, 140], [-300, 150]]), { fill: '#d6a86c', lw: 9, shade: () => fillOnly(rect(150, -170, 170, 330), '#c4935a', { boil: .3 }) });
  if (flip > .5) { text('WINNER KEEPS', 0, -50, { font: '400 74px "Bungee"', fill: INK }); text('THE GARAGE', 0, 60, { font: '400 82px "Bungee"', fill: PAL.red }); }
  pop();
}
// push-up: pivot at the feet on the floor (fx, fy). up 0 (down) .. 1 (arms straight). dir 1 = head to the right.
function pushup(fn, fx, fy, s, up, dir, extra = {}, rider = null) {
  const tilt = lerp(.3, .52, up), a = Math.PI / 2 - tilt, c = Math.cos(a), sn = Math.sin(a);
  const W_ = p => [p[0] * c - p[1] * sn, p[0] * sn + p[1] * c], I_ = w => [w[0] * c + w[1] * sn, -w[0] * sn + w[1] * c];
  const shR = fn === dez ? [[50, -258], [-50, -258]] : [[260, -1060], [-260, -1060]];
  const hand = sh => { const w = W_(sh); return I_([w[0] + (fn === dez ? 10 : 40), -6]); };
  push(); translate(fx, fy); scale(dir * s, s); rotate(a);
  const armR = { h: hand(shR[0]), bend: fn === dez ? -40 * (1 - up) - 8 : -60 * (1 - up) - 10 }, armL = { h: hand(shR[1]), bend: fn === dez ? -40 * (1 - up) - 8 : -60 * (1 - up) - 10 };
  fn({ x: 0, y: 0, s: 1, face: 1, armR, armL, ...extra });
  pop();
  if (rider) {   // Grandma's chair on Tank's back: back point in local, rider drawn upright in world
    const w = W_([-250, -900]);
    rider(fx + dir * s * w[0], fy + s * w[1] + 30);
  }
}
const rep = (t, t0, per = .42) => { if (t < t0) return 1; const u = ((t - t0) / per) % 1; return .5 + .5 * Math.cos(u * TAU); };

// —— shots ——
function openShot(t) {
  const u = ss(seg(t, .3, 3.4));
  cam(540, lerp(1060, 1080, u), lerp(1.04, 1.12, u), 0, shakeAt(t, .9, 10, .3), t);
  garageBG(t, { doorA: 1 });
  tankInDoor(t, { wave: t > T.wave && t < T.wave + 1.6, sm: .9 });
  push(); translate(DOOR[0], DOOR[1]); scale(.12, 1); shape(rect(0, 0, DOOR[2], DOOR[3]), { fill: PAL.wood, lw: 7 }); pop();
  gran(t);
  const m = talk(t);
  dez({ x: DEZ[0], y: DEZ[1], s: 1.12, face: -1, lid: .2, look: [.8, -.1], brow: .9, mouth: m.o > .05 ? { ...m, sm: -.3 } : { o: .1, w: .7, sm: -.5 }, blink: blink(t, 2.6), armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  if (by > -150) { shape(rect(-400, -800, 1880, by + 800), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 14; i++) fillOnly(rect(-400, by - 120 - i * 130, 1880, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(540, by - 900); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 120px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 3', 0, 80, { font: '400 100px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  if (t > .9 && t < 1.6) fillOnly(rect(-400, -800, 1880, 3000), `rgba(255,236,190,${.5 * (1 - seg(t, .9, 1.6))})`, { boil: 0 });
}
function paperShot(t) {
  cam(DEZ[0] + 30, DEZ[1] - 420, 1.9);
  garageBG(t);
  const m = talk(t), up = ss(seg(t, T.paperUp, T.paperUp + .3));
  const hy = lerp(-160, -330, up);
  dez({ x: DEZ[0], y: DEZ[1], s: 1.12, face: 1, lid: .2, look: [.6, -.3], brow: .7, mouth: m.o > .05 ? { ...m, sm: -.2 } : { o: 0, w: .7, sm: -.4 }, blink: blink(t, 2.4), armR: { h: [120, hy], bend: -40 }, armL: { h: [60, hy + 20], bend: 30 } });
  if (up > 0) orderPaper(DEZ[0] + 210, DEZ[1] + (hy - 60) * 1.12 + (1 - up) * 300, .06, .62);
  const k = pop_(t, T.stamp, .2);
  if (k > 0) { push(); translate(DEZ[0] + 330, DEZ[1] - 700); rotate(.2); scale(k); starburst(0, 0, 90, 9, '#ffe08a'); text('!', 0, 4, { font: '400 90px "Bungee"', fill: PAL.red }); pop(); }
}
function tinyShot(t) {
  cam(540, 1010, 1.0, 0, shakeAt(t, T.bonk, 14, .3), t);
  garageBG(t);
  // ceiling beam: the garage is low
  shape(rect(-400, 470, 1880, 70), { fill: PAL.woodS, lw: 8, shade: () => fillOnly(rect(-400, 515, 1880, 25), '#6f4420', { boil: .2 }) });
  const sq = t >= T.bonk ? land(t, T.bonk) * .97 : 1;
  tank({ x: 800, y: 1440, s: .66, sq, lid: .4, look: [-.7, .2], brow: .6, mouth: { o: .1, w: .9, sm: -.2 }, armR: { h: [330, -640], bend: -40 }, armL: { h: [-330, -640], bend: 40 } });
  if (t >= T.bonk && t < T.bonk + .6) { const k = pop_(t, T.bonk, .15); push(); translate(900, 520); scale(k); starburst(0, 0, 80, 8, '#ffe08a'); text('BONK', 0, 4, { font: '400 40px "Bungee"', fill: PAL.red }); pop(); }
  dez({ x: 300, y: 1440, s: .95, face: 1, lid: .3, look: [.9, -.5], brow: 1, mouth: { o: .15, w: .6, sm: -.5 }, blink: blink(t, 2.2), armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  // tape measure along the floor
  const k = ss(seg(t, T.tape, T.tape + .5));
  if (k > 0) { stroke([[150, 1560], [lerp(150, 930, k), 1560]], 22, { line: '#ffc23d' }); shape(rr(100, 1520, 80, 80, 14), { fill: '#ffc23d', lw: 6 }); if (k > .9) { push(); translate(540, 1640); text('20 FT', 0, 0, { font: '400 64px "Bungee"', fill: PAL.red, outlineW: 10, outlineCol: '#fbf7ea' }); pop(); } }
}
function react1Shot(t) {
  cam(DEZ[0] + 20, DEZ[1] - 420, 2.4, 0, 3, t);
  garageBG(t);
  const g_ = t >= T.gulp1 && t < T.gulp1 + .25;
  dez({ x: DEZ[0], y: DEZ[1], s: 1.1, face: 1, lid: 0, look: [.9, -.6], brow: 1.3, mouth: { o: g_ ? .1 : .3, w: .5, sm: -.8 }, sweat: q(t) * 2.5, pj: (hash(Math.floor(t * 12)) - .5) * 6, armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
}
function lineShot(t) {
  cam(700, 1180, 1.08);
  garageBG(t);
  const k = ss(seg(t, T.chalk0, T.chalk1));
  chalkLine(k);
  // Grandma, not getting up: chalk on the end of a long garden rake handle
  const tipY = lerp(1185, 1900, k);
  grandma({ x: 870, y: 1440, s: 1.0, face: -1, sip: sipAt(t, T.slurp2), head: 0 });
  stroke([[800, 1060], [545, tipY - 10]], 10, { line: PAL.wood });
  shape(rr(530, tipY - 28, 28, 40, 6), { fill: '#fbf7ea', lw: 5 });
}
function pushShot(t, n1, n2, t1, t2, lo) {
  cam(540, 1300, 1.22);
  garageBG(t);
  chalkLine(1);
  const sw = q(t) * 2;
  pushup(dez, 160, 1500, .95, rep(t, lo, .5), 1, { lid: .1, look: [.9, 0], brow: -.8, mouth: { o: .2, w: .6, sm: -.6 }, sweat: sw });
  pushup(tank, 960, 1500, .34, rep(t, lo + .1, .36), -1, { lid: .5, look: [.9, 0], brow: -1.2, mouth: { o: 0, w: .7, sm: .4 } });
  counter(270, 900, n1, pop_(t, t1));
  counter(810, 900, n2, pop_(t, t2));
}
function push1Shot(t) { pushShot(t, 10, 20, T.d10, T.t20, 11.7); }
function push2Shot(t) { pushShot(t, 50, 50, T.d50, T.t50, 14.5); }
function revealShot(t) {
  cam(760, 1230, lerp(1.4, 1.5, seg(t, 16.65, 19.2)), 0, shakeAt(t, T.cut + .05, 10, .25), t);
  garageBG(t);
  chalkLine(1);
  pushup(tank, 1040, 1500, .4, rep(t, 16.7, .7), -1, { lid: .6, look: [.9, 0], brow: -1, mouth: { o: 0, w: .7, sm: .5 } },
    (x, y) => grandma({ x, y, s: .5, face: -1, sip: sipAt(t, T.slurp3), head: Math.sin(q(t) * 1.3) * .02 }));
}
function react2Shot(t) {
  cam(DEZ[0] + 20, DEZ[1] - 420, 2.4, 0, 4, t);
  garageBG(t);
  const g_ = t >= T.gulp2 && t < T.gulp2 + .25;
  dez({ x: DEZ[0], y: DEZ[1], s: 1.1, face: 1, lid: 0, look: [.9, -.2], brow: 1.5, mouth: { o: g_ ? .2 : 1, w: .55, sm: -.5 }, sweat: q(t) * 3, pj: (hash(Math.floor(t * 12)) - .5) * 8, armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
}
function signShot(t) {
  cam(860, 1060, 1.5);
  garageBG(t);
  chalkLine(1);
  gran(t);
  const up = ss(seg(t, T.signUp, T.signUp + .5)), fl = ss(seg(t, T.signFlip, T.signFlip + .25));
  if (up > 0) sign(760, lerp(1500, 830, up), fl, .6);
}
function glareShot(t) {
  cam(540, 1060, 1.0, 0, shakeAt(t, T.sting, 12, .3), t);
  garageBG(t);
  chalkLine(1);
  dez({ x: 300, y: 1440, s: 1.05, face: 1, lid: .45, look: [.9, 0], brow: -1.2, mouth: talk(t).o > .05 ? { ...talk(t), sm: -.3 } : { o: 0, w: .7, sm: -.5 }, armR: { h: [90, -200], bend: 30 }, armL: { h: [-90, -200], bend: -30 } });
  tank({ x: 820, y: 1440, s: .5, face: -1, lid: .55, look: [.9, .1], brow: -1.4, nostril: Math.abs(Math.sin(q(t) * 6)), mouth: { o: 0, w: .7, sm: -.3 } });
  sign(540, 640, 1, .7);
  const k = pop_(t, T.sting, .2);
  if (k > 0 && t < T.sting + .8) { fillOnly(rect(-400, -800, 1880, 3000), `rgba(255,59,59,${.25 * (1 - seg(t, T.sting, T.sting + .8))})`, { boil: 0 }); }
}
function endShot(t) {
  cam(540, 1060, 1.04);
  garageBG(t, { sign: pop_(t, T.day) });
  chalkLine(1);
  gran(t);
  dez({ x: 290, y: 1430, s: 1.0, face: 1, lid: .45, look: [.9, 0], brow: -1.1, mouth: { o: 0, w: .7, sm: -.5 }, blink: blink(t, 2.5), armR: { h: [90, -200], bend: 30 }, armL: { h: [-90, -200], bend: -30 } });
  tank({ x: 590, y: 1440, s: .4, face: -1, lid: .55, look: [.9, .1], brow: -1.3, mouth: { o: 0, w: .7, sm: -.3 } });
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 4', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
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

const SCN = { open: openShot, paper: paperShot, tiny: tinyShot, react1: react1Shot, line: lineShot, push1: push1Shot, push2: push2Shot, reveal: revealShot, react2: react2Shot, sign: signShot, glare: glareShot, end: endShot };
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
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 3', x0: 750, y0: 520, x1: 1020, y1: 660 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 4', x0: 100, y0: 210, x1: 980, y1: 390 });
  return out;
};
// sound events for the mixer
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  { t: T.doorUp, type: 'rattle' }, { t: .9, type: 'thud' }, { t: T.wave, type: 'pop' }, { t: T.slurp1, type: 'slurp' },
  { t: 3.4, type: 'cut' }, { t: T.paperUp, type: 'paper' }, { t: T.stamp, type: 'stamp' },
  { t: 6.2, type: 'cut' }, { t: T.bonk, type: 'bonk' }, { t: T.tape, type: 'tape' },
  { t: 8.4, type: 'cut' }, { t: T.gulp1, type: 'gulp' },
  { t: 8.95, type: 'cut' }, { t: T.chalk0, type: 'chalk' }, { t: T.slurp2, type: 'slurp' },
  { t: 11.6, type: 'cut' }, { t: T.d10, type: 'pop' }, { t: T.t20, type: 'pop' },
  { t: 14.4, type: 'cut' }, { t: T.d50, type: 'pop' }, { t: T.t50, type: 'pop' },
  { t: T.cut + .05, type: 'thud' }, { t: T.slurp3, type: 'slurp' },
  { t: 19.2, type: 'cut' }, { t: T.gulp2, type: 'boing' },
  { t: 20.6, type: 'cut' }, { t: T.signUp, type: 'whoosh' }, { t: T.signFlip, type: 'whoosh' },
  { t: 23.3, type: 'cut' }, { t: T.sting, type: 'sting' },
  { t: 26.0, type: 'cut' }, { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurp4, type: 'slurp' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
