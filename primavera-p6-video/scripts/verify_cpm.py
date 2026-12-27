"""Independent check of schedule.json: solves the dates as a linear program
(no forward/backward pass), so an error in cpm.mjs cannot hide here too."""
import json, sys
import numpy as np
from scipy.optimize import linprog
d = json.load(open("src/data/schedule.json")); e = json.load(open("exercise/cases.json"))
jobs = [(k, d[k], "A9000", 123) for k in ["plain", "baseline", "update", "impact", "wrongCrash", "recovery"]] + [("ex:" + k, c, "S9000", 31) for k, c in e.items()]
x = json.load(open("src/data/deep.json"))
jobs += [("deep:" + k, c, "A9000", 123) for k, c in x["job"].items()] + [("drill:" + k, c, "S9000", 31) for k, c in x["drill"].items()]
c5 = json.load(open("src/data/dc.json"))
jobs += [("dc:" + k, c, None, {} if k == "lump" else {"D5090": c5["by"]["D5090"]} if k == "oneDate" else c5["by"]) for k, c in c5["cases"].items()]
bad = 0
for case, c, fin, contract in jobs:
    dd = c["dd"]
    live = [r for r in c["rows"] if not r.get("done")]
    done = {r["id"]: r for r in c["rows"] if r.get("done")}
    ix = {r["id"]: i for i, r in enumerate(live)}; n = len(live)
    A, b = [], []; mand = {"A1025": 65} if case == "deep:fabMand" else {}; ovr = case.endswith("override"); into = []; hist = []
    for r in live:
        for q in r["preds"]:
            i = ix[r["id"]]
            if r.get("started") and (q["type"] == "SS" or ovr): continue
            into.append(r["id"] in mand); hist.append(q["id"] in done)
            if q["id"] in done:
                p = done[q["id"]]; t = (p["es"] if q["type"] == "SS" else p["ef"]) + q["lag"] - (r["rd"] if q["type"] == "FF" else 0)
                row = np.zeros(n); row[i] = -1; A.append(row); b.append(-t); continue
            p = live[ix[q["id"]]]; row = np.zeros(n); row[i] = -1
            if q["type"] == "FS": row[ix[q["id"]]] = 1; A.append(row); b.append(-(p["rd"] + q["lag"]))
            elif q["type"] == "FF": row[ix[q["id"]]] = 1; A.append(row); b.append(r["rd"] - p["rd"] - q["lag"])
            elif p.get("started"): A.append(row); b.append(-(p["es"] + q["lag"]))
            else: row[ix[q["id"]]] = 1; A.append(row); b.append(-q["lag"])
    A = np.array(A); b = np.array(b)
    free = np.array([not m for m in into])  # a mandatory date ignores the links into it on the way forward
    fix = lambda r, lohi: (mand[r["id"]],) * 2 if r["id"] in mand else lohi
    early = linprog(np.ones(n), A[free], b[free], bounds=[fix(r, (dd, None)) for r in live]).x if n else []
    if not n: print(case, "all complete"); continue
    end = max(early[i] + live[i]["rd"] for i in range(n))
    hold = contract if fin is None else {fin: contract}  # milestones with a Finish On or Before date
    # Late dates: push everything right with completion held at min(contract, end); allow negative float
    keep = ~np.array(hist)  # finished work cannot hold back a late date
    late = linprog(-np.ones(n), A[keep], b[keep], bounds=[fix(live[i], (-1e4, min(hold.get(live[i]["id"], end), end) - live[i]["rd"])) for i in range(n)]).x
    for i, r in enumerate(live):
        tf = round(late[i] - early[i], 6)
        if abs(early[i] - r["rs"]) > 1e-6 or abs(tf - r["tf"]) > 1e-6:
            bad += 1; print("MISMATCH", case, r["id"], early[i], r["rs"], tf, r["tf"])
    print(f"{case:12s} end day {end:.0f}  {n} live activities checked")
sys.exit(bool(bad))
