# Switchroom variants: review notes

Five 1080×1920 30 fps Shorts. All use the same look and voice as `switchroom-short`: concrete ground, yellow power flows, Kokoro `bm_george` at 1.1×, no music, captions burned in.

| # | Folder | Angle | Length |
|---|--------|-------|--------|
| B | `b-volts` | Follow one feed from the grid to your phone. A single tall world with the camera tracking down it. | 27.5 s |
| C | `c-traffic` | Analogy: power as trains, the switchroom as a signal box. | 28 s |
| D | `d-ten-seconds` | A blackout, second by second: UPS, generator start, transfer. | 30 s |
| E | `e-myth` | "Just a plug?" Myth-buster: what sits between the grid and the plug. | 27 s |
| F | `f-door` | The DANGER door: what's behind it, and how one breaker trip stays local. | 28.5 s |

## Creative calls
- B and C were pitched with their own looks. They were rebuilt in the series look, as asked.
- Each video ends on the door end card, or in B on a pull-back to the whole chain, so the five read as one series.
- Captions are at most 3 words per group, with the active word highlighted in yellow.

## Accuracy caveats (worth knowing before posting)
- **Voltages.** "11,000 V" and "about 400 V" are typical UK/EU values. They are labelled "e.g." on screen. US sites often use 12.47–13.8 kV in and 480 V out.
- **Where things live.** The transformer often sits in an outdoor substation. UPS batteries often have their own room, and generators are outside. Calling all of it "the switchroom" is a simplification. This matters most for D's last line ("every one of those moves happens in the switchroom") and for E.
- **D timings.** These are labelled "typical timings". Many sites wait 1–3 s before starting the generators, to ride through short dips. "About ten seconds" to reach speed is a common spec, not a rule. Only an online (double-conversion) UPS gives a true zero-gap handover.
- **C analogy.** "Slows them down" stands for stepping voltage down, not for slowing current. The backup line skips the UPS bridge that D explains.
- **B opening.** "The video you're watching started at thousands of volts" means the servers that stream it, not your phone's own power. The visual shows a wifi link, not a cable, so it stays honest.
- **F breakers.** "Trips in milliseconds" is true for short-circuit faults. Overload trips can take seconds or minutes. "Only the faulty circuit" assumes the breakers are coordinated (discrimination), which good designs ensure.

## Bug found during this batch (also fixed in the original Short)
GSAP `svgOrigin` tweens that start at a scale other than 1 left a sideways offset in scenes that mount after time 0. The SWITCHROOM plaque on the door end card sat about 50 px right of centre, and in the original Short the UPS bar sat about 44 px right. Those tweens now scale about a fixed point through the `transform` attribute. `switchroom-short` was re-rendered.

## Checks
`hyperframes check` passes on all six projects with 0 errors. Warnings left as they are, deliberately:
- B's final pull-back shrinks labels below 28 px. It is an overview shot.
- D's 1–9 s counter rolls past in 0.9 s on purpose.
- Caption fade tails overlap by 10–30 ms.
