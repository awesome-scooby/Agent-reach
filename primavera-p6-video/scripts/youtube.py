"""timeline.json -> youtube/captions.srt and youtube/description.txt (chapters included)"""
import json, re
T = json.load(open("src/data/timeline.json")); fps = T["fps"]
def ts(s): ms = round(s * 1000); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
def wrap(t):
    if len(t) <= 42: return t
    sp = [m.start() for m in re.finditer(" ", t)]; k = min(sp, key=lambda i: abs(i - len(t) / 2)); return t[:k] + "\n" + t[k + 1:]
out, n = [], 0
for s in T["scenes"]:
    for l in s["lines"]:
        words, cues, cur = l["text"].split(), [], ""
        for i, w in enumerate(words):
            cur = (cur + " " + w).strip(); rest = " ".join(words[i + 1:]); nxt = words[i + 1] if rest else ""
            if not rest or len(cur) + 1 + len(nxt) > 78 or (re.search(r"[.?!]$", w) and len(cur) > 28 and len(rest) > 14) or (w.endswith(",") and len(cur) > 52 and len(rest) > 14): cues.append(cur); cur = ""
        tot, pos, a = sum(len(c) + 1 for c in cues), 0, (s["from"] + l["at"]) / fps; d = l["dur"] / fps
        for c in cues:
            n += 1; b = a + d * pos / tot; pos += len(c) + 1; out.append(f"{n}\n{ts(b)} --> {ts(a + d * pos / tot)}\n{wrap(c)}\n")
open("youtube/captions.srt", "w").write("\n".join(out))
ch = "\n".join(f"{int(s['from']/fps)//60}:{int(s['from']/fps)%60:02d} {s['title']}" for s in T["scenes"])
open("youtube/description.txt", "w").write(f"""TITLE
Primavera P6 in 15 Minutes: Electrical and Construction, Start to Finish

DESCRIPTION
Learn Primavera P6 by building one real job from start to finish: the electrical works for a two-storey office building. You'll set up the project, link the work, find the critical path, load the crews, save a baseline, update progress, and prove a delay.

Practice exercise with answer key: [add your link]

CHAPTERS
{ch}

The screens are simplified teaching recreations, not Oracle software. The example job, crew sizes and hours are made up for teaching. Contract terms vary, so get advice before you make a real delay claim.

Narration uses an AI voice (Kokoro, Apache 2.0). Primavera P6 is a trademark of Oracle. This video is not affiliated with or endorsed by Oracle.

TAGS
primavera p6, primavera p6 tutorial, p6 for beginners, construction scheduling, electrical project planning, critical path method, total float, baseline, earned value, time impact analysis, delay analysis, project controls, planner, scheduler
""")
print(ch); print(n, "captions, longest line", max(len(x) for c in out for x in c.split("\n")[2:]))
