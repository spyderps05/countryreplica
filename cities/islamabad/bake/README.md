# Islamabad bake (no local LiDAR / I3S)

Islamabad uses the **worldwide recipe** (`tools/bake/world.sh`), not a DC-style I3S + USGS LiDAR script.

| Layer | Source used | Notes |
|-------|-------------|--------|
| Streets, land, rail, trees | Geofabrik Pakistan OSM | ODbL |
| Building footprints / heights | Overture Maps | Extruded; not survey meshes |
| Terrain | Mapzen Terrarium (AWS) | Global ~30 m class; covers Margalla |
| Transit shapes | PakBus GTFS | Non-commercial terms |

## Not used (documented alternatives)

- **USGS 3DEP LiDAR** — none for Pakistan  
- **DC Buildings 3D I3S / CyberCity3D** — US-only  
- **Spyder survey meshes** — drop a `buildings.pkl` under `.geo/islamabad/i3s/` (same contract as DC) when drone/LiDAR capture is ready; the world bake picks it up automatically  

- **Copernicus DEM GLO-30** — open alternative DEM; Terrarium already fills `ras/dtm10f.npy`. A custom GLO-30 clip can replace Terrarium later via `fill_dtm.py` / a city `bake.sh`  
- **Google Open Buildings 2.5D** — CC BY / ODbL height rasters for South Asia; optional future enricher for footprints missing Overture heights (see Spatial Thoughts / Earth Engine docs)

## Run (outside Cursor)

Do **not** bake from a Cursor agent: ~1M buildings plus a 150 MB OSM extract OOMs the IDE. Use a standalone terminal.

Windows (resumes from `.geo/islamabad` cache):

```powershell
powershell -ExecutionPolicy Bypass -File tools/bake-islamabad.ps1
```

Unix:

```sh
CITY=islamabad OVERTURE_RELEASE=2026-11-18.0 npm run bake
```

Then `sh tools/pack-city.sh` to pin `cities/islamabad/tiles.env`.

