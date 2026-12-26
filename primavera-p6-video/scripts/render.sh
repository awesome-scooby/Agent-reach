#!/usr/bin/env bash
# render.sh [chapter ...]   renders the named chapters (default: all) to out/parts/<id>.mp4, silent
set -e; cd "$(dirname "$0")/.."; mkdir -p out/parts
[ -n "$NOBUNDLE" ] || npx remotion bundle src/index.ts --out-dir build --log=error >/dev/null
node -e '
const w=process.argv.slice(1);for(const s of require("./src/data/timeline"+(process.env.EP?"-"+process.env.EP:"")+".json").scenes)if(!w.length||w.includes(s.id))console.log(s.id,s.from,s.from+s.frames-1)' "$@" |
while read -r id a b; do
  s=$(date +%s)
  npx remotion render build ${EP:-Main} "out/parts/$id.tmp.mp4" --frames="$a-$b" --muted --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709 --concurrency=${JOBS:-4} --log=error </dev/null
  mv "out/parts/$id.tmp.mp4" "out/parts/$id.mp4"; echo "$id $((b-a+1)) frames in $(( $(date +%s)-s ))s"
done
