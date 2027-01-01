// cast.js — original characters for "Kicked Out": Dez (small guy), Tank (the biggest guy in the gym), Grandma, and the garage props
// Local coordinates: origin at the feet, y down. face = 1 looks right, -1 mirrored.
import { lerp, hash, TAU } from '/core/lib.js';
import { INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, quad, dot, text } from './toon.js';
import { eye, mouth, PAL } from './toonparts.js';

export const C = {
  dSkin: '#9a5f3d', dSkinS: '#774528', tee: '#f6f2e6', teeS: '#d9d0bd', band: '#ff5a3c', shorts: '#2f62c9', shoe: '#ffb020', shoeS: '#d78c00',
  tSkin: '#e7a67c', tSkinS: '#c4825a', tank: '#7b8191', tankS: '#5b6070', tShorts: '#2b2838', tShoe: '#f6f2e6', tShoeS: '#d9d0bd', stripe: '#ff5a3c', fanny: '#ff9ecb', fannyS: '#e0719f',
  gSkin: '#f2c9a0', gSkinS: '#d9a57c', hair: '#cbbce9', curl: '#ff9ecb', dress: '#9fd8c1', dressS: '#73b39b', chair: '#3fa7a0', web: '#f2d16b', webS: '#e8453c',
  pj: '#8fb0ec', pjS: '#6c8ccc', pale: '#dfecd0', leaf: '#7cc46a',
  sweat: '#bfe9ff', paper: '#fbf7ea', paperS: '#e5dcc3', iron: '#4a4558', ironS: '#332f3f',
};
const sweatDrop = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: C.sweat, lw: 5 });

// —— Dez: small guy, tee three sizes too big down to his knees, huge red headband ——
// P: {x,y,s,face,sq,tilt,lid,look,mouth,blink,jit,sweat, armR:{h,bend,fist}, armL, legL, legR, brow}
export function dez(P) {
  const p = { s: 1, face: 1, sq: 1, tilt: 0, lid: .2, look: [0, 0], mouth: { o: 0, w: 1, sm: 0 }, brow: 0, jit: 0, legL: [0, 0], legR: [0, 0], ...P };
  push(); translate(p.x + p.jit, p.y); scale(p.s * p.face, p.s * p.sq);
  // legs + shoes
  for (const [sx, off] of [[-1, p.legL], [1, p.legR]]) {
    const hip = [sx * 20, -96], ft = [sx * 26 + off[0], -14 + off[1]];
    shape(noodle(hip, ft, 0, 18, 16), { fill: C.dSkin, lw: 6 });
    shape(spline([[ft[0] - 18, ft[1] - 10], [ft[0] + 30, ft[1] - 12], [ft[0] + 36, ft[1] + 8], [ft[0] - 20, ft[1] + 10]]), { fill: C.shoe, lw: 6, shade: () => fillOnly(rect(ft[0] - 30, ft[1] + 2, 80, 20), C.shoeS, { boil: .3 }) });
  }
  // arms behind the tee? no: sleeves come out of the tee, drawn after the body
  const sh = { R: [50, -258], L: [-50, -258] };
  // tee (oversized, hangs to the knees)
  shape(spline([[-86, -92], [-30, -84], [30, -86], [86, -94], [70, -200], [62, -262], [26, -282], [-26, -282], [-62, -262], [-70, -200]]), {
    fill: C.tee, lw: 7, shade: () => { fillOnly([[30, -300], [110, -300], [110, -80], [40, -80]], C.teeS, { boil: .3 }); }
  });
  stroke(quad([-22, -280], [0, -262], [22, -280], 8), 5);   // collar
  text('BEAST', 0, -190, { font: '800 30px "Baloo 2"', fill: C.band });
  stroke(quad([-30, -150], [-10, -142], [8, -152], 6), 3);  // fold
  // arms
  for (const k of ['L', 'R']) {
    const a = p['arm' + k]; if (!a) continue; const s0 = sh[k];
    shape(noodle(s0, a.h, a.bend ?? 0, 34, 16), { fill: C.dSkin, lw: 6 });
    shape(ell(s0[0] + (a.h[0] - s0[0]) * .18, s0[1] + (a.h[1] - s0[1]) * .18, 30, 26, 18), { fill: C.tee, lw: 6 });   // floppy sleeve
    shape(ell(a.h[0], a.h[1], 15, 15, 14), { fill: C.dSkin, lw: 6 });
  }
  // head
  push(); translate(0, -282); rotate(p.tilt);
  shape(ell(0, -72, 64, 74, 44), { fill: C.dSkin, lw: 7, shade: () => fillOnly(ell(40, -60, 40, 80, 24), C.dSkinS, { boil: .3 }) });
  shape(ell(-66, -70, 12, 16, 14), { fill: C.dSkin, lw: 6 });   // ear
  // headband (one absurd idea: it's huge)
  const bandC = p.soak ? (p.soak > .5 ? '#a0632e' : '#d0603a') : C.band;   // Ep. 9: soaked in iced tea
  shape([[-70, -112], [70, -112], [72, -86], [-72, -86]], { fill: bandC, lw: 6 });
  shape(spline([[-68, -102], [-108, -120], [-116, -84], [-70, -92]]), { fill: bandC, lw: 5 });   // knot tails
  shape(spline([[-70, -96], [-112, -70], [-96, -52], [-66, -88]]), { fill: bandC, lw: 5 });
  if (p.soak) for (let i = 0; i < 4; i++) { const u = ((p.drip || 0) * .9 + i / 4) % 1, dx = -50 + i * 34; shape(spline([[dx, -86 + u * 70 - 10], [dx + 6, -86 + u * 70 + 4], [dx, -86 + u * 70 + 10], [dx - 6, -86 + u * 70 + 4]]), { fill: '#a0632e', lw: 3, alpha: 1 - u * .6 }); }
  if (p.leaf) { shape(spline([[10, -112], [40, -150], [78, -146], [52, -116]]), { fill: C.leaf, lw: 5 }); stroke([[14, -112], [64, -140]], 3); }   // Ep. 6: a leaf from the neighbor's bush
  // eyes
  const lid = p.blink ? 1 : p.lid;
  eye(-14, -60, 22, 26, { lid, look: p.look, pupil: 5, skin: C.dSkin, jitter: p.pj || 0 });
  eye(28, -60, 22, 26, { lid, look: p.look, pupil: 5, skin: C.dSkin, jitter: p.pj || 0 });
  // brows: + worried (inner up), - angry
  stroke([[-30, -96 - p.brow * 8], [-2, -94 + p.brow * 4]], 6); stroke([[14, -94 + p.brow * 4], [44, -96 - p.brow * 8]], 6);
  stroke(quad([8, -42], [18, -34], [8, -28], 6), 5);   // nose
  mouth(10, -16, 34, { ...p.mouth, lw: 5 });
  if (p.knit) {   // Ep. 11: Grandma's headband, enormous. knitUp 0 = down over his whole face, 1 = pushed up, towering like a hat
    const u = p.knitUp ?? 1, y0 = lerp(-154, -296, u) - (p.knitDrop || 0), h = lerp(152, 196, u);
    knitBand(-88, y0, 176, h, 26);
    if (u < .3) stroke(quad([-30, y0 + h * .62], [4, y0 + h * .56], [36, y0 + h * .62], 6), 4, { line: '#2f817b' });
  }
  if (p.sweat) { sweatDrop(-58, -100 + (p.sweat % 1) * 30, 1); sweatDrop(66, -118 + ((p.sweat + .5) % 1) * 30, .8); }
  pop();
  pop();
}

