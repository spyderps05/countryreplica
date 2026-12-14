# Data licenses (Living Islamabad)

## Baked map

| Source | Licence | Credit |
|--------|---------|--------|
| OpenStreetMap (Geofabrik Pakistan extract) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/) | © OpenStreetMap contributors |
| Overture Maps buildings and water | ODbL / CDLA Permissive (per theme) | [Overture Maps Foundation](https://overturemaps.org/) |
| Mapzen Terrarium elevation (AWS Open Data) | Open; attribution | Mapzen / AWS Open Data |
| PakBus static GTFS | Non-commercial without prior permission ([pakbus.app/data](https://pakbus.app/data)) | PakBus; underlying operators CDA, PITB and others |
| Landmark positions in `venues.json` / `city.json` models | ODbL (OSM centres) | © OpenStreetMap contributors |

There is no open citywide 3D building survey or airborne LiDAR for Islamabad. Building heights come from Overture (and OSM tags) with style estimates where missing. **Google Open Buildings 2.5D** (CC BY 4.0 / ODbL) and **Copernicus DEM GLO-30** are documented as optional future enrichers; the engine bake uses Terrarium today.

## Live feeds

| Source | Licence / terms | Notes |
|--------|-----------------|-------|
| adsb.lol | ODbL 1.0 | Prefer `AIRCRAFT_PROVIDER=adsb.lol` for any public site |
| adsb.fi | Personal, non-commercial | Default engine provider; do not use for public production without permission |
| Open-Meteo | CC BY 4.0 | Weather and sky |
| TomTom Traffic | TomTom developer terms | Needs `TOMTOM_API_KEY` |
| Dawn / The News / The Nation RSS | Publisher copyright | Headline and link only |
| CelesTrak, USGS earthquakes, iNaturalist, etc. | Per engine registry | Shared worldwide adapters |

## Engine credit

MIT — Living Boston contributors, Living DC (Ankit Badatala / countryreplica). This city pack is part of Living Pakistan.
