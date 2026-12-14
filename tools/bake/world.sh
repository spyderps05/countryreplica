#!/bin/sh
# The worldwide recipe: any place from OpenStreetMap, Overture Maps and open elevation tiles.
# Run through `npm run bake` (tools/bake.sh), which sets CITY, ROOT, G (downloads) and OUT (tiles).
# Needs: uv (or python3.12 + pip), curl, 1 to 2 GB of disk, about 4 GB of memory, 5 to 15 minutes.
# cities/<CITY>/bake.json must name an OpenStreetMap extract that covers the place:
#   { "osm": "https://download.geofabrik.de/north-america/us/washington-latest.osm.pbf", "gtfs": ["https://.../gtfs.zip"] }
set -e
: "${ROOT:?run this with: npm run bake}"; cd "$ROOT"; B=tools/bake; C=cities/$CITY
mkdir -p "$G/osm" "$G/overture" "$G/ras" "$G/misc" "$OUT" "$ROOT/data"
V=$ROOT/.geo/venv-world
# Unix venv: bin/python. Windows (uv): Scripts/python.exe.
py_of() {
  if [ -x "$1/bin/python" ]; then echo "$1/bin/python"
  elif [ -f "$1/Scripts/python.exe" ]; then echo "$1/Scripts/python.exe"
  else return 1
  fi
}
if ! PY=$(py_of "$V"); then
  uv venv -q --python 3.12 "$V"
  PY=$(py_of "$V") || { echo "uv venv created but no python under $V"; exit 1; }
  uv pip install -q --python "$PY" -r $B/requirements.txt
fi
"$PY" -c "import numpy" 2>/dev/null || uv pip install -q --python "$PY" -r $B/requirements.txt
[ -f "$C/bake.json" ] || { echo "$C/bake.json is missing: it names the OpenStreetMap extract to build from (see docs/NEW_CITY.md)"; exit 1; }
cfg() { "$PY" -c "import json,sys; v=json.load(open('$C/bake.json')).get(sys.argv[1]); print('\n'.join(v) if isinstance(v,list) else (v or ''))" "$1"; }
# Prefer curl.exe on Windows/Git Bash (MSYS curl can reject some https URLs).
if command -v curl.exe >/dev/null 2>&1; then CURL=curl.exe; else CURL=curl; fi
get() { [ -s "$2" ] || { echo "downloading $1"; "$CURL" -fSL --retry 3 -o "$2.part" "$1" && mv "$2.part" "$2"; }; }
OSM=$(cfg osm); [ -n "$OSM" ] || { echo "$C/bake.json needs an osm URL for a .osm.pbf extract (download.geofabrik.de)"; exit 1; }
get "$OSM" "$G/osm/region.osm.pbf"
i=0; cfg gtfs | while read -r u; do [ -n "$u" ] || continue; get "$u" "$G/misc/gtfs_$i.zip" || echo "could not fetch $u; its lines will be missing"; i=$((i + 1)); done
[ -s "$G/overture/water.parquet" ] || "$PY" $B/fetch_overture.py "$G/overture"
[ -s "$G/osm/layers.pkl" ] || "$PY" $B/osm_extract.py "$G/osm/region.osm.pbf" "$G/osm/layers.pkl"
[ -s "$G/ras/dtm10f.npy" ] || "$PY" $B/fill_dtm.py "$G/ras"
"$PY" $B/bake.py "$G" "$OUT"
"$PY" $B/shore.py "$G" "$OUT"
"$PY" $B/shapes.py "$G" "$OUT"
"$PY" $B/codec.py "$OUT"
echo "$CITY baked into $OUT"
