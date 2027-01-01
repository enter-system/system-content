"""Kicked Out Ep. 11 — mix: synthesized score (theremin lead, analog bass, square arp, drum machine; a cheesy home-organ bossa for Grandma's garage)
+ procedural foley from events.json + voice (voices/) -> out/mix.wav.  Run core/render/events.mjs and voice.py first."""
import os, sys, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '../..'))
sys.path.insert(0, os.path.join(LIB, 'core/audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, norm, brown, click, clack, whoosh, pop, ding, thump, compress, limit, add
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from scipy.signal import fftconvolve
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR)
rng = np.random.default_rng(7)
nz = lambda d: rng.standard_normal(int(round(d * SR)))
mus, sfxb, vob, amb = (np.zeros((N, 2)) for _ in range(4))
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
def sweep(f0, f1, d, c=1.0): tt = t_(d); f = f0 * (f1 / f0) ** ((tt / d) ** c); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def fade(x, a=.005, r=.02):
    n = len(x); x = x.copy(); A, R = min(n, int(a * SR)), min(n, int(r * SR)); x[:A] *= np.linspace(0, 1, A); x[n - R:] *= np.linspace(1, 0, R); return x

# —— instruments ——
def theremin(notes, d_total):
    """notes: [(t, midi, dur)] relative; legato portamento ~70 ms, vibrato fading in"""
    n = int(d_total * SR); f = np.zeros(n); amp = np.zeros(n); vib = np.zeros(n); cur = None
    for (t0, m, d) in notes:
        a, b = int(t0 * SR), min(n, int((t0 + d) * SR)); tgt = mtof(m)
        start = cur if cur else tgt; k = np.arange(b - a) / SR
        f[a:b] = tgt + (start - tgt) * np.exp(-k / .035); cur = tgt
        amp[a:b] = np.minimum(1, k / .04) * np.minimum(1, (b - a - np.arange(b - a)) / (.06 * SR) + 0)
        vib[a:b] = np.clip((k - .15) / .3, 0, 1)
    tt = np.arange(n) / SR; f = f * (1 + .012 * vib * np.sin(2 * np.pi * 5.6 * tt))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + .18 * np.sin(2 * ph) + .08 * np.sin(3 * ph)) * uniform_filter1d(amp, 200)
    # spring reverb-ish
    ir = rng.standard_normal(int(.9 * SR)) * np.exp(-np.arange(int(.9 * SR)) / SR / .25); ir = bp(ir, 600, 4000) * .06; ir[0] = 1
    return fftconvolve(x, ir)[:n]
def bass(m, d, v=.8):
    tt = t_(d); f = mtof(m); x = np.sin(2 * np.pi * f * tt) + .35 * np.sin(4 * np.pi * f * tt) + .15 * np.sin(6 * np.pi * f * tt)
    return x * np.minimum(1, tt / .005) * np.exp(-tt / (d * .8)) * v
def sq(m, d, v=.25):
    tt = t_(d); x = np.sign(np.sin(2 * np.pi * mtof(m) * tt)); return lp(x, 3000) * np.exp(-tt / .09) * v
def kick(): tt = t_(.3); return np.sin(2 * np.pi * np.cumsum(55 + 110 * np.exp(-tt / .03)) / SR) * np.exp(-tt / .12)
def snare(): d = .18; return (bp(nz(d), 1500, 7000) * .7 + np.sin(2 * np.pi * 190 * t_(d)) * .4) * env_exp(d, .05)
def hat(v=.25): d = .05; return bp(nz(d), 6000, 12000) * env_exp(d, .012) * v
def organ(ms, d, v=.18):
    tt = t_(d); x = sum(np.sin(2 * np.pi * mtof(m) * tt) + .5 * np.sin(4 * np.pi * mtof(m) * tt) + .25 * np.sin(2 * np.pi * mtof(m) * 3 * tt) for m in ms)
    return x * (1 + .15 * np.sin(2 * np.pi * 6 * tt)) * np.minimum(1, tt / .01) * np.minimum(1, (d - tt) / .05) * v / len(ms)
