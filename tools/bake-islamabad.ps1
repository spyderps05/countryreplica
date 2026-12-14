# Finish / run the Islamabad worldwide bake on Windows (cached OSM, Overture, DTM, GTFS).
# Run in an external PowerShell window — not inside Cursor (high RAM).
$ErrorActionPreference = 'Stop'
$Root = Split-Path $PSScriptRoot -Parent
Set-Location $Root
$env:CITY = 'islamabad'
$env:ROOT = $Root
$env:G = Join-Path $Root '.geo\islamabad'
$env:OUT = Join-Path $Root 'web\public\city'
$env:OVERTURE_RELEASE = '2026-11-18.0'
$env:PYTHONPATH = Join-Path $Root 'tools\bake'
$Py = Join-Path $Root '.geo\venv-world\Scripts\python.exe'
$B = Join-Path $Root 'tools\bake'

New-Item -ItemType Directory -Force -Path $env:OUT | Out-Null
# Third arg `core` bakes ~14 km around the centre (Faisal Mosque, Monument, Blue Area).
# Omit it for the full twin-city + OPIS pack (much more RAM and time).
$Scope = if ($args.Count -and $args[0] -eq 'full') { @() } else { @('core') }
Write-Host "CITY=$($env:CITY) G=$($env:G) OUT=$($env:OUT) scope=$($Scope -join '')"
& $Py (Join-Path $B 'bake.py') $env:G $env:OUT @Scope
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $Py (Join-Path $B 'shore.py') $env:G $env:OUT
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $Py (Join-Path $B 'shapes.py') $env:G $env:OUT
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $Py (Join-Path $B 'codec.py') $env:OUT
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host "islamabad baked into $($env:OUT)"
