#!/bin/sh
set -e
cd "$(dirname "$0")/.."
export PATH="/c/Users/Terra PC/.local/bin:$HOME/.local/bin:$PATH"
export CITY=islamabad
echo "CITY=$CITY ROOT=$(pwd)"
which uv
which curl
which npm
npm run bake
