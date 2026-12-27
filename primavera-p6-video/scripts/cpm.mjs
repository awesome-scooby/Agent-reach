// Critical-path engine for the example project. Time is in whole working days:
// an activity with es=0, ef=15 occupies working days 0..14.
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const HOLIDAYS = new Set(['2027-03-26', '2027-03-29']); // Good Friday, Easter Monday
const START = '2027-02-01';

const iso = (d) => d.toISOString().slice(0, 10);
export const workdays = (() => {
  const out = [];
  const d = new Date(START + 'T00:00:00Z');
  while (out.length < 200) {
    const wd = d.getUTCDay();
    if (wd !== 0 && wd !== 6 && !HOLIDAYS.has(iso(d))) out.push(iso(d));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
})();

const a = (id, name, dur, preds = [], extra = {}) => ({id, name, dur, preds, ...extra});
const p = (id, type = 'FS', lag = 0) => ({id, type, lag});

export const WBS = [
  {code: 'HSO.1', name: 'Milestones'},
  {code: 'HSO.2', name: 'Engineering & Procurement'},
  {code: 'HSO.3', name: "Builder's Works"},
  {code: 'HSO.4', name: 'Electrical Rough-In'},
  {code: 'HSO.5', name: 'Main Switchroom'},
  {code: 'HSO.6', name: 'Fit-Off'},
  {code: 'HSO.7', name: 'Testing & Commissioning'},
];

export const activities = () => [
  a('A1000', 'Contract Award', 0, [], {wbs: 'HSO.1', ms: 'start'}),
  a('A9000', 'Practical Completion', 0, [p('A6020'), p('A6030')], {wbs: 'HSO.1', ms: 'finish'}),
  a('A1010', 'Shop Drawings & Approval', 15, [p('A1000')], {wbs: 'HSO.2'}),
  a('A1020', 'Switchboard: Fabricate', 50, [p('A1010')], {wbs: 'HSO.2'}),
  a('A1025', 'Switchboard: Assemble, Test, Deliver', 30, [p('A1020')], {wbs: 'HSO.2'}),
  a('A1030', 'Cable & Lights: Procure', 30, [p('A1010')], {wbs: 'HSO.2'}),
  a('A2000', 'Underground Conduits', 10, [p('A1000')], {wbs: 'HSO.3', crew: 3}),
  a('A2010', 'Slabs & Structure', 30, [p('A2000')], {wbs: 'HSO.3'}),
  a('A2020', 'Switchroom Built & Painted', 15, [p('A2010')], {wbs: 'HSO.3'}),
  a('A2030', 'Close Walls & Ceilings', 10, [p('A3030')], {wbs: 'HSO.3'}),
  a('A3000', 'Cable Tray: Level 1', 10, [p('A2010')], {wbs: 'HSO.4', crew: 3}),
  a('A3010', 'Cable Tray: Level 2', 10, [p('A3000')], {wbs: 'HSO.4', crew: 3}),
  a('A3020', 'Rough-In: Level 1', 12, [p('A3000', 'SS', 5), p('A1030')], {wbs: 'HSO.4', crew: 4}),
  a('A3030', 'Rough-In: Level 2', 12, [p('A3010', 'SS', 5), p('A3020')], {wbs: 'HSO.4', crew: 4}),
  a('A4000', 'Install Main Switchboard', 5, [p('A1025'), p('A2020')], {wbs: 'HSO.5', crew: 4}),
  a('A4010', 'Pull Submain Cables', 8, [p('A3010'), p('A2020')], {wbs: 'HSO.5', crew: 3}),
  a('A4020', 'Terminate Submains', 6, [p('A4000'), p('A4010')], {wbs: 'HSO.5', crew: 3}),
  a('A5000', 'Fit-Off: Lights & Power', 15, [p('A2030'), p('A1030')], {wbs: 'HSO.6', crew: 5}),
  a('A5010', 'Fit-Off: Distribution Boards', 8, [p('A2030')], {wbs: 'HSO.6', crew: 4}),
  a('A6000', 'Dead Testing', 5, [p('A4020'), p('A5000'), p('A5010')], {wbs: 'HSO.7', crew: 2}),
  a('A6010', 'Inspection & Energization', 2, [p('A6000')], {wbs: 'HSO.7', crew: 2}),
  a('A6020', 'Live Test & Commission', 10, [p('A6010')], {wbs: 'HSO.7', crew: 2}),
  a('A6030', 'As-Builts & Manuals', 10, [p('A5000')], {wbs: 'HSO.7'}),
];

/**
 * status: {id: {as, af?, rd?}} actual start / actual finish / remaining duration
 * dd: data date (working-day index); finishBy: Finish On or Before on the finish milestone, or {id: day} for several
 * Progressed work is scheduled with retained logic, or progress override when override is set.
 * mand: {id: finish} Mandatory Finish, which P6 honours even when the logic says otherwise.
 */
export function schedule(acts, {status = {}, dd = 0, finishBy = null, override = false, mand = {}} = {}) {
  const m = new Map(acts.map((x) => [x.id, {...x}]));
  const succ = new Map(acts.map((x) => [x.id, []]));
  for (const x of acts) for (const q of x.preds) succ.get(q.id).push({id: x.id, type: q.type, lag: q.lag});
  const order = [];
  const seen = new Set();
  const visit = (id, stack = []) => {
    if (stack.includes(id)) throw new Error('Loop: ' + [...stack, id].join(' > '));
    if (seen.has(id)) return;
    for (const q of m.get(id).preds) visit(q.id, [...stack, id]);
    seen.add(id);
    order.push(id);
  };
  acts.forEach((x) => visit(x.id));

  for (const id of order) {
    const x = m.get(id);
    const st = status[id];
    if (st?.af != null) { x.es = st.as; x.ef = st.af; x.done = true; x.rd = 0; continue; }
    x.rd = st?.rd ?? x.dur;
    let s = dd; // remaining work can never sit before the data date
    x.driver = null;
    for (const q of x.preds) {
      const b = m.get(q.id);
      if (st?.as != null && (q.type === 'SS' || override)) continue;
      const c = q.type === 'FS' ? b.ef + q.lag : q.type === 'FF' ? b.ef + q.lag - x.rd : Math.max(b.es + q.lag, dd);
      if (c >= s) { s = c; x.driver = q.id; }
    }
    if (mand[id] != null) s = mand[id] - x.rd;
    x.rs = s;
    x.ef = s + x.rd;
    x.es = st?.as ?? s;
    x.started = st?.as != null;
  }
  const end = Math.max(...[...m.values()].map((x) => x.ef));
  for (const id of [...order].reverse()) {
    const x = m.get(id);
    if (x.done) { x.tf = null; continue; }
    const by = finishBy != null && typeof finishBy === 'object' ? finishBy[id] : x.ms === 'finish' ? finishBy : null; // one date for every finish milestone, or a date per activity
    let lf = by != null ? Math.min(by, end) : end;
    if (succ.get(id).length) {
      lf = Infinity;
      for (const s of succ.get(id)) {
        const y = m.get(s.id);
        if (override && y.started) continue;
        if (s.type === 'FS') lf = Math.min(lf, y.lrs - s.lag);
        else if (s.type === 'FF') lf = Math.min(lf, y.lf - s.lag);
        else if (!y.started && !y.done) lf = Math.min(lf, y.lrs - s.lag + x.rd);
      }
      if (lf === Infinity) lf = end;
    }
    if (mand[id] != null) lf = mand[id];
    x.lf = lf;
    x.lrs = lf - x.rd;
    x.tf = lf - x.ef;
    // free float: how far it can slip without moving any successor
    x.ff = succ.get(id).length
      ? Math.min(...succ.get(id).map((s) => {
          const y = m.get(s.id);
          return s.type === 'FS' ? y.rs - s.lag - x.ef : s.type === 'FF' ? y.ef - s.lag - x.ef : y.started || y.done ? Infinity : y.rs - s.lag - x.rs;
        }))
      : x.tf;
    x.crit = x.tf <= 0;
  }
  const rows = acts.map((x) => {
    const y = m.get(x.id);
    return {
      ...y,
      start: workdays[y.ms === 'finish' ? y.es - 1 : y.es],
      finish: workdays[y.ms === 'start' ? y.ef : Math.max(y.ef - 1, 0)],
    };
  });
  return {rows, end, pc: workdays[end - 1], dd, ddDate: workdays[dd]};
}

export function histogram(res, days = 135) {
  return Array.from({length: days}, (_, d) =>
    res.rows.reduce((s, x) => s + (x.crew && !x.done && d >= x.rs && d < x.ef ? x.crew : 0), 0));
}

const CONTRACT = 123;
export const DD = 53;

export function build() {
  const plain = schedule(activities(), {finishBy: CONTRACT});

  // Levelled: distribution boards follow lights & power (same crew).
  const lvl = activities();
  lvl.find((x) => x.id === 'A5010').preds.push(p('A5000'));
  const baseline = schedule(lvl, {finishBy: CONTRACT});

  // Week 12 update: structure finished 3 days late.
  const status = {
    A1000: {as: 0, af: 0}, A1010: {as: 0, af: 15}, A1020: {as: 15, rd: 12}, A1030: {as: 15, af: 45},
    A2000: {as: 0, af: 10}, A2010: {as: 10, af: 43}, A2020: {as: 43, rd: 5}, A3000: {as: 43, af: 53},
    A3020: {as: 48, rd: 7},
  };
  const update = schedule(lvl, {status, dd: DD, finishBy: CONTRACT});

  // Time impact analysis: two-activity fragnet for the EV charger variation.
  const vo = structuredClone(lvl);
  vo.push(
    a('V3010', 'V03: Revised Drawings', 5, [], {wbs: 'HSO.2', frag: true}),
    a('V3020', 'V03: Fabricate EV Cubicle', 10, [p('V3010'), p('A1020')], {wbs: 'HSO.2', frag: true}));
  vo.find((x) => x.id === 'A1025').preds.push(p('V3020'));
  const impact = schedule(vo, {status, dd: DD, finishBy: CONTRACT});

  const with_ = (changes) => {
    const c = structuredClone(vo);
    for (const [id, dur] of Object.entries(changes)) c.find((x) => x.id === id).dur = dur;
    return schedule(c, {status, dd: DD, finishBy: CONTRACT});
  };
  const wrongCrash = with_({A5000: 8});
  const recovery = with_({A4020: 3, A6020: 7});

  // Labour earned value at the data date (hours, 8 h days).
  const hours = (x) => x.crew * x.dur * 8;
  let pv = 0, ev = 0, bac = 0;
  for (const x of baseline.rows.filter((r) => r.crew)) {
    bac += hours(x);
    pv += x.crew * 8 * Math.max(0, Math.min(DD, x.ef) - x.es);
    const s = status[x.id];
    ev += s ? hours(x) * (s.af != null ? 1 : (x.dur - s.rd) / x.dur) : 0;
  }
  const ac = 700;
  return {
    workdays, WBS, plain, baseline, update, impact, wrongCrash, recovery,
    hist: {plain: histogram(plain), levelled: histogram(baseline)},
    ev: {pv, ev, ac, bac, spi: ev / pv, cpi: ev / ac},
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const d = build();
  writeFileSync('src/data/schedule.json', JSON.stringify(d));
  const show = (n) => {
    console.log(`\n${n}: end day ${d[n].end}, PC ${d[n].pc}, DD ${d[n].ddDate}`);
    for (const x of d[n].rows) console.log(x.id, x.name.padEnd(38), String(x.dur).padStart(3), x.start, x.finish, `es${x.es} ef${x.ef} rd${x.rd} TF`, x.tf, 'FF', x.ff, x.crit ? 'CRIT' : '');
  };
  ['plain', 'baseline', 'update', 'impact', 'wrongCrash', 'recovery'].forEach(show);
  console.log('\npeak plain', Math.max(...d.hist.plain), 'at', d.hist.plain.indexOf(Math.max(...d.hist.plain)), 'levelled', Math.max(...d.hist.levelled), d.ev);
}
