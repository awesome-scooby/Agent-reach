"""Transcribes every narration line and lists words the voice did not say clearly."""
import json, re, sys, os, difflib
from concurrent.futures import ProcessPoolExecutor
L=[l for s in json.load(open(f"src/data/timeline{'-' + os.environ['EP'] if os.environ.get('EP') else ''}.json"))["scenes"] for l in s["lines"]]
def norm(t): return re.sub(r"[^a-z0-9 ]","",t.lower().replace("-"," ")).split()
def wav(i):
    import soundfile as sf
    from scipy.signal import resample_poly
    x,sr=sf.read(f"public/voice/{i}.wav",dtype="float32")
    return resample_poly(x,2,3).astype("float32")  # 24 kHz -> 16 kHz
def part(n):
    from faster_whisper import WhisperModel
    m=WhisperModel("base.en",device="cpu",compute_type="int8",cpu_threads=1); out=[]
    for l in L[n::4]:
        t=" ".join(s.text for s in m.transcribe(wav(l['id']),beam_size=1)[0])
        a,b=norm(l["text"]),norm(t)
        d=[f"{' '.join(a[i:j])!r}->{' '.join(b[k:q])!r}" for o,i,j,k,q in difflib.SequenceMatcher(None,a,b).get_opcodes() if o!="equal"]
        if d: out.append((l["id"],d))
    return out
if __name__=="__main__":
    if len(sys.argv)>1:
        from faster_whisper import WhisperModel; WhisperModel("base.en",device="cpu",compute_type="int8")
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(part,range(4)):
            for i,d in r: print(i,"; ".join(d))
