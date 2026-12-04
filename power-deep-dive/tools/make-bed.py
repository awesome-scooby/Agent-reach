# python3 tools/make-bed.py assets/bgm/bed-raw.wav assets/bgm/bed.wav <total_seconds> [trim_start trim_end]
# trim to the steady part of the take (this take: 3.5-50.5 s; it gets louder at 52 s and fades out after 60 s)
# Loops the MusicGen take with 4 s equal-power crossfades up to the video length,
# 3 s fade-in, 4 s fade-out, peak normalised to -2 dBFS (true peak under -1) (the bed sits at 0.10 volume in the mix).
import sys, numpy as np, soundfile as sf
src, out, total = sys.argv[1], sys.argv[2], float(sys.argv[3])
x, sr = sf.read(src, always_2d=True)
x = x.mean(axis=1)                      # mono bed; voice carries the stereo image anyway
a = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
b = float(sys.argv[5]) if len(sys.argv) > 5 else len(x) / sr
x = x[int(a * sr):int(b * sr)]
xf = int(4.0 * sr)
n = int(total * sr)
t = np.linspace(0, np.pi / 2, xf)
fin, fout = np.sin(t), np.cos(t)
y = x.copy()
while len(y) < n + xf:
    y = np.concatenate([y[:-xf], y[-xf:] * fout + x[:xf] * fin, x[xf:]])
y = y[:n]
fi, fo = int(3 * sr), int(4 * sr)
y[:fi] *= np.linspace(0, 1, fi)
y[-fo:] *= np.linspace(1, 0, fo)
y *= 10 ** (-2 / 20) / max(1e-9, np.abs(y).max())
sf.write(out, y.astype(np.float32), sr, subtype="PCM_16")
print(f"{out}: {len(y)/sr:.1f}s @ {sr} Hz, source {len(x)/sr:.1f}s")
