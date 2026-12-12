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

3. Add the ABS layer (Census 2021 by suburb, population and building approvals by SA2).
   The ABS Data API works with plain curl; save the CSVs into one folder (`<abs>`):

```
H='Accept: application/vnd.sdmx.data+csv;labels=both'
curl -H "$H" -o <abs>/g02_sal.csv 'https://data.api.abs.gov.au/rest/data/ABS,C21_G02_SAL,1.0.0/all'
curl -H "$H" -o <abs>/erp_sa2.csv 'https://data.api.abs.gov.au/rest/data/ABS,ABS_ANNUAL_ERP_ASGS2021,1.2.0/.SA2..A?startPeriod=2016'
# approvals: only the SA2s the suburbs map to (codes joined with +), new work, all sectors, total residential + houses
curl -H "$H" -o <abs>/ba_sel.csv "https://data.api.abs.gov.au/rest/data/ABS,BA_SA2,2.0.0/1.9.1.100+110.SA2.<codes>.M?startPeriod=2021-07"
python3 -I tools/melbourne/abs_join.py tools/melbourne/hunter-data.json <abs> tools/melbourne/abs-factors.json
python3 -I tools/melbourne/add_abs.py tools/melbourne/hunter-data.json tools/melbourne/abs-factors.json tools/melbourne/hunter-data-abs.json
```

   Do not pull the whole BA_SA2 dataflow: it is 5.5 GB.

4. Add rents and suburb size. Download Homes Victoria's "Moving annual median rent by suburb and
   town" workbook (data.vic.gov.au, Rental Report; the dffh.vic.gov.au host refuses automated downloads,
   so use a browser). Suburb areas come from the ABS geography service, populations from Census G01:

```
<venv>/python -I tools/melbourne/parse_rent.py <rent.xlsx> rent.json
curl -o <geo>/sal_0.json    'https://geo.abs.gov.au/arcgis/rest/services/ASGS2021/SAL/MapServer/0/query?where=STATE_CODE_2021%3D%272%27&outFields=SAL_CODE_2021,SAL_NAME_2021,AREA_ALBERS_SQKM&returnGeometry=false&resultOffset=0&resultRecordCount=2000&f=json'
curl -o <geo>/sal_2000.json '...same query with resultOffset=2000'
curl -H "$H" -o <abs>/g01_vic.csv 'https://data.api.abs.gov.au/rest/data/ABS,C21_G01_SAL,1.0.0/3.P_1..SAL.2'
python3 -I tools/melbourne/add_rent_area.py tools/melbourne/hunter-data-abs.json rent.json <abs> <geo> tools/melbourne/hunter-data-full.json
```

5. Replace the `const DATA = {...};` object in the HTML with `hunter-data-full.json`, and update the
   market figures in `MKT` and the "fall so far" default.

`build_data.py` also holds the hand-compiled geography for each suburb — region, approximate
coordinates, freeway access, train line — and the 17 employment precincts used for the
jobs-hub score. Those are approximate and author-compiled, not survey data.

## Current inputs

- VG medians: Jan–Mar 2026 quarter (released 9 Sep 2026), house time series 2015–2025.
- Market (December 2026): Cotality Melbourne −0.9% in Nov, −8.6% y/y, 8.9% below the
  March 2022 peak, sales −31%; RBA 4.85% held 8 Dec; ABS Victorian unemployment 5.4% (Oct);
  SQM Melbourne vacancy 1.7% (Jul).

- ABS: Census 2021 G02 medians by suburb; ERP by SA2 to 2025; building approvals by SA2 to Oct 2026.
  Suburbs without their own SA2 borrow the surrounding one (`sa2a: true` in the data).

## Backtest (December 2026) — why the model looks the way it does

Scripts in `backtest/`. VG annual house medians, suburbs with 10+ sales in every year 2015–2025.
Factors were always measured before the period they were asked to predict.

| Factor | Target | 74 app suburbs | 133 metro <$900k | 632 Vic | Decision |
|---|---|---|---|---|---|
| Past volatility (v1 beta) | 2022→23 change | LOO error 3.77 vs 3.64 no-model | — | — | Dropped |
| Fall in 2017→19 dip | 2022→23 change | +0.36 | +0.16 | −0.06 | Dropped (didn't generalise) |
| Price ÷ household income | 2022→23 change | −0.44 | −0.23 | −0.08 | Kept: beta = 1 + 0.15·z, 0.75–1.3 |
| Rent ÷ price (Census rents) | 2021→25 CAGR | — | +0.54 | +0.73 | One good window… |
| Rent ÷ price (3-bed house rents, 156 metro suburbs) | 4-yr CAGR, 7 start years 2015–22 | — | — | avg +0.15 (−0.08 to +0.59) | …kept weakly: score squeezed to 20–80 |
| Ten-year momentum | 2021→25 CAGR | +0.06 | +0.12 | — | Dropped |
| Population growth 2016–21 | 2021→25 CAGR | +0.07 | — | — | Context only |
| Approvals per capita | 2021→25 CAGR | −0.09 | — | — | Context only |

Calibration: in the 133-suburb set, 1 SD higher price-to-income meant a peak-to-trough drop 32%
deeper than average (annual medians); halved to 0.15 for noise. 1 SD higher rent-to-price meant
+0.76 pp a year faster growth 2021–25. The price-level tests on the 74 app suburbs are biased
(they were chosen for being affordable *now*), which is why the wider samples decide.

Price anchor: the latest VG quarter, unless it rests on fewer than 10 sales; then the median of
the last four quarters.

Rent-yield windows (`backtest/rent_backtest.py`): start year 2015 r +0.59, 2016 +0.11, 2017 −0.08,
2019 −0.07, 2020 +0.26 (+0.52 under $900k), 2021 +0.06, 2022 +0.19. It helped in 2015–19 and
2021–25, not in the 2017–21 low-rate boom, so it carries a small weight.

Thin samples: under 10 sales last quarter costs 8 match points, and the headline pick and Start-here
shortlists only use suburbs with 10+ sales.

## Build cost tab (Dec 2026)

Constants in the HTML (`BRATE`, `BSITE`, `BEXTRA`, `LAND_M2`): volume-builder $/m² (budget 1,800,
standard 2,150, upgraded 2,600, custom 3,500), site costs by block type, a fixed extras list,
7% contingency, and the greenfield land rate. Holding cost = rent + interest on land and on half
the build over the build period, minus the interest an established buyer would pay over the same
months. Refresh these from builder guides and the UDIA / Oliver Hume land reports each year.
The `pledge` switch models the Coalition's promised first-home duty exemption to $1M (not law).