// —— Tank: enormous, tiny head, tiny pink fanny pack ——
// P: {x,y,s,face,lid,look,brow,mouth,twitch,nostril,armR,armL,sq}
export function tank(P) {
  const p = { s: 1, face: 1, sq: 1, lid: .5, look: [0, .3], brow: -1, mouth: { o: 0, w: .8, sm: -.4 }, twitch: 0, nostril: 0, ...P };
  const pj = p.pjs, legC = pj ? C.pj : C.tSkin, legS = pj ? C.pjS : C.tSkinS;   // Ep. 6: pajamas (long pants, star print, nightcap)
  const stars = (x0, y0, w, h) => { for (let i = 0; i < 7; i++) { const sx_ = x0 + hash(i * 2.3) * w, sy_ = y0 + hash(i * 5.1) * h; shape([[sx_, sy_ - 22], [sx_ + 7, sy_ - 7], [sx_ + 22, sy_], [sx_ + 7, sy_ + 7], [sx_, sy_ + 22], [sx_ - 7, sy_ + 7], [sx_ - 22, sy_], [sx_ - 7, sy_ - 7]], { fill: '#ffe08a', lw: 4, boil: .3 }); } };
  push(); translate(p.x, p.y); scale(p.s * p.face, p.s * p.sq);
  // legs
  for (const sx of [-1, 1]) {
    const o = (sx < 0 ? p.footL : p.footR) || [0, 0];   // Ep. 11: a lifted foot (three-legged race)
    shape(noodle([sx * 80, -560], [sx * 96 + o[0], -60 + o[1]], sx * 18, 150, 110), { fill: legC, lw: 7, shade: () => fillOnly(rect(sx > 0 ? 100 : -40, -600, 80, 560), legS, { boil: .3 }) });
    sneaker(sx * 110 + o[0], o[1], .62, sx);
  }
  // shorts
  shape([[-190, -720], [190, -720], [200, -500], [20, -480], [-20, -480], [-200, -500]], { fill: pj ? C.pj : C.tShorts, lw: 7 });
  // torso (huge V)
  shape(spline([[-170, -700], [170, -700], [300, -1040], [250, -1110], [-250, -1110], [-300, -1040]]), {
    fill: pj ? C.pj : C.tank, lw: 8, shade: () => { fillOnly([[60, -1120], [320, -1120], [210, -690], [40, -690]], pj ? C.pjS : C.tankS, { boil: .3 }); if (pj) stars(-220, -1060, 400, 320); }
  });
  if (pj) for (let i = 0; i < 3; i++) dot(0, -1000 + i * 90, 12, '#fbf7ea');   // pajama buttons
  stroke(quad([-90, -1108], [0, -1040], [90, -1108], 10), 6);   // neckline
  // traps + neck
  shape(spline([[-150, -1104], [-60, -1170], [60, -1170], [150, -1104]]), { fill: C.tSkin, lw: 7 });
  // fanny pack (tiny)
  shape(rr(-46, -742, 92, 46, 16), { fill: C.fanny, lw: 6, shade: () => fillOnly(rect(10, -750, 50, 60), C.fannyS, { boil: .3 }) });
  stroke([[-180, -722], [-46, -720]], 5); stroke([[46, -720], [180, -722]], 5);
  // arms
  for (const k of ['L', 'R']) {
    const a = p['arm' + k] || { h: [k === 'R' ? 330 : -330, -640], bend: k === 'R' ? -40 : 40 }; const s0 = [k === 'R' ? 260 : -260, -1060];
    shape(noodle(s0, a.h, a.bend, 170, 100), { fill: pj ? C.pj : C.tSkin, lw: 7 });
    shape(ell(a.h[0], a.h[1], 62, 58, 22), { fill: C.tSkin, lw: 7 });
    if (k === 'R' && p.pinky) shape(noodle([a.h[0] - 30, a.h[1] - 30], [a.h[0] - 40 + (p.pinkyBend || 0), a.h[1] - 130], 0, 30, 24), { fill: C.tSkin, lw: 6 });
    if (k === 'L' && p.cane) candyCane(a.h[0] + 10, a.h[1] + 40, p.caneS || 1.6, p.caneA ?? -.2, p.caneBite || 0);
  }
  if (p.sling && p.armR) { const s0 = [260, -1060], h = p.armR.h; for (let i = 0; i < 3; i++) { const u = .55 + i * .14; shape(ell(lerp(s0[0], h[0], u), lerp(s0[1], h[1], u), 60, 30, 16), { fill: '#fbf7ea', lw: 6 }); } }   // Ep. 5: bandaged good arm
  // tiny head
  push(); translate(0, -1160);
  const hs = p.pale ? (p.pale > .5 ? C.pale : '#e6caa6') : C.tSkin;
  shape(ell(0, -58, 56, 64, 36), { fill: hs, lw: 7, shade: () => fillOnly(ell(36, -50, 30, 70, 20), p.pale > .5 ? '#c3d6b2' : C.tSkinS, { boil: .3 }) });
  shape(rr(-56, -126, 112, 34, 14), { fill: '#3a2a20', lw: 6 });   // buzz cut
  if (p.knit) { push(); translate(0, -(p.knitDrop || 0)); knitBand(-24, -150, 48, 18, 6); pop(); }   // Ep. 11: Grandma's headband, tiny, sits on top like a ring
  if (pj) { shape(spline([[-62, -108], [-20, -150], [40, -170], [110, -150], [150, -96], [120, -110], [60, -124], [62, -104]]), { fill: C.pj, lw: 6, shade: () => stars(-40, -170, 150, 50) }); shape(ell(152, -92, 22, 22, 14), { fill: '#fbf7ea', lw: 5 }); stroke([[-64, -104], [62, -104]], 10, { line: '#fbf7ea' }); }
  const tw = p.twitch ? (Math.floor(p.twitch * 24) % 2 ? .25 : 0) : 0;
  eye(-18, -62, 16, 15, { lid: p.lid + tw, look: p.look, pupil: 4, skin: hs, lw: 5 });
  eye(18, -62, 16, 15, { lid: p.lid, look: p.look, pupil: 4, skin: hs, lw: 5 });
  stroke([[-36, -86], [-4, -78 - p.brow * 6]], 7); stroke([[4, -78 - p.brow * 6], [36, -86]], 7);
  const n = 1 + p.nostril * .6;
  stroke(quad([0, -50], [9, -38], [0, -32], 6), 5); dot(-6, -34, 2.5 * n); dot(6, -34, 2.5 * n);
  mouth(0, -16, 28, { ...p.mouth, lw: 5 });
  pop();
  pop();
}

// Tank's sneaker alone (also the insert close-up). sx: -1 left foot (mirrored)
export function sneaker(x, y, s = 1, sx = 1, { squash = 0 } = {}) {
  push(); translate(x, y); scale(s * sx, s * (1 - squash));
  shape(spline([[-150, -40], [-120, -150], [10, -170], [90, -120], [250, -80], [270, -10], [-160, 0]]), {
    fill: C.tShoe, lw: 8, shade: () => { fillOnly(rect(-200, -30, 500, 60), C.tShoeS, { boil: .3 }); }
  });
  for (let i = 0; i < 3; i++) stroke([[-40 + i * 50, -140 + i * 12], [10 + i * 50, -40]], 14, { line: C.stripe });
  for (let i = 0; i < 4; i++) stroke([[-10 + i * 24, -150 + i * 8], [20 + i * 24, -160 + i * 8]], 5);   // laces
  stroke([[-160, -28], [272, -28]], 6);
  pop();
}

// Dumbbell (bar along x)
export function dumbbell(x, y, a = 0, s = 1) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-70, -9, 140, 18, 8), { fill: '#b9b4c6', lw: 5 });
  for (const sx of [-1, 1]) shape(rr(sx * 70 - (sx > 0 ? 0 : 44), -44, 44, 88, 12), { fill: C.iron, lw: 6, shade: () => fillOnly(rect(sx * 70 + (sx > 0 ? 24 : -20), -50, 30, 100), C.ironS, { boil: .3 }) });
  text('25', 92, 0, { font: '800 22px "Baloo 2"', fill: '#e9e4f5' });
  pop();
}

// Paint can (bottom centre at 0)
export function paintCan(x, y, a = 0, s = 1, col = '#3fa7a0') {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-44, -100, 88, 100, 8), { fill: '#c9ced8', lw: 6, shade: () => fillOnly(rect(16, -104, 40, 110), '#a5abb8', { boil: .3 }) });
  shape(rect(-44, -76, 88, 44), { fill: col, lw: 5 });
  shape(spline([[-10, -100], [6, -100], [8, -84], [0, -70], [-8, -84]]), { fill: col, lw: 4 });   // drip
  stroke(arc(0, -100, 44, 46, Math.PI * 1.05, Math.PI * 1.95, 16), 5);   // handle
  pop();
}

