"""Join ABS Census 2021 (SAL), ERP (SA2) and building approvals (SA2) to the hunter suburbs.
Usage: python3 -I abs_join.py <hunter-data.json> <abs_dir> <out.json>
"""
import csv, json, re, sys
from collections import defaultdict

hunter, absdir, out = sys.argv[1:4]
subs = json.load(open(hunter))["suburbs"]
names = [s["n"] for s in subs]

# ---- Census 2021 G02 by suburb (SAL) ----
MEAS = {"2": "pinc", "4": "hinc", "5": "mort", "6": "rent", "8": "hhsize", "1": "age"}
census = defaultdict(dict)
for r in csv.DictReader(open(f"{absdir}/g02_sal.csv", encoding="utf-8")):
    if not r["STATE: State"].startswith("2:"):
        continue
    nm = r["REGION: Region"].split(": ", 1)[1]
    base = re.sub(r"\s*\((?:[^)]*- )?Vic\.\)$", "", nm)
    m = r["MEDAVG: Median/Average"].split(":")[0]
    if m in MEAS and r["OBS_VALUE"]:
        census[(base, nm)][MEAS[m]] = float(r["OBS_VALUE"])

def census_for(n):
    hits = [(k, v) for k, v in census.items() if k[0].lower() == n.lower()]
    if not hits:
        return None, None
    # prefer plain name or "(Vic.)"; Hillside etc. need the Melton qualifier
    hits.sort(key=lambda kv: (kv[0][1] not in (n, f"{n} (Vic.)"), kv[0][1]))
    return hits[0][0][1], hits[0][1]

# ---- SA2 mapping ----
sa2names = {}
for r in csv.DictReader(open(f"{absdir}/erp_sa2.csv", encoding="utf-8")):
    code, nm = r["ASGS_2021: Region"].split(": ", 1)
    if code.startswith("2"):
        sa2names[nm] = code

# explicit choices where a name is ambiguous or the suburb has no SA2 of its own (approx=True)
MANUAL = {
    "Dallas": (["Broadmeadows"], True), "Jacana": (["Broadmeadows"], True),
    "Kalkallo": (["Mickleham - Yuroke"], True), "Donnybrook": (["Wollert"], True),
    "Beveridge": (["Wallan"], True), "Harkness": (["Melton West"], True),
    "Thornhill Park": (["Rockbank - Mount Cottrell"], True), "Aintree": (["Rockbank - Mount Cottrell"], True),
    "Deanside": (["Rockbank - Mount Cottrell"], True), "Albanvale": (["Kings Park (Vic.)"], True),
    "Eumemmerring": (["Doveton"], True), "Clyde": (["Clyde North - South"], True),
    "Officer": (["Beaconsfield - Officer"], True), "Coolaroo": (["Campbellfield - Coolaroo"], True),
    "Campbellfield": (["Campbellfield - Coolaroo"], True), "Melton South": (["Melton South - Weir Views"], True),
    "Weir Views": (["Melton South - Weir Views"], True), "Strathtulloh": (["Cobblebank - Strathtulloh"], True),
    "Cobblebank": (["Cobblebank - Strathtulloh"], True), "Rockbank": (["Rockbank - Mount Cottrell"], True),
    "Fraser Rise": (["Fraser Rise - Plumpton"], True), "Kurunjang": (["Kurunjang - Toolern Vale"], True),
    "Manor Lakes": (["Manor Lakes - Quandong"], True), "Ardeer": (["Ardeer - Albion"], True),
    "Lilydale": (["Lilydale - Coldstream"], True), "Mickleham": (["Mickleham - Yuroke"], True),
    "Kings Park": (["Kings Park (Vic.)"], False),
    "Dandenong": (["Dandenong - North", "Dandenong - South"], False), "Frankston": (["Frankston"], False),
    "Cranbourne": (["Cranbourne"], False), "Narre Warren": (["Narre Warren - North East", "Narre Warren - South West"], False),
    "Noble Park": (["Noble Park - East", "Noble Park - West"], False), "Springvale": (["Springvale"], False),
    "Croydon": (["Croydon - East", "Croydon - West"], False), "Ringwood": (["Ringwood"], False),
    "Melton": (["Melton"], False), "Melton West": (["Melton West"], False),
    "Epping": (["Epping - East", "Epping - South", "Epping (Vic.) - West"], False),
    "Roxburgh Park": (["Roxburgh Park (South) - Somerton", "Roxburgh Park - North"], True),
    "Cranbourne East": (["Cranbourne East - North", "Cranbourne East - South"], False),
}

