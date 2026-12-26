# Primavera P6 in 15 minutes

A 15-minute lesson that builds one electrical job in Primavera P6, from setup to delay analysis. Screens are animated teaching recreations.

| For | Open |
|---|---|
| Practice, with answer key | `exercise/practice-exercise.pdf` |
| YouTube title, description, chapters | `youtube/description.txt` |
| Captions and thumbnail | `youtube/captions.srt`, `youtube/thumbnail.png` |

The finished video is not in git because of its size. To rebuild it:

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
