import React from 'react';
import {C, HEAD, Row, S, UI, clamp, lerp, useT} from './lib';

const MS = 864e5;
const T0 = Date.parse(S.workdays[0]);
const offs = (w: string[]) => w.map((d) => (Date.parse(d) - T0) / MS);
const OFF = offs(S.workdays);
const memo = new Map<string[], number[]>();
/** Another job: its own calendar, WBS and name. Without one, the grid shows the Harbour Street office. */
export type Job = {workdays: string[]; WBS: {code: string; name: string}[]; band: string; star: string[]};
/** Calendar offset of a working-day index: starts sit on the morning, finishes on the evening before. */
export const calS = (i: number, off = OFF): number => { const k = Math.floor(clamp(i, 0, off.length - 2)); return i < 0 ? i * 1.4 : lerp(off[k], off[k + 1], i - k); };
export const calE = (i: number, off = OFF) => (i <= 0 ? calS(i, off) : off[Math.ceil(i) - 1] + 1 - (Math.ceil(i) - i));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmt = (d: string) => `${d.slice(8)}-${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;

export const W = {x: 40, y: 26, w: 1840, h: 916};

/** The P6 Professional frame: title, menus, toolbar, layout bar. Children fill the body. */
export const P6Window: React.FC<{children: React.ReactNode; tab?: string; layout?: string; filter?: string; menu?: string; job?: string}> = ({children, tab = 'Activities', layout = 'Classic Schedule Layout', filter = 'All Activities', menu, job = 'HSO (Harbour Street Office)'}) => (
  <div style={{position: 'absolute', left: W.x, top: W.y, width: W.w, height: W.h, background: '#fff', fontFamily: UI, color: C.ink, borderRadius: 8, overflow: 'hidden', boxShadow: '0 18px 50px #0007'}}>
    <div style={{height: 32, background: '#2E4650', color: '#fff', display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 16}}>
      <span style={{fontWeight: 600}}>Primavera P6 Professional: {job}</span>
      <span style={{marginLeft: 'auto', opacity: 0.85}}>Teaching recreation, not Oracle software</span>
    </div>
    <div style={{height: 32, background: '#F3F5F5', display: 'flex', alignItems: 'center', gap: 4, padding: '0 8px', fontSize: 17}}>
      {['File', 'Edit', 'View', 'Project', 'Enterprise', 'Tools', 'Admin', 'Help'].map((m) => (
        <span key={m} style={{padding: '4px 11px', background: menu === m ? '#BCD7E8' : undefined, borderRadius: 3}}>{m}</span>
      ))}
    </div>
    <div style={{height: 36, background: '#E9EDEE', borderBottom: `1px solid ${C.rule}`, display: 'flex', alignItems: 'center', gap: 9, padding: '0 14px'}}>
      {Array.from({length: 22}, (_, i) => i % 6 === 5
        ? <i key={i} style={{width: 1, height: 20, background: '#B9C4C8'}} />
        : <i key={i} style={{width: 19, height: 19, borderRadius: 3, border: '2px solid #7E949C', background: i % 4 === 1 ? '#C6D8DF' : '#fff'}} />)}
    </div>
    <div style={{height: 32, background: '#D5E1E6', display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 17, borderBottom: '1px solid #AEBFC6'}}>
      <b style={{background: '#fff', padding: '5px 14px', marginRight: 18, borderRadius: '4px 4px 0 0'}}>{tab}</b>
      {tab === 'Activities' && <><span>Layout: {layout}</span><span style={{marginLeft: 'auto'}}>Filter: {filter}</span></>}
    </div>
    <div style={{position: 'relative', height: W.h - 132}}>{children}</div>
  </div>
);

export type Col = 'id' | 'name' | 'dur' | 'rd' | 'start' | 'finish' | 'tf' | 'bl' | 'ff' | 'hrs' | 'cost' | 'bl2' | 'ls';
const COL: Record<Col, {t: string; w: number; r?: boolean}> = {
  id: {t: 'Activity ID', w: 104}, name: {t: 'Activity Name', w: 350}, dur: {t: 'Original Duration', w: 92, r: true}, rd: {t: 'Remaining Duration', w: 98, r: true},
  start: {t: 'Start', w: 136}, finish: {t: 'Finish', w: 136}, tf: {t: 'Total Float', w: 76, r: true}, bl: {t: 'BL Project Finish', w: 126},
  ff: {t: 'Free Float', w: 76, r: true}, hrs: {t: 'Budgeted Labor Units', w: 112, r: true}, cost: {t: 'Budgeted Labor Cost', w: 122, r: true}, bl2: {t: 'BL1 Finish', w: 126}, ls: {t: 'Late Start', w: 126},
};

type GridProps = {
  a: any; b?: any; p?: number; ids?: string[]; groups?: boolean; cols?: Col[]; reveal?: number; crit?: number; links?: number;
  bl?: any; bl2?: any; blp?: number; dd?: number | null; range?: [number, number]; hi?: string[]; hip?: number; h?: number; rowMax?: number;
  stagger?: number; unlinked?: boolean; mark?: Partial<Record<Col, boolean>>; blank?: boolean; groupBy?: {name: string; ids: string[]}[]; focus?: string[]; focusP?: number; byIds?: boolean; job?: Job;
};
export const Grid: React.FC<GridProps> = ({a, b = a, p = 1, ids, groups = true, cols = ['id', 'name', 'dur', 'start', 'finish', 'tf'], reveal = 1e3, crit = 1, links = 1, bl, bl2, blp = 1, dd = null,
  range = [-2, 137], hi = [], hip = 1, h = W.h - 132, rowMax = 33, stagger = 0.5, unlinked, mark = {}, blank, groupBy, focus, focusP = 1, byIds, job}) => {
  if (job && !memo.has(job.workdays)) memo.set(job.workdays, offs(job.workdays));
  const cal = job ? memo.get(job.workdays)! : OFF, wd: string[] = job ? job.workdays : S.workdays;
  const A = new Map<string, Row>(a.rows.map((r: Row) => [r.id, r]));
  const all: Row[] = byIds && ids ? ids.map((i) => b.rows.find((r: Row) => r.id === i)).filter(Boolean) : b.rows.filter((r: Row) => !ids || ids.includes(r.id));
  const list: ({band: string; lvl: number; kids: Row[]} | Row)[] = [];
  if (groups) {
    list.push({band: job ? job.band : 'HSO  Harbour Street Office', lvl: 0, kids: all});
    const gs = groupBy
      ? groupBy.map((g) => ({n: g.name, kids: all.filter((r) => g.ids.includes(r.id))}))
      : (job ? job.WBS : S.WBS).map((w: any) => ({n: `${w.code}  ${w.name}`, kids: all.filter((r) => r.wbs === w.code)}));
    for (const g of gs) if (g.kids.length) list.push({band: g.n, lvl: 1, kids: g.kids}, ...g.kids);
  } else list.push(...all);
  const HH = 50;
  const rh = Math.min(rowMax, (h - HH) / list.length);
  const fs = clamp(rh * 0.62, 13, 19);
  const tw = cols.reduce((s, c) => s + COL[c].w, 0);
  const gw = W.w - tw;
  const c0 = calS(range[0], cal), c1 = calE(range[1], cal);
  const X = (c: number) => ((c - c0) / (c1 - c0)) * gw;
  const n = all.length;
  const order = [...all].sort((x, y) => x.es - y.es).map((r) => r.id);
  const geo = new Map<string, any>();
  list.forEach((r: any, i) => {
    if (r.band) return;
    const u = A.get(r.id) ?? r;
    const k = order.indexOf(r.id) / Math.max(1, n - 1);
    const q = clamp(p * (1 + stagger) - k * stagger);
    const from = unlinked ? {rs: 0, ef: u.rd, es: 0} : {rs: u.rs ?? u.es, ef: u.ef, es: u.es};
    geo.set(r.id, {
      q, y: HH + i * rh, now: q > 0.5 ? r : u,
      s: X(lerp(calS(from.rs, cal), calS(r.rs ?? r.es, cal), q)), e: X(lerp(calE(from.ef, cal), calE(r.ef, cal), q)),
      es: X(lerp(calS(from.es, cal), calS(r.es, cal), q)),
    });
  });
  const fade = (id: string) => (focus && !focus.includes(id) ? lerp(1, 0.22, focusP) : 1);
  const months: {l: string; x: number}[] = [];
  if (job) { const long = c1 - c0 > 300; for (let m = 1; m <= 20; m += 1) if (!long || m % 3 === 0) months.push({l: long ? `Q${((m / 3) % 4) + 1} ${2027 + Math.floor(m / 12)}` : `${MON[m % 12]} ${2027 + Math.floor(m / 12)}`, x: X((Date.UTC(2027, m, 1) - T0) / MS)}); }
  else for (let m = 1; m <= 8; m++) months.push({l: `${MON[m]} 2027`, x: X((Date.UTC(2027, m, 1) - T0) / MS)});
  let seen = 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W.w, height: h, background: '#fff', overflow: 'hidden', fontFamily: UI, fontSize: fs, color: C.ink}}>
      <div style={{display: 'flex', height: HH, background: '#E6ECEE', borderBottom: '1px solid #A9B8BE', width: tw, fontSize: 15, fontWeight: 600, lineHeight: 1.15}}>
        {cols.map((c) => <div key={c} style={{width: COL[c].w, paddingLeft: 9, paddingRight: COL[c].r ? 9 : 3, display: 'flex', alignItems: 'center', justifyContent: COL[c].r ? 'flex-end' : undefined, textAlign: COL[c].r ? 'right' : undefined, borderRight: '1px solid #C4CFD3', background: mark[c] ? '#FFE99A' : undefined}}>{COL[c].t}</div>)}
      </div>
      {list.map((r: any, i) => {
        const y = HH + i * rh;
        if (r.band) {
          const vis = groupBy || seen < reveal || reveal > 900;
          return <div key={r.band} style={{position: 'absolute', top: y, height: rh, width: W.w, background: r.lvl ? '#DCE8EC' : '#B7D0DA', fontWeight: 700, display: 'flex', alignItems: 'center', paddingLeft: r.lvl ? 22 : 9, whiteSpace: 'pre', opacity: vis ? 1 : 0.35}}>{r.band}</div>;
        }
        const vis = clamp(reveal - seen++);
        const g = geo.get(r.id); const v = g.now;
        const isC = crit > 0.5 && v.crit;
        const val: Record<Col, React.ReactNode> = {
          id: r.id, name: r.name, dur: v.dur, rd: v.rd,
          start: blank && g.q < 0.5 ? '' : unlinked && g.q < 0.5 ? '01-Feb-27' : r.ms === 'finish' ? '' : fmt(v.start) + (v.started || v.done ? ' A' : ''),
          finish: blank && g.q < 0.5 ? '' : r.ms === 'start' ? '' : unlinked && g.q < 0.5 ? fmt(wd[Math.max(0, r.dur - 1)]) : fmt(v.finish) + (v.done ? ' A' : (job ? job.star : ['A9000']).includes(r.id) && !unlinked ? '*' : ''),
          tf: v.tf == null || ((blank || unlinked) && g.q < 0.5) ? '' : v.tf,
          ff: v.ff == null || !Number.isFinite(v.ff) ? '' : v.ff, hrs: r.hrs == null ? '' : `${r.hrs}h`, cost: r.cost == null ? '' : `$${r.cost.toLocaleString('en-US')}`,
          ls: v.lrs == null || !wd[v.lrs] ? '' : fmt(wd[v.lrs]),
          bl2: bl2 ? fmt(bl2.rows.find((z: Row) => z.id === r.id)?.finish ?? v.finish) : '',
          bl: bl ? fmt(bl.rows.find((z: Row) => z.id === r.id)?.finish ?? v.finish) : '',
        };
        return (
          <div key={r.id} style={{position: 'absolute', top: y, left: 0, height: rh, width: W.w, display: 'flex', borderBottom: '1px solid #E3E9EB', opacity: vis * fade(r.id)}}>
            {hi.includes(r.id) && <div style={{position: 'absolute', inset: 0, background: '#FFE99A', opacity: hip * 0.75}} />}
            {cols.map((c) => <div key={c} style={{position: 'relative', width: COL[c].w, paddingLeft: 9, paddingRight: COL[c].r ? 9 : 3, letterSpacing: String(val[c]).endsWith(' A') ? '-0.03em' : undefined, display: 'flex', alignItems: 'center', justifyContent: COL[c].r ? 'flex-end' : undefined, whiteSpace: 'nowrap', overflow: 'hidden', borderRight: '1px solid #E3E9EB', fontVariantNumeric: 'tabular-nums', fontWeight: c === 'tf' && isC ? 700 : c === 'name' && r.frag ? 700 : 400, color: c === 'tf' && isC ? C.crit : undefined}}>{val[c]}</div>)}
          </div>
        );
      })}
      <svg width={gw} height={h} style={{position: 'absolute', left: tw, top: 0}}>
        <rect width={gw} height={HH} fill="#E6ECEE" />
        {months.map((m, i) => (
          <g key={m.l}>
            <line x1={m.x} x2={m.x} y1={0} y2={h} stroke="#CBD6DA" />
            {(months[i + 1]?.x ?? 1e9) - Math.max(m.x, 0) > 95 && <text x={Math.max(m.x, 0) + 9} y={31} fontSize={16} fontWeight={600} fill={C.ink} fontFamily={UI}>{m.l}</text>}
          </g>
        ))}
        <line x1={0} x2={gw} y1={HH} y2={HH} stroke="#A9B8BE" />
        {list.map((r: any, i) => {
          if (!r.band) return null;
          const gs = r.kids.map((k: Row) => geo.get(k.id)).filter(Boolean);
          if (reveal < 900) return null;
          const x1 = Math.min(...gs.map((g: any) => g.es)), x2 = Math.max(...gs.map((g: any) => g.e));
          const y = HH + i * rh + rh * 0.38;
          return <path key={r.band} d={`M${x1} ${y} H${x2} v${rh * 0.38} l-6 ${-rh * 0.16} H${x1 + 6} l-6 ${rh * 0.16} Z`} fill="#51676F" opacity={0.75} />;
        })}
        {links > 0 && all.flatMap((r) => r.preds.map((q: any) => {
          const s = geo.get(q.id), t = geo.get(r.id);
          if (!s || !t) return null;
          const red = crit > 0.5 && t.now.crit && s.now.crit;
          const y1 = s.y + rh / 2, y2 = t.y + rh / 2, ss = q.type === 'SS';
          const x1 = ss ? s.es : s.e, x2 = t.now.started || t.now.done ? t.es : t.s;
          const mid = ss ? Math.min(x1, x2) - 9 : Math.max(x1 + 7, x2 - 9);
          const d = ss ? `M${x1} ${y1} H${mid} V${y2} H${x2 - 2}` : x2 - x1 >= 14 ? `M${x1} ${y1} H${mid} V${y2} H${x2 - 2}` : `M${x1} ${y1} H${x1 + 7} V${y2 + (y2 > y1 ? -1 : 1) * rh * 0.5} H${x2 - 9} V${y2} H${x2 - 2}`;
          return <g key={q.id + r.id} opacity={links * Math.min(fade(r.id), fade(q.id)) * clamp(reveal - 900)}><path d={d} fill="none" stroke={red ? C.crit : '#6C828B'} strokeWidth={red ? 2.4 : 1.5} /><path d={`M${x2 - 9} ${y2 - 5} L${x2 - 1} ${y2} L${x2 - 9} ${y2 + 5} Z`} fill={red ? C.crit : '#6C828B'} /></g>;
        }))}
        {(() => { let k = 0; return list.map((r: any) => {
          if (r.band) return null;
          const vis = clamp(reveal - k++); const g = geo.get(r.id), v = g.now;
          const col = crit > 0 && v.crit && !(unlinked && g.q < 0.5) ? C.crit : C.ok;
          const bh = rh * (bl ? 0.42 : 0.56), y = g.y + rh * (bl ? 0.12 : 0.22);
          const B = bl?.rows.find((z: Row) => z.id === r.id);
          return (
            <g key={r.id} opacity={vis * fade(r.id)}>
              {B && (r.ms ? <path d={dia(X(calE(B.ef, cal)), g.y + rh * 0.5, rh * 0.36)} fill={C.base} opacity={blp} />
                : <rect x={X(calS(B.es, cal))} y={g.y + rh * 0.62} width={(X(calE(B.ef, cal)) - X(calS(B.es, cal))) * blp} height={rh * 0.24} fill={C.base} />)}
              {r.ms ? <path d={dia(r.ms === 'start' ? g.s : g.e, g.y + rh / 2, rh * 0.36)} fill={v.crit && crit > 0.5 && v.tf < 0 ? C.crit : C.ink} />
                : v.done ? <rect x={g.es} y={y} width={g.e - g.es} height={bh} fill={C.act} />
                : <>
                  {v.started && <rect x={g.es} y={y} width={Math.max(0, Math.min(g.s, dd == null ? 1e9 : X(calS(dd, cal))) - g.es)} height={bh} fill={C.act} />}
                  <rect x={g.s} y={y} width={Math.max(0, g.e - g.s)} height={bh} fill={col} stroke={r.frag ? C.ink : undefined} strokeWidth={r.frag ? 2 : 0} />
                </>}
            </g>
          );
        }); })()}
        {dd != null && <line x1={X(calS(dd, cal))} x2={X(calS(dd, cal))} y1={HH - 12} y2={h} stroke="#123FBF" strokeWidth={4} />}
      </svg>
    </div>
  );
};
const dia = (x: number, y: number, r: number) => `M${x - r} ${y} L${x} ${y - r} L${x + r} ${y} L${x} ${y + r} Z`;

export const TABS = ['General', 'Status', 'Resources', 'Predecessors', 'Successors', 'Notebook', 'Codes'];
export const Details: React.FC<{tab: string; act: string; h?: number; children: React.ReactNode}> = ({tab, act, h = 300, children}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: '#F1F4F4', borderTop: '5px solid #AEBFC6', fontFamily: UI, color: C.ink}}>
    <div style={{display: 'flex', height: 42, alignItems: 'flex-end', padding: '0 14px', gap: 4, fontSize: 19}}>
      {(TABS.includes(tab) ? TABS : [...TABS.slice(0, 3), tab, ...TABS.slice(3)]).map((t) => <span key={t} style={{padding: '7px 17px', background: t === tab ? '#fff' : '#DDE5E8', fontWeight: t === tab ? 700 : 400, borderRadius: '5px 5px 0 0', border: '1px solid #C1CDD1', borderBottom: 0}}>{t}</span>)}
      <span style={{marginLeft: 'auto', paddingBottom: 8, fontWeight: 600}}>{act}</span>
    </div>
    <div style={{position: 'absolute', top: 42, left: 0, right: 0, bottom: 0, background: '#fff', borderTop: '1px solid #C1CDD1', padding: '20px 26px', fontSize: 23}}>{children}</div>
  </div>
);

export const Field: React.FC<{l: string; v: React.ReactNode; w?: number; hi?: number; check?: boolean}> = ({l, v, w = 230, hi = 0, check}) => (
  <div style={{display: 'inline-block', marginRight: 26, verticalAlign: 'top'}}>
    <div style={{fontSize: 18, color: C.ink2, marginBottom: 7, whiteSpace: 'nowrap'}}>
      {check != null && <span style={{display: 'inline-block', width: 22, height: 22, border: `2px solid ${C.ink}`, marginRight: 10, verticalAlign: -4, position: 'relative', background: '#fff'}}>{check && <svg viewBox="0 0 20 20" style={{position: 'absolute', inset: 0}}><path d="M3 10 L8 15 L17 4" fill="none" stroke={C.ink} strokeWidth="3" /></svg>}</span>}{l}
    </div>
    <div style={{width: w, height: 42, border: `1px solid #93A5AC`, background: hi ? `rgba(255,233,154,${hi})` : '#fff', display: 'flex', alignItems: 'center', padding: '0 12px', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{v}</div>
  </div>
);

