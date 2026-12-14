# SPEC.md — `geminivid_DT ISl`

```text
GOAL:    A LinkedIn viewer immediately grasps that Living Islamabad is a real, live, open-data 3D digital twin built by Spyder Solutions — and clicks to explore it or partner on Living Pakistan.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    90.0 s x 30 = 2700 frames
LOOK:    Alternating Spyder Solutions worlds:
           Dark World:  ground #0F0D0B (--night), surface #17140F (--night-2), card #221D17 (--night-3),
                        ink #F5EEE4 (--cream), muted rgba(245,238,228,0.72), hairline rgba(246,239,230,0.14)
           Light World: ground #FBF7F1 (--paper), sand #F5EEE4 (--cream), surface-2 #EFE6D9,
                        ink #1F1B17 (--ink), muted #5A5048 (--ink-2), hairline rgba(31,27,23,0.14)
           Accents:     #EA8A3C (--ember), #C4613A (--terra), #A64A26 (--accent-text);
                        semantic #7F9C7E (--sage), #5FA8C8 (--water), #A88A2E (--gold)
         Display face:  Archivo (700/800), 56–88 px, tracking -0.03em
         Body/UI face:  Archivo (400/500), 28–36 px, tracking -0.01em
         Mono face:     JetBrains Mono (400/500), 26–30 px, tracking 0.04em
         Medium:        Real WebGL 2 3D city footage + real UI captures on architectural editorial grids (1 px hairlines, 0 px–8 px crisp corners, 0% grain on WebGL).
OBJECTS: Real Living Islamabad 3D city (Faisal Mosque, Blue Area, Centaurus, Pakistan Monument, Margalla Hills, Rawalpindi), real UI panels (Search, Layers, Places, Sources), real Spyder Solutions monogram SVG, Margalla ridge SVG (boot.svg).
MOTION:  Enter:  expo.out / power4.out (0.35s–0.55s = 10–17 frames)
         Move:   power2.inOut (0.45s–0.75s = 14–22 frames)
         Exit:   power3.in (0.20s–0.30s = 6–9 frames)
         Titles: word-by-word blur(6px)->0 or clean clip-wipe; dead still once landed.
         Wipes:  clip-path inset with 3 px #EA8A3C vertical scan bar.
SHOTS:
  01  0.0–7.5s   (f0–225)    Hook: Full-bleed hero orbit + "A city isn't a flat map." -> "Meet Living Islamabad." | sfx-whoosh-a at 7.5s
  02  7.5–16.5s  (f225–495)  Twin-City Scale: Paper world split, 5 pipeline rows + whole-city pull-back expanding full-bleed | sfx-whoosh-b at 16.5s
  03  16.5–27.5s (f495–825)  Landmarks: Faisal Mosque orbit + real detail card -> whip -> Blue Area & Centaurus | sfx-whoosh-a at 27.5s
  04  27.5–38.5s (f825–1155) Workspace UI: Full UI establish + cursor clicks Search (/), Layers (L), Places (P) | sfx-click x3 + sfx-whoosh-b at 38.5s
  05  38.5–50.0s (f1155–1500) Live 1 Hz Feeds: Night telemetry + real Sources drawer + Sky & Environment beats | sfx-whoosh-a at 50.0s
  06  50.0–61.0s (f1500–1830) Weather & Wireframe: 4-way ember scan wipe (Summer -> Rain -> Fog -> WebGL2 Wireframe) | sfx-whoosh-b at 61.0s
  07  61.0–71.5s (f1830–2145) Payoff: Full-bleed Day-to-Night sunset ephemeris (16:36 -> 21:00 PKT) | sfx-impact at 66.5s (lights ignite)
  08  71.5–81.5s (f2145–2445) Living Pakistan: Paper flood + Margalla ridge SVG draw + Islamabad/Lahore/Karachi roadmap | sfx-whoosh-a at 81.5s
  09  81.5–90.0s (f2445–2700) End Card: Claim line -> Spyder monogram + Living Islamabad + spydersolutions.pk CTA (hold 3.5s) | sfx-impact at 84.5s
BANNED:  Dark void with tiny floating UI; purple/blue gradients; glassmorphism; glowing orbs/particles; 3-card feature rows; corner-docked logo during scenes; drifting/breathing titles after landing; identical fade-and-slide-up on every scene; sub-26px text.
QA:      Check t=0.0s (non-empty frame 0), t=11s (pipeline + pull-back), t=20s (Faisal Mosque + card), t=33s (UI cursor + Layers), t=45s (Sources + live feeds), t=56s (Fog/Wireframe wipe), t=67s (Night lights payoff), t=77s (Living Pakistan roadmap), t=87s (End card lockup), plus all 8 cut seams and 360px phone readability.
```
