"""Voice + quiet UI sounds -> out/mix.wav at -14 LUFS. All sounds are synthesised here, so nothing needs a music licence."""
import json, re, subprocess, os
import numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt
EP = os.environ.get("EP", ""); SUF = "-" + EP if EP else ""
SR = 48000
T = json.load(open(f"src/data/timeline{SUF}.json")); fps = T["fps"]; cues = json.load(open(f"src/data/cues{SUF}.json"))
N = int(T["frames"] / fps * SR); voice = np.zeros(N); fx = np.zeros((N, 2)); rng = np.random.default_rng(6)
line = {l["id"]: (s["from"], l) for s in T["scenes"] for l in s["lines"]}
def put(buf, x, t, g=1.0):
    i = int(t * SR); n = min(len(x), len(buf) - i)
    if i < 0 or n <= 0: return
    buf[i:i + n] += g * (x[:n] if buf.ndim == 1 or x.ndim == 2 else np.stack([x[:n]] * 2, 1))
def filt(x, lo, hi): return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)
def click(key=False):
    n = int(.05 * SR); t = np.arange(n) / SR
    x = filt(rng.standard_normal(n), *((500, 3200) if key else (1500, 7000))) * np.exp(-t * (110 if key else 260))
    if key: x += .5 * np.sin(2 * np.pi * 170 * t) * np.exp(-t * 90)
    return x / np.abs(x).max()
def pad(freqs, dur, a, r):
    t = np.arange(int(dur * SR)) / SR; out = np.zeros((len(t), 2))
    for i, f in enumerate(freqs):
        for c in (0, 1):
            w = 2 * np.pi * f * (1 + (.0012 if c else -.0012)) * t
            out[:, c] += (np.sin(w + i) + .28 * np.sin(2 * w) + .08 * np.sin(3 * w)) / (1 + .25 * i)
    env = np.minimum(1, t / a) * np.clip((dur - t) / r, 0, 1) ** 1.6
    return out * env[:, None] / np.abs(out).max()
CH = [[146.8, 220, 293.7, 370], [123.5, 185, 246.9, 293.7], [98, 196, 246.9, 293.7], [110, 220, 277.2, 329.6]]
for l_id, (f0, l) in line.items():
    x, sr = sf.read(f"public/voice/{l_id}.wav"); put(voice, resample_poly(x, SR // 1000, sr // 1000), (f0 + l["at"]) / fps)
for i, s in enumerate(T["scenes"]):
    put(fx, pad(CH[i % 4], 3.6, .25, 3.0), s["from"] / fps, .085)          # chapter opening, fades under the first words
end = T["scenes"][-1]; put(fx, pad(CH[0], 9, 2.5, 5), N / SR - 9, .10)
for name, (l_id, phrase) in cues.items():
    f0, l = line[l_id]; k = l["text"].lower().index(phrase.lower())
    put(fx, click(name.startswith("f9")), (f0 + round(l["at"] + l["dur"] * k / len(l["text"])) - 4) / fps, .16 if name.startswith("f9") else .10)
os.makedirs("out", exist_ok=True); sf.write(f"out/voice48{SUF}.wav", voice, SR); sf.write(f"out/fx{SUF}.wav", fx, SR)
chain = "[0:a]highpass=f=70,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=160:makeup=2,pan=stereo|c0=c0|c1=c0[v];[v][1:a]amix=inputs=2:normalize=0,volume=4dB,alimiter=limit=0.8:attack=3:release=60:level=0"
def run(af, *o): return subprocess.run(["ffmpeg", "-hide_banner", "-y", "-i", f"out/voice48{SUF}.wav", "-i", f"out/fx{SUF}.wav", "-filter_complex", af, *o], capture_output=True, text=True, check=True).stderr
tgt = "loudnorm=I=-14:TP=-1.5:LRA=11"
m = json.loads(re.search(r"\{[^{}]+\}\s*$", run(chain + "," + tgt + ":print_format=json", "-f", "null", "-"))[0])
r = run(chain + f",{tgt}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true:print_format=json", "-ar", "48000", "-c:a", "pcm_s24le", f"out/mix{SUF}.wav")
o = json.loads(re.search(r"\{[^{}]+\}\s*$", r)[0]); print("in", m["input_i"], "LUFS -> out", o["output_i"], "LUFS, peak", o["output_tp"], "dBTP,", o["normalization_type"])
