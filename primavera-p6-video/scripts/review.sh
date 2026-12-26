#!/usr/bin/env bash
# review.sh <outdir> <chapter>...   contact sheets of the last frame of every narration line, taken from the rendered chapters
set -e; out=$1; shift; rm -rf "$out"; mkdir -p "$out"
for c in "$@"; do
  node -e 'const s=require("./src/data/timeline"+(process.env.EP?"-"+process.env.EP:"")+".json").scenes.find(x=>x.id===process.argv[1]);for(const l of s.lines)console.log(l.id,s.from,l.at+l.dur)' "$c" |
  xargs -P3 -L1 sh -c 'ffmpeg -loglevel error -y -ss $(echo "$3/30" | bc -l) -i out/parts/'"$c"'.mp4 -frames:v 1 -vf scale=960:-1 '"$out"'/$(printf %05d $(($2+$3))).jpeg </dev/null' _
done
.venv/bin/python scripts/sheet.py "$out"
