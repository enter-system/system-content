// Kicked Out — Ep. 1 (Sci-Fi Sitcom Toon look, vertical 1080×1920)
import { clamp, lerp, seg, ss, eo, ei, eio, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, S, noodle, quad, reset, bands } from './toon.js';
import { dez, tank, sneaker, dumbbell, paintCan, grandma, C } from './cast.js';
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

// —— worlds ——
const PAL = {
  dusk: ['#ff8a4c', '#ff9f5e', '#ffb370', '#ffc884'], teal: '#1f8a8a', tealS: '#166a6a', walk: '#b7a9c9', walkS: '#9a8cae', curb: '#6d6280',
  uv: '#3b1f6b', uvS: '#2a1550', gold: '#ffc23d', floor: '#1f6b5e', floorS: '#18564b',
  mapG: '#cfeedd', mapR: '#f6f2e6', red: '#ff3b3b',
  beige: '#e9d8b8', beigeS: '#d6c19a', conc: '#b9aa8f', concS: '#a39377', brown: '#8a6a48',
};

function sidewalk(t) {
  const tq = q(t);
  const z = lerp(1.12, 1.5, ss(seg(t, .7, 2.6)));
  cam(540, lerp(960, 1060, ss(seg(t, .7, 2.6))), z, 0, shakeAt(t, T.doorBang, 14) + shakeAt(t, T.land, 10, .25), t);
  bands(PAL.dusk, -400, 700);
  // gym building
  shape(rect(-200, 160, 1480, 900), { fill: PAL.teal, lw: 8, shade: () => { for (let i = 0; i < 9; i++) fillOnly(rect(-200, 220 + i * 100, 1480, 8), PAL.tealS, { boil: .2 }); } });
  shape(rr(250, 220, 580, 150, 20), { fill: '#f6f2e6', lw: 8 });
  text('PUMP HOUSE', 540, 300, { font: '400 86px "Bungee"', fill: PAL.uv });
  // windows
  for (const x of [20, 880]) shape(rr(x, 480, 180, 300, 12), { fill: '#ffe08a', lw: 7, shade: () => fillOnly([[x, 480], [x + 60, 480], [x - 40, 790]], '#fff2c2', { boil: .3 }) });
  // door: slams open
  const open = t < T.doorBang ? 0 : t < .9 ? 1 : 1 - ss(seg(t, .9, 1.2));
  shape(rect(390, 560, 300, 500), { fill: '#2a1550', lw: 8 });
  push(); translate(390, 560); scale(lerp(1, .25, open), 1); shape(rect(0, 0, 300, 500), { fill: '#ff8a4c', lw: 8 }); shape(rr(30, 40, 240, 180, 10), { fill: '#ffe08a', lw: 6 }); pop();
  // sidewalk
  shape(rect(-200, 1060, 1480, 900), { fill: PAL.walk, lw: 8, shade: () => { for (let i = 0; i < 6; i++) fillOnly(rect(-100 + i * 260, 1060, 10, 900), PAL.walkS, { boil: .2 }); } });
  shape(rect(-200, 1440, 1480, 40), { fill: PAL.curb, lw: 7 });
  // Dez flies out of the door and lands
  let x = 540, y = 1290, sq = 1, tilt = 0, legs = [[0, 0], [0, 0]];
  if (t < T.land) { const u = seg(t, 0, T.land); x = lerp(540, 520, u); y = lerp(1000, 1290, u) - Math.sin(u * Math.PI) * 220; tilt = lerp(-.6, 0, u); legs = [[-30, -40], [40, -50]]; }
  sq = land(t, T.land);
  if (t > T.doorBang) {
    if (t < T.land + .1) starburst(540, 850, 90 * eo(seg(t, T.doorBang, .3)), 8, '#ffe08a');
  }
  // paper flutters down into his hand
  const pl = T.paperLand, pu = seg(t, 1.3, pl);
  const m = talk(t);
  const holding = t >= pl;
  const armR = holding ? { h: [70, -330], bend: -20 } : { h: [70, -150], bend: 10 }, armL = holding ? { h: [-30, -330], bend: 20 } : { h: [-80, -150], bend: -10 };
  dez({ x, y, s: 1.15, face: 1, sq, tilt: tilt + (t > T.land ? Math.sin(tq * 2) * .02 : 0), lid: t > 3.0 ? .45 : .15, look: holding ? [.1, .7] : [0, 0], brow: holding ? -.4 : .6, mouth: { ...m, sm: holding ? -.5 : .2 }, blink: blink(t, 2.9), legL: legs[0], legR: legs[1], armR, armL });
  if (!holding && t > 1.3) { const px = 560 + Math.sin(pu * 9) * 140 * (1 - pu), py = lerp(300, 1290 - 390, ei(pu)); push(); translate(px, py); rotate(Math.sin(pu * 11) * .6); shape(rect(-60, -40, 120, 80), { fill: C.paper, lw: 6 }); pop(); }
  if (holding) { push(); translate(540 + 20 * 1.15, 1290 - 340 * 1.15); shape(rect(-70, -50, 140, 100), { fill: C.paper, lw: 6 }); for (let i = 0; i < 4; i++) stroke([[-50, -26 + i * 18], [50, -26 + i * 18]], 3, { line: '#c9bfa5' }); pop(); }
}

