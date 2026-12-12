"""Add current 3-bed house rents (Homes Victoria / DFFH Rental Report) and suburb area + density (ABS).

Usage: python3 -I add_rent_area.py <hunter-data-abs.json> <rent.json> <abs_dir> <geo_dir> <out.json>
  rent.json : parsed "Moving annual median rent by suburb and town" workbook (see parse_rent.py)
  abs_dir   : holds g01_vic.csv (Census 2021 G01 total persons by SAL, Victoria)
  geo_dir   : holds sal_0.json, sal_2000.json (ABS ASGS 2021 SAL areas from geo.abs.gov.au)

Rent groups are coarse (147 for Victoria). Suburbs not named in a group take the group that covers them;
those marked approx=True are the author's best match, not an official concordance.
"""
import csv, json, re, sys, statistics as st, glob

hd, rentf, absdir, geodir, out = sys.argv[1:6]
H = json.load(open(hd)); R = json.load(open(rentf))["3 bedroom house"]

G = {  # suburb -> (rent group, approx)
 "Dallas": ("Broadmeadows-Roxburgh Park", True), "Coolaroo": ("Broadmeadows-Roxburgh Park", True),
 "Broadmeadows": ("Broadmeadows-Roxburgh Park", False), "Meadow Heights": ("Broadmeadows-Roxburgh Park", True),
 "Jacana": ("Broadmeadows-Roxburgh Park", True), "Campbellfield": ("Broadmeadows-Roxburgh Park", True),
 "Roxburgh Park": ("Broadmeadows-Roxburgh Park", False), "Craigieburn": ("Craigieburn", False),
 "Mickleham": ("Craigieburn", True), "Kalkallo": ("Craigieburn", True), "Donnybrook": ("Craigieburn", True),
 "Beveridge": ("Craigieburn", True), "Wallan": ("Craigieburn", True), "Wollert": ("Mill Park-Epping", True),
 "Epping": ("Mill Park-Epping", False), "Mernda": ("Whittlesea", True), "Thomastown": ("Thomastown-Lalor", False),
 "Lalor": ("Thomastown-Lalor", False), "Sunbury": ("Sunbury", False), "Diggers Rest": ("Sunbury", True),
 "Caroline Springs": ("Melton", True), "Wyndham Vale": ("Werribee-Hoppers Crossing", True),
 "Manor Lakes": ("Werribee-Hoppers Crossing", True), "Werribee": ("Werribee-Hoppers Crossing", False),
 "Hoppers Crossing": ("Werribee-Hoppers Crossing", False), "Tarneit": ("Werribee-Hoppers Crossing", True),
 "Truganina": ("Werribee-Hoppers Crossing", True), "Laverton": ("Altona", True), "Altona Meadows": ("Altona", True),
 "St Albans": ("St Albans-Deer Park", False), "Kings Park": ("St Albans-Deer Park", True),
 "Albanvale": ("St Albans-Deer Park", True), "Delahey": ("Sydenham", True), "Deer Park": ("St Albans-Deer Park", False),
 "Ardeer": ("St Albans-Deer Park", True), "Sunshine North": ("Sunshine", True), "Braybrook": ("Sunshine", True),
 "Doveton": ("Dandenong", True), "Eumemmerring": ("Dandenong", True), "Dandenong": ("Dandenong", False),
 "Hallam": ("Narre Warren-Hampton Park", True), "Noble Park": ("Noble Park", False), "Springvale": ("Springvale", False),
 "Hampton Park": ("Narre Warren-Hampton Park", False), "Narre Warren": ("Narre Warren-Hampton Park", False),
 "Cranbourne": ("Cranbourne", False), "Cranbourne West": ("Cranbourne", True), "Cranbourne East": ("Cranbourne", True),
 "Clyde": ("Cranbourne", True), "Pakenham": ("Pakenham", False), "Officer": ("Pakenham", True),
 "Frankston North": ("Frankston", True), "Frankston": ("Frankston", False), "Carrum Downs": ("Seaford-Carrum Downs", False),
 "Bayswater North": ("Bayswater", True), "Boronia": ("Boronia", False), "Croydon": ("Croydon-Lilydale", False),
 "Ringwood": ("Ringwood", False), "Kilsyth": ("Croydon-Lilydale", True), "Lilydale": ("Croydon-Lilydale", False),
}
for n in ["Melton", "Melton South", "Melton West", "Kurunjang", "Brookfield", "Harkness", "Weir Views", "Strathtulloh",
          "Thornhill Park", "Cobblebank", "Rockbank", "Aintree", "Deanside", "Fraser Rise"]:
    G[n] = ("Melton", n != "Melton")