def clave(): d = .06; return np.sin(2 * np.pi * 2500 * t_(d)) * env_exp(d, .012)
def put(buf, x, at, g=1.0, pan=0.0): add(buf, x, at, g, pan)

# —— score ——
B = 60 / 112   # beat
def groove(t0, t1, prog, lead=None, arp=True, drums=True, v=1.0):
    nb = int((t1 - t0) / B)
    for i in range(nb):
        t = t0 + i * B; root = prog[(i // 4) % len(prog)]
        put(mus, bass(root - 12 if i % 2 == 0 else root - 5, B * .9, .7 * v), t, .5)
        if drums:
            if i % 2 == 0: put(mus, kick(), t, .55 * v)
            else: put(mus, snare(), t, .3 * v, .1)
            put(mus, hat(), t + B / 2, .5 * v, -.3)
        if arp:
            for k, iv in enumerate([0, 3, 7, 12]): put(mus, sq(root + 12 + iv, B / 4), t + k * B / 4, .32 * v, .35)
    if lead:
        x = theremin([(a - t0, m, d) for (a, m, d) in lead], t1 - t0 + .5); put(mus, x, t0, .32 * v, -.1)
T = {}
for e in E['ev']: T.setdefault(e['type'], e['t'])
def jingle(v=.5):   # sleigh bells: a cluster of tiny detuned bells
    d = .22; tt = t_(d); x = sum(np.sin(2 * np.pi * f * tt) for f in (5200, 6100, 7300, 8400)) * env_exp(d, .05)
    return x * .25 * v + hp(nz(d), 7000) * env_exp(d, .03) * .3 * v
def bells(t0, t1, b=B):
    for i in range(int((t1 - t0) / (b / 2))): put(mus, jingle(.9 if i % 2 == 0 else .5), t0 + i * b / 2, .5, .3)
# Ep. 8 shared bits: the bossa (Grandma's garage theme)
Bb = 60 / 100
prog = [[60, 64, 67, 71], [62, 65, 69, 72]]
def bossa(t0, t1, v=1.0):
    for i in range(int((t1 - t0) / Bb)):
        t = t0 + i * Bb; ch = prog[(i // 4) % 2]
        put(mus, bass(ch[0] - 24 if i % 2 == 0 else ch[0] - 17, Bb * .8, .7), t, .45 * v)
        if i % 2 == 1 or i % 4 == 0: put(mus, organ(ch, Bb * .7), t, .9 * v)
        put(mus, clave(), t + (Bb * .5 if i % 3 == 0 else 0), .25 * v, .4)
# Ep. 11 (Day 11, New Year's Day: the headbands, the flag, the three-legged race). Written LAST, on the locked cut (story.js times).
def tiptoe_mus(t0, t1, v=1.0):   # pizzicato plucks on the off-beats, very soft
    notes = [69, 72, 76, 72, 71, 74, 77, 74]
    for i in range(int((t1 - t0) / (B / 2))): put(mus, sq(notes[i % 8], B / 6, .3), t0 + i * B / 2, .45 * v, .2)
def deadpan(t, ch=(57, 60, 64)): put(mus, organ(list(ch), .5, .3), t, .8)
# open + the blank sign: Grandma's garage bossa, with New Year's bells
bossa(1.0, 4.6, .8); bells(1.0, 3.1)
# Grandma knits: pizzicato, then the TA-DA on the needle
tiptoe_mus(4.6, 5.95, .9)
for m in [60, 64, 67, 72]: put(mus, organ([m], .6, .3), 5.95 + (m - 60) * .012, .7)
# the huge headband: drop (kick + low bass), deadpan Nana; the tiny one: a high tink; deadpan Grandma
put(mus, kick(), 6.67, .9); put(mus, bass(40, .6, 1.0), 6.67, .5)
bossa(6.9, 7.55, .5); deadpan(7.55, (56, 59, 63))
bossa(8.2, 9.4, .55); deadpan(9.4)
# the flag argument: an organ stab answers every slurp, one step higher each time; the gurgles land on a flat chord
for k, (ts, ch) in enumerate([(10.15, (57, 60, 64)), (10.7, (59, 62, 66)), (11.25, (61, 64, 68)), (11.85, (62, 66, 69))]): put(mus, organ(list(ch), .4, .3), ts + .05, .6 + .1 * k); put(mus, kick(), ts + .05, .4 + .1 * k)
deadpan(12.4, (55, 59, 62))
# tie + ready: the groove starts on the starting slurp; the walk and the dangle: the fast groove with theremin, escalating
tiptoe_mus(12.8, 14.45, .7)
groove(14.45, 17.55, [57, 53, 50, 52], lead=[(14.5, 69, .3), (15.1, 76, .5), (16.15, 72, .2), (16.6, 74, .2), (17.05, 76, .3)], v=1.0)
bells(16.0, 17.55)
deadpan(17.55); deadpan(18.15, (56, 59, 63))
# the naming: held chords rising + a snare roll ... then the FLIP: fanfare (groove, theremin, bells) until the hard cut
put(mus, organ([57, 60, 64], .8, .3), 18.75, .8); put(mus, organ([59, 62, 66], .8, .3), 19.55, .85)
for i in range(14): put(mus, snare(), 19.75 + i * .055, .05 + .015 * i)
for m in [45, 52, 57, 61]: put(mus, bass(m, 1.0, 1.0), 20.5, .5)
put(mus, kick(), 20.5, 1.0); put(mus, snare(), 20.5, .6)
groove(20.55, 22.2, [57, 62, 57, 64], lead=[(20.6, 69, .3), (20.95, 73, .3), (21.3, 76, .8)], v=1.0); bells(20.55, 22.2)
# the bracket reveal: the sting, then a suspense pulse; the glare: the second sting
for m in [40, 47, 52]: put(mus, bass(m, 1.0, 1.0), 24.65, .55)
put(mus, organ([52, 55, 58, 61], .9, .3), 24.65, .9); put(mus, kick(), 24.65, .8); put(mus, snare(), 24.65, .5)
for i in range(int((27.95 - 25.2) / (B / 2))): put(mus, bass(40 + (i // 8) % 2, B * .4, .6 + .3 * i / 12), 25.2 + i * B / 2, .45)
put(mus, theremin([(0, 64, .7), (.8, 65, .7), (1.6, 66, .6)], 2.4), 25.3, .24)
for m in [40, 46, 52]: put(mus, bass(m, 1.0, 1.0), 27.95, .55)
put(mus, organ([52, 55, 58, 61], .9, .3), 27.95, .9); put(mus, kick(), 27.95, .8)
# end card: the bossa
bossa(28.6, DUR)
mus[int((DUR - 1.2) * SR):] *= np.linspace(1, 0, len(mus) - int((DUR - 1.2) * SR))[:, None]
def gate(a, b, buf): buf[int(a * SR):int(b * SR)] = 0
gate(22.2, 24.6, mus)   # HARD MUSIC CUT: silence from the flip's end until the reveal

# —— foley ——
def bang(): return norm(thump(1, 90) + np.pad(clack(.7), (0, len(thump(1, 90)) - len(clack(.7)))) * .6)
def thud(): return norm(thump(1, 70) + np.pad(lp(nz(.15), 1200) * env_exp(.15, .03), (0, len(thump(1, 70)) - int(.15 * SR))))
def paper(): d = .28; tt = t_(d); return norm(hp(nz(d), 2500) * (rng.random(len(tt)) > .55) * np.sin(np.pi * tt / d))
def stamp(): return norm(thump(.8, 120)[:int(.2 * SR)] + np.pad(click(.5), (0, int(.2 * SR) - len(click(.5)))))
def flashwipe(): d = .6; return norm(sum(sweep(900 + 300 * k, 3000 + 300 * k, d) for k in range(3)) * np.sin(np.pi * t_(d) / d) * .5 + bp(nz(d), 2000, 8000) * .2 * np.sin(np.pi * t_(d) / d))
def slip(): d = .25; return norm(sweep(1200, 600, d) * env_exp(d, .1))
def fallwhistle(): d = .85; return norm(sweep(2200, 500, d, 1.3) * np.minimum(1, t_(d) / .05) * (1 - t_(d) / d * .5))
def bonk():
    d = .9; tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(260 * (1 + .5 * np.exp(-tt / .03))) / SR) * env_exp(d, .25)
    x += np.sin(2 * np.pi * 523 * tt) * env_exp(d, .3) * .4 + np.pad(thump(1, 60), (0, max(0, len(tt) - len(thump(1, 60)))))[:len(tt)]
    return norm(x)
def twitch(): d = .2; tt = t_(d); return norm(np.sin(2 * np.pi * (1800 + 400 * np.sign(np.sin(2 * np.pi * 40 * tt))) * tt) * np.sin(np.pi * tt / d) * .5)
def gulp(): d = .25; x = sweep(420, 110, d, .6) * env_exp(d, .08); return norm(lp(x, 1200))
def slidewhistle(): d = 1.0; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(500 + 1400 * (tt / d) ** .8) / SR) * (1 + .25 * np.sin(2 * np.pi * 6 * tt)) * np.sin(np.pi * tt / d) ** .4)
def circle(k): d = .18; return norm(sweep(300 + k * 90, 900 + k * 160, d) * env_exp(d, .07) + bp(nz(d), 300, 1500) * env_exp(d, .03) * .4)
def boing(): d = .6; tt = t_(d); f = 200 * (1 + .35 * np.sin(2 * np.pi * 16 * tt) * np.exp(-tt / .25)); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .2))
def breath(): d = 1.2; tt = t_(d); return norm(lp(nz(d), 900) * np.sin(np.pi * tt / d) ** 2)
def strain(): d = .5; tt = t_(d); return norm(lp(np.sign(np.sin(2 * np.pi * (130 + 20 * tt / d) * tt)), 900) * np.sin(np.pi * tt / d) * (1 + .3 * np.sin(2 * np.pi * 14 * tt))) * .5
def slurp(): d = .9; tt = t_(d); am = (rng.random(len(tt)) > .9985).astype(float); am = uniform_filter1d(maximum_filter1d(am, int(.02 * SR)), int(.01 * SR)); return fade(norm(bp(nz(d), 700, 3000) * (.3 + am * 2.5) * np.sin(np.pi * tt / d) ** .5), .02, .05)
def cutsw(): d = .14; return norm(bp(nz(d), 1500, 6000) * np.sin(np.pi * t_(d) / d) ** 2) * .4
def rattle(): d = .9; tt = t_(d); return norm(bp(nz(d), 300, 2500) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 22 * tt))) * np.sin(np.pi * tt / d) ** .5)
def tick(): return norm(click(.6))
def clang(): d = .7; tt = t_(d); return norm(sum(np.sin(2 * np.pi * f * tt) * env_exp(d, .18 + k * .05) for k, f in enumerate([620, 1180, 1730, 2410])) + bp(nz(d), 2000, 8000) * env_exp(d, .02))
def vroom(): d = 1.1; tt = t_(d); f = 38 + 30 * np.minimum(1, tt / .3); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (1 + .4 * np.sin(2 * np.pi * 9 * tt)); return norm(lp(x, 900) * np.minimum(1, tt / .05))
def dingdong(): d = 1.6; tt = t_(d); a = np.sin(2 * np.pi * 659 * tt) * env_exp(d, .5); b = np.sin(2 * np.pi * 523 * tt) * env_exp(d, .6); off = int(.45 * SR); b = np.concatenate([np.zeros(off), b])[:len(tt)]; return norm(a + b)
def creak(): d = .5; tt = t_(d); return norm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(180 + 60 * np.sin(2 * np.pi * 3 * tt)) / SR)), 400, 2500) * np.sin(np.pi * tt / d))
def chalk(): d = 1.4; tt = t_(d); return norm(bp(nz(d), 1800, 6000) * (.4 + .6 * (np.sin(2 * np.pi * 7 * tt) > 0)) * np.sin(np.pi * tt / d) ** .4)
def tape(): d = .5; tt = t_(d); return norm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(900 + 1500 * tt / d) / SR)), 800, 5000) * (1 - tt / d))
def bell(): d = 1.4; tt = t_(d); return norm(sum(np.sin(2 * np.pi * f * tt) * env_exp(d, .5 / (k + 1)) for k, f in enumerate([1180, 2950, 4300])))
def crunch(): d = .5; tt = t_(d); return norm(np.pad(thump(1, 60), (0, max(0, len(tt) - len(thump(1, 60)))))[:len(tt)] + bp(nz(d), 800, 5000) * (rng.random(len(tt)) > .7) * env_exp(d, .12) * .8)
def tink(): d = .5; tt = t_(d); return norm(np.sin(2 * np.pi * 2600 * tt) * env_exp(d, .08) + np.sin(2 * np.pi * 3900 * tt) * env_exp(d, .05) * .5)
def scrape(): d = .45; tt = t_(d); return norm(bp(nz(d), 500, 3500) * (.6 + .4 * np.sin(2 * np.pi * 18 * tt)) * np.sin(np.pi * tt / d) ** .5)
def crack(): x = np.concatenate([click(1.4), np.zeros(int(.035 * SR)), click(1.7), np.zeros(int(.03 * SR)), click(1.2)]); return norm(x)
def rise(): d = .8; return norm(sweep(300, 1800, d, .8) * np.sin(np.pi * t_(d) / d) * .6 + bp(nz(d), 1500, 7000) * np.sin(np.pi * t_(d) / d) * .3)
def gleam(): d = 1.2; tt = t_(d); return norm(sum(np.sin(2 * np.pi * f * tt) * env_exp(d, .35) * (np.arange(len(tt)) > k * .06 * SR) for k, f in enumerate([1568, 2093, 2637, 3136])))
def jacks(): d = 1.6; tt = t_(d); return norm(bp(nz(d), 1500, 6000) * (np.sin(2 * np.pi * 4 * tt) > .7) * .6)
def clap(): d = .12; n = int(round(d * SR)); th = thump(.6, 140)[:n]; th = np.pad(th, (0, n - len(th))); return norm(bp(nz(d), 800, 5000)[:n] * env_exp(d, .02)[:n] + th)
def lick(): d = .35; tt = t_(d); return norm(bp(nz(d), 2000, 7000) * np.sin(np.pi * tt / d) ** 2 * (1 + .5 * np.sin(2 * np.pi * 30 * tt))) * .6
def flick(): d = .08; return norm(click(1.6)[:int(d * SR)] if len(click(1.6)) >= int(d * SR) else click(1.6))
def twinkle(): d = 1.0; tt = t_(d); return norm(sum(np.sin(2 * np.pi * f * tt) * env_exp(d, .2) * (np.arange(len(tt)) > k * .12 * SR) for k, f in enumerate([2093, 2637, 3136, 2637, 2093])))
def slam(): return norm(thump(1, 45) * 1.0 + np.pad(crunch(), (0, max(0, len(thump(1, 45)) - len(crunch()))))[:len(thump(1, 45))] * .8)
def crash(): d = 1.0; tt = t_(d); return norm(np.pad(thump(1, 60), (0, max(0, len(tt) - len(thump(1, 60)))))[:len(tt)] + bp(nz(d), 600, 6000) * (rng.random(len(tt)) > .5) * env_exp(d, .25) * 1.2)
def sniff(): d = .4; tt = t_(d); return norm(bp(nz(d), 1500, 5000) * np.sin(np.pi * tt / d) ** 3) * .7
def ring(): d = 1.4; tt = t_(d); return norm(np.sin(2 * np.pi * 2300 * tt) * (np.sin(2 * np.pi * 22 * tt) > 0) * np.minimum(1, (d - tt) / .1))
def punch(): return norm(thump(1, 70) * 1.0 + np.pad(clap(), (0, max(0, len(thump(1, 70)) - len(clap()))))[:len(thump(1, 70))] * .7)
def rustle(): d = .9; tt = t_(d); return norm(bp(nz(d), 1200, 7000) * (rng.random(len(tt)) > .4) * env_exp(d, .3) + np.pad(thump(.8, 80), (0, max(0, len(tt) - len(thump(.8, 80)))))[:len(tt)] * .6)
def shuffle(): d = 1.0; tt = t_(d); return norm(bp(nz(d), 400, 2500) * (np.sin(2 * np.pi * 3 * tt) > .4) * .6)
def longslurp(): d = 1.15; tt = t_(d); am = (rng.random(len(tt)) > .997).astype(float); am = uniform_filter1d(maximum_filter1d(am, int(.025 * SR)), int(.01 * SR)); return fade(norm(bp(nz(d), 600, 3200) * (.35 + am * 2.5) * (1 + .3 * np.sin(2 * np.pi * 9 * tt))), .03, .08)
def drain(): d = .9; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(1500 - 1100 * (tt / d) ** .7) / SR) * (1 + .25 * np.sin(2 * np.pi * 6 * tt)) * np.sin(np.pi * tt / d) ** .4)
def snore(): d = 1.0; tt = t_(d); return norm(lp(nz(d), 500) * np.sin(np.pi * tt / d) ** 2 * (1 + .6 * np.sign(np.sin(2 * np.pi * 28 * tt))))
def shiver(): d = .6; tt = t_(d); return norm(np.sin(2 * np.pi * (900 + 300 * np.sin(2 * np.pi * 30 * tt)) * tt) * np.sin(np.pi * tt / d)) * .6
def snort(): d = .3; tt = t_(d); return norm(lp(nz(d), 700) * np.sin(np.pi * tt / d) * (1 + np.sign(np.sin(2 * np.pi * 40 * tt))))
def refwhistle(): d = .6; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(2900 + 250 * np.sign(np.sin(2 * np.pi * 26 * tt))) / SR) * np.minimum(1, (d - tt) / .05) * np.minimum(1, tt / .01))
def spin(): x = np.concatenate([np.concatenate([click(.5), np.zeros(int(.05 * SR))]) for _ in range(22)]); return norm(x)
def blinkfx(): d = .06; return norm(np.sin(2 * np.pi * 1800 * t_(d)) * env_exp(d, .01)) * .5
def slosh(): d = .45; tt = t_(d); return norm(lp(nz(d), 1400) * (.5 + .5 * np.sin(2 * np.pi * 7 * tt)) * np.sin(np.pi * tt / d) ** .6 + sweep(500, 260, d) * env_exp(d, .15) * .4)
def splash(): d = .7; tt = t_(d); return norm(bp(nz(d), 700, 6000) * env_exp(d, .18) + np.pad(thump(.6, 90), (0, max(0, len(tt) - len(thump(.6, 90)))))[:len(tt)] * .5)
def drip(): d = .2; return norm(sweep(900, 1900, d, .5) * env_exp(d, .05))
def tiptoe(): d = .07; return norm(np.sin(2 * np.pi * 1500 * t_(d)) * env_exp(d, .01)) * .6
def fit(x, n): return np.pad(x, (0, max(0, n - len(x))))[:n]
def patter(): n = int(.08 * SR); return norm(fit(thump(.5, 140), n) + fit(click(.4), n) * .5)
ck = 0
for e in E['ev']:
    ty, t = e['type'], e['t']
    if ty == 'bang': put(sfxb, bang(), t, .9)
    elif ty == 'whoosh': put(sfxb, whoosh(.4), t, .5)
    elif ty == 'thud': put(sfxb, thud(), t, .9)
    elif ty == 'paper': put(sfxb, paper(), t, .4, .2)
    elif ty == 'stamp': put(sfxb, stamp(), t, .8)
    elif ty == 'flashwipe': put(sfxb, flashwipe(), t, .5)
    elif ty == 'slip': put(sfxb, slip(), t, .5)
    elif ty == 'fallwhistle': put(sfxb, fallwhistle(), t, .35)
    elif ty == 'bonk': put(sfxb, bonk(), t, 1.0)
    elif ty == 'twitch': put(sfxb, twitch(), t, .45)
    elif ty == 'gulp': put(sfxb, gulp(), t, .9)
    elif ty == 'slidewhistle': put(sfxb, slidewhistle(), t, .4)
    elif ty == 'pop': put(sfxb, pop(1), t, .6)
    elif ty == 'circle': put(sfxb, circle(ck), t, .55, (ck % 3 - 1) * .3); ck += 1
    elif ty == 'boing': put(sfxb, boing(), t, .6)
    elif ty == 'breath': put(sfxb, breath(), t, .55)
    elif ty == 'strain': put(sfxb, strain(), t, .3)
    elif ty == 'slurp': put(sfxb, slurp(), t, .9, -.4)
    elif ty == 'slurpR': put(sfxb, slurp(), t, .9, .4)
    elif ty == 'snore': put(sfxb, snore(), t, .45, .1)
    elif ty == 'shiver': put(sfxb, shiver(), t, .4)
    elif ty == 'snort': put(sfxb, snort(), t, .7)
    elif ty == 'whistle': put(sfxb, refwhistle(), t, .45)
    elif ty == 'spin': put(sfxb, spin(), t, .5)
    elif ty == 'blink': put(sfxb, blinkfx(), t, .5)
    elif ty == 'longslurp': put(sfxb, longslurp(), t, 1.4, -.35)
    elif ty == 'longslurpR': put(sfxb, longslurp(), t, 1.7, .35)
    elif ty == 'jingle': put(sfxb, jingle(1.0), t, .8, .2); put(sfxb, jingle(.7), t + .09, .6, -.1)
    elif ty == 'punch': put(sfxb, punch(), t, 1.0)
    elif ty == 'rustle': put(sfxb, rustle(), t, .8, .3)
    elif ty == 'shuffle': put(sfxb, shuffle(), t, .35, .3)
    elif ty == 'drain': put(sfxb, drain(), t, .35)
    elif ty == 'cut': put(sfxb, cutsw(), t - .05, .5)
    elif ty == 'dingdong': put(sfxb, dingdong(), t, .8)
    elif ty == 'creak': put(sfxb, creak(), t, .45)
    elif ty == 'rattle': put(sfxb, rattle(), t, .5)
    elif ty == 'tick': put(sfxb, tick(), t, .4)
    elif ty == 'chalk': put(sfxb, chalk(), t, .35, .2)
    elif ty == 'tape': put(sfxb, tape(), t, .4)
    elif ty == 'sting': put(sfxb, thud(), t, .9)
    elif ty == 'bell': put(sfxb, bell(), t, .6, -.2)
    elif ty == 'crunch': put(sfxb, crunch(), t, 1.0)
    elif ty == 'tink': put(sfxb, tink(), t, .5, .3)
    elif ty == 'scrape': put(sfxb, scrape(), t, .45, -.1)
    elif ty == 'crack': put(sfxb, crack(), t, .75, .2)
    elif ty == 'rise': put(sfxb, rise(), t, .4)
    elif ty == 'gleam': put(sfxb, gleam(), t, .45)
    elif ty == 'jacks': put(sfxb, jacks(), t, .3)
    elif ty == 'clap': put(sfxb, clap(), t, .6)
    elif ty == 'lick': put(sfxb, lick(), t, .5)
    elif ty == 'flick': put(sfxb, flick(), t, .8)
    elif ty == 'twinkle': put(sfxb, twinkle(), t, .35)
    elif ty == 'slam': put(sfxb, slam(), t, 1.0)
    elif ty == 'crash': put(sfxb, crash(), t, .7, .4)
    elif ty == 'sniff': put(sfxb, sniff(), t, .6)
    elif ty == 'ring': put(sfxb, ring(), t, .35)
    elif ty == 'clang': put(sfxb, clang(), t, .7, -.4)
    elif ty == 'slosh': put(sfxb, slosh(), t, .7, -.1)
    elif ty == 'splash': put(sfxb, splash(), t, .9)
    elif ty == 'drip': put(sfxb, drip(), t, .5, .2)
    elif ty == 'tiptoe': put(sfxb, tiptoe(), t, .35, .2)
    elif ty == 'patter': put(sfxb, patter(), t, .35, -.2)
    elif ty == 'vroom':
        v = vroom(); put(sfxb, v, t, .55); loop = np.tile(v[int(.4 * SR):], 6)[:int((18.9 - t - 1.1) * SR)]; put(sfxb, loop * np.linspace(1, .6, len(loop)), t + 1.1, .4)

