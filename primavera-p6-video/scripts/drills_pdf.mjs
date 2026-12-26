// src/data/deep.json -> exercise/drill-sheet.pdf (four drills, then the answer key). Every date and total below is read from the calculated cases.
import {createRequire} from 'node:module'; import {readFileSync} from 'node:fs'; import {resolve} from 'node:path';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const X = JSON.parse(readFileSync('src/data/deep.json')), D = X.drill, crew = X.shopCrew, hist = X.shopHist;
const d = (s) => { const x = new Date(s + 'T00:00Z'); return `${String(x.getUTCDate()).padStart(2, '0')}-${x.toLocaleString('en', {month: 'short', timeZone: 'UTC'})}-${String(x.getUTCFullYear()).slice(2)}`; };
const r = (k, id) => D[k].rows.find((x) => x.id === id), fin = (k, id) => d(r(k, id).finish), st = (k, id) => d(r(k, id).start), tf = (k, id) => r(k, id).tf;
const must = (ok, m) => { if (!ok) throw Error('answer key no longer matches the data: ' + m); };
const font = (f, w, n) => `@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(`public/fonts/${f}-${w}.woff2`).toString('base64')})}`;
const num = (h) => h.startsWith('#'), T = (head, rows) => `<table><tr>${head.map((h) => `<th${num(h) ? ' class=n' : ''}>${h.replace('#', '')}`).join('')}</tr>${rows.map((q) => `<tr>${q.map((v, i) => `<td${num(head[i]) ? ' class=n' : ''}>${v}`).join('')}</tr>`).join('')}</table>`;
const result = (k, ids, rem) => T(['ID', 'Activity', rem ? '#Rem.' : '#Dur.', 'Start', 'Finish', '#Total float'], ids.map((id) => { const x = r(k, id); return [id, x.name, rem ? x.rd : x.dur, x.ms === 'finish' ? '' : d(x.start) + (x.started || x.done ? ' A' : ''), d(x.finish) + (x.done ? ' A' : ''), `<b>${x.tf ?? ''}</b>`]; }));
const rate = 85, name = (id) => r('base', id).name, load = Object.entries(crew).map(([id, c]) => ({id, c, dur: r('base', id).dur, h: c * r('base', id).dur * 8}));
const H = load.reduce((s, x) => s + x.h, 0), money = (n) => '$' + Math.round(n).toLocaleString('en-US'), peak = Math.max(...hist);
const bd = r('base', 'S1020'), feb = 30000 * (20 - bd.es) / bd.dur; // February 2027 has 20 working days
must(H === 496 && peak === 5 && hist.indexOf(5) === 25 && feb === 22500 && fin('base', 'S1020') === '05-Mar-27', 'drill 2');
must(tf('base', 'S1080') === 2 && tf('noLink', 'S1080') === 5 && D.noLink.pc === D.base.pc, 'drill 1 link');
must(load.find((x) => x.id === 'S1080').h === 144 && 144 / 32 === 4.5, 'fit-off hours');
must(d(D.ssOnly.pc) === '16-Mar-27' && d(D.ssFf.pc) === '17-Mar-27', 'drill 1 overlap');
must(fin('retained', 'S1070') === '01-Mar-27' && fin('override', 'S1070') === '25-Feb-27' && D.retained.pc === D.up1.pc && D.override.pc === D.up1.pc && d(D.up1.pc) === '17-Mar-27', 'drill 3');
must(d(D.up2.pc) === '17-Mar-27' && ['S1020', 'S1080'].every((i) => tf('up2', i) === -2), 'drill 3 second update');
must(d(D.sign8.pc) === '17-Mar-27' && d(D.sign12.pc) === '18-Mar-27', 'drill 4');
const status = (k) => T(['ID', 'Activity', 'Actual start', 'Actual finish', '#Remaining days'], D[k].rows.filter((x) => x.started || x.done).map((x) => [x.id, x.name, d(x.start), x.done ? (x.ms ? '' : d(x.finish)) : 'in progress', x.done ? 0 : x.rd]));
const html = `<meta charset=utf8><title>Primavera P6 deep dives: drill sheet</title><style>${font('inter', 400, 'I')}${font('inter', 600, 'I')}${font('barlow', 700, 'B')}
@page{size:A4;margin:16mm 17mm}*{box-sizing:border-box}body{font:10.3pt/1.5 I;color:#14262D;margin:0}h1{font:700 30pt/1 B;margin:0 0 3mm}h2{font:700 17pt/1.1 B;margin:7mm 0 2mm;break-after:avoid}p{margin:0 0 2.5mm}
table{border-collapse:collapse;width:100%;font-size:9.2pt;margin:2mm 0 3mm;break-inside:avoid}th{text-align:left;font-weight:600;border-bottom:1.5px solid #14262D;padding:1.2mm 1.5mm}td{border-bottom:1px solid #CDD6D9;padding:1.1mm 1.5mm;font-variant-numeric:tabular-nums}.n{text-align:right}
ol{padding-left:5mm;margin:0 0 2mm}li{margin-bottom:2mm}.pb{break-before:page}b{font-weight:600}.a{break-inside:avoid}</style>
<h1>Drill sheet: four deep dives</h1>
<p>These drills use the 12-activity shop fitout, <b>SHOP</b>, from the first practice sheet. You need two saved versions of it:</p>
<ol><li><b>SHOP-PLAN:</b> the plan after step 2 of the first sheet. Data date ${d(D.base.rows[0].start)}, handover ${d(D.base.pc)}, with Finish On or Before ${d(D.base.pc)} set on Handover.</li><li><b>SHOP-UPDATE:</b> the update after step 4. Data date ${d(D.up1.ddDate)}, handover ${d(D.up1.pc)}. Don't include the recovery changes from step 5.</li></ol>
<p>Copy the project before each drill, so you always start clean. Write your prediction down before you press F9. The answers start on page 3.</p>
<h2>Drill 1. Logic and float</h2><p>Start from SHOP-PLAN each time.</p><ol><li>Delete the link from Fit-Off (S1080) to Test (S1100). What happens to handover, and to Fit-Off's float? Then put the link back.</li><li>The builder is slow. Change Stud Walls (S1050) from 6 days to <b>14</b>. When do Stud Walls and Rough-In (S1060) finish? What's wrong with that?</li><li>Keep the 14 days, and add a second link from Stud Walls to Rough-In: <b>FF +1d</b>. When does Rough-In finish now, and where does handover go?</li></ol>
<h2>Drill 2. Crews and cost</h2><p>Start from SHOP-PLAN. Create a labor resource called Electrician at <b>$${rate} an hour</b>, 8 hours a day. Set these activities to Fixed Duration & Units/Time while you load them.</p>
${T(['ID', 'Activity', '#Days', '#Electricians', '#Units per day'], load.map((x) => [x.id, name(x.id), x.dur, x.c, x.c * 8 + 'h']))}
<ol><li>What are the total hours and the total labor cost?</li><li>What is the biggest crew you need, and on which day?</li><li>Set Fit-Off to <b>Fixed Units</b>, then put 4 people on it. How long does it take?</li><li>Add a <b>$30,000</b> expense to the distribution board (S1020). How much of it lands in February with the accrual type End of Activity? How much with Uniform Over Activity?</li></ol>
<h2 class=pb>Drill 3. Updates</h2><p>Start from SHOP-UPDATE.</p><ol><li>The builder started closing walls early. Give S1070 an actual start of <b>${st('retained', 'S1070')}</b> and <b>${r('retained', 'S1070').rd} days</b> remaining. Rough-In still has ${r('retained', 'S1060').rd} days to go. Schedule with <b>Retained Logic</b>. When do the walls finish?</li><li>Change the option to <b>Progress Override</b> and schedule again. When do they finish now? Which answer do you trust?</li></ol>
<p>Now go back to a clean copy of SHOP-UPDATE. Two more weeks have passed. Move the data date to <b>${d(D.up2.ddDate)}</b> and enter this progress:</p>
${status('up2')}
<ol start=3><li>Press F9 with Retained Logic. Where is handover? How much float does the site path have, compared with the last update?</li><li>Write your update in four sentences: where handover is, what changed, what is driving it, and what you need.</li></ol>
<h2>Drill 4. Delay analysis</h2><p>Start from SHOP-UPDATE, data date ${d(D.up1.ddDate)}. That morning, the client asks for a new circuit for an illuminated sign. Add this fragnet:</p>
${T(['ID', 'Activity', '#Days', 'Predecessors'], [['V0100', 'V01: Sign Circuit Design', 2, 'none (starts at the data date)'], ['V0110', 'V01: Sign Driver Delivery', '8', 'V0100 FS'], ['V0120', 'V01: Install Sign Circuit', 2, 'V0110 FS, S1070 FS'], ['S1100', 'Test, Inspect & Energize (existing)', 3, 'add V0120 FS']])}
<ol><li>Handover before the change is ${d(D.up1.pc)}. Where is it after the change?</li><li>The supplier now says the driver takes <b>12 days</b>, not 8. Where is handover?</li><li>How many extra days do you ask for in each case?</li><li>Handover was already 2 days late before the client asked. What do you say about those 2 days?</li></ol>
<h1 class=pb>Answer key</h1>
<h2>Drill 1. Logic and float</h2><p><b>1. Handover stays at ${d(D.noLink.pc)}. Fit-Off's float goes from ${tf('base', 'S1080')} days to ${tf('noLink', 'S1080')}.</b> Fit-Off has lost its only successor, so P6 thinks it can drift to the end of the job.</p>
<p><b>2. Stud Walls finish ${fin('ssOnly', 'S1050')}. Rough-In still finishes ${fin('ssOnly', 'S1060')}.</b> That's three working days before the walls it runs through are built. Start to start controls the start only. Handover moves to ${d(D.ssOnly.pc)}, but that date is too good.</p>
<p><b>3. Rough-In finishes ${fin('ssFf', 'S1060')}, one day after the walls. Handover is ${d(D.ssFf.pc)}, 2 days late.</b> P6 also moves the start of Rough-In to ${st('ssFf', 'S1060')}, because it keeps the 8 days together.</p>
${result('ssFf', ['S1050', 'S1060', 'S1070', 'S1080', 'S1090', 'S1100', 'S9000'])}
<div class=a><h2>Drill 2. Crews and cost</h2><p><b>1. ${H} hours, ${money(H * rate)}.</b></p>${T(['ID', 'Activity', '#Hours', '#Cost'], load.map((x) => [x.id, name(x.id), x.h, money(x.h * rate)]))}
<p><b>2. ${peak} electricians, on 08-Mar-27 only.</b> It's the last day of Fit-Off (3 people) and the first day of the board installation (2 people).</p>
<p><b>3. 4.5 days.</b> Fit-Off is 144 hours. Four people do 32 hours a day.</p>
<p><b>4. End of Activity: nothing in February.</b> The whole $30,000 lands on ${fin('base', 'S1020')}. <b>Uniform Over Activity: ${money(feb)} in February</b>, because 15 of its 20 days are in that month. If you pay on delivery, only the first one is right.</p></div>
<div class=pb><h2 style="margin-top:0">Drill 3. Updates</h2><p><b>1. Retained Logic: the walls finish ${fin('retained', 'S1070')}.</b> The last ${r('retained', 'S1070').rd} days wait until Rough-In is done on ${fin('retained', 'S1060')}.</p>
<p><b>2. Progress Override: they finish ${fin('override', 'S1070')}.</b> P6 ignores the link and lets the builder carry on. Trust the first answer, unless the site can explain how walls get closed over unfinished cable. Handover is ${d(D.up1.pc)} both ways, because the distribution board still drives it.</p>
<p><b>3. Handover holds at ${d(D.up2.pc)}, still 2 days late.</b> But the site path went from ${tf('up1', 'S1080')} float to ${tf('up2', 'S1080')}. Closing the walls took a day longer, and Fit-Off needs a day more than planned. Now two paths are 2 days late, and fixing the board alone won't recover the job.</p>
${result('up2', ['S1020', 'S1070', 'S1080', 'S1090', 'S1100', 'S9000'], true)}
<p><b>4. One way to write it:</b> Handover is forecast for ${d(D.up2.pc)}, 2 working days late, the same as last time. Since then, fit-off has slipped by 2 days. Two things now drive the date: the distribution board and fit-off. We need the board on site by ${fin('up2', 'S1020')} to hold this date, and your approval for weekend work if you want the 2 days back.</p></div>
<div class=a><h2>Drill 4. Delay analysis</h2><p><b>1. No change: ${d(D.sign8.pc)}.</b> The sign work fits beside the board, which is still the longest path.</p>
<p><b>2. ${d(D.sign12.pc)}, one day later.</b> The delivery grew by 4 days, and handover moved by 1. The other 3 days were float.</p>
${result('sign12', ['V0100', 'V0110', 'V0120', 'S1090', 'S1100', 'S9000'], true)}
<p><b>3. None with 8 days, and one with 12.</b> You may still be owed the cost of the sign work in both cases. Check your contract, and check its notice deadline first.</p>
<p><b>4. Say they were there before the change, and that you aren't claiming them.</b> They come from the late distribution board. Leaving them out for someone else to find is worse.</p></div>
<div class=a><h2>If your dates don't match</h2><ol><li>Everything is a day out: check the 5-day calendar, and that durations are in days.</li><li>Your float is never negative: the Finish On or Before constraint on Handover is missing.</li><li>The walls finish ${fin('override', 'S1070')} in drill 3: you're on Progress Override. Look in Schedule, then Options.</li><li>The sign circuit has no effect with 12 days: check the link from V0120 to S1100.</li></ol></div>
<p style="font-size:8.5pt;color:#4A5F67;margin-top:5mm">The job, rates and crews are made up for teaching. Dates were calculated by a separate critical path program and checked by a second method, not taken from P6. Primavera P6 is a trademark of Oracle. This sheet isn't affiliated with Oracle.</p>`;
const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.pdf({path: resolve('exercise/drill-sheet.pdf'), preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:right;padding-right:17mm;color:#4A5F67">Page <span class=pageNumber></span></div>'}); await b.close();
