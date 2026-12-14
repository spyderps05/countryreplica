# SPEC.md — `geminivid_DT ISl_Corporate`

```text
GOAL:    An executive LinkedIn viewer sees Living Islamabad as Spyder Solutions' proprietary, enterprise-grade Real-Time 3D Digital Twin Platform and visits spydersolutions.pk.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    90.0 s x 30 = 2700 frames
LOOK:    Alternating Spyder Solutions worlds:
           Dark World:  ground #0F0D0B, surface #17140F, card #221D17, ink #F5EEE4, muted rgba(245,238,228,0.74), hairline rgba(246,239,230,0.14)
           Light World: ground #FBF7F1, sand #F5EEE4, ink #1F1B17, muted #5A5048, hairline rgba(31,27,23,0.14)
           Accents:     #EA8A3C (--ember), #C4613A (--terra), #7F9C7E (--sage), #5FA8C8 (--water)
         Display face:  Archivo (700/800), 54–88 px, tracking -0.03em
         Body/UI face:  Archivo (400/500), 28–38 px, tracking -0.01em
         Mono face:     JetBrains Mono (400/600), 28–30 px, tracking 0.05em
         Medium:        Real WebGL 2 3D footage + clean UI command drawers + bespoke Spyder telemetry graphics (1 px hairlines, 0% grain on WebGL).
OBJECTS: Real Living Islamabad 3D city (Blue Area, Centaurus, Margalla Hills, Rawalpindi, sector grid), real Layers & Time/Weather UI drawers, bespoke Spyder signal panel, Margalla ridge SVG (boot.svg), Spyder monogram SVG.
MOTION:  Enter:  expo.out / power4.out (10–17 frames)
         Move:   power2.inOut (14–22 frames, pure GPU transforms only)
         Exit:   power3.in (6–9 frames)
         Wipes:  clip-path inset with 4 px #EA8A3C vertical scan bar
SHOTS:
  01  0.0–8.5s   (f0–255)    Reveal: Hero orbit + "Cities move in real time." -> "Static maps don't." -> "Living Islamabad." | sfx-whoosh-a at 8.52s
  02  8.5–18.0s  (f255–540)  Metropolitan Engine: Paper world split, 4 proprietary capability rows + whole-city pull-back expanding full-bleed | sfx-whoosh-b at 18.02s
  03  18.0–28.0s (f540–840)  Urban Corridors: Blue Area & Centaurus -> lockstep whip -> Master-Planned Urban Grid | sfx-whoosh-a at 28.02s
  04  28.0–39.5s (f840–1185) Command Workspace: Full UI + cursor clicks Layers (L) & Time/Weather (T) drawers | sfx-click x2 + sfx-whoosh-b at 39.52s
  05  39.5–50.5s (f1185–1515) Live 1 Hz Intelligence: Night telemetry + bespoke Spyder signal panel + 4 operational blocks | sfx-whoosh-a at 50.52s
  06  50.5–61.5s (f1515–1845) Simulation Shaders: 4-stage ember scanbar wipe (Daylight -> Monsoon -> Fog -> Wireframe) | sfx-whoosh-b at 61.52s
  07  61.5–72.0s (f1845–2160) Solar Payoff: Full-bleed golden hour to illuminated night city | sfx-impact at 66.83s
  08  72.0–82.0s (f2160–2460) Enterprise Scale: Paper flood + Margalla ridge SVG + Islamabad/Lahore-Karachi/Enterprise-GCC roadmap | sfx-whoosh-a at 82.02s
  09  82.0–90.0s (f2460–2700) Corporate End Card: Claim line -> Spyder monogram + Real-Time 3D Digital Twin Platform + spydersolutions.pk | sfx-impact at 84.83s
BANNED:  ANY third-party data source names or attributions (OSM, Overture, Terrarium, PakBus, GTFS, adsb, Open-Meteo, CAMS, Sensor.Community, CelesTrak, USGS, news outlets, GitHub, open data, Living Boston/DC); ANY mention or footage of Faisal Mosque; dark void with tiny floating UI; glassmorphism; 3-card rows; sub-28px text; layout-property GSAP tweens.
QA:      Verify 0 attribution matches via grep, 0 errors in hyperframes check, inspect review-beats-1/2, review-phone-1/2, seams, and decoded final MP4 frames.
```