# —— ambience: garage room tone ——
def bed(a, b, x, g): seg_ = x[:int((b - a) * SR)]; f = np.minimum(1, np.arange(len(seg_)) / (.05 * SR)); seg_ = seg_ * f; put(amb, seg_, a, g)
bed(0, DUR, norm(lp(brown(DUR), 500)), .03)


# —— voice ——
VOE = [e for e in E['ev'] if e['type'] == 'vo']
for e in VOE:
    y, sr = sf.read(os.path.join(HERE, 'voices', e['id'] + '.wav')); y = norm(compress(y, thr=.25, ratio=3.0), .9)
    if e.get('split'):   # Ep. 9: comic pause inside the line (cut point in the wav, absolute start of the rest)
        c = int(e['split'][0] * SR); a = y[:c].copy(); a[-int(.01 * SR):] *= np.linspace(1, 0, int(.01 * SR)); b = y[c:].copy(); b[:int(.01 * SR)] *= np.linspace(0, 1, int(.01 * SR))
        put(vob, a, e['t'], 1.0); put(vob, b, e['split'][1], 1.0)
    else: put(vob, y, e['t'], 1.0)
er = np.zeros(int(.03 * SR)); er[0] = 1; er[int(.011 * SR)] = .18; er[int(.023 * SR)] = .1
vob = np.stack([fftconvolve(vob[:, c], er)[:N] for c in range(2)], 1)
act = (np.abs(vob).max(1) > .01).astype(float)
duck = 1 - .55 * np.clip(uniform_filter1d(maximum_filter1d(act, int(.3 * SR)), int(.15 * SR)), 0, 1)
mus /= (np.abs(mus).max() + 1e-9)
mix = mus * .38 * duck[:, None] + sfxb * .75 + vob * 1.0 + amb
for c in range(2): mix[:, c] = compress(mix[:, c], thr=.35, ratio=2.5)
mix = norm(mix, .9)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
def rms_db(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix peak %.2f | voice %.1f music %.1f sfx %.1f dB' % (np.abs(mix).max(), rms_db(vob), rms_db(mus * .38 * duck[:, None]), rms_db(sfxb * .75)))