// Grandma in a lawn chair, sunglasses, curlers, lemonade. sip 0..1 (straw in mouth)
export function grandma(P) {
  const p = { s: 1, face: -1, sip: 0, head: 0, ...P };
  push(); translate(p.x, p.y); scale(p.s * p.face, p.s);
  // chair frame + webbing
  stroke([[-120, 0], [70, -230]], 10, { line: C.chair }); stroke([[110, 0], [-60, -200]], 10, { line: C.chair });
  shape([[-90, -200], [90, -200], [100, -150], [-100, -150]], { fill: C.web, lw: 6, shade: () => { for (let i = -2; i < 3; i++) fillOnly(rect(i * 40 - 8, -210, 16, 70), C.webS, { boil: .2 }); } });
  shape([[60, -420], [110, -420], [100, -170], [70, -170]], { fill: C.web, lw: 6 });   // back rest (we see its edge)
  // legs
  shape(noodle([-40, -190], [-110, -20], -10, 40, 30), { fill: C.gSkin, lw: 6 });
  shape(noodle([0, -190], [-60, -20], -10, 40, 30), { fill: C.gSkin, lw: 6 });
  shape(spline([[-150, -24], [-90, -36], [-80, -4], [-150, 0]]), { fill: '#fbf7ea', lw: 5 }); shape(spline([[-100, -24], [-40, -36], [-30, -4], [-100, 0]]), { fill: '#fbf7ea', lw: 5 });
  // body (dress)
  shape(spline([[-80, -180], [70, -180], [80, -300], [40, -380], [-30, -380], [-70, -300]]), { fill: C.dress, lw: 7, shade: () => fillOnly(rect(10, -400, 90, 240), C.dressS, { boil: .3 }) });
  for (let i = 0; i < 6; i++) dot(-40 + (i % 3) * 36, -330 + Math.floor(i / 3) * 70, 6, '#fbf7ea');
  // arm holding the glass (Ep. 4: or the trophy held high, or both hands out cracking knuckles)
  const gl = p.glass ? p.glass : p.trophy ? [lerp(-70, -40, p.trophy), lerp(-300, -600, p.trophy)] : (p.wrestle || p.hold) ? [-62, -296 - p.sip * 30] : [-70, -300 - p.sip * 70];   // Ep. 7: p.glass = where the far hand holds the drink
  if (p.hold) {   // Ep. 6: the near arm goes wherever (a punch, a bench overhead, the flyer); lemonade stays in the far hand
    shape(noodle([30, -350], gl, 34, 26, 18), { fill: C.gSkin, lw: 6 });
    shape(noodle([-20, -360], p.hold, p.holdBend ?? 10, 30, 22), { fill: C.gSkin, lw: 6 });
    shape(ell(p.hold[0], p.hold[1], 24, 22, 16), { fill: C.gSkin, lw: 6 });
  }
  if (p.hold) { } else if (p.wrestle) {   // Ep. 5: the lemonade goes to the far hand; the near arm reaches the table
    shape(noodle([30, -350], gl, 34, 26, 18), { fill: C.gSkin, lw: 6 });
    shape(noodle([-20, -360], p.wrestle, p.wrestleBend ?? 30, 30, 22), { fill: C.gSkin, lw: 6 });
    shape(ell(p.wrestle[0], p.wrestle[1], 24, 22, 16), { fill: C.gSkin, lw: 6 });
  } else if (!p.crack) shape(noodle([-20, -360], gl, p.trophy ? 20 : 30, 28, 20), { fill: C.gSkin, lw: 6 });
  if (p.crack) {   // fists together in front of her chest, pushed out on each crack
    const k = p.crackPush || 0;
    shape(noodle([-20, -360], [-78 - k * 26, -300 - k * 6], 24, 28, 20), { fill: C.gSkin, lw: 6 });
    shape(noodle([34, -350], [-62 - k * 26, -290 - k * 6], 30, 28, 20), { fill: C.gSkin, lw: 6 });
    shape(ell(-62 - k * 26, -292 - k * 6, 24, 22, 16), { fill: C.gSkin, lw: 6 });
    shape(ell(-84 - k * 26, -302 - k * 6, 24, 22, 16), { fill: C.gSkin, lw: 6 });
    for (let i = 0; i < 3; i++) stroke([[-100 - k * 26 + i * 12, -318 - k * 6], [-96 - k * 26 + i * 12, -306 - k * 6]], 3);
  }
  // head
  push(); translate(0, -390); rotate(p.head);
  shape(ell(0, -66, 58, 64, 36), { fill: C.gSkin, lw: 7, shade: () => fillOnly(ell(-30, -60, 30, 70, 20), C.gSkinS, { boil: .3 }) });
  shape(spline([[-62, -80], [-50, -136], [20, -146], [64, -100], [58, -60], [30, -112], [-30, -116]]), { fill: C.hair, lw: 6 });
  for (const [cx, cy] of [[-40, -132], [0, -146], [40, -128]]) shape(rr(cx - 16, cy - 12, 32, 24, 10), { fill: C.curl, lw: 5 });
  if (p.knit) knitBand(-64, -122, 128, 28, 12);   // Ep. 11: her own headband, the normal size
  // sunglasses (deadpan)
  const lo = (p.lower || 0) * 28;   // Ep. 9: sunglasses slid down the nose, eyes over the top
  if (p.lower) { eye(-37, -76, 12, 11, { lid: .45, look: p.look || [-.9, 0], pupil: 4, skin: C.gSkin, lw: 4 }); eye(19, -76, 12, 11, { lid: .45, look: p.look || [-.9, 0], pupil: 4, skin: C.gSkin, lw: 4 }); stroke([[-52, -96], [-24, -92]], 5); stroke([[6, -92], [34, -96]], 5); }
  shape(rr(-62, -84 + lo, 50, 32 - lo * .3, 10), { fill: INK, lw: 5 }); shape(rr(-6, -84 + lo, 50, 32 - lo * .3, 10), { fill: INK, lw: 5 }); stroke([[-12, -72 + lo], [-6, -72 + lo]], 5);
  stroke([[-48, -80 + lo], [-34, -70 + lo]], 3, { line: '#ffffff' });
  stroke(quad([-48, -46], [-58, -38], [-46, -32], 6), 5);   // nose (faces left)
  if (p.pucker) { shape(ell(-34, -18, 9 * p.pucker + 3, 8 * p.pucker + 3, 12), { fill: '#8a2b3a', lw: 5 }); for (const sx of [-1, 1]) stroke([[-34 + sx * 22, -30], [-34 + sx * 28, -8]], 3); }   // Ep. 7: "too sweet"
  else stroke(quad([-44, -16], [-30, -20], [-16, -16], 6), 5);   // flat mouth
  pop();
  if (p.trophy) { trophy(gl[0] + 10, gl[1] + 10, .55, p.gleam || 0); pop(); return; }
  if (p.crack) { pop(); return; }
  if (!p.nodrink) drink(gl[0], gl[1], p.drink || 'lemon', p.sip);
  pop();
}
// Ep. 7: the two drinks. Bottom-ish centre at (x, y) in the holder's local space. 'lemon' = Grandma's lemonade, 'tea' = Nana's thermos of iced tea
export function drink(x, y, kind = 'lemon', sip = 0) {
  push(); translate(x, y);
  if (kind === 'tea') {
    stroke([[2, -92], [24, -150 + sip * 40]], 5, { line: '#3fa7a0' });
    shape(rr(-26, -96, 52, 112, 12), { fill: '#e8453c', lw: 6, shade: () => { for (let i = 0; i < 3; i++) fillOnly(rect(-30, -80 + i * 34, 60, 10), '#fbf7ea', { boil: .2, alpha: .8 }); fillOnly(rect(-30 + 18, -100, 10, 120), '#2b2838', { boil: .2, alpha: .5 }); } });
    shape(rr(-20, -108, 40, 16, 6), { fill: '#b9b4c6', lw: 5 });   // cup-lid
    shape(rr(-26, -60, 52, 18, 4), { fill: '#a0632e', lw: 4 });   // ICED TEA label band
  } else {
    stroke([[4, -60], [26, -130 + sip * 40]], 5, { line: '#ff5a3c' });
    shape([[-24, -64], [24, -64], [18, 10], [-18, 10]], { fill: '#fff2a8', lw: 6, shade: () => fillOnly(rect(-30, -70, 60, 18), '#fbf7ea', { boil: .3 }) });
    shape(ell(-26, -60, 14, 14, 12), { fill: '#f2e04a', lw: 4 });   // lemon wheel
  }
  pop();
}

