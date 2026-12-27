"""Narration: script/narration.txt -> public/voice/*.wav + src/data/timeline.json"""
import json, re, sys, hashlib, os
from concurrent.futures import ProcessPoolExecutor
import numpy as np, soundfile as sf
EP = os.environ.get('EP', ''); SUF = '-' + EP if EP else ''  # EP=ep1..ep5 builds a later episode; unset builds the first lesson
SPEED = float(os.environ.get("SPEED", "0.97")); VOICE = "af_heart"; FPS = 30
LEAD, TAIL = 2.0, 0.6   # silence at the head and tail of each scene
os.makedirs("public/voice", exist_ok=True)
scenes = []
for ln in open(f"script/{EP or 'narration'}.txt"):
    ln = ln.strip()
    if not ln or ln[0] == "#": continue
    if ln[0] == "@":
        k, t = ln[1:].split("|"); scenes.append(dict(id=k.strip(), title=t.strip(), lines=[])); continue
    i, p, t = ln.split("|", 2); t = t.strip()
    show = re.sub(r"\[([^|\]]+)\|[^\]]+\]", r"\1", t); say = re.sub(r"\[[^|\]]+\|([^\]]+)\]", r"\1", t)
    scenes[-1]["lines"].append(dict(id=i.strip(), pause=float(p) + 0.41, text=show, say=say))
k = None
def work(a):
    global k
    i, say = a
    f = f"public/voice/{i}.wav"; h = hashlib.sha1(f"{say}|{SPEED}|{VOICE}".encode()).hexdigest()
    if os.path.exists(f) and os.path.exists(f"models/{i}.sha") and open(f"models/{i}.sha").read() == h:
        x, sr = sf.read(f); return i, len(x) / sr
    if k is None:
        import onnxruntime as ort
        from kokoro_onnx import Kokoro
        o = ort.SessionOptions(); o.intra_op_num_threads = 1
        k = Kokoro.from_session(ort.InferenceSession("models/model.onnx", o, providers=["CPUExecutionProvider"]), "models/voices.npz")
    x, sr = k.create(say, VOICE, speed=SPEED)
    n = int(.012 * sr); x = x.astype(np.float32).copy(); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    sf.write(f, x, sr); open(f"models/{i}.sha", "w").write(h)
    return i, len(x) / sr
if __name__ == "__main__":
    jobs = [(l["id"], l["say"]) for s in scenes for l in s["lines"]]
    with ProcessPoolExecutor(4) as ex: dur = dict(ex.map(work, jobs))
    f0 = 0
    for s in scenes:
        t = LEAD; s["from"] = f0
        for l in s["lines"]:
            l["at"] = round(t * FPS); l["dur"] = round(dur[l["id"]] * FPS); t = l["at"] / FPS + dur[l["id"]] + l["pause"]; del l["say"]
        s["frames"] = round((t + TAIL) * FPS); f0 += s["frames"]
    json.dump(dict(fps=FPS, frames=f0, scenes=scenes), open(f"src/data/timeline{SUF}.json", "w"), indent=1)
    for s in scenes: print(f"{s['from']/FPS/60:5.2f}m {s['frames']/FPS:6.1f}s {s['title']}")
    print("total %d:%05.2f" % divmod(f0 / FPS, 60))
