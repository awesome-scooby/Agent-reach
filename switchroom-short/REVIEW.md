# Review: Switchroom Short

Output: `renders/switchroom-short.mp4`, 1080x1920, 30 fps, 30.0 s, H.264 + AAC.

## Creative calls
- Storyline A, "The Grid Just Died" (picked by the person). Not built: B "11,000 Volts to Your Feed" and C "The Traffic Controller" (both in STORYLINES.md).
- Voice: local Kokoro `bm_george` at 1.1x (British, to match "data centre"). No music, the person's choice.
- Big on-screen type uses different words from the narration ("GRID / DOWN", "STILL ON?", "SERVERS: STILL ON") so it doesn't repeat the captions.
- The voice says "thousands of volts". The on-screen "e.g. 11 kV" and "down to 400 V" are typical UK/EU values, labelled as examples. Real sites vary (33 kV or 132 kV in, 480 V in the US).
- Simplified: real data centres often put transformers in an outdoor substation and run the UPS continuously (double conversion). The film shows the UPS appearing at the outage as a storytelling choice.

## Measured vs looked at
- `check`: passes with 0 errors.
- Kept on purpose: the `outside_safe_zone` warnings at 18.0-19.6 s, where the push-in on the transfer switch briefly crops GRID, "e.g. 11 kV" and SWITCHBOARD. Also kept: the heuristic `connector_orphan` warnings, which are false positives (wires matched to hook elements).
- Audio was measured, not heard: −16.3 LUFS integrated, −1.3 dBTP true peak, no clipping.
- Caption timings come from whisper word timestamps, offset per line. They were looked at in snapshots, not checked against the audio frame by frame.

## Weakest shot
- 4.6-6.0 s: only four racks on screen while the box starts drawing. With more time, the box would draw straight out of the hook's rack.
- Diagram labels sit at 28-30 px, the legibility floor. They read at phone size, but only just.

## Fix after first delivery
The first render had the SWITCHROOM plaque on the end card about 50 px right of centre, overlapping the door frame, and the UPS BATTERIES bar about 44 px right. The cause was GSAP `svgOrigin` scale tweens starting at a scale other than 1 in scenes that mount after time 0. Both now scale about a fixed point through the `transform` attribute, and the video was re-rendered.
