# Living Pakistan

An initiative of [Spyder Solutions](https://spydersolutions.pk) — GeoAI, drone & LiDAR survey and digital twins across Pakistan.

City packs in this repo (one engine, many folders — not a git fork per city):

| City | Folder | Status |
|------|--------|--------|
| Islamabad + Rawalpindi | [cities/islamabad](cities/islamabad/) | **First city** — baked tiles, live planes/weather/AQI/METARs/news · [data vs Living DC](cities/islamabad/DATA_COMPARISON.md) |
| Lahore | [cities/lahore/CITY_TEMPLATE.md](cities/lahore/CITY_TEMPLATE.md) | Template for next pack |
| Karachi | [cities/karachi/CITY_TEMPLATE.md](cities/karachi/CITY_TEMPLATE.md) | Template (enable AIS/sea) |

```sh
CITY=islamabad AIRCRAFT_PROVIDER=adsb.lol npm run dev
```

Deploy a city with `CITY=<id>` (Fly or similar). PakBus GTFS is **non-commercial** without permission. Use **adsb.lol**, not adsb.fi, for public sites.

**Bake:** never run `npm run bake` inside a Cursor agent session on the twin-city bounds — it OOMs. Use an external terminal (`tools/bake-islamabad.ps1` on Windows).

**Branding:** city mark and favicon come from `cities/islamabad/static/` (Spyder monogram). Masthead reads *Living Pakistan · an initiative of Spyder Solutions*.

**Survey meshes:** the engine can bake I3S/mesh packs when Spyder field capture is published under `.geo/islamabad/i3s/`. Until then landmarks are extruded Overture footprints with named click targets.