function orderInsert(t) {
  const z = lerp(1, 1.06, seg(t, 3.35, 4.6));
  cam(540, 960, z);
  screenRect('#ffb370');
  push(); translate(540, 860); rotate(-.05);
  shape(rect(-400, -520, 800, 1040), { fill: C.paper, lw: 8, shade: () => fillOnly(rect(250, -540, 200, 1100), C.paperS, { boil: .3 }) });
  text('RESTRAINING', 0, -340, { font: '400 92px "Bungee"', fill: INK });
  text('ORDER', 0, -230, { font: '400 120px "Bungee"', fill: '#ff3b3b' });
  for (let i = 0; i < 7; i++) stroke([[-300, -100 + i * 52], [300 - (i % 3) * 60, -100 + i * 52]], 5, { line: '#c9bfa5' });
  text('STAY 500 FT AWAY', 0, 330, { font: '800 64px "Baloo 2"', fill: INK });
  // stamp
  const st = pop_(t, 3.75);
  if (st > 0) { push(); translate(200, 440); rotate(-.25); scale(st); shape(rr(-150, -50, 300, 100, 16), { fill: null, lw: 10, line: '#ff3b3b' }); text('BANNED', 0, 4, { font: '400 60px "Bungee"', fill: '#ff3b3b' }); pop(); }
  pop();
  // his thumbs at the bottom edge
  for (const sx of [-1, 1]) shape(ell(540 + sx * 360, 1400, 70, 110, 20), { fill: C.dSkin, lw: 7 });
}

function gymBG(t, flash = true) {
  screenRect(PAL.uv);
  shape(rect(-300, -1600, 1680, 2760), { fill: PAL.uv, lw: 0, line: null, shade: () => { for (let i = 0; i < 5; i++) fillOnly(rect(-300 + i * 400, -1600, 180, 2760), PAL.uvS, { boil: .2 }); } });
  // mirror strip + gold lights
  for (let i = 0; i < 4; i++) shape(ell(100 + i * 300, 160, 70, 26, 20), { fill: PAL.gold, lw: 6 });
  shape(rect(-300, 1160, 1680, 1000), { fill: PAL.floor, lw: 8, shade: () => { for (let i = 0; i < 8; i++) fillOnly(rect(-300, 1200 + i * 90, 1680, 12), PAL.floorS, { boil: .2 }); } });
}
function flashback(t) {
  const tq = q(t), u = seg(t, 4.6, 6.7);
  cam(540, 1000, lerp(1.0, 1.08, u));
  gymBG(t);
  // a dumbbell rack behind
  shape(rect(60, 900, 400, 30), { fill: '#b9b4c6', lw: 6 });
  for (let i = 0; i < 3; i++) dumbbell(130 + i * 130, 880, 0, .5);
  // Tank's legs walking in from the right edge (we only see legs)
  const tx_ = lerp(1300, 960, ss(seg(t, 4.6, 5.8)));
  push(); translate(tx_, 1300);
  for (const sx of [-1, 1]) { shape(noodle([sx * 70, -700], [sx * 84, -40], 0, 150, 110), { fill: C.tSkin, lw: 7 }); sneaker(sx * 96, 20, .55, sx); }
  pop();
  // Dez straining, dumbbell overhead; it slips at T.slip
  const jit = (hash(Math.floor(t * 12)) - .5) * 10 * seg(t, 4.8, 6.0);
  const slipped = t >= T.slip;
  const dbY = slipped ? lerp(-470, -470 + 1600, ei(seg(t, T.slip, T.slip + .5))) : -470 + Math.sin(tq * 9) * 8;
  const dbX = slipped ? 80 + seg(t, T.slip, T.slip + .5) * 240 : 0;
  const m = talk(t);
  dez({ x: 440 + jit, y: 1300, s: 1.25, face: 1, lid: .1, look: slipped ? [.8, .6] : [0, -.9], brow: slipped ? 1 : .8, mouth: { ...m, o: slipped ? .9 : m.o, sm: slipped ? -.2 : -.6 }, sweat: tq * 1.3, pj: slipped ? 0 : jit * .2,
    armR: slipped ? { h: [80, -300], bend: -10 } : { h: [40, -440], bend: -30 }, armL: slipped ? { h: [-60, -300], bend: 10 } : { h: [-40, -440], bend: 30 } });
  push(); translate(440 + jit, 1300); scale(1.25); dumbbell(dbX, dbY, slipped ? seg(t, T.slip, T.slip + .5) * 2 : Math.sin(tq * 7) * .08, 1.3); pop();
  // flashback framing: wobbly purple vignette edges
  const fr = 26; fillOnly(rect(0, 0, W, fr), INK, { boil: 0 });
  text('EARLIER…', 540, 1700, { font: '400 54px "Bungee"', fill: PAL.gold, outlineW: 10 });
}

