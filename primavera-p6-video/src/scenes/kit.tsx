import React from 'react';
import {AbsoluteFill} from 'remotion';
import raw from '../data/deep.json';
import {Big, C, HEAD, S, UI, clamp, useT} from '../lib';
import {Grid, P6Window, W, fmt} from '../p6';

/** Shared parts for the four deep dives. All dates and floats come from deep.json (scripts/deep.mjs). */
export const J = (raw as any).job, COST = (raw as any).cost, D = (raw as any).drill;
export const BH = W.h - 132;
export const R = (c: any, id: string) => c.rows.find((r: any) => r.id === id);
export const day = (i: number) => fmt(S.workdays[i]);
export const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
export const Title: React.FC<{children: React.ReactNode; o?: number; s?: number}> = ({children, o = 1, s = 88}) => <Big size={s} style={{position: 'absolute', left: 130, top: 56, right: 100, opacity: o, transform: `translateY(${(1 - o) * 16}px)`}}>{children}</Big>;

/** Working-day bar diagram on the dark background. */
type Bar = {s: number; e: number; c: string; o?: number; t?: string};
export type MRow = {l: React.ReactNode; sub?: string; bars: Bar[]; o?: number};
export const scale = (range: [number, number], x0 = 560, w = 1250) => (d: number) => x0 + ((d - range[0]) / (range[1] - range[0])) * w;
export const Mini: React.FC<{rows: MRow[]; range: [number, number]; y?: number; rh?: number; x0?: number; w?: number; bh?: number; ticks?: [number, string][]; children?: React.ReactNode; o?: number}> = ({rows, range, y = 260, rh = 130, x0 = 560, w = 1250, bh = 62, ticks = [], children, o = 1}) => {
  const X = scale(range, x0, w);
  return (
    <svg width={1920} height={960} style={{position: 'absolute', opacity: o}} fontFamily={UI}>
      {ticks.map(([d, l]) => <g key={l}><line x1={X(d)} x2={X(d)} y1={y - 26} y2={y + rows.length * rh - 10} stroke={C.line} strokeWidth={2} /><text x={X(d) + 8} y={y - 32} fontSize={28} fill={C.dim}>{l}</text></g>)}
      {rows.map((r, i) => (
        <g key={i} opacity={r.o ?? 1}>
          <text x={x0 - 36} y={y + i * rh + bh / 2 + (r.sub ? -4 : 12)} textAnchor="end" fontSize={36} fontWeight={600} fill={C.text}>{r.l}</text>
          {r.sub && <text x={x0 - 36} y={y + i * rh + bh / 2 + 32} textAnchor="end" fontSize={27} fill={C.dim}>{r.sub}</text>}
          {r.bars.map((b, k) => <g key={k} opacity={b.o ?? 1}><rect x={X(b.s)} y={y + i * rh} width={Math.max(0, X(b.e) - X(b.s))} height={bh} fill={b.c} />{b.t && <text x={(X(b.s) + X(b.e)) / 2} y={y + i * rh + bh / 2 + 11} textAnchor="middle" fontSize={31} fontWeight={700} fill={b.c === C.dim ? C.ink : '#fff'}>{b.t}</text>}</g>)}
        </g>
      ))}
      {children}
    </svg>
  );
};
export const Arrow: React.FC<{d: string; ex: number; ey: number; dir?: 'r' | 'd' | 'l'; c?: string; dash?: boolean; o?: number; w?: number}> = ({d, ex, ey, dir = 'r', c = C.text, dash, o = 1, w = 5}) => (
  <g opacity={o}><path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash ? '14 11' : undefined} />
    <path d={dir === 'r' ? `M${ex - 18} ${ey - 12} L${ex} ${ey} L${ex - 18} ${ey + 12} Z` : dir === 'l' ? `M${ex + 18} ${ey - 12} L${ex} ${ey} L${ex + 18} ${ey + 12} Z` : `M${ex - 12} ${ey - 18} L${ex} ${ey} L${ex + 12} ${ey - 18} Z`} fill={c} /></g>
);
/** Rows that arrive one at a time as they are spoken. */
export const List: React.FC<{items: {t: number; h: React.ReactNode; s?: React.ReactNode; c?: string}[]; y?: number; gap?: number; num?: boolean; size?: number}> = ({items, y = 230, gap = 150, num = true, size = 62}) => {
  const {f, p} = useT();
  const cur = items.filter((k) => f >= k.t).length - 1;
  return <>{items.map((k, i) => { const o = p(k.t), on = i === cur; return (
    <div key={i} style={{position: 'absolute', left: 130, right: 130, top: y + i * gap, height: gap - 22, background: on ? C.paper : C.panel, color: on ? C.ink : C.text, borderRadius: 10, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 36, opacity: o, transform: `translateY(${(1 - o) * 24}px)`, boxSizing: 'border-box'}}>
      {num && <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: size * 1.15, width: 50, opacity: 0.55}}>{i + 1}</span>}
      <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1, whiteSpace: 'nowrap', color: k.c}}>{k.h}</span>
      {k.s && <span style={{fontFamily: UI, fontSize: 32, marginLeft: 'auto', textAlign: 'right', lineHeight: 1.3}}>{k.s}</span>}
    </div>); })}</>;
};
export const Tbl: React.FC<{w: number[]; rows: React.ReactNode[][]; fs?: number; hi?: number; hip?: number; pad?: number; o?: number[]}> = ({w, rows, fs = 25, hi = -1, hip = 1, pad = 13, o}) => (
  <div style={{fontSize: fs, fontVariantNumeric: 'tabular-nums'}}>{rows.map((r, i) => <div key={i} style={{display: 'grid', gridTemplateColumns: w.map((x) => `${x}px`).join(' '), padding: `${pad}px 16px`, background: i === 0 ? '#E6ECEE' : i === hi ? `rgba(255,233,154,${hip})` : '#fff', borderBottom: '1px solid #DDE4E6', fontWeight: i === 0 ? 700 : 400, opacity: o?.[i] ?? 1}}>{r.map((x, k) => <span key={k} style={{whiteSpace: 'nowrap'}}>{x}</span>)}</div>)}</div>
);
/** Free-standing P6 screen used behind dialogs. */
export const Dim: React.FC<{o?: number}> = ({o = 1}) => <AbsoluteFill style={{background: '#0D293299', opacity: o}} />;
export const Combo: React.FC<{l: string; v: React.ReactNode; hi?: number; w?: number; lw?: number}> = ({l, v, hi = 0, w = 460, lw = 330}) => <div style={{display: 'flex', alignItems: 'center', marginBottom: 20}}><span style={{width: lw}}>{l}</span><div style={{width: w, height: 56, border: '1px solid #93A5AC', background: hi ? `rgba(255,233,154,${hi})` : '#fff', padding: '0 18px', display: 'flex', alignItems: 'center', fontWeight: 600, boxSizing: 'border-box'}}>{v}<svg width="22" height="14" style={{marginLeft: 'auto'}}><path d="M3 3 L11 11 L19 3" fill="none" stroke={C.ink} strokeWidth="3" /></svg></div></div>;
export const Tick: React.FC<{on: boolean; children: React.ReactNode; hi?: number}> = ({on, children, hi = 0}) => <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '11px 12px', background: `rgba(255,233,154,${hi})`}}><span style={{width: 30, height: 30, border: `3px solid ${C.ink}`, background: '#fff', boxSizing: 'border-box'}}>{on && <svg viewBox="0 0 20 20"><path d="M3 10 L8 15 L17 4" fill="none" stroke={C.ink} strokeWidth="3" /></svg>}</span>{children}</div>;

