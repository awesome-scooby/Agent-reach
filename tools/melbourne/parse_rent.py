"""Parse Homes Victoria's "Moving annual median rent by suburb and town" workbook into JSON.
Usage: <venv-with-openpyxl>/python -I parse_rent.py <workbook.xlsx> <rent.json>
Output: {sheet: {rent area: {"region": ..., "s": {"Jun 2026": [median, count], ...}}}}
"""
import sys, json, openpyxl
wb = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=True)
out = {}
for ws in wb.worksheets:
    rows = list(ws.iter_rows(values_only=True))
    hdr, kind = rows[1], rows[2]
    cols = {}
    for j in range(2, len(hdr)):
        if hdr[j] and kind[j]:
            cols.setdefault(hdr[j], {})[kind[j]] = j
    region, data = None, {}
    for r in rows[3:]:
        if r[0]: region = r[0]
        if not r[1]: continue
        ser = {}
        for q, c in cols.items():
            m = r[c["Median"]] if "Median" in c else None
            n = r[c["Count"]] if "Count" in c else None
            if isinstance(m, (int, float)):
                ser[q] = [m, n if isinstance(n, (int, float)) else None]
        data[r[1]] = {"region": region, "s": ser}
    out[ws.title] = data
json.dump(out, open(sys.argv[2], "w"))