function footInsert(t) {
  const sh = shakeAt(t, T.impact, 26, .45);
  cam(540, 1000, 1, 0, sh, t);
  gymBG(t);
  const sq = t >= T.impact ? .14 * Math.exp(-(t - T.impact) * 6) : 0;
  sneaker(470, 1330, 1.9, 1, { squash: sq });
  // dumbbell falls (slow-mo hang before impact = silence)
  const u = seg(t, 6.9, T.impact);
  const y = t < T.impact ? lerp(-200, 980, eio(u) * .2 + ei(u) * .8) : 980 + Math.sin(seg(t, T.impact, T.impact + .4) * Math.PI) * -120;
  const x = t < T.impact ? 560 : 560 + seg(t, T.impact, T.impact + .5) * 160;
  dumbbell(x, y, t < T.impact ? .3 + u * .5 : .8 + seg(t, T.impact, 8.7) * 3, 1.9);
  if (t >= T.impact && t < T.impact + .45) { const k = pop_(t, T.impact, .18); push(); translate(560, 1000); scale(k); starburst(0, 0, 230, 10, '#ffe08a', .2); text('BONK', 0, 6, { font: '400 110px "Bungee"', fill: '#ff3b3b' }); pop(); }
}

function giantShot(t) {
  const u = ss(seg(t, 8.75, 10.2));
  // tilt up from the foot to the tiny head
  const cy = lerp(1250, 560, u), z = lerp(1.0, .8, u);
  cam(540, cy, z, 0, 0, t);
  gymBG(t);
  screenRect(PAL.uv, 0);
  const tw = t >= T.twitch ? t - T.twitch : 0;
  tank({ x: 540, y: 1700, s: 1.25, lid: t > 10.0 ? .55 : .35, look: [0, .9], brow: -1, twitch: tw > 0 && tw < .4 ? tw : 0, nostril: t > T.twitch ? clamp((t - T.twitch) * 3) : 0, mouth: { o: 0, w: .7, sm: -.7 },
    armR: { h: [330, -620], bend: -40 }, armL: { h: [-330, -620], bend: 40 } });
  if (t > T.twitch && t < T.twitch + .35) { push(); translate(600, 1700 - 1160 * 1.25 - 80); for (let i = 0; i < 3; i++) stroke([[50 + i * 20, -40 - i * 16], [80 + i * 26, -60 - i * 20]], 6); pop(); }
}

function gulpShot(t) {
  const sh = 4 + 4 * seg(t, 10.8, 11.5);
  cam(540, 820, 2.1, 0, sh, t);
  gymBG(t);
  const g_ = t >= T.gulp && t < T.gulp + .25;
  dez({ x: 540, y: 1300, s: 1.0, face: 1, lid: 0, look: [.1, -1], brow: 1.2, mouth: { o: g_ ? .1 : .35, w: .5, sm: -.8 }, sweat: q(t) * 2, pj: (hash(Math.floor(t * 12)) - .5) * 6,
    armR: { h: [60, -170], bend: 10 }, armL: { h: [-60, -170], bend: -10 } });
}

