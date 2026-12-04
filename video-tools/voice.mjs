// Usage: node voice.mjs <projectDir> <script.json>
// script.json: { "lines": [ { "id": "v1", "text": "...", "pause": 0.35 } ], "lead": 0.3 }
// Generates assets/voice/<id>.wav (Kokoro bm_george 1.1x), transcribes each, lays lines end to end
// (each line starts `pause` s after the previous ends), writes voice.json (lines + word times)
// and compositions/captions.html (groups of <=3 words, broken at punctuation).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [proj, scriptPath] = process.argv.slice(2);
const script = JSON.parse(fs.readFileSync(scriptPath, "utf8"));
// The HyperFrames CLI launcher from the skill committed in this repo (falls back to a global install).
const repoLaunch = new URL("../.claude/skills/hyperframes/scripts/plugin-cli.mjs", import.meta.url).pathname;
const LAUNCH = fs.existsSync(repoLaunch) ? repoLaunch : path.join(process.env.HOME, ".claude/skills/hyperframes/scripts/plugin-cli.mjs");
// Kokoro TTS uses the system python (pip install kokoro-onnx soundfile); set HYPERFRAMES_PYTHON to override.
const env = { ...process.env };
const run = (args) => execFileSync("node", [LAUNCH, ...args], { cwd: proj, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

fs.mkdirSync(path.join(proj, "assets/voice"), { recursive: true });
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

let t = script.lead ?? 0.3;
const out = { lines: [], words: [] };
script.lines.forEach((line, li) => {
  const wav = `assets/voice/${line.id}.wav`;
  if (!fs.existsSync(path.join(proj, wav)) || script.force) {
    run(["tts", line.text, "--voice", "bm_george", "--speed", "1.1", "-o", wav, "--json"]);
  }
  const dur = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(proj, wav)], { encoding: "utf8" }));
  if (li > 0) t += line.pause ?? 0.35;
  const start = Math.round(t * 100) / 100;
  run(["transcribe", wav, "--model", "small.en", "--json"]);
  const trPath = path.join(proj, "assets/voice/transcript.json");
  let tr = JSON.parse(fs.readFileSync(trPath, "utf8"));
  tr = Array.isArray(tr) ? tr : tr.words || tr.segments || [];
  fs.rmSync(trPath);
  // align script words to transcript tokens by position, merging tokens until the normalized text matches
  const sw = line.text.split(/\s+/).filter(Boolean);
  const tk = tr.filter((w) => norm(w.text));
  let j = 0;
  sw.forEach((word, wi) => {
    const target = norm(word);
    if (j >= tk.length) {
      const last = out.words[out.words.length - 1];
      out.words.push({ text: word, start: last.end, end: last.end + 0.2, line: line.id });
      return;
    }
    let s = tk[j].start, e = tk[j].end, acc = norm(tk[j].text);
    j++;
    while (acc !== target && j < tk.length && target.startsWith(acc + norm(tk[j].text))) {
      acc += norm(tk[j].text); e = tk[j].end; j++;
    }
    out.words.push({ text: word, start: +(start + s).toFixed(2), end: +(start + e).toFixed(2), line: line.id });
  });
  out.lines.push({ id: line.id, text: line.text, start, duration: +dur.toFixed(3), end: +(start + dur).toFixed(2) });
  t = start + dur;
});
fs.writeFileSync(path.join(proj, "voice.json"), JSON.stringify(out, null, 1));

// caption groups
const groups = [];
let g = [];
out.words.forEach((w, i) => {
  const chars = g.reduce((n, x) => n + x.text.length + 1, 0) + w.text.length;
  const gap = g.length ? w.start - g[g.length - 1].end : 0;
  if (g.length && (g.length >= 3 || chars > 20 || gap > 0.25 || /[.,?!:;]$/.test(g[g.length - 1].text))) { groups.push(g); g = []; }
  g.push(w);
});
if (g.length) groups.push(g);
const arr = "[\n" + groups.map((gr) => "        [" + gr.map((w) => `[${JSON.stringify(w.text)}, ${w.start}, ${w.end}]`).join(", ") + "]").join(",\n") + ",\n      ]";
const tpl = fs.readFileSync(new URL("./captions-template.html", import.meta.url), "utf8");
const a = tpl.indexOf("const G = [");
const b = tpl.indexOf("      ];", a) + "      ];".length;
const html = tpl.slice(0, a) + "const G = " + arr + ";" + tpl.slice(b);
fs.mkdirSync(path.join(proj, "compositions"), { recursive: true });
fs.writeFileSync(path.join(proj, "compositions/captions.html"), html.replace(/\/\/ word timings:[^\n]*\n[^\n]*\n/, "// word timings: Kokoro voice lines transcribed with whisper small.en, offset to each line's start.\n"));

out.lines.forEach((l) => console.log(`${l.id} ${l.start}-${l.end}: ${l.text}`));
console.log(out.words.map((w) => `${w.text}@${w.start}`).join(" "));
console.log("speech ends", out.lines[out.lines.length - 1].end);