// —— Ep. 2 props ——
// Car tire (centre at 0), r = outer radius
export function tire(x, y, a = 0, s = 1) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(ell(0, 0, 150, 150, 40), { fill: '#2b2733', lw: 8, shade: () => fillOnly(ell(40, 30, 120, 130, 30), '#1c1924', { boil: .3 }) });
  shape(ell(0, 0, 70, 70, 28), { fill: '#c99a66', lw: 7 });   // hole (garage wall colour behind)
  for (let i = 0; i < 10; i++) { const b = i / 10 * TAU; stroke([[Math.cos(b) * 105, Math.sin(b) * 105], [Math.cos(b) * 140, Math.sin(b) * 140]], 5, { line: '#4a4558' }); }
  pop();
}
// Push lawnmower: deck centre at 0, handle up-left. run 0..1 = engine running (shakes, smoke)
export function mower(x, y, a = 0, s = 1, run = 0, t = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  const j = run ? (hash(Math.floor(t * 24)) - .5) * 10 * run : 0;
  translate(j, -Math.abs(j) * .5);
  stroke([[-60, -40], [-200, -300]], 12, { line: '#4a4558' }); stroke([[40, -40], [-120, -310]], 12, { line: '#4a4558' });
  shape(rr(-230, -330, 140, 40, 16), { fill: '#2b2733', lw: 6 });   // handle grip
  shape(spline([[-130, -10], [-110, -90], [0, -120], [120, -90], [140, -10], [0, 10]]), { fill: '#e8453c', lw: 8, shade: () => fillOnly(rect(40, -130, 120, 150), '#c23128', { boil: .3 }) });
  shape(rr(-40, -150, 80, 50, 12), { fill: '#3a3646', lw: 6 });   // engine
  stroke([[30, -150], [60, -190]], 6);   // pull cord
  for (const wx of [-100, 100]) shape(ell(wx, 10, 36, 36, 20), { fill: '#2b2733', lw: 6 }), dot(wx, 10, 8, '#b9b4c6');
  if (run > 0) for (let i = 0; i < 4; i++) { const u = ((t * 1.6 + i / 4) % 1); fillOnly(ell(-20 - u * 80, -160 - u * 160, 20 + u * 36, 18 + u * 30, 18), `rgba(200,195,210,${.7 * (1 - u) * run})`, { boil: .5 }); }
  pop();
}

