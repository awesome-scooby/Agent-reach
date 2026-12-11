# Melbourne suburb hunter — data pipeline

`melbourne-suburb-hunter.html` embeds `hunter-data.json`, built from the Valuer-General
Victoria **Victorian Property Sales Report** (CC BY 4.0, via data.vic.gov.au).

## Rebuild when a new quarter is released

1. Download from data.vic.gov.au (search "Victorian Property Sales Report") in a browser —
   land.vic.gov.au sits behind a Cloudflare browser check, so automated downloads fail:
   - Median house by suburb (latest quarter) → `house-q1.xls`
   - Median unit by suburb (latest quarter) → `unit-q1.xls`
   - Median vacant land by suburb (latest quarter) → `land-q1.xls`
   - Houses by suburb, 10-year time series → `house-ts.xlsx`
2. Put the four files in one folder, then (needs `xlrd` and `openpyxl`):

```
python3 -I tools/melbourne/parse_vg.py <folder> vg.json
python3 -I tools/melbourne/build_data.py vg.json tools/melbourne/hunter-data.json
```

3. Replace the `const DATA = {...};` object in the HTML with the new JSON, and update the
   market figures in `MKT` and the "fall so far" default.

`build_data.py` also holds the hand-compiled geography for each suburb — region, approximate
coordinates, freeway access, train line — and the 17 employment precincts used for the
jobs-hub score. Those are approximate and author-compiled, not survey data.

## Current inputs

- VG medians: Jan–Mar 2026 quarter (released 9 Sep 2026), house time series 2015–2025.
- Market (December 2026): Cotality Melbourne −0.9% in Nov, −8.6% y/y, 8.9% below the
  March 2022 peak, sales −31%; RBA 4.85% held 8 Dec; ABS Victorian unemployment 5.4% (Oct);
  SQM Melbourne vacancy 1.7% (Jul).
