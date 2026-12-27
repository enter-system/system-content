// Kicked Out — Ep. 6 "Day 6" (5 a.m.) (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// Grandma's training starts at 5 a.m.: she punches the bag Dez is holding (he lands in the neighbor's yard), lifts the bench with Tank still on it,
// whistles with a lemonade slurp, then reads the flyer: first round vs. the only woman who ever beat her — Tank's other grandma.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset, bands } from './toon.js';
import { dez, tank, grandma, clock, alarm, punchBag, bench, flyer, nanaHead, gnome, bush, C } from './cast.js';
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
const sipAt = (t, ts) => t > ts - .3 && t < ts + .9 ? ss(seg(t, ts - .3, ts)) * (1 - ss(seg(t, ts + .6, ts + .9))) : 0;
const SLURPS = [T.slurp1, T.slurp3];
const gSip = t => Math.max(...SLURPS.map(s => sipAt(t, s)));
const sweatDrop = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: C.sweat, lw: 5 });
const twinkleStar = (x, y, r, col) => shape([[x, y - r], [x + r * .27, y - r * .27], [x + r, y], [x + r * .27, y + r * .27], [x, y + r], [x - r * .27, y + r * .27], [x - r, y], [x - r * .27, y - r * .27]], { fill: col, lw: 4 });
// world point -> a character's local coords (origin at the feet)
const loc = (x0, y0, s, face, wx, wy) => [(wx - x0) / (s * face), (wy - y0) / s];

const PAL = { wall: '#5d5a7e', wallS: '#504d70', conc: '#4f4b66', concS: '#433f58', peg: '#4f4c6c', pegD: '#6b6890', red: '#ff3b3b', gold: '#ffc23d',
  night: '#141633', night2: '#1d2048', snowN: '#9aa0d0', snowNS: '#8085b8', fence: '#4a4a78', fenceS: '#3c3c66', bulb: '#ffe6a0' };
const BULBS = ['#ff3b3b', '#ffc23d', '#5ee7ff', '#7be07a'];