function lotShot(t) {
  const u = seg(t, 11.5, 14.7);
  cam(540, 960, lerp(1.06, 1.0, ss(u)));
  bands(PAL.dusk, -100, 520);
  // gym far away at the top
  shape(rect(300, 300, 480, 240), { fill: PAL.teal, lw: 6 }); shape(rr(400, 320, 280, 60, 10), { fill: '#f6f2e6', lw: 5 }); text('PUMP HOUSE', 540, 352, { font: '400 36px "Bungee"', fill: PAL.uv });
  // tiny Tank in the doorway
  push(); translate(540, 540); scale(.12); tank({ x: 0, y: 0, lid: .5, look: [0, .3] }); pop();
  // parking lot
  shape(rect(-100, 540, 1280, 1500), { fill: '#6d6280', lw: 7, shade: () => { for (let i = 0; i < 7; i++) fillOnly([[60 + i * 150, 560], [80 + i * 150, 560], [-200 + i * 260, 2000], [-170 + i * 260, 2000]], '#f6f2e6', { boil: .3 }); } });
  // Dez tiny at the bottom, waving weakly
  const m = talk(t), wave = Math.sin(q(t) * 8) * 40;
  dez({ x: 540, y: 1380, s: .62, face: 1, lid: .45, look: [0, -.8], brow: .7, mouth: { ...m, sm: -.4 }, blink: blink(t, 2.5, .3), armR: { h: [110 + wave * .3, -420], bend: -30 }, armL: { h: [-70, -150], bend: -10 } });
  // dimension arrow grows up from Dez to the gym (slide whistle)
  const a = eo(seg(t, T.arrow0, T.arrow1));
  if (a > 0) {
    const x0 = 820, y0 = 1330, y1 = lerp(y0, 560, a);
    stroke([[x0, y0], [x0, y1]], 10, { line: '#ff3b3b' });
    shape([[x0 - 30, y1 + 40], [x0 + 30, y1 + 40], [x0, y1]], { fill: '#ff3b3b', lw: 6 });
    shape([[x0 - 30, y0 - 40], [x0 + 30, y0 - 40], [x0, y0]], { fill: '#ff3b3b', lw: 6 });
    const k = pop_(t, T.arrow1 - .1);
    if (k > 0) { push(); translate(x0, (y0 + 560) / 2); scale(k); shape(rr(-120, -50, 240, 100, 24), { fill: '#f6f2e6', lw: 7 }); text('500 FT', 0, 6, { font: '400 52px "Bungee"', fill: '#ff3b3b' }); pop(); }
  }
}

const GYMS = [[300, 520], [780, 430], [560, 860], [220, 1160], [860, 1060], [520, 1360], [820, 1500]];
function mapShot(t) {
  const u = seg(t, 14.7, 18.0);
  cam(540, 960, lerp(1.0, 1.08, ss(u)), lerp(0, .03, u));
  screenRect(PAL.mapG);
  // streets
  for (let i = 0; i < 6; i++) { fillOnly(rect(-100, 300 + i * 260, 1300, 40), PAL.mapR, { boil: .4 }); fillOnly(rect(100 + i * 200, 100, 40, 1800), PAL.mapR, { boil: .4 }); }
  shape(spline([[-100, 1700], [300, 1580], [700, 1720], [1200, 1600], [1200, 2100], [-100, 2100]]), { fill: '#8fd3ff', lw: 6 });
  // red 500-ft circles: two slow, then machine-gun
  GYMS.forEach(([x, y], i) => {
    const k = pop_(t, T.circles[i], .3);
    if (k > 0) { fillOnly(ell(x, y, 300 * k, 300 * k, 60), 'rgba(255,59,59,0.42)', { boil: .5 }); shape(ell(x, y, 300 * k, 300 * k, 60), { fill: null, lw: 7, line: '#d61f1f' }); }
  });
  GYMS.forEach(([x, y]) => { push(); translate(x, y); shape(spline([[0, 20], [-40, -40], [-26, -86], [26, -86], [40, -40]]), { fill: PAL.uv, lw: 6 }); dumbbell(0, -52, 0, .22); pop(); });
  // the YOU pin gets squeezed off the map
  const pu = ei(seg(t, T.youPush, T.youPush + .35));
  const yx = lerp(560, 1250, pu), yy = lerp(1080, 1180, pu);
  push(); translate(yx, yy); rotate(pu * 1.5);
  shape(rr(-80, -60, 160, 70, 20), { fill: C.band, lw: 6 }); text('YOU', 0, -24, { font: '400 40px "Bungee"', fill: '#f6f2e6' });
  shape([[-16, 8], [16, 8], [0, 40]], { fill: C.band, lw: 5 }); pop();
}

