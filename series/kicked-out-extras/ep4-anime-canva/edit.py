"""Kicked Out Ep. 2 edit: EDL -> vertical 1080x1920 post in the "hook bar + middle band + word captions" format.
python3 edit.py edl.json out.mp4"""
import json, sys, os, subprocess, numpy as np, cv2, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, 'assets'); C = os.path.join(HERE, 'clips')
E = json.load(open(sys.argv[1])); OUT = sys.argv[2]
W, H, FPS, SR = 1080, 1920, 24, 48000
BAND_Y, BAND_H = 620, 820          # the picture band in the middle
F900 = os.path.join(A, 'mont900.ttf'); F800 = os.path.join(A, 'mont800.ttf')
tmp = os.path.join(HERE, 'out', 'tmp'); os.makedirs(tmp, exist_ok=True)

# —— 1. cut the picture: each shot scaled to cover the band, center-cropped (x offset per shot) ——
shots = E['shots']; t = 0.0
for s in shots: s['t0'] = t; t += s['out'] - s['in']
DUR = t + E.get('tail', 0)
def frames_of(s):
    cap = cv2.VideoCapture(os.path.join(C, s['clip'] + '.mp4'))
    cap.set(cv2.CAP_PROP_POS_MSEC, s['in'] * 1000)
    n = round((s['out'] - s['in']) * FPS)
    for _ in range(n):
        ok, f = cap.read()
        if not ok: break
        yield f
# —— 2. text layers ——
def text_img(lines, font, size, fill=(255, 255, 255), stroke=0, shadow=True, spacing=8, maxw=1000):
    fnt = ImageFont.truetype(font, size)
    d0 = ImageDraw.Draw(Image.new('RGBA', (10, 10)))
    hs = [d0.textbbox((0, 0), ln, font=fnt, stroke_width=stroke) for ln in lines]
    w = max(b[2] - b[0] for b in hs) + 40; h = sum(b[3] - b[1] for b in hs) + spacing * (len(lines) - 1) + 40
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im); y = 20
    for ln, b in zip(lines, hs):
        lw = b[2] - b[0]; x = (w - lw) // 2 - b[0]
        if shadow: d.text((x + 4, y - b[1] + 5), ln, font=fnt, fill=(0, 0, 0, 170), stroke_width=stroke, stroke_fill=(0, 0, 0, 170))
        d.text((x, y - b[1]), ln, font=fnt, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))
        y += (b[3] - b[1]) + spacing
    return np.array(im)
def over(dst, rgba, cx, cy, alpha=1.0):
    h, w = rgba.shape[:2]; x0, y0 = int(cx - w / 2), int(cy - h / 2)
    xa, ya, xb, yb = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + h)
    if xb <= xa or yb <= ya: return
    src = rgba[ya - y0:yb - y0, xa - x0:xb - x0]; a = src[:, :, 3:4].astype(np.float32) / 255 * alpha
    roi = dst[ya:yb, xa:xb].astype(np.float32); rgb = src[:, :, 2::-1].astype(np.float32)
    dst[ya:yb, xa:xb] = (roi * (1 - a) + rgb * a).astype(np.uint8)
bg = cv2.imread(os.path.join(A, 'bg.png'))
hook = text_img(E['hook'], F900, 66, spacing=10)
tag = text_img([E['tag']], F800, 30, fill=(255, 196, 61), shadow=False)
base = bg.copy(); over(base, hook, W / 2, 430); over(base, tag, W / 2, 1500)
# word captions: spread each line's words over its speech window (weighted by length)
words = []
for c in E['captions']:
    ws = c['text'].split(); wt = np.array([len(x) + 2 for x in ws], float); cum = np.concatenate([[0], np.cumsum(wt)]) / wt.sum()
    for i, w_ in enumerate(ws): words.append((c['t0'] + cum[i] * (c['t1'] - c['t0']), c['t0'] + cum[i + 1] * (c['t1'] - c['t0']), w_))
cache = {}
def word_img(w_):
    if w_ not in cache: cache[w_] = text_img([w_], F800, 64, stroke=0)
    return cache[w_]