// —— Christmas lights (still up from Christmas): sagging wire, bulbs that chase ——
function lights(pts, t, every = 70, sag = 26) {
  let k = 0; const ph = Math.floor(t * 3);
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag];
    stroke(quad(a, m, b, 16), 4);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / every));
    for (let j = 0; j < n; j++) {
      const u = (j + .5) / n, v = 1 - u, p = [v * v * a[0] + 2 * v * u * m[0] + u * u * b[0], v * v * a[1] + 2 * v * u * m[1] + u * u * b[1]];
      const col = BULBS[(k + ph) % 4], on = (k + ph) % 4 !== 3; k++;
      if (on) fillOnly(ell(p[0], p[1] + 14, 30, 30, 14), col, { alpha: .35, boil: 0 });
      shape(ell(p[0], p[1] + 14, 9, 13, 10), { fill: on ? col : '#5b5770', lw: 4 });
    }
  }
}
function nightSky(x, y, w, h, t, moon = null) {
  shape(rect(x, y, w, h), { fill: PAL.night, lw: 0, line: null, shade: () => { for (let i = 0; i < 26; i++) { const tw = (Math.floor(t * 6) + i) % 7 === 0; dot(x + hash(i * 3.7) * w, y + hash(i * 1.9) * h * .8, tw ? 5 : 3, '#fbf7ea'); } } });
  if (moon) { shape(ell(moon[0], moon[1], moon[2], moon[2], 30), { fill: '#fff2c4', lw: 6 }); fillOnly(ell(moon[0] + moon[2] * .45, moon[1] - moon[2] * .2, moon[2] * .85, moon[2] * .85, 30), PAL.night, { boil: .2 }); }
}
// —— Grandma's garage at 5 a.m.: dark, one bare bulb, the lights still up, night outside the window ——
function garage(t, { bulbOn = 1, window_ = 1, cone = 1 } = {}) {
  screenRect(PAL.wall);
  shape(rect(-900, -1200, 3000, 2380), { fill: PAL.wall, lw: 0, line: null, shade: () => { for (let i = 0; i < 9; i++) fillOnly(rect(-900 + i * 330, -1200, 14, 2380), PAL.wallS, { boil: .2 }); } });
  if (window_) {
    shape(rect(860, 560, 300, 260), { fill: PAL.night, lw: 8, shade: () => { nightSky(860, 560, 300, 260, t); fillOnly(rect(860, 760, 300, 70), PAL.snowN, { boil: .3 }); shape(ell(1100, 610, 26, 26, 20), { fill: '#fff2c4', lw: 4 }); fillOnly(ell(1112, 604, 22, 22, 20), PAL.night, { boil: .2 }); } });
    stroke([[1010, 560], [1010, 820]], 7); stroke([[860, 690], [1160, 690]], 7);
  }
  shape(rect(330, 640, 440, 400), { fill: PAL.peg, lw: 7, shade: () => { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) dot(370 + i * 90, 680 + j * 90, 6, PAL.pegD); } });
  for (const [x, y, w, h] of [[380, 700, 50, 170], [470, 720, 130, 44], [640, 700, 44, 200], [470, 820, 90, 90]]) shape(rr(x, y, w, h, 14), { fill: null, lw: 4, line: PAL.pegD });
  clock(200, 700, .9, 5);
  lights([[-700, 470], [-300, 470], [100, 470], [500, 470], [900, 470], [1300, 470], [1700, 470]], t, 80, 40);
  shape(rect(-900, 1180, 3000, 1400), { fill: PAL.conc, lw: 8, shade: () => { fillOnly(ell(300, 1560, 240, 44, 30), PAL.concS, { boil: .3 }); fillOnly(ell(1000, 1700, 260, 44, 30), PAL.concS, { boil: .3 }); } });
  // the bare bulb and its pool of light
  stroke([[640, -1200], [640, 360]], 5);
  if (bulbOn && cone) { fillOnly([[600, 400], [680, 400], [1300, 1440], [-20, 1440]], PAL.bulb, { alpha: .1, boil: 0 }); fillOnly(ell(640, 1440, 660, 70, 40), PAL.bulb, { alpha: .14, boil: .2 }); }
  if (bulbOn) fillOnly(ell(640, 400, 90, 90, 30), PAL.bulb, { alpha: .35, boil: 0 });
  shape(rr(622, 350, 36, 24, 6), { fill: '#8c88a0', lw: 5 });
  shape(ell(640, 400, 28, 32, 20), { fill: bulbOn ? '#fff6cf' : '#8c88a0', lw: 5 });
}
function hookBar(t) {   // the TikTok hook, screen space
  g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); rotate(-.02);
  shape(rr(-470, -88, 940, 176, 26), { fill: '#fbf7ea', lw: 8 });
  text("WHEN GRANDMA'S TRAINING", 0, -34, { font: '800 64px "Baloo 2"', fill: INK });
  text('STARTS AT 5 A.M.', 0, 40, { font: '800 64px "Baloo 2"', fill: PAL.red });
  pop();
}
function speedLines(t, x0, y0, n, len, ang = 0) { for (let i = 0; i < n; i++) { const y = y0 + (hash(i + Math.floor(t * 12)) - .5) * 260, x = x0 + hash(i * 3.3) * 80; stroke([[x, y], [x + Math.cos(ang) * len, y + Math.sin(ang) * len]], 5); } }
function rays(x, y, r0, r1, k, t) {
  if (k <= 0) return;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + q(t) * .6; fillOnly([[x + Math.cos(a - .07) * r0, y + Math.sin(a - .07) * r0], [x + Math.cos(a - .12) * r1, y + Math.sin(a - .12) * r1], [x + Math.cos(a + .12) * r1, y + Math.sin(a + .12) * r1], [x + Math.cos(a + .07) * r0, y + Math.sin(a + .07) * r0]], '#fff2a8', { alpha: .45 * k, boil: 0 }); }
}
function burst(t, t0, x, y, r, word, d = .5) { if (t < t0 || t > t0 + d) return; const k = pop_(t, t0, .12); push(); translate(x, y); rotate(hash(t0) - .5); scale(k); starburst(0, 0, r, 9, '#ffe08a'); if (word) text(word, 0, 4, { font: `400 ${Math.round(r * .42)}px "Bungee"`, fill: PAL.red }); pop(); }
function steam(x, y, t, k = 1) {   // Grandma is "already warmed up": she is steaming
  for (let i = 0; i < 3; i++) { const u = (q(t) * .9 + i / 3) % 1, xx = x + (i - 1) * 40, yy = y - u * 170;
    stroke([[xx, yy], [xx + 14 * Math.sin(u * 9 + i), yy - 30], [xx - 10 * Math.sin(u * 9 + i), yy - 60]], 6, { line: `rgba(240,236,255,${.85 * (1 - u) * k})`, boil: .6 }); }
}
function zzz(x, y, t) { for (let i = 0; i < 3; i++) { const u = (q(t) * .5 + i / 3) % 1; text('z', x + u * 60 + i * 6, y - u * 120, { font: `400 ${Math.round(30 + 26 * u)}px "Bungee"`, fill: `rgba(251,247,234,${1 - u})`, outlineW: 8, outlineCol: `rgba(27,20,34,${1 - u})` }); } }
function plateEnd(x, y, s = 1) {   // a 45 lb plate seen end-on (the bar points at the camera)
  push(); translate(x, y); scale(s);
  shape(ell(0, 0, 120, 120, 40), { fill: C.iron, lw: 8, shade: () => fillOnly(ell(40, 30, 100, 110, 30), C.ironS, { boil: .3 }) });
  shape(ell(0, 0, 70, 70, 30), { fill: null, lw: 5, line: '#6b6680' });
  text('45', 0, -88, { font: '400 30px "Bungee"', fill: '#e9e4f5' });
  shape(ell(0, 0, 22, 22, 16), { fill: '#b9b4c6', lw: 5 });
  pop();
}
// Tank lying on his back on the bench (head left), the plate in his good hand. (cx, floor) = the bench. press 0..1 = bar height
const TS = .36;
function benchRig(cx, floor, t, { press = 0, face = {}, tilt = 0 } = {}) {
  push(); translate(cx, floor - 150); rotate(tilt); translate(-cx, -(floor - 150));
  bench(cx, floor, 1);
  const ox = cx + 600 * TS - 40, oy = floor - 190 - 290 * TS;
  const bx = cx - 70, by = oy - 170 - press * 70;
  const hL = [-(by + 30 - oy) / TS, (bx - ox) / TS];
  push(); translate(ox, oy); rotate(-Math.PI / 2);
  tank({ x: 0, y: 0, s: TS, face: 1, pjs: 1, sling: 1, lid: .4, look: [.2, -.6], brow: .6, mouth: { o: 0, w: .7, sm: .6 }, armL: { h: hL, bend: 50 }, armR: { h: [380, -760], bend: -30 }, ...face });
  pop();
  plateEnd(bx, by, .8);
  pop();
  return { bx, by, ox, oy };
}

