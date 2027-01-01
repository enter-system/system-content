// Kicked Out — Ep. 11 "Day 11" (Sci-Fi Sitcom Toon look, vertical 1080×1920, 24 fps)
// New Year's Day in the spotless garage (one garage, no chalk line). The four are a team now and need a name and a look.
// Grandma knits matching headbands: Dez's is enormous (covers his whole face), Tank's is tiny (a ring on top of his tiny head).
// The grandmas argue silently over the team flag (half lemonade, half iced tea), slurps as arguments, louder each time.
// Three-legged race practice: Tank walks, Dez dangles off his ankle like a keychain. Reaction close-ups, deadpan slurps.
// The sign flips: "THE GARAGE". Hard music cut. The referee unrolls the bracket: round one is the Pump House, the gym that kicked Dez out in Ep. 1.
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset } from './toon.js';
import { dez, tank, grandma, nana, referee, paintCan, drink, knitBand, teamFlag, scroll, pumpLogo, KNIT, C } from './cast.js';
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

const PAL = { beige: '#e9d8b8', beigeS: '#d6c19a', conc: '#b9aa8f', concS: '#a39377', wood: '#b0763f', woodS: '#8f5a2c', hall: '#ffd98a', red: '#ff3b3b', gold: '#ffc23d', dust: '#cbbd9f' };
const FL = 1440, RY = 1300, DOOR = [70, 500, 250, 680];
const KON = 6.5;                      // from here on everyone wears Grandma's headbands
const kn = t => t >= KON ? 1 : 0;