export const Dialog: React.FC<{title: string; x: number; y: number; w: number; h: number; from: number; to?: number; children: React.ReactNode}> = ({title, x, y, w, h, from, to = 1e9, children}) => {
  const {f, p} = useT();
  if (f < from || f > to) return null;
  const i = p(from, 14), o = clamp((to - f) / 6);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#F4F6F6', border: '1px solid #6B8089', borderRadius: 6, boxShadow: '0 24px 60px #0009', opacity: Math.min(i, o), transform: `scale(${lerp(0.96, 1, i)})`, fontFamily: UI, color: C.ink, fontSize: 22, overflow: 'hidden', zIndex: 20}}>
      <div style={{height: 46, background: '#2E4650', color: '#fff', display: 'flex', alignItems: 'center', padding: '0 18px', fontWeight: 600, fontSize: 21}}>{title}</div>
      <div style={{position: 'relative', height: h - 48}}>{children}</div>
    </div>
  );
};
export const Btn: React.FC<{children: React.ReactNode; on?: boolean; style?: React.CSSProperties}> = ({children, on, style}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 130, height: 46, padding: '0 20px', border: '1px solid #6B8089', borderRadius: 5, background: on ? '#2E4650' : '#fff', color: on ? '#fff' : C.ink, fontWeight: 600, fontSize: 21, ...style}}>{children}</span>
);
export const Label: React.FC<{x: number; y: number; w: number; h: number; t: string; o: number; br?: boolean}> = ({x, y, w, h, t, o, br}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `6px solid ${C.ink}`, borderRadius: 10, opacity: o, zIndex: 15}}>
    <div style={{position: 'absolute', ...(br ? {right: -6, bottom: -6} : {left: -6, top: -6}), background: C.ink, color: C.text, fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1, padding: '12px 22px 16px', borderRadius: 10}}>{t}</div>
  </div>
);