function windowShot(t) {
  const u = seg(t, 18.0, 21.4);
  cam(540, 900, lerp(1.0, 1.18, ss(u)));
  bands(PAL.dusk, -200, 800);
  shape(rect(-200, 200, 1480, 1500), { fill: PAL.teal, lw: 8, shade: () => { for (let i = 0; i < 12; i++) fillOnly(rect(-200, 260 + i * 100, 1480, 8), PAL.tealS, { boil: .2 }); } });
  // the window, Tank pressed close behind the glass
  shape(rr(180, 380, 720, 820, 20), { fill: '#ffe08a', lw: 9 });
  push(); g.save();
  tank({ x: 540, y: 1900, s: .95, lid: .55, look: [0, .25], brow: -1.2, mouth: { o: 0, w: .7, sm: -.7 }, armR: { h: [260, -1400], bend: -30 }, armL: { h: [-260, -1400], bend: 30 } });
  g.restore(); pop();
  // re-frame: wall around the window covers Tank's overflow
  shape([[-200, 200], [1280, 200], [1280, 380], [-200, 380]], { fill: PAL.teal, lw: 0, line: null });
  shape([[-200, 1200], [1280, 1200], [1280, 1800], [-200, 1800]], { fill: PAL.teal, lw: 0, line: null });
  shape([[-200, 380], [180, 380], [180, 1200], [-200, 1200]], { fill: PAL.teal, lw: 0, line: null });
  shape([[900, 380], [1280, 380], [1280, 1200], [900, 1200]], { fill: PAL.teal, lw: 0, line: null });
  for (let i = 0; i < 12; i++) { fillOnly(rect(-200, 260 + i * 100, 380, 8), PAL.tealS, { boil: .2 }); fillOnly(rect(900, 260 + i * 100, 380, 8), PAL.tealS, { boil: .2 }); }
  shape(rr(180, 380, 720, 820, 20), { fill: null, lw: 12 });
  fillOnly([[220, 400], [330, 400], [200, 640]], 'rgba(255,255,255,0.35)', { boil: .3 });
  // breath fog on the glass during the cold pause
  const f = ss(seg(t, T.fog0, T.fog0 + .6)) * (1 - .3 * seg(t, 20.8, 21.4));
  if (f > 0) fillOnly(ell(540, 900, 160 * f, 90 * f, 30), 'rgba(255,255,255,0.55)', { boil: .6 });
  // Dez, back of head, foreground (over the shoulder)
  push(); translate(250, 1980); scale(2.2);
  shape(noodle([-120, -300], [120, -300], -40, 160, 160), { fill: C.tee, lw: 7 });
  shape(ell(0, -420, 90, 100, 40), { fill: C.dSkin, lw: 7 });
  shape([[-94, -470], [94, -470], [96, -430], [-96, -430]], { fill: C.band, lw: 6 });
  shape(spline([[60, -460], [120, -500], [140, -440], [80, -440]]), { fill: C.band, lw: 5 });
  pop();
}

