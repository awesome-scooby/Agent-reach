#!/usr/bin/env bash
# Reinstalls the video skills and tools used to make this video, pinned to the
# commits that were reviewed. Skills land in <repo>/.claude/skills (gitignored).
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
SKILLS="$(cd "$HERE/.." && pwd)/.claude/skills"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir -p "$SKILLS"

fetch() { # repo sha dir
  git init -q "$TMP/$3"
  git -C "$TMP/$3" fetch -q --depth 1 "https://github.com/$1" "$2"
  git -C "$TMP/$3" checkout -q FETCH_HEAD
}
put() { rm -rf "${SKILLS:?}/$2"; cp -r "$1" "$SKILLS/$2"; }

fetch remotion-dev/skills 2d814248b8204fd4ee081ec67a8d334f020a3b88 remotion
for d in "$TMP"/remotion/skills/*/; do put "$d" "$(basename "$d")"; done

fetch haidrrrry/claude-remotion-skill bab811d1201896180fc5bca154c359434ef54c5e motion
put "$TMP/motion/remotion-motion-graphics" remotion-motion-graphics

fetch Vincentwei1021/video-shotcraft ab34074c46f78e9bce3ea8455203d5c684f136eb shotcraft
rm -rf "$TMP/shotcraft/.git"; put "$TMP/shotcraft" video-shotcraft

fetch kajisho5/ffmpeg-skill 0fb5316d31e568f06b5c96856d1f892d503e3449 ffmpeg
put "$TMP/ffmpeg/skills/ffmpeg-skill" ffmpeg-skill

(cd "$HERE" && [ ! -f package.json ] || npm install --no-audit --no-fund)
cd "$HERE" && { [ -d .venv ] || uv venv -q --python 3.12 .venv; }
uv pip install -q --python .venv/bin/python kokoro-onnx soundfile numpy scipy faster-whisper pillow
echo "Installed: $(ls "$SKILLS" | wc -l) skills in $SKILLS"