// —— shots ——
function openShot(t) {
  cam(640, 1040, .88, 0, shakeAt(t, .9, 10, .3), t);
  garage(t, { bulbOn: t > T.bulb });
  const gx = 1090;
  grandma({ x: gx, y: 1440, s: 1.05, face: 1, sip: gSip(t), head: Math.sin(q(t) * 1.3) * .02 });
  steam(gx, 870, t);
  for (let i = 0; i < 2; i++) sweatDrop(gx - 90 + i * 150, 930 + ((q(t) * 1.5 + i * .5) % 1) * 40, .9);
  const ringing = t < T.slap, sl = t >= T.slap && t < T.slap + .3;
  const hand = sl ? loc(300, 1440, 1.05, 1, 480, 1300) : [80, -160];
  dez({ x: 300, y: 1440, s: 1.05, face: 1, lid: t < T.slap + .4 ? .8 : .7, look: [.6, .4], brow: .6, mouth: { o: .08, w: .6, sm: -.4, skew: .2 }, blink: false, tilt: .12, armR: { h: hand, bend: 20 }, armL: { h: [-90, -160], bend: -10 } });
  alarm(480, 1440, .9, ringing ? Math.sin(q(t) * 40) : 0);
  burst(t, T.slap, 480, 1300, 50, 'SLAP', .3);
  if (t > 1.6) zzz(380, 900, t);
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(640, 1040, .88);
  if (by > -150) { shape(rect(-900, -1200, 3000, by + 1200), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900, by - 120 - i * 130, 3000, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(640, by - 1000); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 130px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 6', 0, 90, { font: '400 110px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  if (t > .9 && t < 1.6) fillOnly(rect(-900, -1200, 3000, 3600), `rgba(255,236,190,${.45 * (1 - seg(t, .9, 1.6))})`, { boil: 0 });
  hookBar(t);
}
function pajamasShot(t) {
  cam(700, 1060, 1.0);
  garage(t);
  const w = eo(seg(t, T.shuffle, 5.1)), step = w < 1 ? Math.floor(t * 6) % 2 : 0, x = lerp(1300, 820, w);
  const yw = seg(t, T.yawn, T.yawn + .8), yo = yw > 0 && yw < 1 ? Math.sin(yw * Math.PI) : 0;
  tank({ x, y: 1440 - step * 8, s: .45, face: -1, pjs: 1, sling: 1, lid: .75 - yo * .5, look: [.3, .2], brow: .3, mouth: { o: yo * .9, w: .6, sm: -.2 }, armR: { h: [200, -760], bend: -40 }, armL: { h: [-330, -660 - yo * 500], bend: 40 } });
  dez({ x: 280, y: 1440, s: 1.05, face: 1, lid: .7, look: [.9, -.1], brow: .4, mouth: { o: 0, w: .6, sm: -.5 }, tilt: .08, armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  if (t > 5.0) zzz(380, 960, t);
}
const BAG = [560, 690];
function bagShot(t) {
  cam(520, 1060, 1.05, 0, shakeAt(t, T.punch, 22, .35), t);
  garage(t);
  const hit = t >= T.punch, sw = hit ? -.55 * eo(seg(t, T.punch, T.punch + .2)) : Math.sin(q(t) * 3) * .02;
  punchBag(BAG[0], BAG[1], 1, sw, hit ? 1 : 0);
  // Grandma: knuckle cracks, wind-up, punch (never stands up)
  const gx = 230, wind = seg(t, 8.5, 8.75);
  if (t < 8.45) grandma({ x: gx, y: 1440, s: 1.05, face: -1, crack: 1, crackPush: Math.max(...[T.crack1, T.crack2].map(c => t > c && t < c + .2 ? 1 : 0)) });
  else {
    const tgt = hit ? loc(gx, 1440, 1.05, -1, 480, 1060) : [lerp(-60, 40, wind), lerp(-320, -300, wind)];
    grandma({ x: gx, y: 1440, s: 1.05, face: -1, sip: 0, hold: tgt, holdBend: hit ? 0 : 40 });
  }
  if (t < T.punch) {
    const hx = BAG[0] + 70;
    dez({ x: 720, y: 1440, s: 1.05, face: -1, lid: .2, look: [.9, .2], brow: 1.2, mouth: { o: .25, w: .7, sm: -.7 }, sweat: q(t) * 2, armR: { h: loc(720, 1440, 1.05, -1, hx - 10, 1010), bend: -20 }, armL: { h: loc(720, 1440, 1.05, -1, hx, 1080), bend: 20 } });
  } else {   // launched to the right, spinning
    const u = seg(t, T.punch, 9.05), x = lerp(720, 1500, eo(u)), y = 1440 - Math.sin(u * 1.3) * 400;
    push(); translate(x, y - 200); rotate(u * 5); translate(0, 200);
    dez({ x: 0, y: 0, s: 1.05, face: -1, lid: 0, look: [0, -.8], brow: 1.5, mouth: { o: 1, w: .6, sm: -.5 }, armR: { h: [100, -420], bend: 0 }, armL: { h: [-100, -420], bend: 0 }, legL: [-30, 0], legR: [30, 0] });
    pop();
    speedLines(t, x - 380, y - 300, 6, 260, 0);
  }
  burst(t, T.punch, 470, 1060, 110, 'POW', .35);
  for (const c of [T.crack1, T.crack2]) burst(t, c, 140, 1110, 40, '', .2);
}
function exterior(t) {
  screenRect(PAL.night);
  nightSky(-300, -300, 1700, 1800, t, [860, 420, 70]);
  // the house with the garage door open (the only light on the street)
  shape([[-160, 1000], [600, 1000], [220, 690]], { fill: '#6e3a30', lw: 8 });
  shape(rect(-120, 990, 680, 470), { fill: PAL.wall, lw: 8 });
  shape(rect(30, 1110, 410, 350), { fill: '#ffd98a', lw: 8 });
  fillOnly([[30, 1460], [440, 1460], [600, 1640], [-120, 1640]], '#ffd98a', { alpha: .35, boil: 0 });
  grandma({ x: 300, y: 1450, s: .42, face: -1, hold: [-230, -360] });   // tiny Grandma in the doorway, fist still out
  // the fence and the neighbor's bush
  bush(1000, 1450, .9);
  for (let x = 640; x < 1240; x += 62) shape(spline([[x, 1250], [x + 22, 1220], [x + 44, 1250], [x + 44, 1460], [x, 1460]]), { fill: PAL.fence, lw: 6 });
  stroke([[620, 1300], [1240, 1300]], 10, { line: PAL.fenceS }); stroke([[620, 1400], [1240, 1400]], 10, { line: PAL.fenceS });
  shape(rect(-400, 1450, 1900, 600), { fill: PAL.snowN, lw: 8, shade: () => fillOnly(ell(700, 1560, 400, 40, 30), PAL.snowNS, { boil: .3 }) });
}
function launchShot(t) {
  cam(540, 960, 1.0, 0, shakeAt(t, T.land - .05, 10, .3), t);
  exterior(t);
  const u = seg(t, T.fly, T.land - .05);
  if (u < 1) {
    const x = lerp(400, 1000, u), y = lerp(1280, 1300, u) - Math.sin(u * Math.PI) * 720;
    push(); translate(x, y); rotate(u * 9); translate(0, 60);
    dez({ x: 0, y: 0, s: .34, face: 1, lid: 0, look: [0, -.8], brow: 1.5, mouth: { o: 1, w: .6, sm: -.5 }, armR: { h: [100, -420], bend: 0 }, armL: { h: [-100, -420], bend: 0 }, legL: [-30, 0], legR: [30, 0] });
    pop();
    const a = Math.atan2(Math.cos(u * Math.PI) * -720, 600) + Math.PI;
    for (let i = 0; i < 4; i++) { const k = (i + 1) * 38; stroke([[x + Math.cos(a) * k, y + Math.sin(a) * k + (i - 1.5) * 18], [x + Math.cos(a) * (k + 70), y + Math.sin(a) * (k + 70) + (i - 1.5) * 18]], 5, { line: '#fbf7ea' }); }
  }
  if (t > T.land - .05) for (let i = 0; i < 6; i++) { const k = seg(t, T.land - .05, T.land + .5); dot(1000 + Math.cos(-2.6 + i * .45) * 160 * k, 1200 + Math.sin(-2.6 + i * .45) * 90 * k + 140 * k * k, 9, i % 2 ? C.leaf : '#2f6f3a'); }
}
function yardShot(t) {
  cam(540, 1080, 1.0);
  screenRect(PAL.night); nightSky(-300, -300, 1700, 1500, t, [880, 420, 60]);
  for (let x = -60; x < 1200; x += 70) shape(spline([[x, 960], [x + 25, 930], [x + 50, 960], [x + 50, 1330], [x, 1330]]), { fill: PAL.fence, lw: 6 });
  stroke([[-80, 1020], [1200, 1020]], 12, { line: PAL.fenceS }); stroke([[-80, 1230], [1200, 1230]], 12, { line: PAL.fenceS });
  shape(rect(-400, 1320, 1900, 800), { fill: PAL.snowN, lw: 8, shade: () => fillOnly(ell(300, 1560, 400, 40, 30), PAL.snowNS, { boil: .3 }) });
  const up = t >= T.popup, sh = up ? 0 : (t < T.land + .4 ? 1 : .4) * Math.sin(q(t) * 30);
  if (!up) {   // legs sticking out of the bush, kicking
    const k = Math.floor(t * 8) % 2;
    push(); translate(540, 960); rotate(Math.PI + .1);
    dez({ x: 0, y: 0, s: 1.05, face: 1, legL: [k ? -20 : 10, k ? 10 : 0], legR: [k ? 10 : 30, k ? 0 : 14], armR: { h: [80, -160] }, armL: { h: [-80, -160] } });
    pop();
  } else {
    const r = back(seg(t, T.popup, T.popup + .25), 2);
    dez({ x: 540, y: lerp(1560, 1330, r), s: 1.05, face: 1, leaf: 1, lid: .2, look: [Math.cos(q(t) * 9) * .8, Math.sin(q(t) * 9) * .8], brow: .6, mouth: { o: .2, w: .7, sm: -.3, skew: Math.sin(q(t) * 6) * .3 }, armR: { h: [130, -230], bend: 10 }, armL: { h: [-130, -230], bend: -10 } });
    if (t > T.twinkle) for (let i = 0; i < 3; i++) { const a = q(t) * 4 + i * TAU / 3; push(); translate(540 + Math.cos(a) * 110, 860 + Math.sin(a) * 30); twinkleStar(0, 0, 22, PAL.gold); pop(); }
  }
  bush(540, 1450, 1.25, sh);
  gnome(880, 1460, 1.4, up ? [-.8, -.3] : [-.8, .1]);
}
function benchShot(t) {
  cam(580, 1120, 1.1);
  garage(t);
  shape(rr(400, 800, 30, 640, 8), { fill: '#4a4558', lw: 6 });   // rack upright
  const rep = Math.max(...[T.rep1, T.rep2].map(r => t > r - .3 && t < r + .3 ? Math.sin(seg(t, r - .3, r + .3) * Math.PI) : 0));
  benchRig(520, 1440, t, { press: 1 - rep * .8, face: { lid: .45, mouth: { o: 0, w: .8, sm: .8 } } });
  grandma({ x: 940, y: 1440, s: 1.05, face: 1, sip: sipAt(t, 13.6), head: 0 });
}
const GX = 780;
function liftShot(t) {
  const hv = t >= T.heave;
  cam(640, 1010, .92, 0, shakeAt(t, T.heave + .12, 26, .45), t);
  garage(t);
  shape(rr(400, 800, 30, 640, 8), { fill: '#4a4558', lw: 6 });
  const u = back(seg(t, T.heave, T.heave + .3), 1.3), top = loc(GX, 1440, 1.05, 1, GX - 20, 760);
  const cx = lerp(520, GX - 20, u), fl = lerp(1440, 880, u);
  rays(cx, fl - 240, 120, 700, hv ? 1 : 0, t);
  const reach = seg(t, T.grab, T.heave);
  const hand = hv ? loc(GX, 1440, 1.05, 1, cx, fl - 120) : [lerp(-60, (560 - GX) / 1.05, eo(reach)), lerp(-300, (1320 - 1440) / 1.05, eo(reach))];
  const shocked = hv ? { lid: 0, look: [0, -1], brow: 1.6, mouth: { o: .9, w: .6, sm: -.6 } } : { lid: .45, mouth: { o: 0, w: .8, sm: .8 } };
  benchRig(cx, fl, t, { press: hv ? .2 : 1, face: shocked, tilt: hv ? Math.sin(q(t) * 5) * .03 : 0 });
  grandma({ x: GX, y: 1440, s: 1.05, face: 1, sip: 0, hold: hand, holdBend: hv ? -5 : 30 });
  if (hv) for (let i = 0; i < 3; i++) sweatDrop(cx - 120 + i * 90, fl - 420 + ((q(t) * 2 + i * .3) % 1) * 50, 1);
  if (t > T.heave && t < T.heave + .5) for (let i = 0; i < 5; i++) { const k = seg(t, T.heave, T.heave + .5); fillOnly(ell(520 + (i - 2) * 90 * (1 + k), 1430 - k * 30, 50 * (1 - k * .5), 26, 14), '#8c88a0', { alpha: .7 * (1 - k), boil: .4 }); }
  void top;
}
function gaspShot(t) {
  cam(300, 1010, 2.0, 0, 3, t);
  garage(t, { cone: 0 });
  const lf = seg(t, T.gasp, T.gasp + .6);
  dez({ x: 300, y: 1440, s: 1.05, face: 1, leaf: lf > 0 ? 0 : 1, lid: 0, look: [.6, -.9], brow: 1.6, mouth: { o: 1, w: .55, sm: -.6 }, pj: (hash(Math.floor(t * 12)) - .5) * 6, armR: { h: [90, -200], bend: 20 }, armL: { h: [-90, -200], bend: -20 } });
  if (lf > 0 && lf < 1) { push(); translate(320 + lf * 60, 900 - Math.sin(lf * Math.PI) * 120 + lf * 60); rotate(lf * 6); shape(spline([[-34, 0], [0, -22], [34, 0], [0, 22]]), { fill: C.leaf, lw: 5 }); pop(); }
}
function whistleShot(t) {
  cam(750, 940, 1.8, 0, 2, t);
  garage(t, { cone: 0 });
  const sip = ss(seg(t, T.sip - .3, T.sip)) * (1 - ss(seg(t, 21.0, 21.2)));
  benchRig(GX - 20, 880, t, { press: .2, face: { lid: 0, look: [0, -1], brow: 1.6, mouth: { o: .9, w: .6, sm: -.6 } }, tilt: Math.sin(q(t) * 5) * .02 });
  grandma({ x: GX, y: 1440, s: 1.05, face: 1, sip, hold: loc(GX, 1440, 1.05, 1, GX - 20, 760), holdBend: -5 });
  const k = seg(t, T.longslurp, 21.1);
  if (k > 0 && k < 1) {   // the "whistle": a long slurp, letters stretching out
    const word = 'SL' + 'U'.repeat(1 + Math.floor(k * 6)) + 'RP';
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 1480); rotate(-.05);
    text(word, 0, 0, { font: '400 92px "Bungee"', fill: '#ffe08a', outlineW: 14, outlineCol: INK });
    pop();
  }
}
function attnShot(t) {
  cam(560, 1080, 1.1);
  garage(t);
  const sn = back(seg(t, T.snap, T.snap + .15), 2), sq = 1 + .06 * Math.sin(seg(t, T.snap, T.snap + .3) * Math.PI * 3) * (1 - seg(t, T.snap, T.snap + .3));
  dez({ x: 330, y: 1440, s: 1.05, face: 1, sq, leaf: 1, lid: 0, look: [.2, -.2], brow: -.4, mouth: { o: 0, w: .6, sm: -.2 }, armR: { h: [lerp(80, 40, sn), lerp(-160, -430, sn)], bend: -50 }, armL: { h: [-70, -110], bend: 0 } });
  tank({ x: 780, y: 1440, s: .45, sq, face: -1, pjs: 1, sling: 1, lid: 0, look: [.3, -.3], brow: -.2, mouth: { o: 0, w: .6, sm: -.2 }, armR: { h: [200, -760], bend: -40 }, armL: { h: [lerp(-330, -95, sn), lerp(-640, -1300, sn)], bend: lerp(40, 70, sn) } });
  if (t > T.snap) for (const [x, y] of [[330, 880], [780, 790]]) { push(); translate(x, y); scale(pop_(t, T.snap, .15)); text('!', 0, 0, { font: '400 80px "Bungee"', fill: PAL.gold, outlineW: 10 }); pop(); }
}
const FL = [470, 900, .9];
function flyerShot(t) {
  const p = eio(seg(t, T.push, T.push + .6)), st = t > T.sting ? .15 * back(seg(t, T.sting, T.sting + .2)) : 0;
  cam(lerp(640, FL[0], p), lerp(1020, 980, p), lerp(1.15, 2.0, p) + st, 0, shakeAt(t, T.sting, 18, .4), t);
  garage(t);
  const un = eo(seg(t, T.unroll, T.unroll + .35));
  grandma({ x: GX, y: 1440, s: 1.05, face: 1, sip: sipAt(t, 23.4), hold: loc(GX, 1440, 1.05, 1, FL[0] + 225, FL[1] + 80), holdBend: 20 });
  flyer(FL[0], FL[1], FL[2], -.03, un);
  if (t > T.sting && t < T.sting + .8) fillOnly(rect(-900, -1200, 3000, 3600), `rgba(255,59,59,${.25 * (1 - seg(t, T.sting, T.sting + .8))})`, { boil: 0 });
}
function paleShot(t) {
  cam(780, 880, 1.9, 0, shakeAt(t, T.pale, 10, .3), t);
  garage(t, { cone: 0 });
  const pl = t < T.pale ? 0 : (t < T.pale + .25 ? (Math.floor(t * 24) % 2) : 1);
  const gl = t > T.gulp && t < T.gulp + .3;
  tank({ x: 780, y: 1440, s: .45, face: -1, pjs: 1, sling: 1, pale: pl, lid: 0, look: [-.8, -.1], brow: 1.5, mouth: { o: gl ? .0 : .2 + .05 * Math.sin(q(t) * 40), w: .4, sm: -.6 }, armR: { h: [200, -760], bend: -40 }, armL: { h: [-330, -660], bend: 40 } });
  if (pl) for (let i = 0; i < 3; i++) sweatDrop(720 + i * 60, 830 + ((q(t) * 1.5 + i * .4) % 1) * 40, .8);
  burst(t, T.gulp, 885, 995, 40, 'GULP', .45);
  const b = pop_(t, T.bubble, .25);
  if (b > 0) {   // he pictures her
    for (const [x, y, r] of [[700, 860, 10], [680, 830, 16]]) shape(ell(x, y, r * b, r * b, 14), { fill: '#fbf7ea', lw: 5 });
    push(); translate(610, 720); scale(b);
    shape(ell(0, 0, 120, 110, 30), { fill: '#fbf7ea', lw: 6 });
    nanaHead(0, 10, .9, [.6, 0]);
    pop();
  }
}
function endShot(t) {
  cam(540, 1060, 1.04);
  garage(t);
  push(); translate(330, 760); rotate(-.06); flyer(0, 0, .42, 0, 1); pop();   // pinned to the wall
  stroke([[330, 620], [330, 612]], 10, { line: PAL.red });
  const sk = pop_(t, T.day);
  if (sk > 0) { push(); translate(900, 690); rotate(-.06); scale(.5 * (.6 + .4 * sk)); shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 6', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  grandma({ x: 800, y: 1440, s: 1.05, face: 1, sip: gSip(t), head: Math.sin(q(t) * 1.3) * .02 });
  steam(800, 870, t, .6);
  dez({ x: 200, y: 1430, s: 1.0, face: 1, leaf: 1, lid: .5, look: [.9, -.2], brow: 1.3, mouth: { o: .3, w: .5, sm: -.7 }, blink: blink(t, 2.5), armR: { h: [80, -160], bend: 10 }, armL: { h: [-80, -160], bend: -10 } });
  tank({ x: 450, y: 1440, s: .4, face: -1, pjs: 1, sling: 1, pale: 1, lid: .2, look: [-.9, -.1], brow: 1.4, mouth: { o: .25, w: .45, sm: -.6 }, armR: { h: [200, -760], bend: -40 } });
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 320); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 7', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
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

const SCN = { open: openShot, pajamas: pajamasShot, bag: bagShot, launch: launchShot, yard: yardShot, bench: benchShot, lift: liftShot, gasp: gaspShot, whistle: whistleShot, attn: attnShot, flyer: flyerShot, pale: paleShot, end: endShot };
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
  if (s === 'open') out.push({ id: 'hook', text: "WHEN GRANDMA'S TRAINING STARTS AT 5 A.M.", x0: 70, y0: 212, x1: 1010, y1: 388 });
  if (s === 'flyer' && t > T.unroll + .35) out.push({ id: 'flyer', text: 'SENIOR ARM WRESTLING CHAMPIONSHIP ROUND 1 VS. NANA UNDEFEATED', x0: 85, y0: 400, x1: 1000, y1: 1400 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 6', x0: 770, y0: 500, x1: 1060, y1: 660 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 7', x0: 100, y0: 230, x1: 980, y1: 410 });
  return out;
};
// sound events for the mixer (music is written last, in mix.py, from these same times)
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  ...SHOTS.filter(s => s[1] > 0 && s[0] !== 'x').map(s => ({ t: s[1], type: 'cut' })),
  { t: 0.0, type: 'ring' }, { t: T.band, type: 'rattle' }, { t: T.bulb, type: 'thud' }, { t: T.bulb, type: 'tick' }, { t: T.slap, type: 'clap' }, { t: T.slurp1, type: 'slurp' },
  { t: T.shuffle, type: 'shuffle' }, { t: T.yawn, type: 'breath' },
  { t: T.crack1, type: 'crack' }, { t: T.crack2, type: 'crack' }, { t: 8.5, type: 'whoosh' }, { t: T.punch, type: 'punch' }, { t: T.punch + .05, type: 'fallwhistle' },
  { t: T.fly, type: 'fallwhistle' }, { t: T.land - .05, type: 'rustle' }, { t: T.popup, type: 'boing' }, { t: T.twinkle, type: 'twinkle' },
  { t: T.rep1, type: 'clang' }, { t: T.rep2, type: 'clang' }, { t: 13.6, type: 'slurp' },
  { t: T.grab, type: 'strain' }, { t: T.heave, type: 'rise' }, { t: T.heave + .12, type: 'slam' }, { t: T.heave + .3, type: 'gleam' },
  { t: T.gasp, type: 'sniff' },
  { t: T.longslurp, type: 'longslurp' },
  { t: T.snap, type: 'clap' }, { t: T.snap, type: 'boing' },
  { t: T.unroll, type: 'paper' }, { t: 23.4, type: 'slurp' }, { t: T.push, type: 'rise' }, { t: T.sting, type: 'sting' },
  { t: T.pale, type: 'drain' }, { t: T.bubble, type: 'pop' }, { t: T.gulp, type: 'gulp' },
  { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.slurp3, type: 'slurp' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