// —— the garage (spotless, no chalk line). signK 0 = "TEAM ???", 1 = flipped to "THE GARAGE" ——
function garage(t, { sign = 1, signK = null, doorA = 0, bench = 1 } = {}) {
  screenRect(PAL.beige);
  shape(rect(-600, -800, 2280, 1980), { fill: PAL.beige, lw: 0, line: null, shade: () => { for (let i = 0; i < 8; i++) fillOnly(rect(-600 + i * 330, -800, 14, 1980), PAL.beigeS, { boil: .2 }); } });
  shape(rect(420, 640, 560, 280), { fill: PAL.beigeS, lw: 7, shade: () => { for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) dot(460 + i * 95, 680 + j * 85, 6, '#b79f78'); } });
  for (const [x, y, w, h] of [[470, 690, 60, 180], [580, 710, 140, 50], [770, 690, 50, 200], [870, 730, 80, 80]]) shape(rr(x, y, w, h, 14), { fill: null, lw: 4, line: '#b79f78' });
  // paper streamers: it's New Year's Day
  for (let i = 0; i < 7; i++) { const x0 = -40 + i * 190; stroke(quad([x0, 200], [x0 + 95, 270 + (i % 2) * 30], [x0 + 190, 200]), 10, { line: ['#ff9ecb', '#ffc23d', '#5ee7ff'][i % 3] }); }
  if (sign) teamSign(560, 520, .55, signK ?? (t >= T.flip ? seg(t, T.flip, T.flip + .3) : 0));
  const [dx, dy, dw, dh] = DOOR;
  shape(rect(dx - 18, dy - 18, dw + 36, dh + 18), { fill: PAL.woodS, lw: 7 });
  shape(rect(dx, dy, dw, dh), { fill: PAL.hall, lw: 7 });
  if (doorA < 1) { push(); translate(dx, dy); scale(lerp(1, .12, doorA), 1); shape(rect(0, 0, dw, dh), { fill: PAL.wood, lw: 7, shade: () => fillOnly(rect(dw * .6, 0, dw * .4, dh), PAL.woodS, { boil: .3 }) }); dot(dw - 34, dh * .55, 12, '#ffc23d'); pop(); }
  shape(rect(-600, 1180, 2280, 1200), { fill: PAL.conc, lw: 8 });
  if (bench) workbench(880, 1250, 1);
}
// the wooden sign: front "TEAM ???", back "THE GARAGE". k 0..1 flips it (squash through zero)
function teamSign(x, y, s, k) {
  push(); translate(x, y); rotate(.02); scale(s, s * Math.max(.04, Math.abs(Math.cos(k * Math.PI))));
  shape(spline([[-300, -150], [300, -160], [310, 140], [-300, 150]]), { fill: '#d6a86c', lw: 9, shade: () => fillOnly(rect(150, -170, 170, 330), '#c4935a', { boil: .3 }) });
  if (k < .5) { text('TEAM', 0, -55, { font: '400 78px "Bungee"', fill: INK }); text('???', 0, 55, { font: '400 96px "Bungee"', fill: '#8f5a2c' }); }
  else { text('THE', 0, -60, { font: '400 74px "Bungee"', fill: INK }); text('GARAGE', 0, 50, { font: '400 104px "Bungee"', fill: PAL.red }); }
  pop();
}
function workbench(x, y, s = 1) {
  push(); translate(x, y); scale(s);
  shape(rect(-170, -40, 340, 40), { fill: PAL.wood, lw: 7, shade: () => fillOnly(rect(-170, -14, 340, 14), PAL.woodS, { boil: .2 }) });
  for (const lx of [-150, 130]) shape(rect(lx, 0, 22, 170), { fill: PAL.woodS, lw: 6 });
  shape(rr(-120, -90, 90, 50, 8), { fill: '#e8453c', lw: 5 });
  pop();
}
function burst(t, t0, x, y, r, word, d = .5) { if (t < t0 || t > t0 + d) return; const k = pop_(t, t0, .12); push(); translate(x, y); rotate(hash(t0) - .5); scale(k); starburst(0, 0, r, 9, '#ffe08a'); if (word) text(word, 0, 4, { font: `400 ${Math.round(r * .42)}px "Bungee"`, fill: PAL.red }); pop(); }
function slurpWord(x, y, k, s = 1, nu = 0) { if (k <= 0 || k >= 1) return; const word = 'SL' + 'U'.repeat(nu || 1 + Math.floor(k * 3)) + 'RP'; push(); translate(x, y); rotate(-.06); scale(s); text(word, 0, 0, { font: '400 58px "Bungee"', fill: '#ffe08a', outlineW: 12, outlineCol: INK }); pop(); }
function smallWord(x, y, w, s = 1, a = -.08) { push(); translate(x, y); rotate(a); scale(s); text(w, 0, 0, { font: '400 34px "Bungee"', fill: '#fbf7ea', outlineW: 9, outlineCol: INK }); pop(); }
function confetti(t, n = 40) { g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const u = (q(t) * (.35 + hash(i) * .3) + hash(i * 7.1)) % 1, x = hash(i * 3.3) * W + Math.sin(q(t) * 3 + i) * 30, y = 200 + u * 1200; g.save(); g.translate(x, y); g.rotate(q(t) * 4 + i); g.fillStyle = ['#ff9ecb', '#ffc23d', '#5ee7ff', '#ff5a3c', '#7cf27a'][i % 5]; g.fillRect(-9, -5, 18, 10); g.restore(); } }
function hookBar() {
  g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 300); rotate(-.02);
  shape(rr(-480, -88, 960, 176, 26), { fill: '#fbf7ea', lw: 8 });
  text('WHEN GRANDMA KNITS', 0, -34, { font: '800 64px "Baloo 2"', fill: INK });
  text('THE TEAM HEADBANDS', 0, 40, { font: '800 64px "Baloo 2"', fill: PAL.red });
  pop();
}

// —— cast blocks (Nana on the left, Grandma on the right, both facing in) ——
const NX = 150, GX = 930;
function nna(t, P = {}) { nana({ x: NX, y: FL + 40, s: .8, face: -1, drink: 'tea', shades: 1, look: [.6, 0], knit: kn(t), ...P }); }
function gma(t, P = {}) { grandma({ x: GX, y: FL + 40, s: .8, face: 1, drink: 'lemon', knit: kn(t), ...P }); }
function tankStand(t, x, P = {}) { tank({ x, y: FL, s: .42, face: -1, sling: 1, lid: .35, look: [.8, .2], brow: -.2, mouth: { o: 0, w: .6, sm: .1 }, armR: { h: [330, -640], bend: -40 }, knit: kn(t), ...P }); }
function dezStand(t, x, P = {}) { dez({ x, y: FL, s: 1.0, face: 1, lid: .2, look: [.8, -.3], brow: 0, mouth: { o: 0, w: .6, sm: .2 }, armR: { h: [90, -180], bend: 20 }, armL: { h: [-90, -180], bend: -20 }, knit: kn(t), knitUp: 1, ...P }); }
function wideScene(t, o = {}) {
  cam(540, 1130, 1.05, 0, o.shake || 0, t);
  garage(t, { signK: o.signK, sign: o.sign ?? 1 });
  if (o.flag) teamFlag(540, 1250, .62, o.lean || 0, 700, Math.sin(q(t) * 5));
  nna(t, o.n || {}); gma(t, o.g || {});
  dezStand(t, o.dx ?? 360, o.d || {}); tankStand(t, o.tx ?? 760, o.tk || {});
}