def rent(g, q):
    e = R[g]["s"].get(q)
    return (e[0], e[1]) if e else (None, None)

# ABS area + Census population by suburb
area = {}
for f in sorted(glob.glob(f"{geodir}/sal_*.json")):
    for ft in json.load(open(f)).get("features", []):
        a = ft["attributes"]; area[a["sal_name_2021"]] = a["area_albers_sqkm"]
pop = {}
for r in csv.DictReader(open(f"{absdir}/g01_vic.csv", encoding="utf-8")):
    pop[r["REGION: Region"].split(": ", 1)[1]] = float(r["OBS_VALUE"])

def sal(n):
    for cand in (f"{n} (Vic.)", n):
        if cand in area: return cand
    hits = [k for k in area if re.sub(r"\s*\(.*\)$", "", k) == n]
    return hits[0] if len(hits) == 1 else None

def last(q):
    v = [x for x in (q or []) if x and x[0]]
    if not v: return None
    return v[-1][0] if not v[-1][1] else st.median([x[0] for x in v[-4:]])

rows = H["suburbs"]
for s in rows:
    g, approx = G[s["n"]]
    r26, c26 = rent(g, "Jun 2026"); r21, _ = rent(g, "Jun 2021")
    s["rg"] = g; s["rga"] = approx; s["rent3"] = r26; s["rentN"] = c26
    s["rentG"] = round((r26 / r21) ** (1 / 5) - 1, 4) if r21 else None
    price = last(s["h"]) or next((v for v in reversed(s["ts"]) if v), None)
    s["yld"] = round(r26 * 52 / price, 4)
    k = sal(s["n"])
    s["salName"] = k
    s["area"] = round(area[k], 2) if k else None
    s["pop21"] = int(pop.get(k, 0)) or None
    s["dens"] = round(s["pop21"] / s["area"]) if k and s["pop21"] and s["area"] else None

# growth signal: rent / price, now weak (avg r ~ +0.15 over seven start years; +0.5 in high-rate windows) -> compressed scale
v = [s["yld"] for s in rows]; m, sd = st.mean(v), st.pstdev(v)
for s in rows:
    z = (s["yld"] - m) / sd
    s["yldZ"] = round(z, 2)
    s["pot"] = round(max(20, min(80, 50 + 12.5 * z)))
H["evidence"]["growth"].update({"rentWindows": [[2015, 0.59], [2016, 0.11], [2017, -0.08], [2019, -0.07], [2020, 0.26], [2021, 0.06], [2022, 0.19]],
                                "rentAvgR": 0.15, "rentHighRateR": 0.52, "rentPP": 0.4})
H["evidence"]["rentQ"] = "Jun 2026"
json.dump(H, open(out, "w"), separators=(",", ":"))
miss = [s["n"] for s in rows if not s["area"]]
print("missing area:", miss)
for s in sorted(rows, key=lambda s: -s["yld"])[:6] + sorted(rows, key=lambda s: s["yld"])[:4]:
    print(f'{s["n"]:16} {s["rg"]:28} ${s["rent3"]}/wk n={s["rentN"]} yld {s["yld"]*100:.2f}% pot {s["pot"]} area {s["area"]} km2 dens {s["dens"]}')
