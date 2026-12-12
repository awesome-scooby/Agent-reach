# Greater Melbourne + Geelong jobs, industry & housing map

Output: `../melbourne-jobs-property-map.html`. Open it in any browser; it needs internet access for the map tiles.

To rebuild after editing `data.py`: `python3 build_map.py`. This geocodes through Nominatim (results cached in `geocache.json`), gets drive times from OSRM, and fills in `template.html`.

Caveats:
- Peak drive times are corridor-factor estimates, not live traffic.
- Median prices are rough 2026 guides.
- Most employer pins are placed at suburb level.
- Project statuses are as of 12 Dec 2026, after the Coalition took office.
