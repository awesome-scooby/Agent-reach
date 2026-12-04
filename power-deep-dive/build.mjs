// node build.mjs  — run after voice.json exists (node ../video-tools/voice.mjs . script.json)
// 1. compositions/plan.html  = src/plan.src.html with voice timings injected (every animation keys off a spoken word)
// 2. index.html               = 1920x1080 root: ground, plan host, voice lines, music bed, sound effects
// 3. renders/power-deep-dive.srt and CHAPTERS.txt (YouTube chapters)
import fs from "node:fs";

const voice = JSON.parse(fs.readFileSync(process.env.VOICE || "voice.json", "utf8"));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const lines = Object.fromEntries(voice.lines.map((l) => [l.id, [l.start, l.end]]));
const words = {};
for (const w of voice.words) (words[w.line] ||= []).push([norm(w.text), Math.round(w.start * 100) / 100]);
const lastEnd = voice.lines[voice.lines.length - 1].end;
const TOTAL = Math.ceil((lastEnd + 4.0) * 10) / 10;

// anchors, same rules as in the composition
const S = (id) => lines[id][0];
const W = (id, w, n = 1) => {
  let c = 0;
  for (const [x, s] of words[id] || []) if (x === norm(w) && ++c === n) return s;
  throw new Error(`no anchor ${id} "${w}"`);
};

// ---- 1. composition
const src = fs.readFileSync("src/plan.src.html", "utf8");
const inject = `const V = ${JSON.stringify({ lines, words, total: TOTAL })};`;
fs.writeFileSync("compositions/plan.html", src.replace("/*VOICE*/", inject));

// ---- 2. index.html
// effects: [file, time, volume]; peaks land on the picture (most clips peak ~30-60 ms in)
const sfx = [
  ["glitch-1.mp3", W("c01-2", "blinks"), 0.5],
  ["pop.mp3", W("c02-1", "UPS"), 0.45],
  ["whoosh-short.mp3", S("c02-2") - 0.15, 0.35],
  ["pop.mp3", W("c04-1", "generators"), 0.45],
  ["whoosh.mp3", S("c05-1") - 0.15, 0.3],
  ["click.mp3", W("c05-4", "moves"), 0.6],
  ["click-soft.mp3", W("c05-5", "moves"), 0.6],
  ["whoosh-short.mp3", S("c06-1") - 0.15, 0.35],
  ["pop.mp3", W("c06-4", "switchgear"), 0.4],
  ["pop.mp3", W("c06-5", "Transformers"), 0.4],
  ["whoosh.mp3", S("c07-3") - 0.15, 0.3],
  ["glitch-2.mp3", W("c08-3", "fails"), 0.4],
  ["click.mp3", W("c09-4", "fails"), 0.5],
  ["impact-bass-1.mp3", W("c10-5", "two"), 0.55],
  ["whoosh-short.mp3", S("c11-3") - 0.15, 0.35],
  ["click.mp3", W("c12-2", "trip"), 0.6],
  ["whoosh.mp3", S("c13-1") - 0.15, 0.3],
];
fs.mkdirSync("assets/sfx", { recursive: true });
const SFXDIR = "../.claude/skills/media-use/audio/assets/sfx";
for (const [f] of sfx) if (!fs.existsSync(`assets/sfx/${f}`)) fs.copyFileSync(`${SFXDIR}/${f}`, `assets/sfx/${f}`);
const dur = (f) => {
  const m = JSON.parse(fs.readFileSync(`${SFXDIR}/manifest.json`, "utf8"));
  return m[f.replace(/\.mp3$/, "")]?.duration || 2.0;
};
const r2 = (x) => Math.round(x * 100) / 100;
const voiceTags = voice.lines
  .map((l, i) => `      <audio id="vo${i + 1}" class="clip" src="assets/voice/${l.id}.wav" data-start="${l.start}" data-duration="${l.duration}" data-track-index="2" data-volume="1.3"></audio>`)
  .join("\n");
const sfxTags = sfx
  .map(([f, t, v], i) => `      <audio id="fx${i + 1}" class="clip" src="assets/sfx/${f}" data-start="${r2(Math.max(0, t - 0.03))}" data-duration="${r2(Math.min(dur(f), 3))}" data-track-index="4" data-volume="${v}"></audio>`)
  .join("\n");
const index = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1920px; height: 1080px; overflow: hidden; background: #e7e3da; }
      #root { width: 100%; height: 100%; position: relative; }
      #ground {
        position: absolute; inset: 0; background-color: #e7e3da;
        background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>");
      }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1920" data-height="1080">
      <div id="ground" data-layout-ignore></div>

      <div id="plan" class="clip" data-composition-id="plan" data-composition-src="compositions/plan.html"
        data-start="0" data-duration="${TOTAL}" data-track-index="0" data-track-kind="graphics"
        data-width="1920" data-height="1080" style="z-index: 2"></div>

${voiceTags}

      <audio id="bgm" class="clip" src="assets/bgm/bed.wav" data-start="0" data-duration="${TOTAL}" data-track-index="3" data-volume="0.1"></audio>

${sfxTags}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync("index.html", index);

// ---- 3. subtitles (.srt): groups of up to 8 words / 42 chars, broken at sentence punctuation
const fmt = (t) => {
  const ms = Math.round(t * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`;
};
const cues = [];
let cur = [];
const flush = () => { if (cur.length) cues.push(cur), (cur = []); };
voice.words.forEach((w, i) => {
  const next = voice.words[i + 1];
  cur.push(w);
  const text = cur.map((x) => x.text).join(" ");
  const gap = next ? next.start - w.end : 9;
  if (/[.?!]$/.test(w.text) || (/[,:;]$/.test(w.text) && cur.length >= 4) || cur.length >= 8 || text.length >= 38 || gap > 0.45 || !next || next.line !== w.line && gap > 0.3) flush();
});
flush();
const srt = cues.map((c, i) => {
  const end = Math.min(c[c.length - 1].end + 0.25, cues[i + 1] ? cues[i + 1][0].start : 1e9);
  return `${i + 1}\n${fmt(c[0].start)} --> ${fmt(end)}\n${c.map((x) => x.text).join(" ")}\n`;
}).join("\n");
fs.mkdirSync("renders", { recursive: true });
fs.writeFileSync("renders/power-deep-dive.srt", srt);

// ---- YouTube chapters
const names = ["How hard can it be?", "Step 1: the grid", "Fix 1: the UPS", "The catch: battery time", "Fix 2: generators",
  "The transfer switch", "Scale up: the switchroom", "The last metre", "Single points of failure", "Fix 3: N+1", "Fix 4: 2N",
  "Dual-corded servers", "Selectivity", "Test everything", "The rule"];
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const chap = names.map((n, i) => `${i === 0 ? "0:00" : mmss(Math.max(0, S(`c${String(i).padStart(2, "0")}-1`) - 0.6))} ${n}`).join("\n");
fs.writeFileSync("CHAPTERS.txt", chap + "\n");
console.log(`total ${TOTAL}s (${mmss(TOTAL)}); ${voice.lines.length} lines; ${cues.length} subtitle cues; ${sfx.length} effects`);
console.log(chap);
