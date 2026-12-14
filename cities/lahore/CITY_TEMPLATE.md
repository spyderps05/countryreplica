# Living Lahore (template)

Clone the Islamabad pack pattern:

```sh
npm run new-city -- lahore "Lahore" 31.5204 74.3587 22
```

Then copy and adapt from `cities/islamabad/`:

1. Widen `bounds` for metro Lahore + Allama Iqbal (OPLA).  
2. `bake.json` → same Pakistan OSM + PakBus GTFS (Orange Line / Metrobus shapes).  
3. Landmarks: Badshahi Mosque, Lahore Fort, Minar-e-Pakistan, Data Darbar, Emporium, Gaddafi Stadium.  
4. `AIRCRAFT_PROVIDER=adsb.lol`, Open-Meteo, optional TomTom.  
5. Live Orange Line / Metrobus: check PakBus and PMA for public GTFS-RT before wiring `transit[]`.

Do **not** fork the whole engine; add `cities/lahore/` in this monorepo and deploy with `CITY=lahore`.
