#!/usr/bin/env bash
# Joins the chapters, adds sound and chapter markers -> out/primavera-p6-lesson.mp4
set -e; cd "$(dirname "$0")/.."
node -e '
const {scenes:s,fps}=require("./src/data/timeline.json"),w=require("fs").writeFileSync;
w("out/list.txt",s.map(x=>`file parts/${x.id}.mp4`).join("\n"));
w("out/meta.txt",";FFMETADATA1\ntitle=Primavera P6 in 15 Minutes\n"+s.map(x=>`[CHAPTER]\nTIMEBASE=1/${fps}\nSTART=${x.from}\nEND=${x.from+x.frames}\ntitle=${x.title}`).join("\n"))'
ffmpeg -hide_banner -loglevel error -y -f concat -i out/list.txt -i out/mix.wav -i out/meta.txt -map 0:v -map 1:a -map_metadata 2 -c:v copy -c:a aac -b:a 256k -movflags +faststart out/primavera-p6-lesson.mp4
ls -lh out/primavera-p6-lesson.mp4
