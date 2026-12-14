# Living Islamabad vs Living DC — data comparison

Side-by-side of what powers **Living DC** (countryreplica / Living Boston engine) and **Living Islamabad** (Living Pakistan, city one — [Spyder Solutions](https://spydersolutions.pk)).

| Legend | Meaning |
|--------|---------|
| **On** | Wired and usable without a city-only key |
| **Keyed** | Works when an API key / env var is set |
| **Partial** | Present but thinner than DC (shapes only, model heights, etc.) |
| **Gap** | Not available for Islamabad yet (or US-only and omitted) |
| **N/A** | Does not apply (e.g. AIS on a landlocked city) |

Ledger detail: [DATA_SOURCES.md](./DATA_SOURCES.md) · licences: [DATA_LICENSES.md](./DATA_LICENSES.md) · registries under `registry/`.

---

## Snapshot

| | Living DC | Living Islamabad |
|---|---|---|
| Product | Living DC | Living Pakistan — first city |
| Brand | Ankit Badatala / Living World | Spyder Solutions initiative |
| Twin-city frame | District + near VA/MD | Islamabad + Rawalpindi + OPIS |
| Baked basemap | OSM + Overture + **I3S survey** + **LiDAR** | OSM + Overture + Terrarium DEM |
| Live source posture | Dense US civic + transit keys | Worldwide engine + Pakistan news/METARs |
| Survey 3D meshes | CyberCity3D / DC I3S / OSM landmarks | Extruded footprints + named landmark cards; I3S path ready for Spyder capture |

---

## City form (baked)

| Layer | Living DC | Living Islamabad | Notes |
|-------|-----------|------------------|-------|
| Roads, parks, land use, names | **On** — Geofabrik DC/VA/MD | **On** — Geofabrik Pakistan | Same OSM pipeline |
| Building footprints | **On** — I3S in District + Overture outside | **On** — Overture (extruded) | Heights incomplete in Overture |
| Surveyed building meshes | **On** — DC Buildings 3D I3S | **Gap** | Drop Spyder pack at `.geo/islamabad/i3s/` |
| Landmark meshes | **On** — OSM + CyberCity3D | **Partial** — named click targets / bake styles | Photogrammetry can replace later |
| Terrain / DEM | **On** — USGS 3DEP LiDAR + Terrarium fill | **Partial** — Terrarium (~30 m class) | Copernicus GLO-30 optional enricher |
| Tree canopy (LiDAR HAG) | **On** | **Gap** | Needs Pakistan LiDAR / Spyder survey |
| Water | **On** — Overture + tidal Potomac logic | **On** — Overture + Rawal / nullahs | Fresh-water list in `bake.json` |
| Transit route shapes | **On** — WMATA / ART / Connector GTFS | **Partial** — PakBus GTFS (12 bus routes baked) | PakBus: non-commercial terms |
| Venues | **On** — curated JSON | **On** — curated JSON | Islamabad + Rawalpindi list |

---

## Live environment & sky

| Feed | Living DC | Living Islamabad | Notes |
|------|-----------|------------------|-------|
| Weather (Open-Meteo) | **On** | **On** | City `tz` / centre |
| Air quality | **On** — AirNow + CAMS | **On** — CAMS model (Open-Meteo) | No Pakistan AirNow stations |
| Airport METARs | **On** — KDCA box | **On** — OPIS / bbox (`asos`) | aviationweather.gov |
| Climate normals | **On** — US areas | **Gap** / omitted | Needs `areas.climate` if added |
| NWS / IPAWS alerts | **On** | **Gap** — omitted | US-only |
| CoCoRaHS rain gauges | **On** | **Gap** — omitted | US-only |
| FAA ATIS / TFR / NAS | **On** / keyed | **Gap** — omitted | US-only |
| Astronomy / satellites | **On** | **On** | Engine-wide |
| Earthquakes | **On** | **On** | USGS worldwide |
| Lightning / WSPR / etc. | **On** (where covered) | **Partial** | Same adapters; density varies |

---

## Aircraft & roads

| Feed | Living DC | Living Islamabad | Notes |
|------|-----------|------------------|-------|
| ADS-B aircraft | **On** — adsb.fi / lol | **On** — **adsb.lol** required for public | OPIS corridor |
| TSA waits | **On** | **Gap** — omitted | US airports |
| Traffic flow | **Keyed** — TomTom / HERE | **Keyed** — TomTom (`TOMTOM_API_KEY`) | Same worldwide tiles |
| Ambient street traffic | **On** (simulated) | **On** (simulated) | Until live flow key |
| EV chargers | **On** — AFDC / OCM | **Gap** — omitted | US-centric AFDC |

---

## Transit (moving vehicles)

| Feed | Living DC | Living Islamabad | Notes |
|------|-----------|------------------|-------|
| Rail GTFS-RT / positions | **Keyed** — WMATA | **Gap** | No public Metrobus RT URL |
| Bus GTFS-RT | **Keyed** — WMATA + others | **Gap** | Kentkart / CDA on Google Maps only |
| Static GTFS shapes | **On** | **Partial** — PakBus | No vehicles in PakBus zip |
| Amtrak | **On** | **Gap** — omitted | N/A |
| Bikeshare GBFS | **On** — Capital Bikeshare | **Gap** / N/A | No public Islamabad GBFS found |

See [GTFS_RT_REQUEST.md](./GTFS_RT_REQUEST.md) for the public VehiclePositions ask.

---

## Water, civic, culture

| Feed | Living DC | Living Islamabad | Notes |
|------|-----------|------------------|-------|
| AIS ships | **On** — Potomac | **N/A** | Landlocked |
| USGS / NWPS gauges | **On** | **Gap** — omitted | US gauges |
| 311 / SeeClickFix civic | **On** | **Gap** | No open CDA equivalent wired |
| NPS / ticketing events | **On** | **Gap** — omitted | US |
| City / national news | **On** (DC sources) | **On** — Dawn, The News, The Nation, Express Tribune | Headline + link only |
| iNaturalist | **On** | **On** | Worldwide |
| Museums / venues layer | **On** | **On** | From `venues.json` |

---

## Scorecard (honest)

| Capability | DC | Islamabad | Path to parity |
|------------|----|-----------|----------------|
| Walkable 3D city | Strong (survey + LiDAR) | Good (extrude + DEM) | Spyder I3S / LiDAR bake |
| Live planes | Strong | Strong | Already on |
| Live weather / AQI | Strong | Strong (model AQI) | Optional PMD if API appears |
| Live buses / Metro | Strong (keyed) | Shapes only | Public GTFS-RT |
| Live road congestion | Keyed | Keyed | `TOMTOM_API_KEY` |
| Civic / alerts stack | Strong | Intentionally thin | Pakistan open data as it lands |
| Landmark “wow” meshes | Strong | Cards + styles | Spyder photogrammetry for Faisal Mosque, Monument, etc. |

---

## What Islamabad already matches

- Same Living engine, city-pack layout, tour, layers, About credits  
- OSM + Overture worldwide bake path  
- Live aircraft, Open-Meteo weather & AQI, METARs, quakes, sky, wildlife  
- Curated places, showcase tour, PakBus shapes  
- Product branding: Living Pakistan / Spyder Solutions  

## Highest-value next data

1. **Spyder survey meshes + DEM** → `.geo/islamabad/i3s/` (+ optional LiDAR HAG)  
2. **Public GTFS-RT** (CDA / Metrobus / Kentkart)  
3. **`TOMTOM_API_KEY`** for live congestion colour  
4. **Google Open Buildings 2.5D** or Copernicus GLO-30 as bake enrichers  
5. Lahore / Karachi packs (Karachi unlocks AIS)

---

*Living Pakistan — an initiative of [Spyder Solutions](https://spydersolutions.pk). Comparison dated 2026-12-14; refresh when registries or bakes change.*
