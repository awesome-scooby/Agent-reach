# SPEC: "How hard can it be?" Data-centre power, built from scratch

GOAL: by the end, a viewer can read a 2N data-centre power plan box by box and say why each box exists ("the layer before it can fail").
OUTPUT: HyperFrames, 1920 × 1080, 30 fps. Captions delivered as `renders/power-deep-dive.srt`, not burned in.
TIME: set by the voice (≈ 350–380 s). Narration is the clock: every part appears on the word that names it.

## LOOK (the switchroom series, landscape)
- Ground #E7E3DA with 5% fractal noise. Ink #141414. Power #FFC400: flows (dashed 14/18, animated) and the chapter tag block only. Fault #E0312B. Status #36D46A.
- Medium: an engineering one-line plan drawn in ink on concrete. Boxes are 6 px ink outlines filled with ground; wires are 6 px ink; live wires carry a yellow dashed flow on top.
- Type: League Gothic (chapter tags 88 px, hook/end titles 150–170 px); Oswald 600 (part labels, 28 px at the frame scale they're read at); Inter 700 (numbers and notes, 28 px).
- No shadows, no glow, no gradients, no vignette.

## OBJECTS (all in one world, 1920 × 1080 plan coordinates)
- Path A column x = 560, path B column x = 1360 (mirror). Rack at centre (960, 780–940), dual-corded.
- Per path, top to bottom: pylon (y 120–230) → HV switchgear (y 300) → transformer (two coils, y 370) → ATS (y 450, blade + two contacts) with generator outboard (x 250 / 1670) → main switchboard (busbar + breakers, y 525) → UPS (y 625) → PDU (y 720) → cord to rack.
- Switchroom outline around HV…switchboard (y 232–560) with the hazard-striped SWITCHROOM strip.
- Internals drawn small inside their boxes, reached by zooming in: UPS (rectifier → DC link + battery → inverter; later 4 modules), switchboard (breaker tree for selectivity), rack (rack PDU + two PSUs, 12 V).
- In the hook, the PDU is a wall socket; it becomes the PDU in chapter 7.

## MOTION
- Camera: one SVG group; moves are 1.0–1.4 s `power3.inOut`. Zoom-ins scale 2–8×. The camera holds still while the voice explains.
- Parts enter on their word: boxes `back.out(1.8)` from scale 0.7, 0.3 s; wires draw on (stroke-dashoffset, 0.4–0.6 s, `power2.inOut`); labels slide 10 px, 0.25 s.
- Faults: a red flash at 0.06 s, the flow stops, the part's outline turns red.
- Chapter tag (bottom-left, x 192, bottom 972): yellow block, wipes in left→right 0.25 s on the chapter's first word, then holds still.

## CHAPTERS (anchor = first word of each line in voice.json)
0 Hook: big rack + socket, "HOW HARD CAN IT BE?" · 1 Grid: wire up to the pylon, lightning, LEDs dark, REBOOT · 2 UPS: zoom inside, double conversion, grid cut, no gap · 3 Batteries: charge drains, "5–10 min (typical)" · 4 Generator: fuel tank, 10 s counter · 5 ATS: watch, start, check V/Hz, transfer, retransfer · 6 Scale up: racks multiply; switchroom with HV switchgear, transformer (e.g. 11,000 V → about 400 V), switchboard · 7 Last metre: socket → PDU, busbar row, rack PDU, PSU 12 V · 8 Single points of failure: each box flashes red in turn · 9 N+1: four modules, one fails · 10 2N: path B mirrors in, separate feeds · 11 Dual cords: path A greyed for maintenance, B carries · 12 Selectivity: breaker tree, the leaf trips, upstream holds · 13 Recap + testing: every part lights as named · 14 End: "NEVER TRUST A SINGLE SOURCE".

## SOUND
- Kokoro bm_george, 1.1×, voice at 1.3 volume (≈ −16 LUFS mix).
- MusicGen bed (calm minimal electronic, 96 bpm, no drums), ~90 s of continuation crossfade-looped, at 0.10 volume under the voice, 3 s fade-in, 4 s fade-out.
- Effects (bundled library, 3–6 dB over the bed): soft click on switch moves; pop on parts landing (two takes alternated); whoosh on big camera moves (two takes); glitch on the grid blink; one bass impact when the full 2N plan is first shown.

## BANNED
- Default list from spec.md; bullet slides; three cards in a row; the whole diagram dropped at once; text repeating the narration word for word; floating/breathing idle loops; a docked logo.
- Series-specific: no `svgOrigin` scale tweens starting from a scale other than 1 (they drift). Scale about a point with the transform-attribute `T(cx,cy,k)` pattern.

## QA (frames to check)
Hook frame 0 (thumbnail reads); UPS internals zoom; the 10 s generator counter; ATS transfer; switchroom with all labels; SPOF red sequence; N+1 module failure; first full 2N frame; path A greyed with the rack still lit; selectivity trip; last frame title.
