# Living Islamabad

A miniature of **Islamabad and Rawalpindi** that runs on the real city's data. City pack for the Living Boston / Living DC engine in this repository.

```sh
# from repo root — copy .env.example if needed
# .env should include:
#   CITY=islamabad
#   AIRCRAFT_PROVIDER=adsb.lol
#   DATA_DIR=data/islamabad
#   TILE_CACHE_MB=48

npm install
CITY=islamabad npm run dev     # http://localhost:5173
```

Without a baked tile pack the map is empty; the server still starts (planes, weather, news). See [DATA_SOURCES.md](DATA_SOURCES.md) and [DATA_LICENSES.md](DATA_LICENSES.md).

## Bake (not inside Cursor)

The worldwide bake uses ~1M Overture buildings plus a 150 MB Pakistan OSM extract. Running it in a Cursor agent session has caused **out-of-memory crashes**. Run it in a **standalone PowerShell or Git Bash** window:

```powershell
# Windows (uses cached .geo/islamabad if present)
powershell -ExecutionPolicy Bypass -File tools/bake-islamabad.ps1
```

```sh
# Git Bash / Linux
CITY=islamabad npm run bake
```

Then pin a release: `sh tools/pack-city.sh` (fills [tiles.env](tiles.env)).

Pipeline (no local LiDAR / I3S): OSM Geofabrik Pakistan + Overture buildings/water + Terrarium DEM + PakBus GTFS shapes. Details: [bake/README.md](bake/README.md).

## Bounds

Twin cities plus Margalla Hills and **Islamabad International (OPIS)**: roughly 33.45–33.80 N, 72.78–73.30 E.

## Live feeds

| Layer | Status |
|-------|--------|
| Aircraft | `AIRCRAFT_PROVIDER=adsb.lol` (ODbL; required for public sites) |
| Weather / sky | Open-Meteo (no key) |
| Traffic ribbons | optional `TOMTOM_API_KEY` |
| Transit shapes | PakBus GTFS at bake |
| Live buses | **no public GTFS-RT URL** — see [GTFS_RT_REQUEST.md](GTFS_RT_REQUEST.md) |
| News | Dawn / The News / The Nation RSS |

## Credit

Built on [Living Boston](https://github.com/RealMithrandir/living-boston) and Living DC. Not affiliated with CDA, PMD, or CAA Pakistan. Not for navigation.
