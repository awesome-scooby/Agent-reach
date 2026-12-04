# Switchroom Short: storylines

The one thing: a data centre's switchroom takes power from the grid, steps it down, routes it to the servers, and switches to backup when the grid fails, so the servers never go off.

Facts used (general industry practice; voltages are typical UK/AU values, shown as illustrative):
- Grid feed arrives at medium voltage (e.g. 11 kV).
- MV switchgear → transformer steps it down (e.g. to 400 V) → LV main switchboard → UPS → PDUs → racks.
- Circuit breakers trip to isolate a fault so one failure doesn't take down the rest.
- On grid loss, an automatic transfer switch (ATS) moves the load to generators; UPS batteries carry the servers for the seconds in between.

---

## A. "The Grid Just Died" (recommended)
**Device:** a moment that creates the need → the object is the explanation. **Form:** one frame that rebuilds (one diagram grows top to bottom, then gets stress-tested).

The viewer sees a wall of server lights and the line "The grid just went down." Then the question: why are they still on? A vertical power-flow diagram builds one part per beat (grid → switchgear → transformer → switchboard → servers), and then the grid line is cut live: the ATS flips, the UPS bridges, the generator takes over, and the servers never blink.

- **First 2 s:** frame 0 shows the server rack, lit, with "THE GRID JUST WENT DOWN" in huge type. At 0.6 s the grid icon above snaps dark with a red slash; the rack stays lit.
- **Beats:** hook (outage) → "so why are these still on?" → diagram builds: grid, switchgear, transformer 11 kV→400 V, switchboard, racks → the fault: grid line cut → ATS flips to generator, UPS fills the gap → breakers isolate a fault → payoff: power flowing again, servers never off → claim: "The switchroom: the room that keeps the internet on."
- **Look:** warm off-white concrete ground, safety-yellow and black as the accent (switchgear hazard markings), heavy condensed sans, power drawn as thick moving dashed lines.
- **Sound:** a low, tense pulse (~100 bpm) that drops to near silence at the outage, a clunk for the ATS flip, and the bed coming back fuller when power returns.

## B. "11,000 Volts to Your Feed"
**Device:** the worked example: one pulse of power travels from the pylon to one server. **Form:** one continuous take, the camera tracking down the 9:16 frame as the pulse falls.

The viewer follows one glowing pulse from a pylon at the top of the frame down through each box in the switchroom. At each stop it changes (voltage drops, the path splits, a breaker stands guard) until it lands in the server playing this very Short.

- **First 2 s:** "YOUR NEXT VIDEO STARTS AS 11,000 VOLTS" over a pylon, with the pulse already leaving it and heading down.
- **Beats:** pylon → switchgear (the gate) → transformer (11 kV becomes 400 V) → switchboard (one feed splits into many) → breaker (guards each path) → UPS + generator shown waiting beside the path → server → claim: "The switchroom turns grid power into server power."
- **Look:** deep blueprint-navy ground with a white line-drawing schematic, a single electric-cyan pulse as the only colour, monospace labels on each part.
- **Sound:** a steady rising electronic bed (~120 bpm), soft ticks as each label lands, a hum that drops in pitch at the transformer.

## C. "The Traffic Controller" (the bold one)
**Device:** type carries the argument, with a metaphor: the switchroom is a rail signal box and power is trains. **Form:** cut on the beat.

Big kinetic type and a minimal rail-network diagram: power "trains" arrive from the grid, and the switchroom routes them, slows them down (transformer), splits them onto tracks (switchboard), stops a crashed one (breaker), and reroutes everything from a second station (generator) when the main line closes.

- **First 2 s:** "THIS ROOM NEVER LETS THE INTERNET BLINK" slams in word by word on the beat over yellow and black stripes.
- **Beats:** hook → "power arrives too strong" → slow it down → split it → a crash is contained → main line closes → reroute to generator → claim.
- **Look:** flat signal-box colour fields (signal red, green, amber on black), giant condensed type, rail-map line diagram.
- **Sound:** a punchy percussive bed (~128 bpm), hard cuts on the beat, signal-bell-free (just whooshes on cuts and a pop when each track lights).
