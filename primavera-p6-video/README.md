# Primavera P6 in 15 minutes

A 15-minute lesson that builds one electrical job in Primavera P6, from setup to delay analysis. Screens are animated teaching recreations.

| For | Open |
|---|---|
| Practice, with answer key | `exercise/practice-exercise.pdf` |
| YouTube title, description, chapters | `youtube/description.txt` |
| Captions and thumbnail | `youtube/captions.srt`, `youtube/thumbnail.png` |

## The four deep dives

Four 8-minute follow-ups on the same job: logic and float (`ep1`), crews and cost loading (`ep2`), progress updates (`ep3`), delay analysis (`ep4`).

| For | Open |
|---|---|
| Drills for all four, with answer key | `exercise/drill-sheet.pdf` |
| Title, description, chapters, captions, thumbnail | `youtube/ep1/` to `youtube/ep4/` |

To rebuild one, set `EP` for each script. The words are in `script/ep1.txt` to `ep4.txt`:

```bash
node scripts/deep.mjs && .venv/bin/python scripts/verify_cpm.py
export EP=ep1
.venv/bin/python scripts/narrate.py && bash scripts/render.sh
.venv/bin/python scripts/mix.py && bash scripts/finish.sh    # out/p6-ep1.mp4
.venv/bin/python scripts/qa.py && .venv/bin/python scripts/youtube.py
node scripts/thumb.mjs && node scripts/drills_pdf.mjs        # all episodes
```

## Data centers

A 10-minute overview for electrical contractors (`ep5`), on its own two-hall job: commissioning, long lead equipment, and halls that hand over one at a time.

| For | Open |
|---|---|
| The job to build, seven tasks, and the answer key | `exercise/data-center-sheet.pdf` |
| Title, description, chapters, captions, thumbnail | `youtube/ep5/` |

The dates come from `scripts/dc.mjs`, and `verify_cpm.py` checks them. Rebuild it like the others with `EP=ep5`, then run `node scripts/dc_pdf.mjs` for the sheet.

## Rebuild the first video

The finished videos are not in git because of their size. To rebuild the first one:

```bash
bash tools/install.sh                      # skills, Python and npm packages
.venv/bin/python scripts/narrate.py        # voice and timeline, from script/narration.txt
node scripts/cpm.mjs && node scripts/exercise.mjs
.venv/bin/python scripts/verify_cpm.py     # checks every date with a second method
bash scripts/render.sh                     # or: render.sh logic cpm
.venv/bin/python scripts/mix.py
bash scripts/finish.sh                     # out/primavera-p6-lesson.mp4
```

`narrate.py` needs the Kokoro model in `models/` (`model.onnx`, `voices.npz`), from `onnx-community/Kokoro-82M-v1.0-ONNX` on Hugging Face.

Remotion is free for individuals and companies of up to 3 people. Larger companies need a licence.
