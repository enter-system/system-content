"""Original lo-fi hip-hop bed for Kicked Out Ep. 2 (synthesized; no samples).
usage: python3 music.py <duration_s> <out.wav> [drop_start drop_end ...]  -> drops = silent windows (punchlines)"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(11)
dur = float(sys.argv[1]); out = sys.argv[2]; drops = [float(x) for x in sys.argv[3:]]
N = int(dur * SR); mix = np.zeros((N, 2))
def t_(d): return np.arange(int(d * SR)) / SR
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(x, at, g=1.0, pan=0.0):
    a = int(at * SR); b = min(N, a + len(x))
    if a >= N or b <= a: return
    mix[a:b, 0] += x[:b - a] * g * (1 - pan) ; mix[a:b, 1] += x[:b - a] * g * (1 + pan)
def kick(): tt = t_(.35); return np.sin(2 * np.pi * np.cumsum(48 + 90 * np.exp(-tt / .04)) / SR) * np.exp(-tt / .16)
def snare(): d = .25; tt = t_(d); return (bp(rng.standard_normal(len(tt)), 1200, 6000) * .6 + np.sin(2 * np.pi * 180 * tt) * .3) * np.exp(-tt / .07)
def hat(v=.2): d = .06; tt = t_(d); return bp(rng.standard_normal(len(tt)), 6000, 12000) * np.exp(-tt / .015) * v
def epiano(ms, d):
    tt = t_(d); x = np.zeros(len(tt))
    for m in ms:
        f = mtof(m); x += (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .3)) * np.exp(-tt / 1.6)
    x *= (1 + .2 * np.sin(2 * np.pi * 4.5 * tt)); return lp(x / len(ms), 2500)
def bass(m, d): tt = t_(d); return lp(np.sin(2 * np.pi * mtof(m) * tt) + .2 * np.sin(4 * np.pi * mtof(m) * tt), 400) * np.minimum(1, tt / .01) * np.exp(-tt / (d * .9))
BPM = 84; B = 60 / BPM
prog = [[57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65], [52, 55, 59, 62]]   # Am7 Fmaj7 G7 Em7
bar = 4 * B
for i in range(int(dur / bar) + 1):
    t0 = i * bar; ch = prog[i % 4]
    put(epiano(ch, bar * 1.05), t0, .35, -.15)
    put(bass(ch[0] - 24, B * 1.6), t0, .55); put(bass(ch[0] - 24, B * .8), t0 + B * 2.5, .45)
    for k in range(4):
        tb = t0 + k * B
        if k in (0, 2): put(kick(), tb, .8);
        if k == 2: put(kick(), tb + B * .75, .45)
        if k in (1, 3): put(snare(), tb + .02, .45, .1)
        for h in range(2): put(hat(.18 if h else .25), tb + h * B / 2 + (.03 if h else 0), 1.0, .3)
# vinyl crackle + tape warmth
cr = (rng.random(N) > .9996).astype(float) * rng.uniform(.2, 1, N); cr = bp(cr, 1000, 8000) * .25
mix += np.stack([cr, cr], 1) + np.stack([lp(rng.standard_normal(N), 300) * .004] * 2, 1)
mix = lp(mix.T, 9000).T
env = np.ones(N)
for a, b in zip(drops[::2], drops[1::2]):
    ia, ib = int(a * SR), int(b * SR); f = int(.04 * SR)
    env[ia:ib] = 0; env[max(0, ia - f):ia] = np.minimum(env[max(0, ia - f):ia], np.linspace(1, 0, ia - max(0, ia - f)))
    env[ib:ib + f] = np.linspace(0, 1, len(env[ib:ib + f]))
mix *= env[:, None]
fi = int(1.5 * SR); mix[-fi:] *= np.linspace(1, 0, fi)[:, None]
mix /= np.abs(mix).max() + 1e-9
sf.write(out, (mix * .9).astype(np.float32), SR)
print('music', dur)