// —— Ep. 4 props ——
const GOLD = '#ffc23d', GOLDS = '#e0961c';
const sparkle = (x, y, r, col = '#fffbe6') => shape([[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], { fill: col, lw: 4 });
// Arm-wrestling trophy: base bottom-centre at 0. gleam 0..1 = sparkle on the cup
export function trophy(x, y, s = 1, gleam = 0) {
  push(); translate(x, y); scale(s);
  shape(rr(-110, -90, 220, 90, 10), { fill: '#7a4a2a', lw: 7, shade: () => fillOnly(rect(40, -100, 90, 110), '#5e3820', { boil: .3 }) });
  shape(rr(-70, -72, 140, 44, 6), { fill: GOLD, lw: 5 });
  text('CHAMP', 0, -50, { font: '400 30px "Bungee"', fill: INK });
  shape([[-24, -90], [24, -90], [14, -170], [-14, -170]], { fill: GOLD, lw: 6, shade: () => fillOnly(rect(6, -180, 30, 100), GOLDS, { boil: .3 }) });
  for (const sx of [-1, 1]) stroke(arc(sx * 96, -290, 46, 56, sx > 0 ? -Math.PI / 2 : Math.PI / 2, sx > 0 ? Math.PI / 2 : Math.PI * 1.5, 14), 14, { line: INK }), stroke(arc(sx * 96, -290, 46, 56, sx > 0 ? -Math.PI / 2 : Math.PI / 2, sx > 0 ? Math.PI / 2 : Math.PI * 1.5, 14), 7, { line: GOLD });
  shape(spline([[-110, -370], [110, -370], [90, -250], [40, -180], [-40, -180], [-90, -250]]), { fill: GOLD, lw: 7, shade: () => fillOnly(rect(40, -380, 90, 220), GOLDS, { boil: .3 }) });
  // the figurine on top: two forearms locked in an arm-wrestle
  shape(noodle([-80, -372], [-10, -470], -10, 36, 30), { fill: GOLD, lw: 6 }); shape(noodle([80, -372], [10, -470], 10, 36, 30), { fill: GOLDS, lw: 6 });
  shape(ell(0, -478, 30, 26, 16), { fill: GOLD, lw: 6 });
  if (gleam > 0) { sparkle(-52, -330, 46 * gleam); sparkle(60, -450, 30 * gleam); }
  pop();
}
// Brown paper grocery bag (bottom centre at 0); item 0 celery, 1 baguette, 2 nothing
export function bag(x, y, s = 1, a = 0, item = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  if (item === 0) { for (const dx of [-20, 0, 22]) shape(noodle([dx, -120], [dx * 1.6, -205], 4, 14, 22), { fill: '#7cc46a', lw: 5 }); }
  if (item === 1) shape(noodle([18, -110], [44, -215], -6, 30, 26), { fill: '#e2a65a', lw: 5 });
  shape([[-60, -140], [60, -140], [64, 0], [-64, 0]], { fill: '#c89a62', lw: 6, shade: () => fillOnly(rect(28, -150, 50, 160), '#a97b45', { boil: .3 }) });
  stroke([[-60, -122], [60, -122]], 4, { line: '#8a6236' });
  pop();
}
// Snow shovel: grip at 0, shaft along +y, blade at the end
export function shovel(x, y, a = 0, s = 1, snow = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  stroke([[0, 0], [0, 300]], 12, { line: '#8f5a2c' });
  shape(rr(-30, -14, 60, 26, 10), { fill: '#2b2733', lw: 5 });
  shape([[-70, 300], [70, 300], [80, 400], [-80, 400]], { fill: '#3fa7a0', lw: 6, shade: () => fillOnly(rect(20, 290, 70, 120), '#2f817b', { boil: .3 }) });
  if (snow) shape(spline([[-70, 330], [-30, 290 - 40 * snow], [30, 285 - 50 * snow], [70, 330]]), { fill: '#f6f4ff', lw: 5 });
  pop();
}
// Christmas tree (trunk bottom at 0, pointing up). kind 'big' | 'tiny'
export function xtree(x, y, s = 1, a = 0, kind = 'big', t = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  if (kind === 'tiny') {
    stroke([[0, 0], [2, -200]], 10, { line: '#7a4a2a' });
    for (const [y0, dx] of [[-60, 60], [-110, -54], [-160, 40]]) stroke(quad([1, y0], [dx * .5, y0 - 10], [dx, y0 + 10]), 7, { line: '#3f8f4a' });
    shape(ell(40, -136, 13, 13, 12), { fill: '#e8453c', lw: 4 });   // one ornament, bending its branch
    shape(rect(-30, -10, 60, 20), { fill: '#c99a66', lw: 5 });
    pop(); return;
  }
  shape(rr(-34, -120, 68, 130, 8), { fill: '#7a4a2a', lw: 7 });
  const tiers = [[-80, 300, -400], [-330, 240, -620], [-560, 170, -820], [-760, 100, -980]];
  for (const [yb, hw, yt] of tiers) shape(spline([[-hw, yb], [-hw * .45, yb + 22], [0, yb + 8], [hw * .45, yb + 22], [hw, yb], [hw * .18, yt + 30], [0, yt], [-hw * .18, yt + 30]]), { fill: '#3f8f4a', lw: 8, shade: () => fillOnly(rect(hw * .15, yt, hw, yb - yt + 40), '#2f6f3a', { boil: .3 }) });
  const cols = ['#e8453c', '#ffc23d', '#5ee7ff', '#ff9ecb'];
  for (let i = 0; i < 16; i++) { const yy = -120 - i * 52, hw = lerp(250, 40, i / 16), xx = (hash(i * 3.1) * 2 - 1) * hw * .8; shape(ell(xx, yy, 17, 17, 12), { fill: cols[i % 4], lw: 4 }); }
  sparkle(0, -1000, 70, '#ffc23d');
  pop();
}

// —— Ep. 5 props ——
// Candy cane: shaft bottom at 0, hook at the top curling to +x. bite 0..1 = the hook eaten away
export function candyCane(x, y, s = 1, a = 0, bite = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  const pts = [[0, 0], [0, -60], [0, -110]]; const hook = arc(26, -110, 26, 26, Math.PI, Math.PI * 2 - Math.PI * .1, 10).map(([px, py]) => [px, py]);
  for (const p of hook) pts.push(p);
  const keep = Math.max(2, Math.round(pts.length * (1 - bite * .75)));
  const P = pts.slice(0, keep);
  stroke(P, 22); stroke(P, 13, { line: '#fbf7ea' });
  for (let i = 0; i < P.length - 1; i += 2) stroke([P[i], P[i + 1]], 9, { line: '#e8453c' });
  pop();
}
// Glass pickle jar with a lid (bottom centre at 0). lid 0..1 = popped off and flying
export function jar(x, y, s = 1, lid = 0) {
  push(); translate(x, y); scale(s);
  shape(rr(-50, -120, 100, 120, 18), { fill: '#d9f2e4', lw: 6, shade: () => { for (const [px, py] of [[-20, -40], [14, -70], [-8, -96], [22, -30]]) fillOnly(ell(px, py, 14, 24, 12), '#7cc46a', { boil: .2 }); } });
  push(); translate(lid * 60, -126 - lid * 160); rotate(lid * 2.4);
  shape(rr(-54, -20, 108, 26, 8), { fill: '#e8453c', lw: 6 });
  pop(); pop();
}
// Arm-wrestling table: top centre at (x, y). crack 0..1 = split in two, halves falling apart
export function wtable(x, y, s = 1, crack = 0) {
  push(); translate(x, y); scale(s);
  for (const sx of [-1, 1]) {
    push(); translate(sx * 6 * crack, 30 * crack); rotate(sx * .35 * crack);
    stroke([[sx * 150, 20], [sx * 170, 230]], 16, { line: '#8f5a2c' });
    shape([[0, -18], [sx * 230, -18], [sx * 230, 22], [0, 22]], { fill: '#3f8f4a', lw: 7, shade: () => fillOnly(rect(Math.min(0, sx * 230), 8, 230, 20), '#e8453c', { boil: .2 }) });
    shape(ell(sx * 150, -24, 44, 12, 14), { fill: '#e8453c', lw: 5 });   // elbow pad
    pop();
  }
  if (crack > 0) stroke([[0, -18], [-12, 0], [8, 10], [0, 22]], 6);
  pop();
}
// Wall clock: centre at (x, y). h = hours shown (hands spin when it changes fast)
export function clock(x, y, s = 1, h = 9) {
  push(); translate(x, y); scale(s);
  shape(ell(0, 0, 70, 70, 30), { fill: '#fbf7ea', lw: 7 });
  for (let i = 0; i < 12; i++) { const b = i / 12 * TAU; dot(Math.cos(b) * 54, Math.sin(b) * 54, 4); }
  const hb = h / 12 * TAU - Math.PI / 2, mb = (h % 1) * TAU - Math.PI / 2;
  stroke([[0, 0], [Math.cos(hb) * 32, Math.sin(hb) * 32]], 8); stroke([[0, 0], [Math.cos(mb) * 50, Math.sin(mb) * 50]], 5);
  pop();
}
// Ringing alarm clock (bottom centre at 0), shows 5:00
export function alarm(x, y, s = 1, shake = 0) {
  push(); translate(x + shake * 8, y); rotate(shake * .08); scale(s);
  for (const sx of [-1, 1]) { stroke([[sx * 50, -20], [sx * 70, 8]], 10); shape(ell(sx * 50, -150, 34, 28, 16), { fill: '#ffc23d', lw: 6 }); }
  shape(ell(0, -90, 90, 86, 30), { fill: '#e8453c', lw: 7 });
  shape(rr(-62, -122, 124, 64, 12), { fill: '#1b1422', lw: 5 });
  text('5:00', 0, -88, { font: '400 46px "Bungee"', fill: '#7cf27a' });
  pop();
}

// —— Ep. 6 props ——
// Punching bag hanging from a chain: hook point at (x, y), bag below. ang = swing (rad), dent 0..1 = punch dent on the left side
export function punchBag(x, y, s = 1, ang = 0, dent = 0) {
  push(); translate(x, y); rotate(ang); scale(s);
  stroke([[0, -1400], [0, 120]], 7, { line: '#8c88a0' });
  for (let i = 0; i < 4; i++) stroke([[0, 120], [(i - 1.5) * 40, 170]], 5, { line: '#8c88a0' });
  const d = dent * 40;
  shape(spline([[-70, 180], [70, 180], [78, 300], [74, 470], [0, 500], [-74, 470], [-78 + d, 340], [-78, 260]]), { fill: '#c23128', lw: 8, shade: () => { fillOnly(rect(20, 160, 80, 360), '#97231c', { boil: .3 }); fillOnly(rect(-100, 230, 200, 26), INK, { boil: .2, alpha: .35 }); fillOnly(rect(-100, 420, 200, 26), INK, { boil: .2, alpha: .35 }); } });
  text('GRANDMA', 0, 340, { font: '400 26px "Bungee"', fill: '#fbf7ea', rot: Math.PI / 2 });
  pop();
}
// Weight bench (side view): feet on the floor at (x, y); pad top at y - 170*s. tilt = rotation about the pad centre
export function bench(x, y, s = 1, tilt = 0) {
  push(); translate(x, y - 150 * s); rotate(tilt); scale(s); translate(0, 150);
  for (const sx of [-1, 1]) { stroke([[sx * 200, -150], [sx * 220, 0]], 16, { line: '#3a3646' }); stroke([[sx * 260, 0], [sx * 180, 0]], 14, { line: '#3a3646' }); }
  stroke([[-210, -120], [210, -120]], 14, { line: '#3a3646' });
  shape(rr(-270, -190, 540, 44, 18), { fill: '#e8453c', lw: 7, shade: () => fillOnly(rect(-280, -164, 560, 24), '#c23128', { boil: .3 }) });
  pop();
}
// Barbell seen from the side: centre at (x, y), bar along x
export function barbell(x, y, s = 1, a = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-300, -9, 600, 18, 8), { fill: '#b9b4c6', lw: 5 });
  for (const sx of [-1, 1]) for (const [o, h] of [[230, 210], [270, 170]]) shape(rr(sx * o - 20, -h / 2, 40, h, 10), { fill: C.iron, lw: 6, shade: () => fillOnly(rect(sx * o, -h / 2 - 10, 30, h + 20), C.ironS, { boil: .3 }) });
  pop();
}
// Rack uprights with hooks (two posts), feet at y
export function rack(x, y, s = 1) {
  push(); translate(x, y); scale(s);
  for (const sx of [-1, 1]) { shape(rr(sx * 300 - 14, -560, 28, 560, 8), { fill: '#4a4558', lw: 6 }); stroke([[sx * 300, -420], [sx * 300 - sx * 36, -430], [sx * 300 - sx * 40, -400]], 8); shape(rr(sx * 300 - 50, -12, 100, 18, 6), { fill: '#4a4558', lw: 5 }); }
  pop();
}
// Tank's other grandma ("Nana"): head only, centre of the face at 0. Silver bun, red cat-eye glasses, one eyebrow up, smirk
export function nanaHead(x, y, s = 1, look = [0, 0]) {
  push(); translate(x, y); scale(s);
  shape(ell(0, -118, 40, 34, 20), { fill: '#e9e6f2', lw: 6 });   // bun
  shape(ell(0, 0, 70, 78, 40), { fill: '#e8b48c', lw: 7, shade: () => fillOnly(ell(40, 10, 40, 80, 24), '#cc9670', { boil: .3 }) });
  shape(spline([[-74, -10], [-70, -70], [0, -96], [70, -70], [74, -10], [50, -54], [-50, -54]]), { fill: '#e9e6f2', lw: 6 });
  shape(rr(-66, -34, 30, 20, 8), { fill: '#ff9ecb', lw: 0, line: null });
  eye(-26, -14, 18, 18, { lid: .3, look, pupil: 5, skin: '#e8b48c', lw: 5 }); eye(26, -14, 18, 18, { lid: .3, look, pupil: 5, skin: '#e8b48c', lw: 5 });
  for (const sx of [-1, 1]) stroke(spline([[sx * 6, -30], [sx * 26, -38], [sx * 50, -36], [sx * 52, -6], [sx * 26, 6], [sx * 6, -4]]), 6, { line: '#e8453c' });   // cat-eye glasses
  stroke([[-6, -18], [6, -18]], 5, { line: '#e8453c' });
  stroke([[-44, -50], [-12, -46]], 6); stroke([[12, -46], [44, -62]], 6);   // one eyebrow up
  stroke(quad([0, 4], [8, 18], [0, 22], 6), 5);
  stroke(quad([-22, 42], [4, 50], [28, 34], 8), 5);   // smirk
  for (const sx of [-1, 1]) dot(sx * 50, 30, 9, '#ff9ecb');
  pop();
}
// The championship flyer: centre at (x, y)
export function flyer(x, y, s = 1, a = 0, unroll = 1) {
  push(); translate(x, y); rotate(a); scale(s, s * Math.max(.04, unroll));
  shape(spline([[-250, -340], [250, -350], [258, 340], [-252, 348]]), { fill: '#fbf7ea', lw: 8, shade: () => { fillOnly(rect(-300, -360, 600, 130), '#e8453c', { boil: .2 }); fillOnly(rect(150, -360, 140, 720), '#e5dcc3', { boil: .3 }); } });
  if (unroll > .6) {
    text('SENIOR ARM WRESTLING', 0, -312, { font: '400 30px "Bungee"', fill: '#fbf7ea' });
    text('CHAMPIONSHIP', 0, -264, { font: '400 46px "Bungee"', fill: '#fbf7ea' });
    text('ROUND 1', 0, -178, { font: '400 54px "Bungee"', fill: INK });
    shape(rr(-150, -130, 300, 290, 16), { fill: '#ffe08a', lw: 6 });
    nanaHead(0, 30, 1.25);
    text('VS. NANA', 0, 230, { font: '400 58px "Bungee"', fill: '#e8453c' });
    text('UNDEFEATED', 0, 296, { font: '800 38px "Baloo 2"', fill: INK });
  }
  pop();
}
// Garden gnome (feet at 0)
export function gnome(x, y, s = 1, look = [0, 0]) {
  push(); translate(x, y); scale(s);
  shape(rr(-50, -110, 100, 110, 30), { fill: '#3f7fd6', lw: 6 });
  shape(spline([[-46, -110], [46, -110], [30, -40], [0, -20], [-30, -40]]), { fill: '#fbf7ea', lw: 6 });   // beard
  shape(ell(0, -132, 34, 26, 18), { fill: '#f2c9a0', lw: 6 });
  eye(-12, -136, 7, 7, { lid: .45, look, pupil: 3, skin: '#f2c9a0', lw: 4 }); eye(12, -136, 7, 7, { lid: .45, look, pupil: 3, skin: '#f2c9a0', lw: 4 });
  shape([[-40, -150], [40, -150], [8, -260]], { fill: '#e8453c', lw: 6 });
  pop();
}
// A round bush (bottom centre at 0)
export function bush(x, y, s = 1, shake = 0) {
  push(); translate(x, y); scale(s);
  const P = []; for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI, r = 200 + (i % 2 ? 26 : 0) + shake * 10 * Math.sin(i * 3); P.push([Math.cos(a) * r * 1.3, Math.sin(a) * r]); }
  shape(P, { fill: '#3f8f4a', lw: 8, shade: () => { fillOnly(ell(90, -60, 160, 150, 30), '#2f6f3a', { boil: .3 }); for (let i = 0; i < 7; i++) dot(-180 + hash(i * 1.7) * 360, -40 - hash(i * 4.3) * 140, 9, '#fbf7ea'); } });
  pop();
}

