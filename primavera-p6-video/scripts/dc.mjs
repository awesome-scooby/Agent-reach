// DC1: a two-hall data centre, electrical contractor's schedule. The worked example in ep5, and the job on the DC practice sheet.
// 5-day calendar, no holidays, so anyone can rebuild it in P6. Same engine as the other episodes (cpm.mjs).
import {writeFileSync} from 'node:fs';
import {schedule} from './cpm.mjs';
const p = (id, type = 'FS', lag = 0) => ({id, type, lag});
const a = (id, name, dur, preds, wbs, x = {}) => ({id, name, dur, preds: preds.map((q) => (typeof q === 'string' ? p(q) : q)), wbs, ...x});
export const days = (() => { const o = [], d = new Date('2027-02-01T00:00:00Z'); while (o.length < 560) { if (d.getUTCDay() % 6) o.push(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); } return o; })();
export const WBS = [{code: 'DC1.1', name: 'Milestones'}, {code: 'DC1.2', name: 'Long-Lead Equipment'}, {code: 'DC1.3', name: 'By Others'}, {code: 'DC1.4', name: 'Shared Power'}, {code: 'DC1.5', name: 'Hall A'}, {code: 'DC1.6', name: 'Hall B'}];
export const acts = () => [
  a('D1000', 'Contract Award', 0, [], 'DC1.1', {ms: 'start'}),
  a('D1010', 'Power Equipment: Approvals', 30, ['D1000'], 'DC1.2'),
  a('D1020', 'Switchgear: Build', 260, ['D1010'], 'DC1.2'),
  a('D1030', 'Switchgear: Factory Test', 5, ['D1020'], 'DC1.2', {lv: 1}),
  a('D1040', 'Switchgear: Deliver', 10, ['D1030'], 'DC1.2'),
  a('D1050', 'UPS: Order, Test, Deliver', 200, ['D1010'], 'DC1.2'),
  a('D1060', 'Busway: Order & Deliver', 120, ['D1010'], 'DC1.2'),
  a('D2010', 'Client: Generators to Site', 295, ['D1000'], 'DC1.3'),
  a('D2020', 'Builder: Power Rooms Ready', 280, ['D1000'], 'DC1.3'),
  a('D2030', 'Builder: Hall A Ready', 285, ['D1000'], 'DC1.3'),
  a('D2040', 'Builder: Hall B Ready', 25, ['D2030'], 'DC1.3'),
  a('D2050', 'Utility: Permanent Power On', 320, ['D1000'], 'DC1.3'),
  a('D3010', 'Install Switchgear', 20, ['D1040', 'D2020'], 'DC1.4'),
  a('D3020', 'Install Generators', 20, ['D2010', 'D2020'], 'DC1.4'),
  a('D3030', 'Install UPS', 15, ['D1050', 'D2020'], 'DC1.4'),
  a('D3040', 'Power Cabling & Site Checks', 15, ['D3010', 'D3020', 'D3030'], 'DC1.4', {lv: 2}),
  a('D3050', 'Power System Start-Up', 15, ['D3040', 'D2050'], 'DC1.4', {lv: 3}),
  a('D4010', 'Hall A: Busway & Cabling', 35, ['D1060', 'D2030'], 'DC1.5'),
  a('D4020', 'Hall A: Cooling Ready (by others)', 50, ['D2030'], 'DC1.5', {lv: 3}),
  a('D4030', 'Hall A: Load Bank Test', 10, ['D3050', 'D4010', 'D4020'], 'DC1.5', {lv: 4}),
  a('D4040', 'Hall A: Integrated Systems Test', 10, ['D4030'], 'DC1.5', {lv: 5}),
  a('D4090', 'Hall A Handover', 0, ['D4040'], 'DC1.1', {ms: 'finish'}),
  a('D5010', 'Hall B: Busway & Cabling', 35, ['D4010', 'D2040'], 'DC1.6'),
  a('D5020', 'Hall B: Cooling Ready (by others)', 50, ['D2040'], 'DC1.6', {lv: 3}),
  a('D5030', 'Hall B: Load Bank Test', 10, ['D5010', 'D5020', 'D4030'], 'DC1.6', {lv: 4}),
  a('D5040', 'Hall B: Integrated Systems Test', 10, ['D5030', 'D4040'], 'DC1.6', {lv: 5}),
  a('D5090', 'Hall B Handover', 0, ['D5040'], 'DC1.1', {ms: 'finish'}),
];
const date = (r) => ({...r, pc: days[r.end - 1], ddDate: days[r.dd], rows: r.rows.map((y) => ({...y, start: days[y.ms === 'finish' ? y.es - 1 : y.es], finish: days[y.ms === 'start' ? y.ef : Math.max(y.ef - 1, 0)]}))});
const edit = (fn) => { const c = acts(); fn((id) => c.find((x) => x.id === id), c); return c; };
const free = date(schedule(acts()));
const E = (r, id) => r.rows.find((x) => x.id === id).ef;
export const by = {D4090: E(free, 'D4090'), D5090: E(free, 'D5090')};
const run = (fn = () => {}, o = {}) => date(schedule(edit(fn), {finishBy: by, ...o}));
const cut = (x, ...ids) => { x.preds = x.preds.filter((q) => !ids.includes(q.id)); };
export const cases = {
  base: run(),
  // one ten-day bar called testing, instead of start-up, load bank and integrated tests
  lump: date(schedule(acts().filter((x) => !/^D5|D4030|D4040/.test(x.id)).map((x) => (x.id === 'D3050' ? {...x, name: 'Testing & Commissioning', dur: 10, lv: undefined, preds: [p('D3040'), p('D4010')]} : x.id === 'D4090' ? {...x, preds: [p('D3050')]} : x)))),
  appr45: run((g) => { g('D1010').dur = 45; }),
  gen20: run((g) => { g('D2010').dur += 20; }),
  noShare: run((g) => { cut(g('D5010'), 'D4010'); cut(g('D5030'), 'D4030'); cut(g('D5040'), 'D4040'); g('D5030').preds.push(p('D3050')); }),
  oneDate: run(() => {}, {finishBy: {D5090: by.D5090}}),
  util40: run((g) => { g('D2050').dur += 40; }),
  utilFix: run((g) => { g('D2050').dur += 40; cut(g('D3050'), 'D2050'); g('D4040').preds.push(p('D2050')); }),
  retest: run((g) => { g('D4030').dur = 15; g('D5030').dur = 15; }), // a week to fix and test again, in each hall
  banks2: run((g) => cut(g('D5030'), 'D4030')), // a second set of load banks
  cool15: run((g) => { g('D4020').dur += 15; }),
};
export {run, edit, date, p, a};
const show = (k, r) => { console.log(`\n${k}: ${r.end} ${r.pc}`); for (const x of r.rows) console.log(x.id, x.name.padEnd(36), String(x.dur).padStart(3), x.start, x.finish, `${x.es}-${x.ef}`, 'TF', x.tf, 'FF', x.ff, x.crit ? '*' : ''); };
if (process.argv[1].endsWith('dc.mjs')) {
  writeFileSync('src/data/dc.json', JSON.stringify({workdays: days, WBS, by, cases}));
  for (const [k, r] of Object.entries(cases)) if (k === 'base' || process.argv.includes(k)) show(k, r); else console.log(k, 'A', r.rows.find((x) => x.id === 'D4090').finish, 'B', r.rows.find((x) => x.id === 'D5090')?.finish);
}
