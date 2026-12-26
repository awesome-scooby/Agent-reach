#!/usr/bin/env bash
# Joins the chapters, adds sound and chapter markers -> out/primavera-p6-lesson.mp4, or out/p6-$EP.mp4
set -e; cd "$(dirname "$0")/.."; S=${EP:+-$EP}; O=out/${EP:+p6-$EP}; [ -n "$EP" ] || O=out/primavera-p6-lesson; export S
[ -z "$EP" ] || TITLE=$(node -p 'require("./youtube/episodes.json")[process.env.EP].title'); export TITLE=${TITLE:-Primavera P6 in 15 Minutes}
node -e '
const {scenes:s,fps}=require("./src/data/timeline"+(process.env.EP?"-"+process.env.EP:"")+".json"),w=require("fs").writeFileSync;
w(`out/list${process.env.S}.txt`,s.map(x=>`file parts/${x.id}.mp4`).join("\n"));
w(`out/meta${process.env.S}.txt`,`;FFMETADATA1\ntitle=${process.env.TITLE}\n`+s.map(x=>`[CHAPTER]\nTIMEBASE=1/${fps}\nSTART=${x.from}\nEND=${x.from+x.frames}\ntitle=${x.title}`).join("\n"))'
ffmpeg -hide_banner -loglevel error -y -f concat -i out/list$S.txt -i out/mix$S.wav -i out/meta$S.txt -map 0:v -map 1:a -map_metadata 2 -c:v copy -c:a aac -b:a 256k -movflags +faststart $O.mp4
ls -lh $O.mp4
