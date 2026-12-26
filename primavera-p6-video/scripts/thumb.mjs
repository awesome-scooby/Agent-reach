import {createRequire} from 'node:module'; import {resolve} from 'node:path';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}});
await p.goto('file://' + resolve('youtube/thumbnail.html')); await p.evaluate(() => document.fonts.ready); await p.screenshot({path: 'youtube/thumbnail.png'}); await b.close();
