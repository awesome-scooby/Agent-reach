// youtube/thumbnail.html -> youtube/thumbnail.png; the episode thumbnails are drawn here -> youtube/epN/thumbnail.png
import {createRequire} from 'node:module'; import {resolve} from 'node:path'; import {readFileSync} from 'node:fs';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const R = '#E23B2E', G = '#2F9E62', W = '#F1F4EE', D = '#9DB2B8', B = '#2B6BD6';
const bar = (x, y, w, c, t = '', k = W) => `<rect x="${x}" y="${y}" width="${w}" height="72" fill="${c}"/>${t && `<text x="${x + 22}" y="${y + 53}" font-size="50" fill="${k}">${t}</text>`}`;
const C = JSON.parse(readFileSync('src/data/deep.json')).cost.monthEarly; // Feb to Jul
const art = {
  ep1: ['12 days of float?', 'Really 4.', bar(62, 420, 470, G, 'Fit-off') + bar(850, 560, 368, R, 'Testing') + `<path d="M532 456h90M760 596h90" fill="none" stroke="${W}" stroke-width="9"/><text x="636" y="560" font-size="150" fill="${W}">?</text>`],
  ep2: ['One dropdown', '$152,000 in the wrong month', ['Apr', 'May', 'Jun', 'Jul'].map((m, i) => [m, C[i + 2] / 1230]).map(([m, h], i) => `<rect x="${90 + i * 290}" y="${650 - h}" width="200" height="${h}" fill="${i === 2 ? W : '#2C5461'}"/><text x="${190 + i * 290}" y="700" font-size="42" fill="${D}" text-anchor="middle">${m}</text>`).join('')],
  ep3: ['90% done?', 'Ask how many days are left', bar(62, 440, 700, B, 'Done') + bar(762, 440, 456, R, '12 days to go') + `<path d="M762 400v220" stroke="${W}" stroke-width="9"/><text x="784" y="612" font-size="50" fill="${W}">Today</text>`],
  ep4: ['10 days or 6?', 'Same job, two honest answers', `<text x="62" y="462" font-size="50" fill="${W}">Windows</text><text x="62" y="592" font-size="50" fill="${W}">Collapsed</text>` + bar(330, 410, 888, R, '10') + bar(685, 540, 533, W, '6', '#0D2932')],
  ep5: ['Testing: 10 days?', 'This data center needs 35', bar(62, 420, 330, D, '10', '#0D2932') + bar(62, 550, 1156, R, '35 days') + `<path d="M392 400v110" stroke="${W}" stroke-width="9"/><text x="420" y="474" font-size="50" fill="${W}">5 weeks missing</text>`],
};
const page = ([h, s, g]) => `<!doctype html><meta charset=utf8><style>@font-face{font-family:B;font-weight:700;src:url(data:font/woff2;base64,${readFileSync('public/fonts/barlow-700.woff2').toString('base64')})}
body{margin:0;width:1280px;height:720px;background:#0D2932;color:${W};font:700 84px/.92 B;position:relative;overflow:hidden}h1{position:absolute;left:58px;top:44px;margin:0;font:700 184px/.9 B;white-space:nowrap}p{position:absolute;left:62px;top:240px;margin:0;white-space:nowrap}svg{position:absolute;inset:0;font:700 50px B}</style><h1>${h}</h1><p>${s}</p><svg viewBox="0 0 1280 720">${g}</svg>`;
const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}});
const shot = async (path) => { await p.evaluate(() => document.fonts.ready); await p.screenshot({path}); };
await p.goto('file://' + resolve('youtube/thumbnail.html')); await shot('youtube/thumbnail.png');
for (const [k, a] of Object.entries(art)) { await p.setContent(page(a)); const w = await p.evaluate(() => Math.max(...[...document.querySelectorAll('h1,p')].map((e) => e.getBoundingClientRect().right))); if (w > 1230) console.log(k, 'text too wide', w); await shot(`youtube/${k}/thumbnail.png`); }
await b.close();
