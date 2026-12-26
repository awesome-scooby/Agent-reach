// Schedule cases for the four deep-dive episodes and their drills. Same engine as episode 0 (cpm.mjs).
import {writeFileSync} from 'node:fs';
import {activities, schedule, workdays, histogram} from './cpm.mjs';
import {acts as shop} from './exercise.mjs';
const p = (id, type = 'FS', lag = 0) => ({id, type, lag});
const END = 123, by = {finishBy: END};
const net = () => { const c = activities(); c.find((x) => x.id === 'A5010').preds.push(p('A5000')); return c; };
const edit = (c, fn) => { fn((id) => c.find((x) => x.id === id)); return c; };
const J = {}; // Harbour Street cases
// 1. Logic and float
J.base = schedule(net(), by);
J.noLink = schedule(edit(net(), (g) => { g('A6000').preds = g('A6000').preds.filter((q) => q.id !== 'A5010'); }), by);
const slowTray = (ff) => edit(net(), (g) => { g('A3000').dur = 20; if (ff) g('A3020').preds.push(p('A3000', 'FF', 2)); });
J.ssOnly = schedule(slowTray(false), by); J.ssFf = schedule(slowTray(true), by);
J.room10 = schedule(edit(net(), (g) => { g('A2020').dur = 25; }), by);
J.slab3 = schedule(edit(net(), (g) => { g('A2010').dur = 33; }), by);
const lateFab = () => edit(net(), (g) => { g('A1020').dur = 60; });
J.fabLate = schedule(lateFab(), by); J.fabMand = schedule(lateFab(), {...by, mand: {A1025: 95}});
// 3. Updates (no variation in this story)
const S1 = {A1000: {as: 0, af: 0}, A1010: {as: 0, af: 15}, A1020: {as: 15, rd: 12}, A1030: {as: 15, af: 45}, A2000: {as: 0, af: 10}, A2010: {as: 10, af: 43}, A2020: {as: 43, rd: 5}, A3000: {as: 43, af: 53}, A3020: {as: 48, rd: 7}};
J.up1 = schedule(net(), {...by, status: S1, dd: 53});
J.honest = schedule(net(), {...by, status: {...S1, A3020: {as: 48, rd: 12}}, dd: 53}); // 30% done in 5 days is about 12 to go, not 7
const S2 = {...S1, A1020: {as: 15, af: 67}, A1025: {as: 67, rd: 24}, A2020: {as: 43, af: 58}, A3010: {as: 53, af: 64}, A3020: {as: 48, af: 61}, A3030: {as: 61, rd: 2}, A4010: {as: 64, af: 72}};
J.up2 = schedule(net(), {...by, status: S2, dd: 73});
J.up2fix = schedule(edit(net(), (g) => { g('A4020').dur = 3; g('A5000').dur = 13; }), {...by, status: S2, dd: 73});
const oos = {...S1, A3030: {as: 50, rd: 8}};
J.retained = schedule(net(), {...by, status: oos, dd: 53}); J.override = schedule(net(), {...by, status: oos, dd: 53, override: true});
// 4. Delay windows. V03 is the client's change; the factory works for the contractor.
const vo = () => { const c = net(); c.push({id: 'V3010', name: 'V03: Revised Drawings', dur: 5, preds: [], wbs: 'HSO.2', frag: true}, {id: 'V3020', name: 'V03: Fabricate EV Cubicle', dur: 10, preds: [p('V3010'), p('A1020')], wbs: 'HSO.2', frag: true}); c.find((x) => x.id === 'A1025').preds.push(p('V3020')); return c; };
const W2 = {...S1, A1020: {as: 15, af: 65}, V3010: {as: 53, af: 58}, V3020: {as: 65, rd: 2}, A2020: {as: 43, af: 58}, A3010: {as: 53, af: 63}, A3020: {as: 48, af: 61}, A3030: {as: 61, rd: 4}, A4010: {as: 63, af: 71}};
J.win1 = J.up1; J.win2 = schedule(vo(), {...by, status: W2, dd: 73});
const W3 = {...W2, V3020: {as: 65, af: 75}, A1025: {as: 75, rd: 10}, A3030: {as: 61, af: 77}, A2030: {as: 77, af: 87}, A5000: {as: 87, rd: 4}};
J.win3 = schedule(vo(), {...by, status: W3, dd: 98});
const W4 = {...W3, A1025: {as: 75, af: 108}, A5000: {as: 87, af: 102}, A5010: {as: 102, af: 110}, A6030: {as: 102, af: 112}, A4000: {as: 108, af: 113}, A4020: {as: 113, af: 116}, A6000: {as: 116, af: 121}, A6010: {as: 121, af: 123}, A6020: {as: 123, af: 133}};
J.win4 = schedule(vo(), {...by, status: W4, dd: 133});
J.winHis = schedule(net(), {...by, status: Object.fromEntries(Object.entries(W2).filter(([k]) => k[0] !== 'V').concat([['A1025', {as: 65, rd: 22}]])), dd: 73}); // window 2 without the variation

// As-built durations with logic, then the client's change taken out (collapsed as-built)
const built = (v) => { const c = edit(v ? vo() : net(), (g) => { for (const [i, d] of Object.entries({A1025: 33, A2010: 33, A3020: 13, A3030: 16, A4020: 3})) g(i).dur = d; }); if (v) c.find((x) => x.id === 'V3010').preds = [p('A1000', 'FS', 53)]; return c; };
J.asBuilt = schedule(built(true), by); J.collapsed = schedule(built(false), by);
// 2. Seven electricians: what leveling does (delay only), and three people on the boards instead of four (256 h is 10.7 days)
J.level7 = schedule(edit(net(), (g) => { g('A5010').preds.push(p('A4000')); }), by);
J.crew3 = schedule(edit(net(), (g) => { g('A5010').dur = 11; g('A5010').crew = 3; }), by);

