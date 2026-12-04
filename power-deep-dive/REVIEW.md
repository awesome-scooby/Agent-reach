# REVIEW: power-deep-dive ("How hard can it be?")

16:9, 1920 × 1080, 30 fps, 5:07. Storyline A: build one server's power system from scratch and break it at every step, ending at a full 2N plan.

## What was checked
- `check` with real voice timings. The errors left are fixed or accepted below.
- Snapshot review at 27 moments across all 15 chapters (hook, every chapter's key frame, end card).
- The SPEC QA frames: UPS internals zoom, generator counter, ATS transfer, switchroom labels, SPOF red sequence, N+1 module failure, first 2N frame, path A greyed with the rack lit, selectivity trip, recap, last frame.

## Fixed in review
- Hook title covered the socket: camera pulled back (scale 2.0, centre 700,720).
- Chapter tags at top centre sat on the pylon and the breaker tree: moved to the bottom-left block from the SPEC.
- "TRANSFER SWITCH" cut off at the right: ATS camera moved to (520,455) at 2.3×.
- voltage/frequency note collided with the fuel tank: moved down.
- "or overhead busway" filled the frame during the rack zoom: hidden before the move.
- "trips first" overlapped the next leaf: centred under the tripped breaker.
- "big campuses: 33–132 kV" was on screen 0.5 s: now held until the switchroom appears (~2.5 s).
- Two dead stretches (21–28 s and 172–176 s): the grid now blinks on "storm", "digger" and "fault"; the failed parts flash on "goes down".

## Accepted, with reasons
- **Small text in wide shots** (check: `text_below_floor`, 6 px "RECTIFIER"). The UPS internals and labels are drawn small in the full plan on purpose. They're read in the zoomed shots, where they're 28 px+. In the wide 2N shots the part labels are ~22–28 px. That's readable on a desktop or TV, but tight on a phone. If phone viewing matters, the fix is bigger labels on the wide plan.
- **End-card overlap**: the faded plan behind "NEVER TRUST A SINGLE SOURCE" is deliberate, so `data-layout-allow-overlap` is set.
- **Connector warnings**: the checker reads in-world SVG paths during camera moves. The frames look right.
- **Length 5:07**: the estimate was ~6:15, but the voice reads faster than estimated. It meets "longer than 5 minutes" with little margin.

## Accuracy notes (worth a human check before publishing)
- 11 kV is a typical UK distribution voltage. "33–132 kV" for big campuses is a reasonable range, not a rule.
- "5–10 minutes at full load" for UPS batteries is typical for traditional designs. Some sites use less (seconds to a few minutes with flywheels or lithium).
- "Around ten seconds" for generator start-and-transfer is the commonly quoted target (e.g. NFPA 110 Level 1 is 10 s).
- Double-conversion losses "a few percent" is fair. Modern units in eco mode lose less.
- Selectivity is simplified to time grading. Real schemes also use current and energy discrimination.