end = E.get('endcard')
endimg = text_img(end['lines'], F900, 84, fill=(255, 255, 255), spacing=12) if end else None
# —— 3. render frames -> ffmpeg ——
vid = os.path.join(tmp, 'pic.mp4')
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
fi = 0
def emit(band_frame):
    global fi
    tt = fi / FPS; f = base.copy()
    if band_frame is not None: f[BAND_Y:BAND_Y + BAND_H] = band_frame
    # flash transition at the very start (like the reference)
    if tt < .25: f[BAND_Y:BAND_Y + BAND_H] = cv2.addWeighted(f[BAND_Y:BAND_Y + BAND_H], tt / .25, np.full_like(f[BAND_Y:BAND_Y + BAND_H], 255), 1 - tt / .25, 0)
    for a, b, w_ in words:
        if a <= tt < b: over(f, word_img(w_), W / 2, BAND_Y + BAND_H - 95)
    if end and tt >= end['t']:
        k = min(1, (tt - end['t']) / .25); over(f, endimg, W / 2, BAND_Y + BAND_H / 2, alpha=k)
    p.stdin.write(f.tobytes()); fi += 1
last = None
for s in shots:
    xo = s.get('x', .5)
    for fr in frames_of(s):
        h0, w0 = fr.shape[:2]; sc = max(BAND_H / h0, W / w0) * s.get('zoom', 1.0)
        fr = cv2.resize(fr, (round(w0 * sc), round(h0 * sc)), interpolation=cv2.INTER_AREA if sc < 1 else cv2.INTER_CUBIC)
        x0 = int((fr.shape[1] - W) * xo); y0 = int((fr.shape[0] - BAND_H) * s.get('y', .5))
        last = fr[y0:y0 + BAND_H, x0:x0 + W]; emit(last)
while fi < round(DUR * FPS): emit(last)
p.stdin.close(); p.wait()
# —— 4. audio: each shot's own sound + extra placed dialogue (J/L cuts) + music ——
def load(clip, a, b):
    y, sr = sf.read(os.path.join(tmp, clip + '.wav')); return y[int(a * SR):int(b * SR)]
for clip in {s['clip'] for s in shots} | {x['clip'] for x in E.get('audio', [])}:
    wav = os.path.join(tmp, clip + '.wav')
    if not os.path.exists(wav): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(C, clip + '.mp4'), '-vn', '-ac', '2', '-ar', str(SR), wav])
N = int(DUR * SR); dia = np.zeros((N, 2))
def place(y, at, g=1.0):
    a = int(at * SR); b = min(N, a + len(y)); f = min(len(y), int(.015 * SR))
    y = y.copy(); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]
    dia[a:b] += y[:b - a] * g
for s in shots:
    if s.get('mute'): continue
    place(load(s['clip'], s['in'], s['out']), s['t0'], s.get('gain', 1.0))
for x in E.get('audio', []): place(load(x['clip'], x['in'], x['out']), x['at'], x.get('gain', 1.0))
mus_path = os.path.join(tmp, 'music.wav')
subprocess.run(['python3', os.path.join(HERE, 'music.py'), f'{DUR:.3f}', mus_path] + [f'{v}' for d in E['drops'] for v in d], check=True)
mus, _ = sf.read(mus_path); mus = mus[:N]
act = (np.abs(dia).max(1) > .02).astype(float)
from scipy.ndimage import maximum_filter1d, uniform_filter1d
duck = 1 - .6 * np.clip(uniform_filter1d(maximum_filter1d(act, int(.25 * SR)), int(.12 * SR)), 0, 1)
dia /= (np.abs(dia).max() + 1e-9)
mix = dia * .95 + mus[:len(dia)] * .22 * duck[:, None]
mix /= (np.abs(mix).max() + 1e-9); mix *= .95
aud = os.path.join(tmp, 'mix.wav'); sf.write(aud, mix.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', aud, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-shortest', OUT], check=True)
print('done', OUT, round(DUR, 2), 's')
