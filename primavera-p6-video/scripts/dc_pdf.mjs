// src/data/dc.json -> exercise/data-center-sheet.pdf (the DC1 job, seven tasks, then the answer key). Every date is read from the calculated cases.
import {createRequire} from 'node:module'; import {readFileSync} from 'node:fs'; import {resolve} from 'node:path';
const {chromium} = createRequire('/opt/node22/lib/node_modules/')('playwright');
const X = JSON.parse(readFileSync('src/data/dc.json')), K = X.cases;
const d = (s) => { const x = new Date(s + 'T00:00Z'); return `${String(x.getUTCDate()).padStart(2, '0')}-${x.toLocaleString('en', {month: 'short', timeZone: 'UTC'})}-${String(x.getUTCFullYear()).slice(2)}`; };
const font = (f, w, n) => `@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(`public/fonts/${f}-${w}.woff2`).toString('base64')})}`;
const num = (h) => h.startsWith('#'), T = (head, rows) => `<table><tr>${head.map((h) => `<th${num(h) ? ' class=n' : ''}>${h.replace('#', '')}`).join('')}</tr>${rows.map((q) => `<tr>${q.map((v, i) => `<td${num(head[i]) ? ' class=n' : ''}>${v}`).join('')}</tr>`).join('')}</table>`;
const r = (k, id) => K[k].rows.find((x) => x.id === id), fin = (k, id) => d(r(k, id).finish), tf = (k, id) => r(k, id).tf, ls = (id) => d(X.workdays[r('base', id).lrs]);
const must = (ok, m) => { if (!ok) throw Error('answer key no longer matches the data: ' + m); };
const both = (k) => fin(k, 'D4090') + ' and ' + fin(k, 'D5090');
must(both('base') === '07-Jul-28 and 21-Jul-28' && K.base.rows.length === 27, 'build');
must(ls('D1050') === '05-Jul-27' && ls('D1060') === '04-Oct-27', 'order by');
must(both('cool15') === both('base') && tf('base', 'D4020') === 20 && tf('cool15', 'D4020') === 5, 'cooling');
must(both('gen20') === '21-Jul-28 and 04-Aug-28' && tf('base', 'D2010') === 10, 'generators');
must(both('noShare') === '07-Jul-28 and 14-Jul-28' && d(r('noShare', 'D5030').start) === '19-Jun-28' && fin('noShare', 'D4030') === '23-Jun-28', 'links');
must(both('retest') === '14-Jul-28 and 04-Aug-28', 'retest');
must(both('util40') === '04-Aug-28 and 18-Aug-28' && both('utilFix') === both('base') && tf('utilFix', 'D2050') === 5, 'utility');
must(tf('oneDate', 'D4090') === 10 && tf('base', 'D4090') === 0, 'constraint');
const result = (k, ids) => T(['ID', 'Activity', '#Days', 'Start', 'Finish', '#Total float'], ids.map((id) => { const x = r(k, id); return [id, x.name, x.dur, x.ms === 'finish' ? '' : d(x.start), x.ms === 'start' ? '' : d(x.finish), x.tf]; }));
const lv = ['Factory Test', 'Site Checks', 'Start-Up', 'Load Bank Test', 'Integrated Systems Test'];
const build = X.WBS.flatMap((w) => [[`<b>${w.code}</b>`, `<b>${w.name}</b>`, '', '', ''], ...K.base.rows.filter((x) => x.wbs === w.code).map((x) => [x.id, x.name + (x.ms ? ` (${x.ms} milestone)` : ''), x.dur, x.preds.map((q) => q.id).join(', ') || 'none', x.lv ? 'L' + x.lv : ''])]);
const html = `<meta charset=utf8><title>Primavera P6 for data centers: practice sheet</title><style>${font('inter', 400, 'I')}${font('inter', 600, 'I')}${font('barlow', 700, 'B')}
@page{size:A4;margin:16mm 17mm}*{box-sizing:border-box}body{font:10.3pt/1.5 I;color:#14262D;margin:0}h1{font:700 30pt/1 B;margin:0 0 3mm}h2{font:700 17pt/1.1 B;margin:7mm 0 2mm;break-after:avoid}p{margin:0 0 2.5mm}
table{border-collapse:collapse;width:100%;font-size:9.2pt;margin:2mm 0 3mm;break-inside:avoid}th{text-align:left;font-weight:600;border-bottom:1.5px solid #14262D;padding:1.2mm 1.5mm}td{border-bottom:1px solid #CDD6D9;padding:1.1mm 1.5mm;font-variant-numeric:tabular-nums}.n{text-align:right}
ol{padding-left:5mm;margin:0 0 2mm}li{margin-bottom:2mm}.pb{break-before:page}b{font-weight:600}.a{break-inside:avoid}.t td{padding:.75mm 1.5mm}</style>
<h1>Data center practice sheet</h1>
<p>Build a two-hall data center, <b>DC1</b>, from the electrical contractor's side. Then break it seven ways. Write your prediction down before you press F9. The answers start on page 3.</p>
<h2>Build the job</h2>
<ol><li>Make a new project, <b>DC1</b>. Planned start and data date: <b>01-Feb-27</b>. Use a 5-day, 8-hour calendar with <b>no holidays</b>, and make it the default for new activities.</li><li>Add the six WBS elements and 27 activities on page 2. Every link is Finish to Start with no lag.</li><li>Press F9. Then set <b>Finish On or Before ${fin('base', 'D4090')}</b> on Hall A Handover, and <b>${fin('base', 'D5090')}</b> on Hall B Handover. Press F9 again.</li><li>Make an activity code for commissioning level, assign the last column, and group by it.</li></ol>
<div class=a><h2>Seven tasks</h2><p>Copy the project first. Go back to a clean copy before each task.</p>
<ol><li><b>Order dates.</b> Add the Late Start column. What is the last day you can order the UPS? And the busway?</li><li><b>Late cooling.</b> Hall A's cooling will be 3 weeks late. Change D4020 to 65 days. What moves?</li><li><b>Late generators.</b> The client's generators will be 4 weeks late. Change D2010 to 315 days. How late is each hall?</li><li><b>Missing links.</b> Delete three links: D4010 to D5010, D4030 to D5030, and D4040 to D5040. Then link D3050 to D5030. What is wrong with the new Hall B date?</li><li><b>Failed first tests.</b> Give D4030 and D5030 15 days each. Why does Hall B move further than Hall A?</li><li><b>Late utility.</b> Permanent power will be 8 weeks late. Change D2050 to 360 days. How late is each hall? Now win the time back by moving one link. What has to be agreed first?</li><li><b>One date only.</b> Remove the constraint from Hall A Handover. What does its float say now, and why is that dangerous?</li></ol></div>
<h2 class=pb>The job: DC1</h2>
<div class=t>${T(['ID', 'Activity', '#Days', 'Predecessors', 'Level'], build)}</div>
<p style="font-size:9pt">${lv.map((x, i) => `L${i + 1} ${x}`).join('. ')}. Names vary, so use the ones in your specification.</p>
<p><b>Check:</b> Hall A Handover ${fin('base', 'D4090')}, Hall B Handover ${fin('base', 'D5090')}, both with 0 float. If yours differ, go to the last page before you start the tasks.</p>
<h1 class=pb>Answer key</h1>
<h2>1. Order dates</h2><p><b>UPS: ${ls('D1050')}. Busway: ${ls('D1060')}.</b> One day later, and handover moves. That's the last day, not a good day. Leave time for a slow answer from the supplier.</p>
<h2>2. Late cooling</h2><p><b>Handover doesn't move.</b> Hall A's cooling had ${tf('base', 'D4020')} days of float and now has ${tf('cool15', 'D4020')}. Lose one more week, and there's none left.</p>
<h2>3. Late generators</h2><p><b>Hall A ${fin('gen20', 'D4090')}, Hall B ${fin('gen20', 'D5090')}. Both are 2 weeks late.</b> The generators had 2 weeks of float, so only the other 2 weeks reach handover. The client buys them, so record the date you were promised and the date they came.</p>
${result('gen20', ['D2010', 'D3020', 'D3040', 'D3050', 'D4030', 'D4040', 'D4090', 'D5090'])}
<div class=a><h2>4. Missing links</h2><p><b>Hall B shows ${fin('noShare', 'D5090')}, a week early, and it can't happen.</b> The load bank tests overlap from ${d(r('noShare', 'D5030').start)} to ${fin('noShare', 'D4030')}, with one set of load banks. The integrated tests overlap too, with one commissioning team. P6 gives no warning.</p></div>
<div class=a><h2>5. Failed first tests</h2><p><b>Hall A ${fin('retest', 'D4090')}, 1 week late. Hall B ${fin('retest', 'D5090')}, 2 weeks late.</b> Hall B waits for the load banks to leave Hall A, then needs its own extra week.</p>
${result('retest', ['D4030', 'D4040', 'D4090', 'D5030', 'D5040', 'D5090'])}</div>
<div class=a><h2>6. Late utility</h2><p><b>Hall A ${fin('util40', 'D4090')}, Hall B ${fin('util40', 'D5090')}. Both are 4 weeks late</b>, because the utility had 4 weeks of float.</p>
<p><b>To recover, delete the link from D2050 to D3050, and link D2050 to D4040.</b> Both halls go back to ${both('utilFix')}, and the utility has ${tf('utilFix', 'D2050')} days of float left. The engineer and the client must agree to start-up and load bank tests on generator power. Check the fuel, the noise limits, and the hours your permit allows. Then send your notice anyway.</p>
${result('utilFix', ['D2050', 'D3040', 'D3050', 'D4030', 'D4040', 'D4090', 'D5040', 'D5090'])}</div>
<div class=a><h2>7. One date only</h2><p><b>Hall A Handover shows ${tf('oneDate', 'D4090')} days of float.</b> P6 now measures it against the end of the whole job, which is Hall B. The contract date for Hall A hasn't moved. If someone uses those 10 days, Hall A is 2 weeks late.</p></div>
<div class=a><h2>If your dates don't match</h2><ol><li>Everything is out by a few days: check for holidays in the calendar, and that durations are in days.</li><li>Hall B is a week early: one of the three links between the halls is missing.</li><li>A handover has no float value of 0: check its Finish On or Before date.</li><li>Float is 1 day out: check that the constraint is at the end of the working day, not the start.</li></ol></div>
<p style="font-size:8.5pt;color:#4A5F67;margin-top:5mm">The job, durations and dates are made up for teaching. Lead times change, so get your own quotes. Dates were calculated by a separate critical path program and checked by a second method, not taken from P6. Primavera P6 is a trademark of Oracle. This sheet isn't affiliated with Oracle.</p>`;
const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.pdf({path: resolve('exercise/data-center-sheet.pdf'), preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:right;padding-right:17mm;color:#4A5F67">Page <span class=pageNumber></span></div>'}); await b.close();
