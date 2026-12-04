// node gen-index.mjs <projectDir> <totalSeconds> <scene:start:dur> ...
// Writes index.html: concrete ground, scene hosts (graphics lane 0), captions host, voice audio from voice.json.
import fs from "node:fs";
import path from "node:path";
const [proj, total, ...scenes] = process.argv.slice(2);
const voice = JSON.parse(fs.readFileSync(path.join(proj, "voice.json"), "utf8"));
const host = (id, start, dur, lane, kind, z) => `      <div
        id="${id}"
        class="clip"
        data-composition-id="${id}"
        data-composition-src="compositions/${id}.html"
        data-start="${start}"
        data-duration="${dur}"
        data-track-index="${lane}"
        data-track-kind="${kind}"
        data-width="1080"
        data-height="1920"
        style="z-index: ${z}"
      ></div>`;
const hosts = scenes.map((s) => { const [id, st, du] = s.split(":"); return host(id, st, du, 0, "graphics", 2); }).join("\n\n");
const audio = voice.lines.map((l, i) => `      <audio id="vo${i + 1}" class="clip" src="assets/voice/${l.id}.wav" data-duration="${l.duration}" data-start="${l.start}" data-track-index="2" data-volume="1.3"></audio>`).join("\n");
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #e7e3da; }
      #root { width: 100%; height: 100%; position: relative; }
      #ground {
        position: absolute;
        inset: 0;
        background-color: #e7e3da;
        background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>");
      }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
      <div id="ground" data-layout-ignore></div>

${hosts}

${host("captions", 0, total, 1, "captions", 5)}

${audio}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(proj, "index.html"), html);
console.log("index.html written for", proj);
