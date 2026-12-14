# REVIEW.md — `geminivid_DT ISl`

## 1. Creative Calls & Alternate Storylines
- **Built:** Storyline A (*"The Living Twin: One City, Every Layer"*) — an alternating Spyder Solutions Light/Dark editorial showcase (`#FBF7F1` paper ↔ `#0F0D0B` night, `#EA8A3C` ember & `#C4613A` terra accents, `Archivo` + `JetBrains Mono`) pairing real WebGL 2 Living Islamabad footage with isolated real UI drawers, live 1 Hz telemetry proof, a 4-way shader/wireframe wipe, a full-bleed Day-to-Night ephemeris payoff, and the Spyder Solutions end-card lockup.
- **Not built:**
  - *Storyline B ("24 Hours Over Islamabad")*: single-world dark telemetry clock from dawn mist to midnight.
  - *Storyline C ("Open Data to Survey Twin")*: kinetic paper-and-ink typographic thesis with inset 3D windows.

## 2. Verification: Measured vs. Visually Checked
- **Measured (`hyperframes check --json`, report `42b58b0b-fc67-4598-9fdd-155507b4ff80.json`):**
  - `ok: true`, `0` errors across `599` craft samples, layout audit, and contrast audit.
  - Audio levels normalized via FFmpeg `loudnorm=I=-16:TP=-1.5:LRA=11` on `bgm-main.mp3` (90.0s, 48 kHz stereo) with non-overlapping SFX on `data-track-index="2"`. **Note:** Audio was measured by signal/loudness tooling, not heard.
- **Visually checked (`hyperframes snapshot --review`):**
  - Inspected `review-beats-1.jpg`, `review-beats-2.jpg`, `review-phone-1.jpg`, `review-phone-2.jpg`, `review-seam-02.jpg`, and `review-seam-06.jpg`.
  - Caught and fixed two issues during review: (1) `s03` whip transition had a gap at `t=22s` (`5.5s` local) — fixed to simultaneous lockstep slide at `5.25s`; (2) `s05` Beat 2 items appeared too late after Beat 1 exited — staggered `.s05-item` and moved Beat 2 entry to `5.55s` so `t=44.25s` is populated. Also converted 7 UI screenshots from 3.9 MB PNGs to ~1 MB JPEGs so all 58 review snapshots and renders stay well within memory limits.

## 3. Weakest Shot & Future Improvement
- **Weakest shot:** `s03-landmarks` Part A (`Faisal Mosque & Margalla Valley`) — because the current worldwide bake uses Terrarium ~30 m DEM + extruded Overture footprints without Spyder's survey photogrammetry mesh, the foothills view emphasizes the green Margalla terrain over the mosque's tent roof. With Spyder I3S/photogrammetry meshes dropped into `.geo/islamabad/i3s/`, re-capturing `clip_faisal_mosque.mp4` would make that shot a standout architectural hero.

## 4. Kept Warnings
- `timeline_track_too_dense` on `compositions/s06-weather-wireframe.html` (4 timed `<video>` clips): kept intentionally because all 4 weather/wireframe clips share a single synchronized vertical `#EA8A3C` scanbar wipe timeline and splitting them across 4 sub-compositions would break the continuous cross-layer `clip-path` wipe.