// —— shots ——
function openShot(t) {
  wideScene(t, { d: { look: [.9, -.6], mouth: { o: 0, w: .6, sm: .6 } }, tk: { look: [.9, .4], mouth: { o: 0, w: .6, sm: .6 } } });
  const up = ei(seg(t, .35, 1.0)), by = lerp(1960, -200, up);
  reset(); cam(540, 1130, 1.05);
  if (by > -150) { shape(rect(-900, -1200, 3000, by + 1200), { fill: '#d8d2e4', lw: 8, shade: () => { for (let i = 0; i < 16; i++) fillOnly(rect(-900, by - 120 - i * 130, 3000, 12), '#b9b2c9', { boil: .2 }); } }); push(); translate(540, by - 1000); rotate(-.04); text('KICKED OUT', 0, -60, { font: '400 130px "Bungee"', fill: C.band, outlineW: 14 }); text('EP. 11', 0, 90, { font: '400 110px "Bungee"', fill: '#f6f2e6', outlineW: 14 }); pop(); }
  if (t > 1.0) confetti(t, 24);
  hookBar();
}
// the blank team sign; everyone looks up at it
function signShot(t) {
  cam(560, 900, 1.3);
  garage(t, { signK: 0 });
  nna(t, { look: [.3, -1] }); gma(t, { look: [.3, -1] });
  dezStand(t, 380, { look: [.4, -1], brow: .9, mouth: { o: .15, w: .5, sm: -.2 } });
  tankStand(t, 740, { look: [-.2, -1], brow: .9, mouth: { o: .1, w: .5, sm: -.2 } });
  for (let i = 0; i < 3; i++) if (t > 3.4 + i * .2) smallWord([380, 700, 560][i] + (i - 1) * 20, [940, 760, 340][i], '?', 1.6 * pop_(t, 3.4 + i * .2, .2), (i - 1) * .2);
}
// Grandma knits, needles clicking, then holds up the four headbands on one needle
function knitShot(t) {
  cam(430, 1060, 1.85);
  garage(t, { sign: 0, bench: 0 });
  const up = eio(seg(t, T.knitUp - .15, T.knitUp + .15));
  const hold = [lerp(-150, -180, up), lerp(-300, -560, up)];
  grandma({ x: 300, y: FL, s: 1, face: -1, drink: 'lemon', hold, holdBend: 10, look: [.9, 0] });
  const hw = toW(300, FL, 1, -1, hold);
  shape(ell(360, 1250, 46, 42, 20), { fill: KNIT.c, lw: 6, shade: () => { for (let i = 0; i < 4; i++) fillOnly(ell(350 + i * 8, 1240 + i * 6, 30 - i * 5, 6, 12), KNIT.s, { boil: .3 }); } });
  stroke(quad([380, 1215], [420, 1150 + up * 60], hw), 4, { line: KNIT.s });
  if (up < .5) {
    const clk = Math.floor((t - T.knit0) / .12) % 2 ? .25 : -.25, n = clamp((t - T.knit0) / (T.knit1 - T.knit0));
    if (t < T.knit1 + .2) shape(rr(hw[0] - 40, hw[1] + 10, 80, 20 + n * 140, 10), { fill: KNIT.c, lw: 5, shade: () => fillOnly(rect(hw[0] - 40, hw[1] + 60, 80, 20), KNIT.gold, { boil: .2 }) });
    for (const a of [clk, -clk]) { push(); translate(hw[0], hw[1]); rotate(a); stroke([[-70, 60], [90, -80]], 7, { line: '#b9b4c6' }); dot(-70, 60, 8, PAL.red); pop(); }
    if (t > T.knit0 && t < T.knit1) smallWord(hw[0] + 130, hw[1] - 120, 'click click', 1.1, .1);
  } else {
    // one needle held high, four headbands hanging on it: huge, normal, normal, tiny
    push(); translate(hw[0], hw[1]); rotate(-.08);
    stroke([[-40, 0], [360, -20]], 8, { line: '#b9b4c6' });
    knitBand(-10, 0, 150, 170, 26);
    knitBand(160, -8, 70, 50, 12); knitBand(240, -12, 70, 50, 12);
    knitBand(318, -14, 22, 12, 5);
    pop();
    if (t > T.knitUp + .1) smallWord(hw[0] + 160, hw[1] - 110, 'DONE.', 1.3, -.05);
  }
}
// Dez: the huge headband drops over his whole face, then he pushes it up to peek
function hugeShot(t) {
  cam(400, 1040, 1.9, 0, shakeAt(t, T.drop + .12, 10, .25), t);
  garage(t, { sign: 0, bench: 0 });
  const drop = t < T.drop ? 600 : lerp(600, 0, ei(seg(t, T.drop, T.drop + .12)));
  const pk = eio(seg(t, T.peek0, T.peek1));
  const psh = t > T.peek0 - .15 && t < T.peek1 + .2;
  dez({ x: 400, y: FL, s: 1, face: 1, knit: 1, knitUp: pk * .78, knitDrop: drop, lid: 0, look: [.4, 0], brow: 1.3, mouth: { o: .4, w: .5, sm: -.3 },
    armR: psh ? { h: [70, -420], bend: -30 } : { h: [90, -180], bend: 20 }, armL: psh ? { h: [-60, -420], bend: 30 } : { h: [-90, -180], bend: -20 } });
  if (t > T.mmf && t < T.peek0) smallWord(560, 800, 'mmf', 1.5, .1);
}
// reaction close-ups: deadpan, a slurp (with their own normal-size headbands)
function gcu(t, ts) { cam(320, 960, 2.2); garage(t, { sign: 0, bench: 0 }); grandma({ x: 200, y: FL, s: .92, face: -1, drink: 'lemon', knit: 1, sip: sipAt(t, ts, .3) }); slurpWord(430, 740, seg(t, ts, ts + .5), .9, 2); }
function ncu(t, ts) { cam(860, 960, 2.2); garage(t, { sign: 0, bench: 0 }); nana({ x: 1000, y: FL, s: .92, face: 1, drink: 'tea', shades: 1, knit: 1, look: [-.9, -.2], sip: sipAt(t, ts, .3) }); slurpWord(680, 740, seg(t, ts, ts + .45), .9, 2); }
// Tank, close: the tiny headband on top of his tiny head
function tinyShot(t) {
  const TX = 560, hy = FL - 1218 * .42;
  cam(TX, hy - 10, 3.3);
  garage(t, { sign: 0, bench: 0 });
  const drop = t < T.ting - .12 ? 300 : lerp(300, 0, ei(seg(t, T.ting - .12, T.ting)));
  tank({ x: TX, y: FL, s: .42, face: -1, sling: 1, knit: 1, knitDrop: drop, lid: .2, look: [0, -1], brow: .6, mouth: { o: 0, w: .5, sm: .7 }, armR: { h: [330, -640], bend: -40 } });
  if (t > T.ting) for (let i = 0; i < 3; i++) { const a = q(t) * 3 + i * TAU / 3; push(); translate(TX + Math.cos(a) * 40, hy - 50 + Math.sin(a) * 12); twinkleStar(0, 0, 7, PAL.gold); pop(); }
  if (t > T.ting && t < T.ting + .5) smallWord(TX + 90, hy - 90, 'ting', .7, .1);
}
// the grandmas face each other; the flag between them
function grandmas2(t, z, cy, o = {}) {
  cam(540, cy, z);
  garage(t, { sign: 0, bench: 0 });
  if (o.flag) teamFlag(540, FL - 30, .9, o.lean || 0, 620, Math.sin(q(t) * 5));
  if (o.dim) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = o.dim; g.fillStyle = INK; g.fillRect(0, 0, W, H); g.globalAlpha = 1; reset(); cam(540, cy, z); }
  grandma({ x: 340, y: FL, s: 1, face: -1, drink: 'lemon', knit: 1, sip: o.sipG || 0, lower: o.lower || 0, look: o.lookG || [.9, 0], glass: o.glassG });
  nana({ x: 740, y: FL, s: 1, face: 1, drink: 'tea', knit: 1, sip: o.sipN || 0, lower: o.lower || 0, shades: 1, look: o.lookN || [-.9, 0], glass: o.glassN });
}
// the silent argument over the flag: each slurp leans the pole toward the slurper, louder each time
function flagShot(t) {
  const L = [[T.f1, -.12], [T.f2, .16], [T.f3, -.24], [T.f4, .3], [T.drain + .4, 0]];
  let lean = 0, prev = 0; for (const [ts, v] of L) { if (t >= ts) { lean = lerp(prev, v, back(clamp((t - ts) / .25), 2)); prev = v; } }
  const sg = Math.max(sipAt(t, T.f1, .35), sipAt(t, T.f3, .5), sipAt(t, T.drain, .45)), sn = Math.max(sipAt(t, T.f2, .4), sipAt(t, T.f4, .55), sipAt(t, T.drain, .45));
  grandmas2(t, 1.45, 930, { flag: 1, lean, sipG: sg, sipN: sn });
  slurpWord(250, 650, seg(t, T.f1, T.f1 + .5), .8, 1); slurpWord(830, 620, seg(t, T.f2, T.f2 + .55), 1.0, 3);
  slurpWord(250, 560, seg(t, T.f3, T.f3 + .6), 1.25, 5); slurpWord(830, 520, seg(t, T.f4, T.f4 + .6), 1.5, 7);
  if (t > T.drain && t < T.drain + .6) { smallWord(250, 640, 'gurgle', 1.3, -.1); smallWord(830, 640, 'gurgle', 1.3, .1); }
}
// the ankles: a red yarn bow ties Dez's right ankle to Tank's left ankle
const RDX = 470, RTX = 700;
function yarnTie(a, b, k = 1) {
  stroke(quad(a, [(a[0] + b[0]) / 2, a[1] + 26], b), 9, { line: '#e8453c' });
  const m = [(a[0] + b[0]) / 2, a[1] + 14];
  if (k > 0) { push(); translate(m[0], m[1]); scale(k); for (const sx of [-1, 1]) shape(spline([[0, 0], [sx * 34, -26], [sx * 40, 10], [sx * 6, 6]]), { fill: '#e8453c', lw: 5 }); shape(ell(0, 2, 10, 10, 10), { fill: '#c23128', lw: 4 }); pop(); }
}
function readyScene(t, o = {}) {
  cam(o.cx ?? 540, o.cy ?? 1130, o.z ?? 1.05);
  garage(t);
  teamFlag(1000, 1250, .5, 0, 700, Math.sin(q(t) * 5));
  nna(t, { look: [.9, 0] }); gma(t, { sip: sipAt(t, T.go, .35) });
  dezStand(t, RDX, { look: [.9, -.1], brow: -.8, mouth: { o: 0, w: .6, sm: .3 }, armR: { h: [90, -150], bend: 30 }, armL: { h: [-90, -150], bend: -30 } });
  tankStand(t, RTX, { face: 1, look: [.9, .1], brow: -.5, mouth: { o: 0, w: .5, sm: .3 }, sling: 0 });
  yarnTie([RDX + 40, FL - 30], toW(RTX, FL, .42, 1, [-96, -50]), o.bow ?? 1);
}
function anklesShot(t) {
  readyScene(t, { cx: 585, cy: 1350, z: 2.3, bow: pop_(t, T.tie, .25) });
  if (t > T.tie && t < T.tie + .5) smallWord(585, 1270, 'zip', 1.2, -.1);
}
function readyShot(t) { readyScene(t); slurpWord(930, 900, seg(t, T.go, T.go + .45), .9, 2); burst(t, T.go + .1, 760, 760, 60, 'GO!', .4); }
// Tank walks; Dez is yanked off his feet and flaps off Tank's ankle like a keychain
function tankWalk(t) {
  const u = Math.max(0, t - T.step0), ph = u * 7;
  const lift = t < T.step0 ? 0 : Math.min(1, u * 6);
  const footL = [60 * Math.sin(ph) * lift, -(320 + 300 * Math.max(0, Math.sin(ph))) * lift];
  return { TX: RTX + u * 190, footL, bob: -Math.abs(Math.sin(ph)) * 10 * lift };
}
function dangler(t, ank) {
  const y = seg(t, T.yank, T.yank + .2);
  const th = lerp(0, -Math.PI / 2 + .5 + .35 * Math.sin((t - T.yank) * 7.5), ei(y));
  push(); translate(ank[0], ank[1]); rotate(th);
  dez({ x: -26, y: 14, s: 1, face: 1, knit: 1, knitUp: 1, lid: 0, look: [.2, -.6], brow: 1.4, mouth: { o: .45 + .2 * Math.sin(q(t) * 20), w: .6, sm: -.5 },
    armR: { h: [120 + Math.sin(q(t) * 30) * 40, -330], bend: -20 }, armL: { h: [-130, -320 + Math.cos(q(t) * 30) * 40], bend: 20 }, legL: [-30, -40] });
  pop();
}
function walkShot(t, close = false) {
  const { TX, footL, bob } = tankWalk(t);
  const ank = toW(TX, FL + bob, .42, 1, [-96 + footL[0], -50 + footL[1]]);
  if (close) cam(ank[0] - 150, ank[1] + 20, 1.5); else cam(560, 1130, 1.05);
  garage(t);
  if (!close) { teamFlag(1000, 1250, .5, 0, 700, Math.sin(q(t) * 5)); nna(t, { look: [.9, 0] }); gma(t, { look: [-.5, 0] }); }
  push(); translate(0, bob);
  tank({ x: TX, y: FL, s: .42, face: 1, knit: 1, footL, lid: .2, look: [.9, 0], brow: .2, mouth: { o: 0, w: .5, sm: .5 }, armR: { h: [330 + 40 * Math.sin(q(t) * 7), -640], bend: -40 }, armL: { h: [-330 - 40 * Math.sin(q(t) * 7), -640], bend: 40 } });
  pop();
  dangler(t, ank);
  stroke([[ank[0] - 10, ank[1]], [ank[0] + 10, ank[1] + 6]], 9, { line: '#e8453c' });
  if (close) for (const tj of T.jing) if (t > tj && t < tj + .3) smallWord(ank[0] + 120, ank[1] - 120, 'jingle', 1.1, .1);
  if (!close && t > T.yank && t < T.yank + .5) smallWord(ank[0] - 120, ank[1] - 300, 'WHOA', 1.3, -.1);
}
// the grandmas name the team: both point their drinks at the sign
function nameShot(t) {
  const p = eio(seg(t, T.point - .2, T.point));
  const g0 = [-70, -300], gp = [-150, -560];
  grandmas2(t, 1.45, 930, { flag: 1, lookG: [.3, -1], lookN: [-.3, -1], glassG: [lerp(g0[0], gp[0], p), lerp(g0[1], gp[1], p)], glassN: [lerp(g0[0], gp[0], p), lerp(g0[1], gp[1], p)] });
  if (p > .9) { smallWord(300, 480, 'THAT.', 1.4, -.1); smallWord(780, 480, 'THAT.', 1.4, .1); }
}
// the sign flips: THE GARAGE. Confetti, everyone cheers
function flipShot(t) {
  const ch = t > T.flip + .2;
  cam(560, 800, 1.25);
  garage(t);
  teamFlag(1000, 1250, .5, 0, 700, Math.sin(q(t) * 8));
  nna(t, { look: [.6, -1], glass: ch ? [-120, -560] : undefined }); gma(t, { look: [.6, -1], glass: ch ? [-120, -560] : undefined });
  dezStand(t, 380, { look: [.4, -1], brow: 1, mouth: { o: ch ? .6 : .1, w: .7, sm: .6 }, armR: ch ? { h: [120, -520], bend: -20 } : { h: [90, -180], bend: 20 }, armL: ch ? { h: [-120, -520], bend: 20 } : { h: [-90, -180], bend: -20 }, legL: ch ? [0, -30 * Math.abs(Math.sin(q(t) * 9))] : [0, 0] });
  tankStand(t, 740, { look: [-.3, -1], brow: 1, mouth: { o: ch ? .4 : 0, w: .6, sm: .7 }, armR: ch ? { h: [300, -1500], bend: -20 } : { h: [330, -640], bend: -40 }, armL: ch ? { h: [-300, -1500], bend: 20 } : undefined, sling: 0 });
  if (t > T.flip + .25 && t < T.flip + .5) for (const [x, y] of [[360, 440], [760, 450], [560, 380]]) { push(); translate(x, y); twinkleStar(0, 0, 34, '#fffbe6'); pop(); }
  if (ch) confetti(t, 50);
}
// hard cut (silence): the referee comes in through the house door and unrolls the bracket scroll
function refShot(t) {
  const o = eio(seg(t, T.door, T.door + .3));
  cam(360, 1020, 1.4);
  garage(t, { sign: 0, doorA: o });
  const k = eio(seg(t, T.unroll0, T.unroll1));
  referee({ x: 220, y: RY, s: .78, face: 1, look: [0, .6], card: 0, mouth: { o: 0, w: .7, sm: 0 } });
  scroll(230, RY - 300, lerp(0, 330, k), 1);
  dezStand(t, 560, { face: -1, look: [.9, -.1], brow: .6, mouth: { o: .1, w: .5, sm: -.1 } });
  if (t > T.unroll0 && t < T.unroll1) smallWord(360, 1380, 'rrrrrip', 1.0, .05);
}
// the bracket, full screen. Round 1: THE GARAGE vs. PUMP HOUSE (the gym from Ep. 1)
function bracketShot(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#e5dcc3'; g.fillRect(0, 0, W, H);
  cam(540, 960, 1.0, 0, shakeAt(t, T.reveal, 14, .3), t);
  shape(spline([[-60, 120], [1140, 110], [1150, 1800], [-70, 1810]]), { fill: '#fbf7ea', lw: 10, shade: () => { for (let i = 0; i < 14; i++) fillOnly(rect(-80, 180 + i * 120, 1300, 4), '#ece4cf', { boil: .2 }); } });
  text('FAMILY FITNESS CHALLENGE', 540, 300, { font: '400 56px "Bungee"', fill: '#2f62c9' });
  text('ROUND 1', 540, 380, { font: '400 64px "Bungee"', fill: INK });
  shape(rr(160, 450, 760, 170, 20), { fill: '#fbf7ea', lw: 8, shade: () => fillOnly(rect(150, 575, 780, 40), KNIT.c, { boil: .2 }) });
  text('THE GARAGE', 540, 520, { font: '400 92px "Bungee"', fill: PAL.red });
  stroke([[160, 535], [80, 535], [80, 1000], [160, 1000]], 8); stroke([[920, 535], [1000, 535], [1000, 1000], [920, 1000]], 8);
  text('VS.', 540, 700, { font: '400 90px "Bungee"', fill: INK });
  const lk = pop_(t, T.logo, .3);
  if (lk > 0) { push(); translate(540, 1010); scale(lk); pumpLogo(0, 0, 1); pop(); }
  text('PUMP HOUSE', 540, 1270, { font: '400 96px "Bungee"', fill: '#3b1f6b' });
  if (t > T.logo + .2 && t < T.logo + .6) for (const [x, y] of [[420, 880], [680, 1120]]) { push(); translate(x, y); twinkleStar(0, 0, 30, '#fffbe6'); pop(); }
}
// Dez: jaw drop, then the huge headband slides down over his face
function shockShot(t) {
  cam(400, 1040, 1.9);
  garage(t, { sign: 0, bench: 0 });
  const j = eio(seg(t, T.jaw, T.jaw + .12)), sl = ei(seg(t, T.slide0, T.slide1));
  dez({ x: 400, y: FL, s: 1, face: 1, knit: 1, knitUp: lerp(1, 0, sl), lid: 0, look: [0, 0], pj: j * .6, brow: lerp(.3, 1.6, j), mouth: { o: lerp(.1, 1, j), w: .6, sm: -.5 }, armR: { h: [90, -180], bend: 20 }, armL: { h: [-90, -180], bend: -20 } });
  if (t > T.jaw && t < T.slide0) smallWord(580, 760, 'GULP', 1.4, .1);
}
// the grandmas lower their sunglasses, slowly
function glareShot(t) {
  grandmas2(t, 1.6, 940, { lower: eio(seg(t, T.lower - .1, T.lower + .3)), dim: t > T.sting2 ? .22 : 0, lookG: [.9, .1], lookN: [-.9, .1] });
  if (t > T.sting2 && t < T.sting2 + .2) for (const x of [220, 860]) { push(); translate(x, 760); twinkleStar(0, 0, 24, '#fffbe6'); pop(); }
}
function endShot(t) {
  const s = sipAt(t, T.slurpEnd, .6);
  wideScene(t, { flag: 1, sign: 0, n: { sip: s }, g: { sip: s },
    d: { knitUp: lerp(0, .78, eio(seg(t, T.peekEnd, T.peekEnd + .25))), lid: 0, look: [.9, -.1], brow: 1.4, mouth: { o: .3, w: .5, sm: -.5 }, blink: blink(t, 2.5), armR: t > T.peekEnd - .1 && t < T.peekEnd + .4 ? { h: [70, -420], bend: -30 } : { h: [90, -180], bend: 20 } },
    tk: { lid: .1, look: [.9, .1], brow: 1.1, mouth: { o: .1, w: .45, sm: -.2 } } });
  const sk = pop_(t, T.day);
  if (sk > 0) { push(); translate(540, 700); rotate(-.06); scale(.5 * (.6 + .4 * sk)); shape(spline([[-300, -120], [290, -130], [310, 110], [-290, 120]]), { fill: '#c99a66', lw: 8 }); text('DAY 11', 0, 8, { font: '400 150px "Bungee"', fill: PAL.red }); pop(); }
  const c = pop_(t, T.cta, .3);
  if (c > 0) { g.setTransform(1, 0, 0, 1, 0, 0); reset(); push(); translate(540, 320); scale(c); rotate(-.03); shape(rr(-460, -90, 920, 180, 40), { fill: C.band, lw: 9 }); text('FOLLOW FOR DAY 12', 0, 8, { font: '400 72px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK }); pop(); }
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

const SCN = { open: openShot, sign: signShot, knit: knitShot, huge: hugeShot, ncu: t => ncu(t, T.slurpN1), tiny: tinyShot, gcu: t => gcu(t, T.slurpG1), flag: flagShot,
  ankles: anklesShot, ready: readyShot, walk: t => walkShot(t, false), dangle: t => walkShot(t, true), gcu2: t => gcu(t, T.slurpG2), ncu2: t => ncu(t, T.slurpN2),
  name: nameShot, flip: flipShot, ref: refShot, bracket: bracketShot, shock: shockShot, glare: glareShot, end: endShot };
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
  if (s === 'open') out.push({ id: 'hook', text: 'WHEN GRANDMA KNITS THE TEAM HEADBANDS', x0: 60, y0: 212, x1: 1020, y1: 388 });
  if (s === 'flip' && t > T.flip + .3) out.push({ id: 'sign', text: 'THE GARAGE', x0: 350, y0: 560, x1: 770, y1: 760 });
  if (s === 'bracket') out.push({ id: 'bracket', text: 'ROUND 1 THE GARAGE VS. PUMP HOUSE', x0: 100, y0: 250, x1: 980, y1: 1330 });
  if (s === 'end' && t > T.day) out.push({ id: 'day', text: 'DAY 11', x0: 380, y0: 440, x1: 700, y1: 580 });
  if (s === 'end' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 12', x0: 80, y0: 230, x1: 1000, y1: 410 });
  return out;
};
const ticks = (a, b, st, type) => { const o = []; for (let x = a; x < b - 1e-6; x += st) o.push({ t: +x.toFixed(3), type }); return o; };
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id, split: VOSPLIT[id] || null })),
  ...SHOTS.filter(s => s[1] > 0 && s[0] !== 'x').map(s => ({ t: s[1], type: 'cut' })),
  { t: .35, type: 'whoosh' }, { t: 3.4, type: 'blink' }, { t: 3.6, type: 'blink' }, { t: 3.8, type: 'blink' },
  ...ticks(T.knit0, T.knit1, .12, 'tick'), { t: T.knitUp, type: 'pop' },
  { t: T.drop, type: 'fallwhistle' }, { t: T.drop + .12, type: 'thud' }, { t: T.mmf, type: 'snort' }, { t: T.peek0, type: 'rustle' }, { t: T.slurpN1, type: 'slurpR' },
  { t: T.ting - .12, type: 'drip' }, { t: T.ting, type: 'tink' }, { t: T.ting + .05, type: 'twinkle' }, { t: T.slurpG1, type: 'slurp' },
  { t: T.f1, type: 'slurp' }, { t: T.f2, type: 'slurpR' }, { t: T.f3, type: 'longslurp' }, { t: T.f4, type: 'longslurpR' }, { t: T.drain, type: 'drain' },
  { t: T.tie, type: 'tape' }, { t: T.go, type: 'slurp' }, { t: T.go + .1, type: 'stamp' },
  ...ticks(T.step0, 16.0, .45, 'patter'), { t: T.yank, type: 'slidewhistle' },
  ...T.jing.map(t => ({ t, type: 'jingle' })), { t: T.slurpG2, type: 'slurp' }, { t: T.slurpN2, type: 'slurpR' },
  { t: T.point, type: 'flick' }, { t: T.flip, type: 'flashwipe' }, { t: T.flip + .3, type: 'gleam' },
  { t: T.door, type: 'creak' }, { t: T.unroll0, type: 'rattle' }, { t: T.unroll0 + .3, type: 'paper' },
  { t: T.reveal, type: 'sting' }, { t: T.logo, type: 'gleam' },
  { t: T.jaw, type: 'gulp' }, { t: T.slide0, type: 'slip' },
  { t: T.lower, type: 'scrape' }, { t: T.sting2, type: 'sting' },
  { t: T.day, type: 'pop' }, { t: T.cta, type: 'pop' }, { t: T.peekEnd, type: 'rustle' }, { t: T.slurpEnd, type: 'slurp' }, { t: T.slurpEnd + .03, type: 'slurpR' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
