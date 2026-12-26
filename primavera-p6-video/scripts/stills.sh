#!/usr/bin/env bash
# stills.sh <outdir> <line[+offset]>...   renders the frame at which a narration line has played for <offset> frames
set -e; out=$1; shift; rm -rf "$out"; mkdir -p "$out"
fr=$(node -e '
const t=require("./src/data/timeline"+(process.env.EP?"-"+process.env.EP:"")+".json");const o=[];
for(const a of process.argv.slice(1)){const [id,k]=a.split("+");for(const s of t.scenes){const l=s.lines.find(x=>x.id===id);if(l)o.push(s.from+l.at+(k==="e"?l.dur:Number(k??30)))}}
console.log(o.sort((a,b)=>a-b).join(","))' "$@")
[ -d build ] && [ -z "$(find src public/fonts -newer build/index.html -type f | head -1)" ] || npx remotion bundle src/index.ts --out-dir build --log=error >/dev/null
npx remotion render build ${EP:-Main} "$out" --frames=$fr --image-format=jpeg --scale=0.5 --concurrency=4 --log=error --muted
.venv/bin/python scripts/sheet.py "$out"