// —— Ep. 7: Nana (Tank's other grandma), the referee, the church-hall props ——
const N = { skin: '#e8b48c', skinS: '#cc9670', hair: '#e9e6f2', dress: '#c7a6e8', dressS: '#a283c9' };
// Nana in her matching lawn chair. Same rig as grandma(): face -1 looks right, 1 looks left.
// P: {x,y,s,face,sip,drink:'tea'|'lemon',glass,wrestle,wrestleBend,shades 0..1 (1 = on), look, pucker, head}
export function nana(P) {
  const p = { s: 1, face: 1, sip: 0, head: 0, shades: 1, look: [-.6, 0], drink: 'tea', ...P };
  push(); translate(p.x, p.y); scale(p.s * p.face, p.s);
  stroke([[-120, 0], [70, -230]], 10, { line: C.chair }); stroke([[110, 0], [-60, -200]], 10, { line: C.chair });
  shape([[-90, -200], [90, -200], [100, -150], [-100, -150]], { fill: C.web, lw: 6, shade: () => { for (let i = -2; i < 3; i++) fillOnly(rect(i * 40 - 8, -210, 16, 70), C.webS, { boil: .2 }); } });
  shape([[60, -420], [110, -420], [100, -170], [70, -170]], { fill: C.web, lw: 6 });
  shape(noodle([-40, -190], [-110, -20], -10, 40, 30), { fill: N.skin, lw: 6 });
  shape(noodle([0, -190], [-60, -20], -10, 40, 30), { fill: N.skin, lw: 6 });
  shape(spline([[-150, -24], [-90, -36], [-80, -4], [-150, 0]]), { fill: '#e8453c', lw: 5 }); shape(spline([[-100, -24], [-40, -36], [-30, -4], [-100, 0]]), { fill: '#e8453c', lw: 5 });   // red sneakers
  shape(spline([[-80, -180], [70, -180], [80, -300], [40, -380], [-30, -380], [-70, -300]]), { fill: N.dress, lw: 7, shade: () => fillOnly(rect(10, -400, 90, 240), N.dressS, { boil: .3 }) });
  for (let i = 0; i < 4; i++) stroke([[-60, -340 + i * 40], [60, -340 + i * 40]], 3, { line: '#fbf7ea' });   // tracksuit stripes
  const gl = p.glass || [-70, -300 - p.sip * 70];
  shape(noodle([30, -350], gl, 34, 26, 18), { fill: N.skin, lw: 6 });
  if (p.wrestle) { shape(noodle([-20, -360], p.wrestle, p.wrestleBend ?? 30, 30, 22), { fill: N.skin, lw: 6 }); shape(ell(p.wrestle[0], p.wrestle[1], 24, 22, 16), { fill: N.skin, lw: 6 }); }
  else shape(noodle([-20, -360], [-50, -230], 20, 28, 20), { fill: N.skin, lw: 6 });
  // head (front-ish, like the flyer): silver bun, cat-eye glasses; her own sunglasses go over them
  push(); translate(0, -456); rotate(p.head); scale(.82);
  shape(ell(0, -118, 40, 34, 20), { fill: N.hair, lw: 6 });
  shape(ell(0, 0, 70, 78, 40), { fill: N.skin, lw: 7, shade: () => fillOnly(ell(40, 10, 40, 80, 24), N.skinS, { boil: .3 }) });
  shape(spline([[-74, -10], [-70, -70], [0, -96], [70, -70], [74, -10], [50, -54], [-50, -54]]), { fill: N.hair, lw: 6 });
  eye(-26, -14, 18, 18, { lid: .3, look: p.look, pupil: 5, skin: N.skin, lw: 5 }); eye(26, -14, 18, 18, { lid: .3, look: p.look, pupil: 5, skin: N.skin, lw: 5 });
  for (const sx of [-1, 1]) stroke(spline([[sx * 6, -30], [sx * 26, -38], [sx * 50, -36], [sx * 52, -6], [sx * 26, 6], [sx * 6, -4]]), 6, { line: '#e8453c' });
  stroke([[-44, -50], [-12, -46]], 6); stroke([[12, -46], [44, -62]], 6);
  if (p.knit) knitBand(-74, -92, 148, 30, 12);   // Ep. 11: Grandma's headband, normal size
  stroke(quad([0, 4], [8, 18], [0, 22], 6), 5);
  if (p.pucker) { shape(ell(2, 40, 10 * p.pucker + 3, 9 * p.pucker + 3, 12), { fill: '#8a2b3a', lw: 5 }); for (const sx of [-1, 1]) stroke([[sx * 30, 26], [sx * 36, 48]], 3); }
  else stroke(quad([-22, 42], [0, 46], [24, 42], 8), 5);   // deadpan (no smirk today)
  for (const sx of [-1, 1]) dot(sx * 50, 30, 9, '#ff9ecb');
  // sunglasses: 0 = pushed up on the bun, 1 = on
  const sy = lerp(-104, -14, p.shades) + (p.lower || 0) * 38;   // Ep. 9: lower = slid down the nose
  push(); translate(0, sy);
  for (const sx of [-1, 1]) shape(spline([[sx * 4, -16], [sx * 28, -26], [sx * 60, -26], [sx * 60, 8], [sx * 30, 20], [sx * 6, 10]]), { fill: INK, lw: 6, line: '#e8453c' });
  stroke([[-6, -8], [6, -8]], 6, { line: '#e8453c' });
  stroke([[-46, -14], [-32, -4]], 3, { line: '#ffffff' }); stroke([[18, -14], [32, -4]], 3, { line: '#ffffff' });
  pop();
  pop();
  if (!p.nodrink) drink(gl[0], gl[1], p.drink, p.sip);
  pop();
}
// The referee: standing (feet at 0), black-and-white stripes, whistle, mustache. sleep 0..1 = head droops, eyes shut; book 0..1 = rulebook up
export function referee(P) {
  const p = { s: 1, face: 1, sleep: 0, book: 0, jolt: 0, look: [0, 0], mouth: { o: 0, w: .7, sm: 0 }, ...P };
  push(); translate(p.x, p.y); scale(p.s * p.face, p.s);
  for (const sx of [-1, 1]) { shape(noodle([sx * 34, -250], [sx * 40, -20], 0, 40, 34), { fill: '#2b2838', lw: 6 }); shape(spline([[sx * 40 - 30, -26], [sx * 40 + 34, -26], [sx * 40 + 40, 2], [sx * 40 - 32, 2]]), { fill: INK, lw: 5 }); }
  shape(spline([[-80, -250], [80, -250], [92, -420], [60, -470], [-60, -470], [-92, -420]]), { fill: '#fbf7ea', lw: 7, shade: () => { for (let i = -3; i <= 3; i++) fillOnly(rect(i * 28 - 7, -480, 14, 240), INK, { boil: .2 }); } });
  stroke(quad([-30, -468], [0, -440], [30, -468], 8), 5);
  stroke(quad([-26, -466], [0, -390], [26, -466], 10), 3, { line: '#e8453c' });   // whistle cord
  shape(rr(-10, -400, 26, 16, 6), { fill: '#b9b4c6', lw: 4 });
  const bk = p.book;
  let hands = bk > 0 ? [[-40, lerp(-300, -470, bk)], [40, lerp(-300, -470, bk)]] : [[-70, -270], [70, -270]];
  if (p.watch) hands = [[-70, -270], [lerp(70, 110, p.watch), lerp(-270, -560, p.watch)]];   // Ep. 9: the stopwatch held up
  if (p.card) hands = [[-80, lerp(-270, -330, p.card)], [80, lerp(-270, -330, p.card)]];   // Ep. 9: the result card, both hands
  for (const [i, sx] of [[0, -1], [1, 1]]) { shape(noodle([sx * 76, -450], hands[i], sx * (bk > 0 ? -30 : 10), 26, 20), { fill: '#fbf7ea', lw: 6 }); shape(ell(hands[i][0], hands[i][1], 16, 16, 14), { fill: '#d9a57c', lw: 5 }); }
  if (p.watch) stopwatch(hands[1][0], hands[1][1] - 60, .5, p.wsec || 0, p.wpress || 0);
  if (p.card) { push(); translate(0, lerp(-270, -330, p.card) - 10); rotate(-.04); shape(rr(-120, -60, 240, 110, 8), { fill: '#fbf7ea', lw: 6 }); text(p.cardText || 'THE GARAGE', 0, -10, { font: '400 30px "Bungee"', fill: '#e8453c' }); pop(); }
  if (bk > 0) { push(); translate(0, lerp(-300, -470, bk) - 10); shape(rr(-70, -50, 140, 96, 8), { fill: '#2f62c9', lw: 6 }); text('RULES', 0, -2, { font: '400 26px "Bungee"', fill: '#fbf7ea' }); pop(); }
  // head
  push(); translate(0, -476 - p.jolt * 30); rotate(p.sleep * .5); translate(0, p.sleep * 10);
  shape(ell(0, -60, 54, 62, 36), { fill: '#d9a57c', lw: 7, shade: () => fillOnly(ell(32, -50, 30, 70, 20), '#b8865e', { boil: .3 }) });
  for (const sx of [-1, 1]) shape(ell(sx * 52, -58, 12, 18, 12), { fill: '#d9a57c', lw: 5 });
  for (const sx of [-1, 1]) shape(spline([[sx * 30, -104], [sx * 56, -90], [sx * 54, -70], [sx * 40, -86]]), { fill: '#8c88a0', lw: 4 });   // side hair (bald top)
  stroke(quad([-20, -116], [0, -124 - (p.comb || 0) * 50], [24, -114 - (p.comb || 0) * 90], 8), 4);   // one comb-over hair (Ep. 8: p.comb lifts it)
  const shut = p.sleep > .5;
  eye(-18, -66, 13, 14, { lid: shut ? 1 : .4 - p.jolt * .4, look: p.look, pupil: 4, skin: '#d9a57c', lw: 5 }); eye(18, -66, 13, 14, { lid: shut ? 1 : .4 - p.jolt * .4, look: p.look, pupil: 4, skin: '#d9a57c', lw: 5 });
  stroke(quad([0, -52], [8, -40], [0, -36], 6), 5);
  shape(spline([[-34, -28], [0, -36], [34, -28], [20, -18], [0, -24], [-20, -18]]), { fill: '#5a4a44', lw: 5 });   // mustache
  mouth(0, -10, 22, { ...p.mouth, lw: 5 });
  pop();
  pop();
}
// A paper plate (centre at 0), a = angle, k = squash (0..1: seen edge-on)
export function paperPlate(x, y, s = 1, a = 0, k = 0) {
  push(); translate(x, y); rotate(a); scale(s, s * (1 - k * .85));
  shape(ell(0, 0, 70, 70, 28), { fill: '#fbf7ea', lw: 6 });
  shape(ell(0, 0, 50, 50, 24), { fill: null, lw: 3, line: '#d9d0bd' });
  for (let i = 0; i < 16; i++) { const b = i / 16 * TAU; stroke([[Math.cos(b) * 54, Math.sin(b) * 54], [Math.cos(b) * 66, Math.sin(b) * 66]], 2, { line: '#d9d0bd' }); }
  pop();
}
// Church-hall snack table: top centre at (x, y), cloth to the floor (h px)
export function snackTable(x, y, s = 1, h = 240) {
  push(); translate(x, y); scale(s);
  const P = [[-230, -6], [230, -6]]; for (let i = 0; i <= 12; i++) P.push([230 - i * 460 / 12, h + (i % 2 ? -14 : 0)]);
  shape(P, { fill: '#fbf7ea', lw: 7, shade: () => { for (let i = -2; i <= 2; i++) fillOnly(rect(i * 92 - 4, 0, 8, h), '#e5dcc3', { boil: .2 }); fillOnly(rect(-240, -10, 480, 24), '#e8453c', { boil: .2, alpha: .85 }); } });
  // punch bowl
  shape(spline([[-200, -6], [-196, -60], [-110, -60], [-106, -6]]), { fill: '#ff8aa8', lw: 6, shade: () => fillOnly(rect(-210, -66, 110, 16), '#fbf7ea', { boil: .2, alpha: .6 }) });
  // cookie plate + stack of paper plates + chips
  shape(ell(-20, -14, 70, 16, 20), { fill: '#fbf7ea', lw: 5 });
  for (const [cx, cy] of [[-50, -26], [-14, -32], [20, -24], [-30, -42], [6, -46]]) { shape(ell(cx, cy, 20, 12, 14), { fill: '#d79a52', lw: 4 }); dot(cx - 5, cy - 2, 3); dot(cx + 6, cy + 1, 3); }
  for (let i = 0; i < 6; i++) shape(ell(110, -10 - i * 7, 50, 12, 18), { fill: '#fbf7ea', lw: 4 });
  shape(spline([[160, -6], [170, -54], [220, -54], [228, -6]]), { fill: '#3f7fd6', lw: 5, shade: () => { for (let i = 0; i < 4; i++) fillOnly(ell(176 + i * 12, -60 - (i % 2) * 6, 12, 8, 10), '#ffc23d', { boil: .2 }); } });
  pop();
}
// A grey folding chair (side-ish view), feet at 0
export function foldingChair(x, y, s = 1) {
  push(); translate(x, y); scale(s);
  stroke([[-50, 0], [40, -180]], 9, { line: '#6b6890' }); stroke([[50, 0], [-40, -180]], 9, { line: '#6b6890' });
  shape(rr(-60, -190, 120, 22, 8), { fill: '#8c88a0', lw: 6 });
  stroke([[40, -180], [44, -330]], 9, { line: '#6b6890' }); stroke([[-40, -180], [-44, -330]], 9, { line: '#6b6890' });
  shape(rr(-54, -340, 108, 66, 12), { fill: '#8c88a0', lw: 6 });
  pop();
}

