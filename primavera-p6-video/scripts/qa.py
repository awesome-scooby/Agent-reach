"""Checks the finished file: format, length, loudness, black or frozen picture, and voice timing against the timeline."""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
EP = os.environ.get("EP", ""); F = f"out/p6-{EP}.mp4" if EP else "out/primavera-p6-lesson.mp4"; T = json.load(open(f"src/data/timeline{'-' + EP if EP else ''}.json")); fps = T["fps"]; bad = []
def sh(*a): r = subprocess.run(a, capture_output=True, text=True); return r.stdout + r.stderr
def need(ok, msg): print("ok  " if ok else "FAIL", msg); ok or bad.append(msg)
p = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-show_chapters", "-of", "json", F], capture_output=True, text=True).stdout)
v = next(s for s in p["streams"] if s["codec_type"] == "video"); a = next(s for s in p["streams"] if s["codec_type"] == "audio")
want = T["frames"] / fps
need((v["width"], v["height"], v["r_frame_rate"], v["pix_fmt"]) == (1920, 1080, "30/1", "yuv420p"), f"{v['width']}x{v['height']} {v['r_frame_rate']} {v['codec_name']} {v['pix_fmt']}")
need(int(v["nb_frames"]) == T["frames"], f"{v['nb_frames']} frames, timeline has {T['frames']}")
need(abs(float(v["duration"]) - want) < .1 and abs(float(a["duration"]) - want) < .1, f"video {float(v['duration']):.2f}s, audio {float(a['duration']):.2f}s, expected {want:.2f}s")
need(len(p["chapters"]) == len(T["scenes"]), f"{len(p['chapters'])} chapters")
with ThreadPoolExecutor(2) as ex:
    pic = ex.submit(sh, "ffmpeg", "-hide_banner", "-i", F, "-an", "-vf", "scale=480:-2,blackdetect=d=0.2:pic_th=0.99:pix_th=0.05,freezedetect=n=0.0003:d=9", "-f", "null", "-")
    aud = ex.submit(sh, "ffmpeg", "-hide_banner", "-i", F, "-vn", "-af", "ebur128=peak=true,silencedetect=n=-45dB:d=0.25", "-f", "null", "-")
    pic, aud = pic.result(), aud.result()
need("black_start" not in pic, "no black frames")
fr = re.findall(r"freeze_duration: ([\d.]+)", pic); st = re.findall(r"freeze_start: ([\d.]+)", pic)
print("     still for over 9 s:", [(round(float(s)), round(float(d))) for s, d in zip(st, fr)] or "none")
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", aud)[-1]); tp = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", aud)[-1])
need(abs(I + 14) < .7 and tp <= -1, f"loudness {I} LUFS, true peak {tp} dBTP")
ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", aud)]; off = []
for s in T["scenes"]:
    for l in s["lines"][1:]:
        t = (s["from"] + l["at"]) / fps; d = min((abs(e - t), e - t) for e in ends) if ends else (9, 9); off.append((d[0], l["id"], round(d[1], 2)))
good = [o for o in off if o[0] < .15]; need(len(good) > .8 * len(off), f"{len(good)} of {len(off)} voice lines start within 0.15 s of the timeline; largest others {sorted(off)[-4:]}")
sys.exit(bool(bad))
