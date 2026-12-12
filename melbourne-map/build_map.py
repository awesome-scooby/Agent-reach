#!/usr/bin/env python3
"""Build melbourne-jobs-property-map.html.

1. Geocodes suburbs/employers with OpenStreetMap Nominatim (cached, 1 req/s).
2. Gets off-peak drive times from Melbourne CBD with the OSRM table API.
3. Applies corridor peak-hour factors (estimates, see METHOD below).
4. Writes one self-contained Leaflet HTML file.

Usage: python3 build_map.py
"""
import json, math, os, time, urllib.parse, urllib.request

from data import EMPLOYERS, PRECINCTS, PROJECTS, GROWTH, SUBURBS, NO_PIN_ELEC

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "geocache.json")
OUT = os.path.join(HERE, "..", "melbourne-jobs-property-map.html")
UA = "melb-map-builder/1.0 (personal reference map)"
CBD = (-37.8136, 144.9631)  # Melbourne GPO / Bourke St Mall

OVERRIDES = {  # places Nominatim gets wrong or ambiguous
    "Melbourne CBD, Victoria, Australia": (-37.8150, 144.9620),
    "Moorabool, Victoria, Australia": (-38.035, 144.305),  # Moorabool terminal stn area, not the Shire
    "Melbourne Airport, Victoria, Australia": (-37.676, 144.845),
    "Port Melbourne, Victoria, Australia": (-37.836, 144.925),
    "Fishermans Bend, Victoria, Australia": (-37.826, 144.912),
}

# ---------------------------------------------------------------- geocoding
def load_cache():
    return json.load(open(CACHE)) if os.path.exists(CACHE) else {}

def geocode(q, cache):
    if q in OVERRIDES:
        return OVERRIDES[q]
    if q in cache:
        return tuple(cache[q])
    url = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode(
        {"q": q, "format": "json", "limit": 1, "countrycodes": "au"})
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(3):
        try:
            res = json.load(urllib.request.urlopen(req, timeout=20))
            break
        except Exception as e:  # noqa
            time.sleep(2 + attempt * 2)
    else:
        raise RuntimeError(f"geocode failed: {q}")
    time.sleep(1.1)
    if not res:
        raise RuntimeError(f"no geocode result: {q}")
    ll = (float(res[0]["lat"]), float(res[0]["lon"]))
    cache[q] = ll
    return ll

def jitter(ll, k):
    """Deterministic ~400 m offsets so pins sharing a suburb don't overlap."""
    if not k:
        return ll
    ang = k * 2.4  # golden-angle-ish spiral
    d = 0.0035 * math.sqrt(k)
    return (ll[0] + d * math.sin(ang), ll[1] + d * math.cos(ang) * 1.25)

# ---------------------------------------------------------------- drive times
def osrm_minutes(points):
    """Off-peak-ish (free-flow) minutes + km from CBD to each point, batched."""
    out = []
    for i in range(0, len(points), 80):
        batch = points[i:i + 80]
        coords = ";".join(f"{lng:.5f},{lat:.5f}" for lat, lng in [CBD] + batch)
        url = (f"https://router.project-osrm.org/table/v1/driving/{coords}"
               "?sources=0&annotations=duration,distance")
        for attempt in range(4):
            try:
                r = json.load(urllib.request.urlopen(
                    urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60))
                if r.get("code") == "Ok":
                    break
            except Exception:
                pass
            time.sleep(3 * (attempt + 1))
        else:
            raise RuntimeError("OSRM failed")
        durs, dists = r["durations"][0][1:], r["distances"][0][1:]
        out += [(d / 60.0, s / 1000.0) for d, s in zip(durs, dists)]
        time.sleep(1)
    return out

# Corridor AM-peak (inbound) / PM-peak (outbound) multipliers on free-flow time.
# Based on typical Melbourne congestion (TomTom-style indices put peak delays at
# roughly +50-90% on the worst radial freeways). Long trips spend more time on
# free-flowing outer freeway, so the factor is tapered beyond 35 km.
SECTOR_FACTOR = {"W": 1.75, "N": 1.60, "NE": 1.70, "E": 1.70, "SE": 1.80, "S": 1.60}

def sector(lat, lng):
    dy, dx = lat - CBD[0], (lng - CBD[1]) * math.cos(math.radians(lat))
    b = (math.degrees(math.atan2(dx, dy)) + 360) % 360  # 0 = north
    if b >= 337.5 or b < 22.5: return "N"
    if b < 67.5: return "NE"
    if b < 112.5: return "E"
    if b < 157.5: return "SE"
    if b < 202.5: return "S"
    if b < 292.5: return "W"
    return "N"

def times(lat, lng, base_min, km):
    sec = sector(lat, lng)
    f = SECTOR_FACTOR[sec]
    if km < 8:
        f = 1.9  # inner-city streets + CBD approaches
    elif km > 35:
        f = 1 + (f - 1) * max(0.45, 35.0 / km)
    off = base_min * 1.10  # lights/stops not fully in OSRM
    return dict(off=round(off), peak=round(base_min * f), km=round(km, 1), sector=sec)

# ---------------------------------------------------------------- build
def main():
    cache = load_cache()
    counts = {}
    emp = []
    for e in EMPLOYERS:
        ll = tuple(e["ll"]) if "ll" in e else geocode(e["q"], cache)
        key = e["q"]
        k = e.get("jitter", counts.get(key, 0))
        counts[key] = counts.get(key, 0) + 1
        ll = jitter(ll, k)
        emp.append({**{k2: v for k2, v in e.items() if k2 not in ("q", "jitter")},
                    "lat": ll[0], "lng": ll[1], "suburb": key.split(",")[0]})
    subs = []
    for name, price, region, transport in SUBURBS:
        ll = geocode(f"{name}, Victoria, Australia", cache)
        subs.append(dict(name=name, price=price, region=region, transport=transport,
                         lat=ll[0], lng=ll[1]))
    json.dump(cache, open(CACHE, "w"), indent=1)

    pts = [(x["lat"], x["lng"]) for x in emp + subs + PRECINCTS + PROJECTS]
    tt = osrm_minutes(pts)
    allobjs = emp + subs + [dict(p) for p in PRECINCTS] + [dict(p) for p in PROJECTS]
    for obj, (m, km) in zip(allobjs, tt):
        obj["drive"] = times(obj["lat"], obj["lng"], m, km)
    n1, n2, n3 = len(emp), len(emp) + len(subs), len(emp) + len(subs) + len(PRECINCTS)
    data = dict(employers=allobjs[:n1], suburbs=allobjs[n1:n2], precincts=allobjs[n2:n3],
                projects=allobjs[n3:], growth=GROWTH, nopin=NO_PIN_ELEC,
                built=time.strftime("%d %b %Y"))

    tpl = open(os.path.join(HERE, "template.html")).read()
    html = tpl.replace("/*__DATA__*/null", json.dumps(data, separators=(",", ":")))
    open(OUT, "w").write(html)
    print(f"wrote {OUT}: {n1} employers, {len(subs)} suburbs, {len(PRECINCTS)} precincts, "
          f"{len(PROJECTS)} projects")

if __name__ == "__main__":
    main()