// —— Ep. 9: the relay props ——
// Traffic cone (base centre at 0)
export function cone(x, y, s = 1, a = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-62, -16, 124, 18, 6), { fill: '#ff7a1a', lw: 6 });
  shape([[-46, -14], [46, -14], [10, -150], [-10, -150]], { fill: '#ff7a1a', lw: 6, shade: () => { fillOnly(rect(-60, -110, 120, 22), '#fbf7ea', { boil: .2 }); fillOnly(rect(-60, -64, 120, 22), '#fbf7ea', { boil: .2 }); fillOnly(rect(14, -160, 50, 160), '#d45d0c', { boil: .3, alpha: .7 }); } });
  pop();
}
// The referee's stopwatch: centre at (x, y). sec = time shown; running = little motion ticks
export function stopwatch(x, y, s = 1, sec = 0, press = 0) {
  push(); translate(x, y); scale(s);
  shape(rr(-18, -122 + press * 10, 36, 26, 6), { fill: '#b9b4c6', lw: 5 });   // crown button
  shape(rr(-10, -100, 20, 18, 4), { fill: '#8c88a0', lw: 4 });
  shape(rr(46, -96, 22, 18, 5), { fill: '#b9b4c6', lw: 4 });
  shape(ell(0, 0, 92, 92, 36), { fill: '#d8d4e4', lw: 8, shade: () => fillOnly(ell(30, 20, 70, 80, 24), '#b9b4c6', { boil: .3 }) });
  shape(ell(0, 0, 74, 74, 32), { fill: '#fbf7ea', lw: 5 });
  for (let i = 0; i < 12; i++) { const b = i / 12 * TAU; stroke([[Math.cos(b) * 58, Math.sin(b) * 58], [Math.cos(b) * 68, Math.sin(b) * 68]], i % 3 ? 3 : 5); }
  const b = (sec % 60) / 60 * TAU - Math.PI / 2;
  stroke([[0, 0], [Math.cos(b) * 60, Math.sin(b) * 60]], 5, { line: '#e8453c' });
  dot(0, 0, 7, INK);
  const m = Math.floor(sec / 60), ss_ = Math.floor(sec % 60), d = Math.floor((sec * 10) % 10);
  shape(rr(-42, 18, 84, 30, 6), { fill: '#1b1422', lw: 4 });
  text(`${m}:${String(ss_).padStart(2, '0')}.${d}`, 0, 34, { font: '400 22px "Bungee"', fill: '#7cf27a' });
  pop();
}

