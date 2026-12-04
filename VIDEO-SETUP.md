# Video setup: making HyperFrames Shorts in a fresh session

Everything needed to make more videos like `switchroom-short/` and `switchroom-variants/` is either in this repo or installed by the cloud environment's setup script.

## What lives where

| Piece | Where | Notes |
|---|---|---|
| HyperFrames skills (hyperframes, -cli, -registry, media-use, figma, slideshow, style-sampling, reverse-any-video, remotion-to-hyperframes) and find-skills | `.claude/skills/` | Claude Code loads these automatically when the session starts in this repo. They are pinned copies. |
| Voice + captions tool | `video-tools/voice.mjs` | Kokoro TTS (`bm_george`, 1.1×), whisper word timing, writes `voice.json` and `compositions/captions.html` |
| Index generator | `video-tools/gen-index.mjs` | Writes `index.html`: concrete ground, scene hosts, captions host, voice audio |
| Caption style | `video-tools/captions-template.html` | Archivo Black, ≤3 words per group, yellow active word |
| Scripts used for B–F | `video-tools/scripts/*.json` | Examples of the script format |
| Projects + rendered MP4s | `switchroom-short/`, `switchroom-variants/*/` (`renders/*.mp4`) | Notes: `SPEC.md`, `STORYLINES.md`, `REVIEW.md` |
| Kokoro Python package | environment setup script | `pip install kokoro-onnx==0.6.1 soundfile==0.14.0` |
| HyperFrames CLI | fetched from npm by the skill on first use | Project pins: `hyperframes.json` / `package.json` |
| Voice model (~340 MB), whisper model + build (~540 MB) | downloaded by the CLI on first `tts` / `transcribe` | Too big for git. Expect about 1–2 min the first time in each session. |
| Chromium, ffmpeg, cmake, g++ | already in the cloud image | The setup script installs ffmpeg only if it is missing |

## Environment setup script (video part)

These lines are appended to the setup script of the **Agent-reach video** cloud environment:

```bash
# --- HyperFrames video tools (Agent-reach) ---
# Kokoro TTS for `hyperframes tts` (system python, so no HYPERFRAMES_PYTHON needed)
pip install --quiet "kokoro-onnx==0.6.1" "soundfile==0.14.0" \
  || echo "kokoro install failed (non-fatal)"
# ffmpeg/ffprobe for renders and audio checks (already in the image; installs only if missing)
command -v ffprobe >/dev/null || { apt-get update -qq && apt-get install -y -qq ffmpeg; } \
  || echo "ffmpeg install failed (non-fatal)"
```

To set it up by hand in any Linux box, run the same two commands, then use the skills from `.claude/skills/`.

## Starting a new session

1. Pick the **Agent-reach video** environment and the **Agent-reach** repo.
2. Use a branch that has these files. Until this work is merged into `main`, choose `claude/cool-maxwell-4wuvrz`. A session on `main` will not see `.claude/skills/` or `video-tools/`.
3. Open with something like:

> Use /hyperframes to make a 30 s vertical YouTube Short (1080×1920) about <topic>, in the same look and voice as `switchroom-short` (read its SPEC.md). Use `video-tools/voice.mjs` for the voiceover and captions and `video-tools/gen-index.mjs` for index.html. Save the project under `<folder>/` and commit the render.

## Workflow (what Claude ran for the switchroom set)

```bash
L="node .claude/skills/hyperframes/scripts/plugin-cli.mjs"   # run from the repo root
mkdir -p my-short && cd my-short && $L init . --skip-skills --skill=hyperframes
# write script.json: {"lead":0.3,"lines":[{"id":"v1","text":"...","pause":0.35}, ...]}
node ../video-tools/voice.mjs . script.json        # wavs + voice.json + captions
# write compositions/<scene>.html, then:
node ../video-tools/gen-index.mjs . 30 hook:0:4.6 diagram:4.6:21 ending:25.6:4.4
$L check            # 0 errors before rendering
$L snapshot --at 1,5,10,20,28   # look at the frames
$L render -q delivery -o renders/my-short.mp4
```

## Known gotchas

- **Pinned skills don't auto-update.** To update, run `npx hyperframes skills update` in a session, then copy the new folders from `~/.claude/skills/` into `.claude/skills/` and commit.
- **No desktop preview from the cloud.** The HyperFrames desktop app / Studio link only works on your own machine. In the cloud you review snapshots and the rendered MP4.
- **GSAP in sub-compositions.** Don't scale an SVG element with `svgOrigin` starting from a scale other than 1. It drifts sideways in scenes that mount after time 0. Use the `transform`-attribute pattern in `switchroom-short/compositions/ending.html` (`T(cx, cy, k)`).

## Long-form (power-deep-dive) extras
- Music bed made locally with MusicGen. It isn't in the env setup script because it's ~1 GB of installs. Install it only when you need it:
  `pip install torch --index-url https://download.pytorch.org/whl/cpu "transformers<5"`
  Then generate (the model downloads on first use, ~2.5× slower than real time on 4 CPUs) and loop the steady part:
  `python3 power-deep-dive/tools/make-bed.py <raw.wav> assets/bgm/bed.wav <seconds> <trim_start> <trim_end>`
- Don't run MusicGen and Kokoro at the same time: they fight for CPU and MusicGen stalls.
- `power-deep-dive/build.mjs` turns `voice.json` into the composition timings, `index.html`, the `.srt` and the YouTube chapters. Re-run it after any script or voice change.
