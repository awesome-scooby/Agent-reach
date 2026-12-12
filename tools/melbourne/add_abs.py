"""Add ABS-derived fields and the validated fall-depth / growth-signal model to hunter-data.json.

Usage: python3 -I add_abs.py <hunter-data.json> <abs_factors.json> <out.json>

Evidence behind the two coefficients (see README, "Backtest"):
  * Fall depth: price-to-income (VG 2020 median / Census 2021 household income) vs the 2022->23 change,
    133 metro suburbs under $900k: r = -0.23; 1 SD higher -> drawdown 32% deeper than average.
    Shrunk by half for noise -> 0.15 per SD.  The old volatility beta scored worse than no model.
  * Growth signal: gross rent yield (Census 2021 rent / VG price) vs 2021->25 growth, same 133 suburbs:
    r = +0.54, +0.76 pp a year per SD.  Ten-year price momentum: r = +0.12 (2021-25), -0.15 (2023-25).
"""
import json, sys, statistics as st

hunter, factors, out = sys.argv[1:4]
H = json.load(open(hunter)); A = json.load(open(factors))["suburbs"]

def last(q):
    """Same anchor as the app: latest quarter, or the median of the last four if the latest has < 10 sales."""
    v = [x for x in (q or []) if x and x[0]]
    if not v:
        return None
    if not v[-1][1]:
        return v[-1][0]
    return st.median([x[0] for x in v[-4:]])

def pw(x, pts):
    if x <= pts[0][0]: return pts[0][1]
    for (a, sa), (b, sb) in zip(pts, pts[1:]):
        if x <= b: return sa + (sb - sa) * (x - a) / (b - a)
    return pts[-1][1]

rows = []
for s in H["suburbs"]:
    a = A[s["n"]]
    price = last(s["h"]) or next((v for v in reversed(s["ts"]) if v), None)
    s["inc"] = a["hinc"]; s["rent"] = a["rent"]; s["mort"] = a["mort"]
    s["pop"] = round(a["pop21L"], 4); s["popY"] = a["popLatestYear"]
    s["ba"] = round(a["ba24"], 1)
    s["sa2"] = a["sa2"]; s["sa2a"] = a["sa2Approx"]
    s["pti"] = round(price / (a["hinc"] * 52), 2)
    s["yld"] = round(a["rent"] * 52 / price, 4)
    rows.append(s)

def z(key):
    v = [s[key] for s in rows]; m, sd = st.mean(v), st.pstdev(v)
    return {s["key"]: (s[key] - m) / sd for s in rows}

zp, zy = z("pti"), z("yld")
for s in rows:
    s["beta"] = round(min(1.3, max(0.75, 1 + 0.15 * zp[s["key"]])), 2)
    s["pot"] = round(pw(zy[s["key"]], [[-2, 5], [-1, 25], [0, 50], [1, 75], [2, 95]]))
    s["yldZ"] = round(zy[s["key"]], 2)

H["evidence"] = {
    "samples": {"vic": 632, "metro": 316, "metroAfford": 133, "app": 73},
    "fall": {"volLOO": [3.77, 3.64], "ptiR": -0.23, "ptiRatio": 0.32, "k": 0.15, "dipR": 0.16, "incR": 0.21},
    "growth": {"yldR": 0.54, "yldPP": 0.76, "yldR2325": 0.18, "momR": 0.12, "momR2325": -0.15, "popR": 0.07, "baR": -0.09},
    "baWindow": next(iter(A.values()))["baWindow"],
}
json.dump(H, open(out, "w"), separators=(",", ":"))
b = sorted(rows, key=lambda s: s["beta"])
print("beta range", b[0]["n"], b[0]["beta"], "...", b[-1]["n"], b[-1]["beta"])
p = sorted(rows, key=lambda s: -s["pot"])
print("top potential", [(s["n"], s["pot"], round(s["yld"] * 100, 1)) for s in p[:8]])
print("bottom potential", [(s["n"], s["pot"], round(s["yld"] * 100, 1)) for s in p[-6:]])
print("highest beta", [(s["n"], s["beta"], s["pti"]) for s in b[-8:]])
