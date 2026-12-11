import sys, json, xlrd, openpyxl
D = sys.argv[1]; OUT = sys.argv[2]

def num(v):
    try:
        s = str(v).replace(",", "").strip()
        if s in ("", "NA", "*", "-"): return None
        return float(s)
    except Exception:
        return None

def parse_quarterly(path):
    sh = xlrd.open_workbook(path).sheet_by_index(0)
    hdr = [sh.row_values(r) for r in range(3)]
    out = {}
    for r in range(7, sh.nrows):
        row = sh.row_values(r)
        name = str(row[0]).strip()
        if not name or name.startswith("^") or "means" in name: continue
        q = []
        for c in (1, 3, 5, 7, 9):
            q.append({"v": num(row[c]), "small": str(row[c+1]).strip() == "^",
                      "carried": str(row[c+1]).strip() == "*"})
        out[name] = {"q": q, "sales": num(row[11]), "yoy": num(row[13]), "qoq": num(row[14])}
    return out, hdr

def parse_ts(path):
    ws = openpyxl.load_workbook(path, read_only=True, data_only=True).worksheets[0]
    rows = list(ws.iter_rows(values_only=True))
    hdr = rows[1]
    years = [(i, int(v)) for i, v in enumerate(hdr) if isinstance(v, (int, float))]
    out = {}
    for row in rows[5:]:
        if not row or not row[0]: continue
        name = str(row[0]).strip()
        if "means" in name: continue
        series = {}
        for i, y in years:
            v = num(row[i]) if i < len(row) else None
            flag = str(row[i+1]).strip() if i+1 < len(row) and row[i+1] is not None else ""
            series[y] = {"v": v, "small": flag == "^"}
        out[name] = series
    return out, [y for _, y in years]

house, hh = parse_quarterly(f"{D}/house-q1.xls")
unit,  uh = parse_quarterly(f"{D}/unit-q1.xls")
land,  lh = parse_quarterly(f"{D}/land-q1.xls")
ts, years = parse_ts(f"{D}/house-ts.xlsx")
print("house header:", hh[0][:12]); print("unit header: ", uh[0][:12]); print("land header: ", lh[0][:12])
print(f"suburbs — house {len(house)}, unit {len(unit)}, land {len(land)}, timeseries {len(ts)} (years {years[0]}–{years[-1]})")
for key in ("MELBOURNE", "METROPOLITAN", "VICTORIA", "COUNTRY VICTORIA"):
    for nm in house:
        if key in nm and len(nm) < 40: print("  aggregate row:", nm, house[nm]["q"][-1]["v"])
json.dump({"house": house, "unit": unit, "land": land, "ts": ts, "years": years}, open(OUT, "w"))
print("written", OUT)