def sa2_for(n):
    if n in MANUAL:
        lst, approx = MANUAL[n]
        return [(x, sa2names[x]) for x in lst], approx
    pat = re.compile(r"^" + re.escape(n) + r"(\s\(Vic\.\))?(\s-\s.+)?$", re.I)
    hits = [(x, c) for x, c in sa2names.items() if pat.match(x)]
    return hits, False

# ---- ERP by SA2 ----
erp = defaultdict(dict)
for r in csv.DictReader(open(f"{absdir}/erp_sa2.csv", encoding="utf-8")):
    code = r["ASGS_2021: Region"].split(": ", 1)[0]
    if code.startswith("2") and r["OBS_VALUE"]:
        erp[code][int(r["TIME_PERIOD: Time Period"])] = float(r["OBS_VALUE"])

# ---- building approvals (new, total sectors) by SA2, monthly ----
ba = defaultdict(lambda: defaultdict(float))  # code -> period -> total residential
bah = defaultdict(lambda: defaultdict(float))  # houses
for r in csv.reader(open(f"{absdir}/ba_sel.csv", encoding="utf-8")):
    if not r or not r[0].startswith("ABS:BA_SA2"):
        continue
    code = r[6].split(": ", 1)[0]
    v = float(r[9] or 0)
    (ba if r[4].startswith("100") else bah)[code][r[8]] += v

periods = sorted({p for c in ba.values() for p in c})
last = periods[-1]
def window(series, start, end):
    return sum(v for p, v in series.items() if start <= p <= end)

res = {}
for s in subs:
    n = s["n"]
    cname, c = census_for(n)
    hits, approx = sa2_for(n)
    codes = [c_ for _, c_ in hits]
    e = {y: sum(erp[c_].get(y, 0) for c_ in codes) for y in range(2016, 2026)} if codes else {}
    row = {"censusName": cname, "sa2": [h for h, _ in hits], "sa2Approx": approx}
    if c:
        row.update(c)
    if codes and e.get(2021):
        row["erp"] = {y: v for y, v in e.items() if v}
        row["pop1621"] = e[2021] / e[2016] - 1 if e.get(2016) else None
        latest = max(y for y, v in e.items() if v)
        row["popLatestYear"] = latest
        row["pop21L"] = (e[latest] / e[2021]) ** (1 / (latest - 2021)) - 1
        pop = e[2021]
        row["baPre"] = window({p: sum(ba[c_].get(p, 0) for c_ in codes) for p in periods}, "2021-07", "2022-06") / pop * 1000
        # trailing 24 months
        y, m = map(int, last.split("-"))
        start = f"{y-2}-{m+1:02d}" if m < 12 else f"{y-1}-01"
        row["ba24"] = window({p: sum(ba[c_].get(p, 0) for c_ in codes) for p in periods}, start, last) / e[latest] * 1000 / 2
        row["ba24h"] = window({p: sum(bah[c_].get(p, 0) for c_ in codes) for p in periods}, start, last) / e[latest] * 1000 / 2
        row["baWindow"] = f"{start}..{last}"
    res[n] = row

json.dump({"lastBA": last, "suburbs": res}, open(out, "w"), indent=1)
miss_c = [n for n, r in res.items() if not r.get("hinc")]
miss_s = [n for n, r in res.items() if "erp" not in r]
print("BA last period", last)
print("missing census:", miss_c)
print("missing sa2/erp:", miss_s)
for n in list(res)[:6]:
    print(n, {k: (round(v, 3) if isinstance(v, float) else v) for k, v in res[n].items() if k != "erp"})