// —— Ep. 11: Grandma's knitted team headbands (teal, one gold stripe, knit V rows) ——
export const KNIT = { c: '#3fa7a0', s: '#2f817b', gold: '#ffc23d' };
export function knitBand(x0, y0, w, h, r = 12) {
  shape(rr(x0, y0, w, h, Math.min(r, h / 2)), { fill: KNIT.c, lw: 6, shade: () => fillOnly(rect(x0, y0 + h * .4, w, h * .2), KNIT.gold, { boil: .2 }) });
  const rows = Math.max(1, Math.round(h / 22)), cols = Math.max(2, Math.round(w / 22));
  if (h < 20) { for (let j = 0; j < cols; j++) { const x = x0 + (j + .5) * w / cols; stroke([[x - 3, y0 + 4], [x, y0 + h - 4], [x + 3, y0 + 4]], 2, { line: KNIT.s }); } return; }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const x = x0 + (j + .5) * w / cols, y = y0 + (i + .5) * h / rows, a = Math.min(6, w / cols * .3), b = Math.min(7, h / rows * .3);
    if (Math.abs(y - (y0 + h * .5)) < h * .1) continue;
    stroke([[x - a, y - b], [x, y + b], [x + a, y - b]], 2.5, { line: KNIT.s });
  }
}
// The team flag on a T-pole: base at (x, y), crossbar at y - hgt. Left half lemonade, right half iced tea. lean = rotation about the base
export function teamFlag(x, y, s = 1, lean = 0, hgt = 700, wave = 0) {
  push(); translate(x, y); rotate(lean); scale(s);
  stroke([[0, 0], [0, -hgt - 20]], 12, { line: '#8f5a2c' });
  stroke([[-170, -hgt], [170, -hgt]], 10, { line: '#8f5a2c' });
  const w1 = wave * 10, bot = -hgt + 220;
  shape([[-160, -hgt], [0, -hgt], [0, bot + w1], [-160, bot - w1]], { fill: '#fff2a8', lw: 6 });
  shape([[0, -hgt], [160, -hgt], [160, bot + w1], [0, bot - w1]], { fill: '#b8733a', lw: 6 });
  shape(ell(-80, -hgt + 110, 44, 44, 20), { fill: '#f2e04a', lw: 5 }); for (let i = 0; i < 6; i++) { const b = i / 6 * TAU; stroke([[-80, -hgt + 110], [-80 + Math.cos(b) * 38, -hgt + 110 + Math.sin(b) * 38]], 3, { line: '#d8b820' }); }
  shape(rr(56, -hgt + 64, 48, 90, 10), { fill: '#e8453c', lw: 5, shade: () => fillOnly(rect(52, -hgt + 100, 56, 16), '#fbf7ea', { boil: .2 }) }); stroke([[84, -hgt + 64], [100, -hgt + 36]], 4, { line: '#3fa7a0' });
  pop();
}
// The referee's bracket scroll, rolled at the top (centre x, top y), unrolled to length len
export function scroll(x, y, len = 0, s = 1) {
  push(); translate(x, y); scale(s);
  if (len > 20) shape([[-110, 0], [110, 0], [112, len], [-108, len + 6]], { fill: '#fbf7ea', lw: 6, shade: () => { for (let i = 0; i < 6; i++) { const yy = 40 + i * 60; if (yy < len - 20) fillOnly(rect(-80, yy, i % 2 ? 60 : 110, 10), '#c9bfa5', { boil: .2 }); } } });
  shape(rr(-130, -18, 260, 36, 16), { fill: '#e5dcc3', lw: 6 });
  if (len > 20) shape(rr(-126, len - 14, 252, 30, 14), { fill: '#e5dcc3', lw: 6 });
  pop();
}
// The Pump House logo (the gym from Ep. 1; an invented gym, no real brand): centre (x, y)
export function pumpLogo(x, y, s = 1) {
  push(); translate(x, y); scale(s);
  shape(ell(0, 0, 170, 170, 40), { fill: '#1f8a8a', lw: 9 });
  shape(ell(0, 0, 132, 132, 36), { fill: '#3b1f6b', lw: 6 });
  push(); rotate(-.35); shape(rr(-80, -10, 160, 20, 8), { fill: '#ffc23d', lw: 5 });
  for (const sx of [-1, 1]) shape(rr(sx * 80 - 18, -44, 36, 88, 12), { fill: '#ffc23d', lw: 6, shade: () => fillOnly(rect(sx * 80 + 4, -50, 20, 100), '#e0961c', { boil: .3 }) });
  pop();
  for (let i = 0; i < 3; i++) { const b = -Math.PI / 2 + (i - 1) * .5; dot(Math.cos(b) * 151, Math.sin(b) * 151, 7, '#fbf7ea'); }
  pop();
}
