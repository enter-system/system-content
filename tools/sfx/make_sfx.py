"""Makes The System's own sound effects (synthesized here, no samples, no licensing).
    python3 tools/sfx/make_sfx.py
Writes tools/sfx/<name>.wav (48 kHz stereo). render.cjs layers these on every video:
  impact  - deep hit for the hook card and big reveals
  whoosh  - on every cut
  tick    - caption slam
  blip    - UI / stat bars
  notice  - "system notice" two-tone ping
  levelup - rising arpeggio + shimmer (level up, glow)
  riser   - short build into a reveal
"""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
OUT = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(7)


def t(d):
    return np.arange(int(SR * d)) / SR


def env(n, a, d):  # attack seconds, exponential decay time constant
    x = np.arange(n) / SR
    e = np.exp(-x / d)
    k = max(1, int(a * SR))
    e[:k] *= np.linspace(0, 1, k)
    return e


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], btype='band', fs=SR, output='sos'), x)


def lp(x, f):
    return sosfilt(butter(2, f, btype='low', fs=SR, output='sos'), x)


def sweep_noise(d, f0, f1, f2):
    """Noise through a band-pass whose center goes f0 -> f1 -> f2 (block-wise)."""
    n = int(SR * d)
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    blk = 480
    centers = np.concatenate([np.geomspace(f0, f1, n // 2), np.geomspace(f1, f2, n - n // 2)])
    for i in range(0, n, blk):
        c = centers[i]
        seg = noise[max(0, i - 2000):i + blk]
        y = bp(seg, c * 0.6, min(c * 1.6, SR / 2 - 100))
        out[i:i + blk] = y[-len(out[i:i + blk]):]
    return out


def save(name, x, width=0.0):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    if width:  # tiny stereo spread with a short delay on the right
        dl = int(SR * 0.008)
        r = np.concatenate([np.zeros(dl), x[:-dl]]) * width + x * (1 - width)
        st = np.stack([x, r], 1)
    else:
        st = np.stack([x, x], 1)
    wavfile.write(os.path.join(OUT, name + '.wav'), SR, (st * 32767).astype(np.int16))


# impact: pitch-dropping sub + noise crack + tail
d = 1.4; x = t(d)
f = 70 * np.exp(-x * 3) + 38
sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(x), 0.002, 0.45)
crack = lp(rng.standard_normal(len(x)), 3000) * env(len(x), 0.001, 0.04) * 0.6
tail = lp(rng.standard_normal(len(x)), 500) * env(len(x), 0.01, 0.35) * 0.25
save('impact', np.tanh((sub * 1.3 + crack + tail) * 1.6), 0.3)

# whoosh: band sweep up then down, swell envelope
d = 0.42; n = int(SR * d)
w = sweep_noise(d, 400, 3500, 900)
sh = np.sin(np.linspace(0, np.pi, n)) ** 2.2
save('whoosh', w * sh, 0.5)

# tick: crisp click + small thump (caption slam)
d = 0.18; x = t(d)
click = np.sin(2 * np.pi * 1800 * x) * env(len(x), 0.0005, 0.012)
thump = np.sin(2 * np.pi * (140 * np.exp(-x * 25) + 60) * x) * env(len(x), 0.001, 0.05)
save('tick', click * 0.7 + thump)

# blip: quick two-step UI tone
d = 0.16; x = t(d)
fr = np.where(x < 0.06, 880, 1320)
save('blip', np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(x), 0.002, 0.05) * (0.8 + 0.2 * np.sin(2 * np.pi * 30 * x)))

# notice: "system notice" ping (two soft tones with a little echo)
d = 0.9; x = t(d)
a = np.sin(2 * np.pi * 660 * x) * env(len(x), 0.003, 0.12)
b = np.roll(np.sin(2 * np.pi * 990 * x) * env(len(x), 0.003, 0.18), int(SR * 0.11))
ping = a + b
ping += np.roll(ping, int(SR * 0.22)) * 0.3
save('notice', ping, 0.4)

# levelup: C-E-G-C arpeggio (soft square) + shimmer
d = 1.3; x = t(d); y = np.zeros(len(x))
for i, nf in enumerate([523.25, 659.25, 783.99, 1046.5]):
    s = int(SR * 0.075 * i); xx = x[:len(x) - s]
    tone = np.sign(np.sin(2 * np.pi * nf * xx)) * 0.25 + np.sin(2 * np.pi * nf * xx)
    y[s:] += lp(tone, 4000) * env(len(xx), 0.003, 0.25 if i < 3 else 0.6)
sh = bp(rng.standard_normal(len(x)), 5000, 11000) * env(len(x), 0.15, 0.3) * 0.05
save('levelup', y + sh, 0.5)

# riser: noise + rising tone, ends abruptly (into a cut)
d = 1.0; x = t(d)
r = sweep_noise(d, 300, 2000, 6000) * (x / d) ** 2
tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * (x / d) ** 2) / SR) * (x / d) ** 2 * 0.4
save('riser', r + tone, 0.5)

print('sfx written to', OUT)