const SETS = ['Logic and float', 'Crews and cost loading', 'Progress updates', 'Delay analysis'];
export const TitleCard: React.FC<{n: number; sub: string; line?: number}> = ({n, sub, line = 1}) => {
  const {p, sc} = useT(); const t = sc.lines[line].at - 4;
  return <><Big size={176} style={{position: 'absolute', left: 130, top: 230, opacity: p(t), transform: `translateY(${(1 - p(t)) * 30}px)`}}>{SETS[n - 1]}</Big>
    <div style={{position: 'absolute', left: 138, top: 460, fontFamily: UI, fontSize: 46, color: C.dim, opacity: p(t + 8)}}>{sub}</div>
    <div style={{position: 'absolute', left: 138, top: 600, display: 'flex', gap: 14}}>{SETS.map((s, i) => <div key={s} style={{width: 390, opacity: p(t + 14 + i * 5)}}><div style={{height: 12, background: i === n - 1 ? C.text : C.panel}} /><div style={{fontFamily: UI, fontSize: 29, marginTop: 16, color: i === n - 1 ? C.text : C.dim, fontWeight: i === n - 1 ? 600 : 400}}>{i + 1}. {s}</div></div>)}</div></>;
};
export const EndCard: React.FC<{n: number; t: number}> = ({n, t}) => {
  const {p} = useT();
  return <><Big size={96} style={{position: 'absolute', left: 130, top: 110, opacity: p(t)}}>{n < 4 ? `Next: ${SETS[n]}` : 'Now do it on a real job'}</Big>
    {SETS.map((s, i) => <div key={s} style={{position: 'absolute', left: 130, top: 300 + i * 135, width: 1660, height: 112, borderRadius: 10, background: i === n ? C.paper : C.panel, color: i === n ? C.ink : C.text, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', boxSizing: 'border-box', opacity: p(t + 8 + i * 6), transform: `translateY(${(1 - p(t + 8 + i * 6)) * 24}px)`}}><span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 66, width: 44, opacity: 0.55}}>{i + 1}</span><Big size={60} style={{color: 'inherit'}}>{s}</Big>{i < n && <span style={{marginLeft: 'auto', fontFamily: UI, fontSize: 30, color: C.dim}}>Done</span>}</div>)}</>;
};
/** The practice job (SHOP) before and after a change: bars with the float written beside them. */
export const Shop: React.FC<{a: any; b?: any; q?: number; ids: string[]; range?: [number, number]; y?: number; rh?: number; dd?: number; show?: 'tf' | 'finish' | 'none'; hi?: string}> = ({a, b = a, q = 0, ids, range = [0, 36], y = 330, rh = 96, dd, show = 'tf', hi}) => {
  const X = scale(range, 760, 960);
  const rows: MRow[] = ids.map((id) => { const x = R(b, id) ?? R(a, id), u = R(a, id), v = q > 0.5 || !u ? x : u; const L = (k: string) => (u ? u[k] + (x[k] - u[k]) * q : x[k]); const w = L('rs' in x && x.rs != null ? 'rs' : 'es'); return {l: x.name, o: hi && hi !== id ? 0.55 : 1, bars: [...(v.started || v.done ? [{s: v.es, e: v.done ? v.ef : Math.min(w, dd ?? 1e9), c: C.act}] : []), ...(v.done ? [] : [{s: w, e: L('ef'), c: v.crit ? C.crit : C.ok}])]}; });
  return <Mini rows={rows} range={range} x0={760} w={960} y={y} rh={rh} bh={rh * 0.55} ticks={[0, 5, 10, 15, 20, 25, 30, 35].filter((d) => d >= range[0] && d < range[1]).map((d) => [d, day(d).slice(0, 6)] as [number, string])}>
    {ids.map((id, i) => { const v = q > 0.5 || !R(a, id) ? R(b, id) : R(a, id); return show === 'none' || v.done || (show === 'tf' && v.tf == null) ? null : <text key={id} x={X(v.ef) + 16} y={y + i * rh + rh * 0.38} fontSize={32} fontWeight={600} fill={C.text} opacity={hi && hi !== id ? 0.55 : 1}>{show === 'tf' ? `${v.tf} days float` : fmt(v.finish)}</text>; })}
    {dd != null && <line x1={X(dd)} x2={X(dd)} y1={y - 40} y2={y + ids.length * rh} stroke={C.text} strokeWidth={5} />}
  </Mini>;
};
/** Grid that lists rows in the order given, so handover sits last. */
export const G: React.FC<React.ComponentProps<typeof Grid>> = (q) => <Grid byIds {...q} />;
void P6Window;
