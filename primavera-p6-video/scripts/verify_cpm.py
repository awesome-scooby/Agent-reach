"""Independent check of schedule.json: solves the dates as a linear program
(no forward/backward pass), so an error in cpm.mjs cannot hide here too."""
import json, sys
import numpy as np
from scipy.optimize import linprog
d = json.load(open("src/data/schedule.json")); e = json.load(open("exercise/cases.json"))
jobs = [(k, d[k], "A9000", 123) for k in ["plain", "baseline", "update", "impact", "wrongCrash", "recovery"]] + [("ex:" + k, c, "S9000", 31) for k, c in e.items()]
bad = 0
for case, c, fin, contract in jobs:
    dd = c["dd"]
    live = [r for r in c["rows"] if not r.get("done")]
    done = {r["id"]: r for r in c["rows"] if r.get("done")}
    ix = {r["id"]: i for i, r in enumerate(live)}; n = len(live)
    A, b = [], []
    for r in live:
        for q in r["preds"]:
            i = ix[r["id"]]
            if q["type"] == "SS" and r.get("started"): continue
            if q["id"] in done:
                p = done[q["id"]]; t = (p["ef"] if q["type"] == "FS" else p["es"]) + q["lag"]
                row = np.zeros(n); row[i] = -1; A.append(row); b.append(-t); continue
            p = live[ix[q["id"]]]; row = np.zeros(n); row[i] = -1
            if q["type"] == "FS": row[ix[q["id"]]] = 1; A.append(row); b.append(-(p["rd"] + q["lag"]))
            elif p.get("started"): A.append(row); b.append(-(p["es"] + q["lag"]))
            else: row[ix[q["id"]]] = 1; A.append(row); b.append(-q["lag"])
    A = np.array(A); b = np.array(b)
    early = linprog(np.ones(n), A, b, bounds=[(dd, None)] * n).x
    pc = ix[fin]; end = max(early[i] + live[i]["rd"] for i in range(n))
    # Late dates: push everything right with completion held at min(contract, end); allow negative float
    late = linprog(-np.ones(n), A, b, bounds=[(-1e4, min(contract, end) if i == pc else end - live[i]["rd"]) for i in range(n)]).x
    for i, r in enumerate(live):
        tf = round(late[i] - early[i], 6)
        if abs(early[i] - r["rs"]) > 1e-6 or abs(tf - r["tf"]) > 1e-6:
            bad += 1; print("MISMATCH", case, r["id"], early[i], r["rs"], tf, r["tf"])
    print(f"{case:12s} end day {end:.0f}  {n} live activities checked")
sys.exit(bool(bad))