function garage(t) {
  const tq = q(t), u = seg(t, 21.4, DUR);
  cam(580, 1180, lerp(1.45, 1.32, ss(seg(t, 21.4, 23.0))));
  screenRect(PAL.beige);
  // pegboard + shelf
  shape(rect(80, 640, 920, 480), { fill: PAL.beigeS, lw: 7, shade: () => { for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) dot(130 + i * 100, 680 + j * 90, 6, '#b79f78'); } });
  // DAY 1 cardboard sign
  const k = pop_(t, VO.l8 + .1);
  push(); translate(540, 880); rotate(-.06); scale(.75 * (.6 + .4 * k));
  shape(spline([[-260, -120], [250, -130], [270, 110], [-250, 120]]), { fill: '#c99a66', lw: 8 });
  text('DAY 1', 0, 8, { font: '400 150px "Bungee"', fill: '#ff3b3b' });
  pop();
  // floor
  shape(rect(-200, 1180, 1480, 900), { fill: PAL.conc, lw: 8, shade: () => fillOnly(ell(300, 1500, 180, 40, 30), PAL.concS, { boil: .3 }) });
  // Dez curling two paint cans (struggle on each rep)
  let rep = 0; for (const c of T.curl) if (t > c) rep = seg(t, c, c + .9);
  const curlUp = Math.sin(clamp(rep) * Math.PI);
  const hy = lerp(-150, -330, curlUp), jit = (hash(Math.floor(t * 12)) - .5) * 8 * curlUp;
  const m = talk(t);
  dez({ x: 360 + jit, y: 1420, s: 1.1, face: 1, lid: .1, look: [.4, -.2], brow: .9, mouth: m.o > .05 ? { ...m, sm: .2 } : { o: .25 * curlUp, w: .6, sm: -.6 }, sweat: tq * 1.5,
    armR: { h: [86, hy], bend: -30 }, armL: { h: [-86, hy], bend: 30 } });
  for (const sx of [-1, 1]) paintCan(360 + jit + sx * 86 * 1.1, 1420 + (hy + 40) * 1.1, sx * .06 * curlUp, .9, sx > 0 ? '#3fa7a0' : '#ff8a4c');
  // Grandma watches, sips loudly
  const sip = t > T.slurp - .3 && t < T.slurp + .9 ? ss(seg(t, T.slurp - .3, T.slurp)) * (1 - ss(seg(t, T.slurp + .6, T.slurp + .9))) : 0;
  grandma({ x: 830, y: 1430, s: 1.05, face: 1, sip, head: Math.sin(tq * 1.3) * .02 });
  // CTA: follow for Day 2
  const c = pop_(t, T.cta, .3);
  if (c > 0) {
    g.setTransform(1,0,0,1,0,0); reset(); push(); translate(540, 300); scale(c); rotate(-.03);
    shape(rr(-440, -90, 880, 180, 40), { fill: C.band, lw: 9 });
    text('FOLLOW FOR DAY 2', 0, 8, { font: '400 74px "Bungee"', fill: '#f6f2e6', outlineW: 12, outlineCol: INK });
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

const SCN = { sidewalk, order: orderInsert, flash: flashback, foot: footInsert, giant: giantShot, gulp: gulpShot, lot: lotShot, map: mapShot, window: windowShot, garage };
window.DUR = DUR;
window.render = t => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const [id] = shotAt(t); (SCN[id] || garage)(t);
  captions(t);
};
window.TEXTS = t => {
  const out = [];
  for (const [id, t0] of Object.entries(VO)) if (t >= t0 && t < CAPEND[id]) out.push({ id, text: CAPS[id], x0: 90, y0: 1400, x1: 990, y1: 1560 });
  const [s] = shotAt(t);
  if (s === 'order') out.push({ id: 'order', text: 'RESTRAINING ORDER', x0: 140, y0: 300, x1: 940, y1: 700, pass: true });
  if (s === 'lot' && t > T.arrow1) out.push({ id: 'ft', text: '500 FT', x0: 700, y0: 900, x1: 940, y1: 1000 });
  if (s === 'garage' && t > VO.l8) out.push({ id: 'day', text: 'DAY 1', x0: 280, y0: 470, x1: 830, y1: 760 });
  if (s === 'garage' && t > T.cta) out.push({ id: 'cta', text: 'FOLLOW FOR DAY 2', x0: 100, y0: 210, x1: 980, y1: 390 });
  return out;
};
// sound events for the mixer
window.EV = [
  ...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })),
  { t: T.doorBang, type: 'bang' }, { t: .1, type: 'whoosh' }, { t: T.land, type: 'thud' }, { t: 1.4, type: 'paper' }, { t: T.paperLand, type: 'paper' },
  { t: 3.35, type: 'cut' }, { t: 3.75, type: 'stamp' },
  { t: 4.6, type: 'flashwipe' }, { t: T.slip, type: 'slip' },
  { t: 6.7, type: 'cut' }, { t: 6.9, type: 'fallwhistle' }, { t: T.impact, type: 'bonk' },
  { t: 8.75, type: 'cut' }, { t: T.twitch, type: 'twitch' }, { t: 10.8, type: 'cut' }, { t: T.gulp, type: 'gulp' },
  { t: 11.5, type: 'cut' }, { t: T.arrow0, type: 'slidewhistle' }, { t: T.arrow1 - .1, type: 'pop' },
  { t: 14.7, type: 'cut' }, ...T.circles.map(c => ({ t: c, type: 'circle' })), { t: T.youPush, type: 'boing' },
  { t: 18.0, type: 'cut' }, { t: T.fog0, type: 'breath' },
  { t: 21.4, type: 'cut' }, { t: VO.l8 + .1, type: 'pop' }, ...T.curl.map(c => ({ t: c, type: 'strain' })), { t: T.slurp, type: 'slurp' }, { t: T.cta, type: 'pop' },
];
document.fonts.load('400 40px "Bungee"').then(() => document.fonts.load('800 40px "Baloo 2"')).then(() => document.fonts.ready).then(() => { window.READY = true; });
