# Request: public GTFS-realtime for Islamabad

## Why

Living Islamabad can draw **live buses** the same way Living DC draws Metrobus: the engine already speaks GTFS-realtime VehiclePositions. Islamabad’s CDA feeder network already publishes live positions into Google Maps (Kentkart / CMTW, reported Dec 2025). What is missing is a **documented public HTTPS endpoint** third-party maps can poll.

PakBus ([pakbus.app/data](https://pakbus.app/data)) provides static GTFS only and states it has no live vehicle download.

## Ask (CDA / CMTW / Kentkart)

Please publish (or share under developer terms):

1. **VehiclePositions** protobuf URL (GTFS-RT), optionally TripUpdates and ServiceAlerts  
2. Matching **static GTFS** zip (or confirm PakBus/CDA static remains authoritative)  
3. Licence: attribution text, rate limits, non-commercial vs commercial use  

Once available, add to `cities/islamabad/city.json`:

```json
"transit": [
  {
    "id": "cda",
    "name": "CDA Feeder",
    "vehicles": "https://EXAMPLE/gtfs-rt/vehiclepositions.pb",
    "gtfs": "https://pakbus.app/gtfs/pakbus.zip",
    "url": "https://www.cda.gov.pk/cdaTransitMap"
  }
]
```

No new adapter code is required. Register the feed in `registry/transit.json` and flip status from `unavailable` to `integrated`.

## Contacts / references

- CDA transit map: https://www.cda.gov.pk/cdaTransitMap  
- PakBus about / data: https://pakbus.app/about · https://pakbus.app/data  
- Mobility Database PakBus feed: mdb-3638  
