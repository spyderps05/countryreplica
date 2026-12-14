#!/bin/sh
# Islamabad: worldwide OSM + Overture + Terrarium bake (no local LiDAR / I3S).
# See cities/islamabad/bake/README.md.
set -e
: "${ROOT:?run via npm run bake}"
exec sh "$ROOT/tools/bake/world.sh"
