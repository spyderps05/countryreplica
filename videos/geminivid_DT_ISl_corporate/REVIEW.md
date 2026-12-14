# REVIEW.md — `geminivid_DT ISl_Corporate`

## 1. Creative Calls & Alternate Storylines
- **Built:** Storyline A (*"Command The Living City — Proprietary Urban Intelligence"*) — a 90-second corporate LinkedIn launch film positioning Living Islamabad as Spyder Solutions' proprietary Real-Time 3D Digital Twin Platform, with zero third-party data source names/attributions, zero Faisal Mosque, and zero GitHub links.
- **Not built:**
  - *Storyline B ("Executive Briefing: From Terrain to Strategy")*: dark-only KPI briefing deck aesthetic.
  - *Storyline C ("One Engine Across Four Horizons")*: editorial paper-and-ink typographic thesis.

## 2. Verification: Measured vs. Visually Checked
- **Attribution & Exclusion Audit:** Automated `Select-String` across `index.html` and `compositions/*.html` returned `0` matches for all third-party source names, Faisal Mosque, and GitHub.
- **Measured (`hyperframes check --json`, report `8c7f724a-80fa-4dca-9941-f03224175985.json`):** `OK: true`, `0` errors across `599` craft samples, layout audit, and contrast audit. Audio track (`bgm-corporate.mp3`) normalized to `-16 LUFS` (`90.0 s`, 48 kHz stereo) with non-overlapping SFX. *(Audio was measured by signal tooling, not heard.)*
- **Visually checked (`hyperframes snapshot --review`):** Inspected `review-beats-1.jpg`, `review-beats-2.jpg`, `review-phone-1.jpg`, `review-phone-2.jpg`, and `review-seam-02.jpg`. All 18 beats, cut seams, and 360 px phone frames are crisp, legible, and clean.

## 3. Weakest Shot & Future Improvement
- **Weakest shot:** `c04-command-workspace` still shows the subtle `by Living Pakistan` masthead text in the top-left of the captured UI screenshot; with a custom enterprise build flag on the web app, that masthead could read `Spyder Digital Twin` directly.

## 4. Kept Warnings
- `timeline_track_too_dense` on `compositions/c06-simulation-shaders.html` (4 synchronized `<video>` layers): kept intentionally so the single vertical `#EA8A3C` scanbar wipes continuously across all 4 shader states.
