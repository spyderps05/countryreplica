# Data sources (Living Islamabad)

Every source planned for the Islamabad–Rawalpindi map. Related registry files live under `cities/islamabad/registry/`. Engine-wide feeds are in `registry/engine.json`. Prefer `npm run registry` once the server is running to refresh live measurements; this file is the hand-maintained Pakistan ledger.

## Summary

| | Count |
|---|---|
| Baked into the tile pack | 4 (OSM, Overture, Terrarium, PakBus GTFS) |
| Live worldwide (engine) | Aircraft, weather, AQI, sky, traffic (keyed), wildlife, quakes, … |
| City news RSS | 4 (Dawn, The News, The Nation, Express Tribune) |
| METARs | OPIS via aviationweather.gov (`asos`) |
| Live transit GTFS-RT | 0 public URLs yet (CDA/Kentkart sought) |
| Intentionally omitted | US civic/NOAA/FAA-only feeds via `text.omitSources` |

## Baked into the map

| Source | Provider | What it provides | Licence | Notes |
|---|---|---|---|---|
| **OpenStreetMap Pakistan** | Geofabrik | Roads, parks, rail, land use, trees, names | ODbL | `bake.json` → asia/pakistan-latest.osm.pbf |
| **Overture buildings + water** | Overture Maps | Footprints, heights, Rawal Lake / nullahs | ODbL / CDLA | World bake `fetch_overture.py` |
| **Terrarium DEM** | Mapzen / AWS | Ground height (~30 m class), Margalla relief | Open | Stands in for missing Pakistan LiDAR; Copernicus GLO-30 is an alternate |
| **PakBus GTFS** | PakBus | Bus / Metrobus route shapes in bounds | Non-commercial | Filter at bake; commercial use needs PakBus OK |
| **Landmark styles** | Ours + OSM | Named civic buildings get materials/heights | ODbL positions | `bake.json` landmarks |

**Future bake enrichers (not wired yet):** Google Open Buildings 2.5D heights (CC BY / ODbL, South Asia coverage); Copernicus DEM GLO-30 clip instead of Terrarium.

## Live feeds that work without Pakistan-specific code

| Source | Status | Notes |
|---|---|---|
| Aircraft (adsb.lol) | On with `AIRCRAFT_PROVIDER=adsb.lol` | OPIS corridor coverage |
| Open-Meteo weather | On | Sky, rain, wet roads |
| Open-Meteo air quality | On | CAMS model AQI / PM2.5 (Asia/Karachi) |
| METARs near OPIS | On | `asos` via aviationweather.gov |
| TomTom traffic | Needs `TOMTOM_API_KEY` | Worldwide tiles |
| Satellites / astronomy | On | |
| iNaturalist | On | |
| Earthquakes | On | |
| EV / US NOAA / NWS / FAA civic | Omitted | See `omitSources` |

## Transit

| Source | Status | Notes |
|---|---|---|
| PakBus static GTFS | Baked shapes | No vehicles in zip |
| CDA feeder GTFS-RT | **Unavailable** | Live on Google Maps via Kentkart; request public VehiclePositions URL |
| Metrobus Red Line RT | **Unavailable** | OSM/PakBus shapes only |

When a public `https://…/VehiclePositions.pb` URL exists, add it to `city.json` `transit` (and a matching registry record) with no new adapter code.

## City-specific live

| Source | Status | Notes |
|---|---|---|
| Dawn, The News, The Nation RSS | Integrated | Headline + link; crime/tragedy filtered |

## Comparison vs Living DC

Full side-by-side (baked layers, live feeds, scorecard, next data): **[DATA_COMPARISON.md](./DATA_COMPARISON.md)**.

## Brand

Living Pakistan is a [Spyder Solutions](https://spydersolutions.pk) initiative. Islamabad is city one.
