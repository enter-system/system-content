"""Kicked Out Ep. 5 — mix: synthesized score (theremin lead, analog bass, square arp, drum machine; a cheesy home-organ bossa for Grandma's garage)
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
T = {e['type']: e['t'] for e in E['ev']}
def jingle(v=.5):   # sleigh bells: a cluster of tiny detuned bells
    d = .22; tt = t_(d); x = sum(np.sin(2 * np.pi * f * tt) for f in (5200, 6100, 7300, 8400)) * env_exp(d, .05)
    return x * .25 * v + hp(nz(d), 7000) * env_exp(d, .03) * .3 * v
def bells(t0, t1, b=B):
    for i in range(int((t1 - t0) / (b / 2))): put(mus, jingle(.9 if i % 2 == 0 else .5), t0 + i * b / 2, .5, .3)
# Ep. 5 (Christmas Day). Written LAST, on the locked cut (story.js times).
# A: the sneaky groove with sleigh bells under the title and the rule
groove(0.0, 4.7, [57, 53, 50, 52], lead=[(0.8, 69, .5), (1.35, 72, .5), (1.9, 71, .3), (2.2, 76, 1.0), (3.6, 74, .8)]); bells(0.0, 4.7)
# warm-up montage: brighter
groove(4.7, 8.45, [57, 60, 62, 64], lead=[(4.8, 76, .4), (5.3, 79, .4), (6.45, 81, .5), (7.55, 84, .8)]); bells(4.7, 8.45)
# the match: faster, thinner while Tank is bored, full again for the pinky
B3 = 60 / 124
def groove3(t0, t1, prog, lead=None, arp=True, v=1.0):
    global B
    B0 = B; B = B3; groove(t0, t1, prog, lead=lead, arp=arp, v=v); B = B0
groove3(8.45, 10.6, [57, 60, 62, 64], lead=[(8.6, 79, .3), (9.0, 81, .3), (9.95, 84, .6)], v=1.1)
groove3(10.6, 12.35, [57, 57, 57, 57], arp=False, v=.7)
groove3(12.35, 15.4, [57, 60, 62, 64], lead=[(12.5, 81, .3), (12.9, 83, .3), (13.15, 88, .4), (13.95, 76, .3), (14.55, 76, .3)], v=1.2); bells(12.35, 15.4, B3)
put(mus, bass(45, 0.9, .9), 15.4, .4)   # daze: one held low note
# HARD CUT at 16.4 (gate below): nothing but the room for "My turn, sweetie", the grip, the slam and the slurp
# Tank's good arm: a sad little theremin
# Grandma's championship: the home-organ bossa, a bright chord on the trophy
Bb = 60 / 100
prog = [[60, 64, 67, 71], [62, 65, 69, 72]]
def bossa(t0, t1):
    for i in range(int((t1 - t0) / Bb)):
        t = t0 + i * Bb; ch = prog[(i // 4) % 2]
        put(mus, bass(ch[0] - 24 if i % 2 == 0 else ch[0] - 17, Bb * .8, .7), t, .45)
        if i % 2 == 1 or i % 4 == 0: put(mus, organ(ch, Bb * .7), t, .9)
        put(mus, clave(), t + (Bb * .5 if i % 3 == 0 else 0), .25, .4)
put(mus, organ([69, 73, 76, 81], 1.2, .3), 24.7, .8)
bossa(24.05, 28.35)
# 5 a.m.: the sting
for m in [45, 52, 57]: put(mus, bass(m, 1.4, 1.0), 28.45, .55)
put(mus, organ([57, 60, 63, 66], 1.4, .3), 28.45, .9); put(mus, kick(), 28.45, .8); put(mus, snare(), 28.45, .5)
# end card: the bossa returns (with bells)
bossa(29.8, DUR); bells(29.8, DUR, Bb)
mus[int((DUR - 1.2) * SR):] *= np.linspace(1, 0, len(mus) - int((DUR - 1.2) * SR))[:, None]
def gate(a, b, buf): buf[int(a * SR):int(b * SR)] = 0
gate(16.4, 22.45, mus)
put(mus, theremin([(0, 67, .45), (.5, 66, .45), (1.0, 65, .5), (1.55, 64, .9)], 2.6), 22.45, .35)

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
    elif ty == 'slurp': put(sfxb, slurp(), t, 1.3 if abs(t - 21.7) < .1 else .9, .4)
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
    elif ty == 'vroom':
        v = vroom(); put(sfxb, v, t, .55); loop = np.tile(v[int(.4 * SR):], 6)[:int((18.9 - t - 1.1) * SR)]; put(sfxb, loop * np.linspace(1, .6, len(loop)), t + 1.1, .4)

# —— ambience: garage room tone (birds outside), dead quiet after the doorbell ——
def bed(a, b, x, g): seg_ = x[:int((b - a) * SR)]; f = np.minimum(1, np.arange(len(seg_)) / (.05 * SR)); seg_ = seg_ * f; put(amb, seg_, a, g)
bed(0, DUR, norm(lp(brown(DUR), 500)), .03)


# —— voice ——
VO = {e['id']: e['t'] for e in E['ev'] if e['type'] == 'vo'}
for k, t0 in VO.items():
    y, sr = sf.read(os.path.join(HERE, 'voices', k + '.wav')); y = compress(y, thr=.25, ratio=3.0)
    put(vob, norm(y, .9), t0, 1.0)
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
