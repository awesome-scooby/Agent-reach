# Data-centre power, deep dive: three storylines (16:9, 5.5–6.5 min)

The one idea: a data centre never trusts a single source of power. Every layer exists because the layer before it can fail.

## A. Build it from scratch (recommended: every part has to earn its place, which carries six minutes without a lull)
- **Device / form:** one diagram that grows, problem by problem. The camera zooms in for each new part and pulls back to the whole plan.
- **What you see:** we start with one server plugged into a wall and break it, over and over: the grid blinks, batteries run flat, the switch fails, maintenance day arrives. Each fix (UPS, generator, transfer switch, a second path, A/B feeds) gets drawn into the plan, until the full one-line diagram of a real data centre stands complete and you understand every box on it.
- **First 2 s:** one server rack on concrete, a plug in a wall socket, LEDs blinking. Text: "HOW HARD CAN IT BE?"
- **Beats:** hook (one rack, one plug) → grid blinks, server dies → UPS → batteries flat → generator → who flips the switch? ATS → 11 kV to 400 V: transformer + switchgear (the switchroom) → one UPS fails: N+1 → maintenance day: 2N, A/B feeds → breakers and selectivity: one fault stays local → the full plan, lit end to end → "never trust one source of power"
- **Look:** the series look carried to 16:9: concrete ground, ink line art, safety-yellow power flows, red faults, green status. A large engineering plan sheet with a title block as the home stage.
- **Sound:** Kokoro bm_george narration; quiet, steady electronic music bed ducked under the voice; small clicks/thunks on switches, a low hum when power returns.

## B. 3:07 a.m. (the bold one)
- **Device / form:** a moment in someone's day, minute by minute. One control-room screen keeps rebuilding itself, with cut-aways into the hardware as each part acts.
- **What you see:** an on-call engineer's phone lights up at 3:07 a.m. with "UTILITY FEED LOST". We replay the next 40 minutes on the site's power board: UPS takes the load, generators crank, the transfer switch moves, fuel and temperatures get watched, the grid returns and the load is moved back. Each part is explained at the moment it saves the night. A composite, illustrative scenario, labelled as such.
- **First 2 s:** black phone face-down on a desk lights up; the clock reads 3:07; the notification "UTILITY FEED LOST" slides in.
- **Beats:** alert → T+0 s UPS → T+10 s generators → ATS transfer → what if a generator fails to start? (N+1) → the long wait: fuel, cooling, battery recharge → grid back: retransfer, re-sync → post-mortem: why the design held (2N paths, switchroom, breakers) → "nobody noticed — that's the job"
- **Look:** concrete ground and series colours, but the home stage is a dark SCADA-style power board (the one dark world), cutting to the bright hardware cut-aways.
- **Sound:** narration; tense low pulse that relaxes once the generators are online; alarm chirps, relay clicks, generator crank.

## C. Follow one watt
- **Device / form:** the worked example, one continuous flight. A single pulse of power travels from a power station to a GPU, and the camera never cuts.
- **What you see:** the camera rides one pulse of energy along the route: transmission line, substation, switchroom, transformer, switchboard, UPS, PDU, rack PDU, server power supply, chip. At each stop the voltage changes on a counter, and the stop explains its job and what it does if something goes wrong.
- **First 2 s:** a bright yellow dot on a high-voltage line, the counter reading "e.g. 132,000 V", the camera chasing it.
- **Beats:** pylon → substation (132 kV → 11 kV) → switchroom gate (HV switchgear) → transformer (→ 400 V) → switchboard + breakers → UPS (AC→DC→AC) → PDU / busway → rack PDU → server PSU (→ 12 V) → chip (~1 V) → pull back over the whole route → backups shown as side roads (generators, second feed)
- **Look:** the series look as one long map-like world the camera travels across, with a voltage counter docked to the pulse.
- **Sound:** narration; travelling music bed with a slow build; a rising whoosh at each stop.