// 2. Money. Teaching numbers, not benchmarks.
const RATE = 85, EXP = {A1010: ['Design subcontract', 20000, 'uniform'], A1030: ['Cable and light fittings', 160000, 'end'], A1025: ['Main switchboard', 240000, 'end']};
const flow = (late, uniformBoard) => { const d = Array(END).fill(0); for (const x of J.base.rows) { const s = late ? x.lrs : x.es, e = late ? x.lf : x.ef; if (x.crew) for (let i = s; i < e; i++) d[i] += x.crew * 8 * RATE; const z = EXP[x.id]; if (z) { if (z[2] === 'end' && !(uniformBoard && x.id === 'A1025')) d[e - 1] += z[1]; else for (let i = s; i < e; i++) d[i] += z[1] / (e - s); } } return d; };
const cum = (d) => { let t = 0; return d.map((x) => (t += x)); };
const month = (d) => { const m = {}; d.forEach((x, i) => { const k = workdays[i].slice(0, 7); m[k] = (m[k] ?? 0) + x; }); return Object.values(m); };
const early = flow(false), late = flow(true), labor = J.base.rows.filter((x) => x.crew).map((x) => ({id: x.id, name: x.name, crew: x.crew, dur: x.dur, h: x.crew * x.dur * 8, cost: x.crew * x.dur * 8 * RATE}));
const hist = histogram(J.base), plain = histogram(schedule(activities(), by));
const cost = {rate: RATE, exp: EXP, labor, hours: labor.reduce((s, x) => s + x.h, 0), laborCost: labor.reduce((s, x) => s + x.cost, 0), expCost: Object.values(EXP).reduce((s, x) => s + x[1], 0), cumEarly: cum(early), cumLate: cum(late), monthEarly: month(early), monthLate: month(late), monthUniform: month(flow(false, true)), hist, plain, hLevel7: histogram(J.level7), hCrew3: histogram(J.crew3)};
cost.total = cost.laborCost + cost.expCost;

// Drills on the SHOP job from the first exercise
const D = {}, e31 = {finishBy: 31};
D.base = schedule(shop(), e31);
D.noLink = schedule(edit(shop(), (g) => { g('S1100').preds = [p('S1090')]; }), e31);
const walls = (ff) => edit(shop(), (g) => { g('S1050').dur = 14; if (ff) g('S1060').preds.push(p('S1050', 'FF', 1)); });
D.ssOnly = schedule(walls(false), e31); D.ssFf = schedule(walls(true), e31);
const crew = {S1040: 2, S1060: 3, S1080: 3, S1090: 2, S1100: 2};
const withCrew = shop().map((x) => ({...x, crew: crew[x.id]}));
D.crew = schedule(withCrew, e31); const shopHist = histogram(D.crew, 31);
const u = {S1000: {as: 0, af: 0}, S1010: {as: 0, af: 5}, S1020: {as: 5, rd: 12}, S1030: {as: 5, rd: 5}, S1040: {as: 0, af: 5}, S1050: {as: 5, af: 11}, S1060: {as: 8, rd: 2}};
const o2 = {...u, S1070: {as: 14, rd: 4}};
D.retained = schedule(shop(), {...e31, status: o2, dd: 15}); D.override = schedule(shop(), {...e31, status: o2, dd: 15, override: true});
const u2 = {...u, S1030: {as: 5, af: 20}, S1060: {as: 8, af: 17}, S1070: {as: 17, af: 23}, S1020: {as: 5, rd: 2}, S1080: {as: 23, rd: 5}};
D.up2 = schedule(shop(), {...e31, status: u2, dd: 25});
const sign = (n) => { const c = shop(); c.push({id: 'V0100', name: 'V01: Sign Circuit Design', dur: 2, preds: [], frag: true}, {id: 'V0110', name: 'V01: Sign Driver Delivery', dur: n, preds: [p('V0100')], frag: true}, {id: 'V0120', name: 'V01: Install Sign Circuit', dur: 2, preds: [p('V0110'), p('S1070')], frag: true}); c.find((x) => x.id === 'S1100').preds.push(p('V0120')); return c; };
D.up1 = schedule(shop(), {...e31, status: u, dd: 15}); D.sign8 = schedule(sign(8), {...e31, status: u, dd: 15}); D.sign12 = schedule(sign(12), {...e31, status: u, dd: 15});
const out = {job: J, cost, drill: D, shopCrew: crew, shopHist};
writeFileSync('src/data/deep.json', JSON.stringify(out));
const line = (x) => `${x.id} ${x.name.padEnd(36)} d${String(x.dur).padStart(2)} rd${String(x.rd).padStart(2)} ${x.start.slice(5)}..${x.finish.slice(5)} es${x.es} ef${x.ef} TF ${x.tf} FF ${x.ff}${x.crit ? ' *' : ''}`;
const pick = process.argv.slice(2);
for (const [g, set] of [['', J], ['drill:', D]]) for (const [k, c] of Object.entries(set)) { console.log(`${g}${k}: end ${c.end} handover ${c.pc} dd ${c.ddDate}`); if (pick.includes(g + k)) c.rows.forEach((x) => console.log('  ' + line(x))); }
console.log({...cost, labor: undefined, cumEarly: undefined, cumLate: undefined, hist: hist.join(''), plain: plain.join('')}, shopHist.join(''));
