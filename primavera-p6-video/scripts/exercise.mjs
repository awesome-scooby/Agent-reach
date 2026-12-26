// Practice job: 12-activity shop fitout. Same engine as the video; writes exercise/cases.json for the answer key.
import {writeFileSync, mkdirSync} from 'node:fs';
import {schedule} from './cpm.mjs';
const p = (id, type = 'FS', lag = 0) => ({id, type, lag});
const a = (id, name, dur, preds = [], x = {}) => ({id, name, dur, preds, ...x});
export const acts = () => [
  a('S1000', 'Site Handover to Contractor', 0, [], {ms: 'start'}),
  a('S1010', 'Shop Drawings & Approval', 5, [p('S1000')]),
  a('S1020', 'Distribution Board: Order & Deliver', 20, [p('S1010')]),
  a('S1030', 'Light Fittings: Order & Deliver', 15, [p('S1010')]),
  a('S1040', 'Strip-Out & Make Safe', 4, [p('S1000')]),
  a('S1050', 'Builder: Stud Walls', 6, [p('S1040')]),
  a('S1060', 'Electrical Rough-In', 8, [p('S1050', 'SS', 3)]),
  a('S1070', 'Builder: Close Walls & Ceilings', 5, [p('S1050'), p('S1060')]),
  a('S1080', 'Fit-Off: Lights & Outlets', 6, [p('S1030'), p('S1070')]),
  a('S1090', 'Install Distribution Board', 3, [p('S1020'), p('S1070')]),
  a('S1100', 'Test, Inspect & Energize', 3, [p('S1080'), p('S1090')]),
  a('S9000', 'Handover', 0, [p('S1100')], {ms: 'finish'}),
];
const END = 31;
const run = (ch = {}, o = {}) => { const c = acts(); for (const [i, d] of Object.entries(ch)) c.find((x) => x.id === i).dur = d; return schedule(c, {finishBy: END, ...o}); };
// Data date Mon 22-Feb-27. No in-progress activity has an outgoing SS link, so the answer does not depend on P6's SS-lag settings.
const status = {S1000: {as: 0, af: 0}, S1010: {as: 0, af: 5}, S1020: {as: 5, rd: 12}, S1030: {as: 5, rd: 5}, S1040: {as: 0, af: 5}, S1050: {as: 5, af: 11}, S1060: {as: 8, rd: 2}};
const up = {status, dd: 15};
export const cases = {base: run(), board17: run({S1020: 17}), rough11: run({S1060: 11}), update: run({}, up), fitoff4: run({S1080: 4}, up), recover: run({S1090: 2, S1100: 2}, up)};
if (process.argv[1].endsWith('exercise.mjs')) {
mkdirSync('exercise', {recursive: true}); writeFileSync('exercise/cases.json', JSON.stringify(cases, null, 1));
for (const [k, c] of Object.entries(cases)) { console.log(`\n${k}: end ${c.end} ${c.pc} dd ${c.ddDate}`); for (const x of c.rows) console.log(x.id, x.name.padEnd(36), x.dur, x.rd ?? '', x.start, x.finish, 'TF', x.tf, 'FF', x.ff, x.crit ? 'CRIT' : ''); }
}
