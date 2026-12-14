# Living Karachi (template)

```sh
npm run new-city -- karachi "Karachi" 24.8607 67.0011 28
```

Adapt from `cities/islamabad/`:

1. Bounds: urban Karachi + Jinnah International (OPKC) + harbour for AIS.  
2. Enable **sea** / boats (`openwaters` or AISHub) — unlike Islamabad.  
3. `bake.json`: Pakistan OSM + PakBus GTFS (Green Line / Orange Line / Breeze).  
4. Landmarks: Quaid’s Mazar, Frere Hall, Empress Market, Port Trust, Clifton, Sea View.  
5. PakBus notes live locations for Karachi Green/Orange Line on their site — pursue public GTFS-RT URLs the same way as CDA.

Deploy with `CITY=karachi`. Prefer `AIRCRAFT_PROVIDER=adsb.lol` for public sites.
