// Kicked Out — Ep. 2 "Day 2" (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// Dez improvises gym gear in Grandma's garage (paint cans → tire → lawnmower), Grandma doesn't look up, the doorbell rings… it's Tank: "Hi, Grandma."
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
const SLURPS = [T.slurp1, T.slurp2, T.slurp3];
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
  // DAY 2 sign
  if (sign > 0) { push(); translate(870, 700); rotate(-.06); scale(.5 * (.6 + .4 * sign)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 2', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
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

// —— shots ——
function openShot(t) {
  const u = ss(seg(t, .3, 4.3));
  cam(560, lerp(1080, 1120, u), lerp(1.0, 1.12, u), 0, shakeAt(t, .9, 10, .3), t);
  garageBG(t);
  gran(t);
  const m = talk(t), f = ss(seg(t, T.flex, T.flex + .3));
  const armR = f ? { h: [lerp(90, 120, f), lerp(-160, -420, f)], bend: lerp(10, 90, f) } : { h: [90, -160], bend: 10 };
  const armL = f ? { h: [lerp(-90, -120, f), lerp(-160, -420, f)], bend: lerp(-10, -90, f) } : { h: [-90, -160], bend: -10 };
  dez({ x: DEZ[0], y: DEZ[1], s: 1.15, face: 1, sq: land(t, T.flex + .3), lid: .1, look: [.2, -.1], brow: -.5, mouth: { ...m, sm: m.o > .05 ? .3 : .7 }, blink: blink(t, 2.6), armR, armL });
  // the big garage door rolling up (foreground) + sunlight
  const up = ei(seg(t, .35, 1.0));
  const by = lerp(1960, -200, up);
  if (by > -150) { shape(rect(-400, -800, 1880, by + 800), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 14; i++) fillOnly(rect(-400, by - 120 - i * 130, 1880, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(540, by - 900); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 120px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 2', 0, 80, { font: '400 100px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  if (t > .9 && t < 1.6) fillOnly(rect(-400, -800, 1880, 3000), `rgba(255,236,190,${.5 * (1 - seg(t, .9, 1.6))})`, { boil: 0 });
}
function emptyShot(t) {
  cam(600, 1020, lerp(1.32, 1.4, seg(t, 4.3, 6.6)));
  garageBG(t);
  const m = talk(t), sc = t > T.scratch ? Math.sin(q(t) * 16) * 18 : 0;
  dez({ x: DEZ[0], y: DEZ[1], s: 1.15, face: 1, lid: .3, look: [.8, -.6], brow: .8, mouth: { ...m, sm: -.3 }, blink: blink(t, 2.2, .4),
    armR: t > T.scratch ? { h: [40 + sc, -400], bend: -60 } : { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  // a single sad question mark
  const k = pop_(t, T.scratch + .2);
  if (k > 0) { push(); translate(700, 520); scale(k); text('?', 0, 0, { font: '400 130px "Bungee"', fill: PAL.red, outlineW: 10 }); pop(); }
}
function cansShot(t) {
  cam(520, 1130, 1.42);
  garageBG(t);
  const m = talk(t);
  let rep = 0; for (const c of [T.can0, T.can1]) if (t > c) rep = seg(t, c, c + .45);
  const tossed = t >= T.toss;
  const curl = tossed ? 0 : Math.sin(clamp(rep) * Math.PI);
  const hy = lerp(-150, -330, curl);
  const thr = seg(t, T.toss, T.toss + .2);
  const armR = tossed ? { h: [lerp(86, 40, thr), lerp(-330, -470, thr)], bend: -30 } : { h: [86, hy], bend: -30 };
  const armL = tossed ? { h: [lerp(-86, -40, thr), lerp(-330, -470, thr)], bend: 30 } : { h: [-86, hy], bend: 30 };
  dez({ x: DEZ[0], y: DEZ[1], s: 1.1, face: 1, lid: .55, look: [.3, .1], brow: -.2, mouth: m.o > .05 ? { ...m, sm: -.2 } : { o: 0, w: .7, sm: -.5 }, blink: blink(t, 2.1), armR, armL });
  if (!tossed) for (const sx of [-1, 1]) paintCan(DEZ[0] + sx * 86 * 1.1, DEZ[1] + (hy + 40) * 1.1, 0, .9, sx > 0 ? '#3fa7a0' : '#ff8a4c');
  else {
    const u = seg(t, T.toss, T.canLand);
    for (const sx of [-1, 1]) { const x = lerp(DEZ[0] + sx * 60, DEZ[0] - 520 + sx * 60, u), y = lerp(DEZ[1] - 520, DEZ[1] - 300, u) - Math.sin(u * Math.PI) * 520; if (u < 1) paintCan(x, y, u * 9 * sx, .9, sx > 0 ? '#3fa7a0' : '#ff8a4c'); }
    if (t >= T.canLand && t < T.canLand + .4) { const k = pop_(t, T.canLand, .15); push(); translate(160, 1100); scale(k); starburst(0, 0, 110, 9, '#ffe08a'); text('CLANG', 0, 4, { font: '400 54px "Bungee"', fill: PAL.red }); pop(); }
  }
}
function tireShot(t) {
  cam(520, 1100, 1.3, 0, shakeAt(t, T.tireUp, 12, .3), t);
  garageBG(t);
  const m = talk(t), s = 1.1;
  const up = ss(seg(t, T.tireUp - .25, T.tireUp));
  const jit = (hash(Math.floor(t * 12)) - .5) * 12 * (t > T.tire0 && t < T.tireUp ? 1 : .3);
  const hy = lerp(-200, -470, up);
  dez({ x: DEZ[0] + jit, y: DEZ[1], s, face: 1, sq: land(t, T.tireUp), lid: .1, look: [0, -.8 * up], brow: 1, mouth: m.o > .05 ? { ...m, sm: -.4 } : { o: .3, w: .6, sm: -.7 }, sweat: q(t) * 1.6,
    armR: { h: [110, hy], bend: -40 }, armL: { h: [-110, hy], bend: 40 } });
  tire(DEZ[0] + jit, DEZ[1] + (hy - 60) * s, Math.sin(q(t) * 3) * .05, .78);
}
function sipShot(t) {
  cam(840, 1010, 2.1);
  garageBG(t);
  gran(t);
}
function mowerShot(t) {
  const run = t >= T.mowStart ? 1 : 0;
  cam(520, lerp(1000, 980, seg(t, 12.4, 15.8)), lerp(1.12, 1.22, seg(t, 12.4, 15.8)), 0, run * 6 + shakeAt(t, T.mowStart, 20, .3), t);
  garageBG(t);
  const m = talk(t), s = 1.1;
  const up = ss(seg(t, T.mowUp, T.mowUp + .6));
  const hy = lerp(-200, -470, up);
  const jit = run ? (hash(Math.floor(t * 24)) - .5) * 16 : (hash(Math.floor(t * 12)) - .5) * 8;
  dez({ x: DEZ[0] + jit, y: DEZ[1], s, face: 1, lid: run ? 0 : .1, look: [0, -.9], brow: run ? 1.3 : 1, mouth: m.o > .05 ? { ...m, sm: -.2 } : { o: run ? .7 : .3, w: .7, sm: -.5 }, sweat: q(t) * 2, pj: run ? 3 : 0,
    armR: { h: [100, hy], bend: -40 }, armL: { h: [-100, hy], bend: 40 } });
  mower(DEZ[0] + jit + 40, DEZ[1] + (hy - 150) * s, Math.PI + .1, .95, run, t);
  const k = pop_(t, T.pr, .3);
  if (k > 0) { g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(780, 520); rotate(.12); scale(k); starburst(0, 0, 190, 11, '#ffe08a', t * .5); text('NEW', 0, -40, { font: '400 64px "Bungee"', fill: PAL.red }); text('PR!', 0, 40, { font: '400 96px "Bungee"', fill: PAL.red }); pop(); }
}
function shakeShot(t) {
  cam(DEZ[0] + 20, DEZ[1] - 440, 2.3, 0, 10, t);
  garageBG(t);
  const s = 1.1, hy = -470;
  dez({ x: DEZ[0], y: DEZ[1], s, face: 1, lid: 0, look: [.5, .2], brow: 1.4, mouth: { o: .25, w: 1.3, sm: .8 }, sweat: q(t) * 3, pj: 2, armR: { h: [100, hy], bend: -40 }, armL: { h: [-100, hy], bend: 40 } });
  mower(DEZ[0] + 40, DEZ[1] + (hy - 150) * s, Math.PI + .1, .95, 1, t);
}
function granShot(t) {
  cam(840, 1000, lerp(2.0, 2.15, seg(t, 16.6, 18.8)));
  garageBG(t);
  gran(t);
  // mower smoke drifting in from the left
  for (let i = 0; i < 5; i++) { const u = (t * .35 + i / 5) % 1; fillOnly(ell(lerp(560, 760, u), 760 - i * 30 - u * 60, 30 + u * 40, 24 + u * 30, 18), `rgba(200,195,210,${.55 * (1 - u)})`, { boil: .5 }); }
}
function bellShot(t) {
  cam(540, 1080, 1.0, 0, shakeAt(t, T.bell, 8, .25), t);
  garageBG(t);
  gran(t, { head: t > T.bell + .3 ? .12 : 0 });
  const s = 1.1, hy = -470, run = t < T.mowStop ? 1 : 0;
  dez({ x: DEZ[0], y: DEZ[1], s, face: -1, lid: 0, look: [.9, 0], brow: 1.2, mouth: talk(t).o > .05 ? { ...talk(t), sm: -.3 } : { o: .2, w: .6, sm: -.4 }, sweat: q(t) * 1.5, armR: { h: [100, hy], bend: -40 }, armL: { h: [-100, hy], bend: 40 } });
  mower(DEZ[0] - 40, DEZ[1] + (hy - 150) * s, Math.PI - .1, .95, run, t);
  const k = pop_(t, T.bell, .2);
  if (k > 0 && t < T.bell + 1.3) { push(); translate(215, 400); rotate(-.1); scale(k); text('DING', 0, 0, { font: '400 76px "Bungee"', fill: PAL.gold, outlineW: 12 }); pop(); }
  const k2 = pop_(t, T.bell + .45, .2);
  if (k2 > 0 && t < T.bell + 1.5) { push(); translate(300, 480); rotate(.08); scale(k2); text('DONG', 0, 0, { font: '400 76px "Bungee"', fill: PAL.gold, outlineW: 12 }); pop(); }
}
function doorShot(t) {
  cam(215, 900, lerp(1.35, 1.5, ss(seg(t, 21.0, 25.0))));
  garageBG(t, { doorA: ei(seg(t, T.doorOpen, T.doorOpen + .35)) });
  if (t >= T.doorOpen) tankInDoor(t, { wave: t > T.wave, sm: t > 22.9 ? .9 : .2 });
  // re-draw the open door leaf so it sits in front of Tank
  const [dx, dy, dw, dh] = DOOR, a = ei(seg(t, T.doorOpen, T.doorOpen + .35));
  if (a > 0) { push(); translate(dx, dy); scale(lerp(1, .12, a), 1); shape(rect(0, 0, dw, dh), { fill: PAL.wood, lw: 7 }); pop(); }
}
function gulpShot(t) {
  cam(DEZ[0], DEZ[1] - 420, 2.4, 0, 3, t);
  garageBG(t);
  const g_ = t >= T.gulp && t < T.gulp + .25, s = 1.1, hy = -470;
  dez({ x: DEZ[0], y: DEZ[1], s, face: -1, lid: 0, look: [.9, -.1], brow: 1.3, mouth: { o: g_ ? .1 : .35, w: .5, sm: -.8 }, sweat: q(t) * 2.5, pj: (hash(Math.floor(t * 12)) - .5) * 6, armR: { h: [100, hy], bend: -40 }, armL: { h: [-100, hy], bend: 40 } });
}
function endShot(t) {
  cam(540, 1060, 1.04);
  garageBG(t, { sign: pop_(t, T.day), doorA: 1 });
  tankInDoor(t, { wave: true, sm: .9 });
  push(); translate(DOOR[0], DOOR[1]); scale(.12, 1); shape(rect(0, 0, DOOR[2], DOOR[3]), { fill: PAL.wood, lw: 7 }); pop();
  gran(t, { head: .12 });
  const s = 1.1, hy = -470;
  dez({ x: DEZ[0], y: DEZ[1], s, face: -1, lid: 0, look: [.9, 0], brow: 1.2, mouth: { o: .3, w: .5, sm: -.6 }, sweat: q(t) * 1.5, pj: (hash(Math.floor(t * 12)) - .5) * 4, armR: { h: [100, hy], bend: -40 }, armL: { h: [-100, hy], bend: 40 } });
  mower(DEZ[0] - 40, DEZ[1] + (hy - 150) * s, Math.PI - .1, .95, 0, t);
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 3', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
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

const SCN = { open: openShot, empty: emptyShot, cans: cansShot, tire: tireShot, sip: sipShot, mower: mowerShot, shake: shakeShot, gran: granShot, bell: bellShot, door: doorShot, gulp: gulpShot, end: endShot };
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
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 2', x0: 750, y0: 520, x1: 1020, y1: 660 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 3', x0: 100, y0: 210, x1: 980, y1: 390 });
  return out;
};
// sound events for the mixer
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  { t: T.doorUp, type: 'rattle' }, { t: .9, type: 'thud' }, { t: T.flex, type: 'pop' },
  { t: 4.3, type: 'cut' }, { t: T.scratch + .2, type: 'boing' },
  { t: 6.6, type: 'cut' }, { t: T.can0, type: 'tick' }, { t: T.can1, type: 'tick' }, { t: T.toss, type: 'whoosh' }, { t: T.canLand, type: 'clang' },
  { t: 9.0, type: 'cut' }, { t: T.tire0, type: 'strain' }, { t: T.tireUp, type: 'thud' },
  { t: 11.6, type: 'cut' }, { t: T.slurp1, type: 'slurp' },
  { t: 12.4, type: 'cut' }, { t: T.mowUp, type: 'strain' }, { t: T.mowStart, type: 'vroom' }, { t: T.pr, type: 'pop' },
  { t: 15.8, type: 'cut' }, { t: 16.6, type: 'cut' }, { t: T.slurp2, type: 'slurp' },
  { t: T.bell, type: 'dingdong' },
  { t: 21.0, type: 'cut' }, { t: T.doorOpen, type: 'creak' },
  { t: 25.0, type: 'cut' }, { t: T.gulp, type: 'gulp' },
  { t: 26.2, type: 'cut' }, { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurp3, type: 'slurp' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
