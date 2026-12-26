import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Big, C, Camera, Cursor, HEAD, Quiz, S, Show, Strip, UI, clamp, lerp, useT} from '../lib';
import {Btn, Col, Details, Dialog, Field, Grid, P6Window, W, fmt} from '../p6';
import {Building} from '../building';

const BH = W.h - 132;
const R = (c: any, id: string) => c.rows.find((r: any) => r.id === id);
export const Txt: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number; b?: boolean; children: React.ReactNode}> = ({x, y, s = 38, c = C.text, o = 1, w, b, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: UI, fontSize: s, color: c, opacity: o, width: w, fontWeight: b ? 600 : 400, lineHeight: 1.35}}>{children}</div>
);
export const Panel: React.FC<{x: number; y: number; w: number; h?: number; o?: number; children: React.ReactNode; dark?: boolean}> = ({x, y, w, h, o = 1, children, dark}) => (
  <div style={{position: 'absolute', left: x, top: y + (1 - o) * 20, width: w, height: h, opacity: o, background: dark ? C.ink : C.paper, color: dark ? C.text : C.ink, borderRadius: 10, padding: '24px 30px', boxSizing: 'border-box', fontFamily: UI, fontSize: 32, lineHeight: 1.35, boxShadow: '0 20px 50px #0006', zIndex: 20}}>{children}</div>
);
export const ScheduleDlg: React.FC<{from: number; to: number; dd: string; press: number; hiDD?: number}> = ({from, to, dd, press, hiDD = 0}) => {
  const {f} = useT();
  return (
    <Dialog title="Schedule" x={610} y={300} w={700} h={330} from={from} to={to}>
      <div style={{padding: '30px 34px'}}><Field l="Projects to schedule" v="1" w={170} /><Field l="Current Data Date" v={<b>{dd}</b>} w={250} hi={hiDD} />
        <div style={{display: 'flex', gap: 16, marginTop: 50}}><Btn on={f >= press && f < press + 12} style={f >= press && f < press + 12 ? undefined : {background: '#DCE8EC'}}>Schedule</Btn><Btn>Options...</Btn><Btn>Cancel</Btn></div></div>
    </Dialog>
  );
};

/* ---------- 6. Critical path ---------- */
type N = {n: string; d: number; x: number; y: number; es: number; tf: number; k: number; l: number};
const NODES: N[] = [
  {n: 'Drawings', d: 15, x: 130, y: 300, es: 0, tf: 0, k: 0, l: 3},
  {n: 'Switchboard built', d: 80, x: 560, y: 180, es: 15, tf: 0, k: 1, l: 2},
  {n: 'Install, terminate', d: 11, x: 990, y: 180, es: 95, tf: 0, k: 2, l: 1},
  {n: 'Structure, rough-in', d: 79, x: 560, y: 560, es: 0, tf: 12, k: 1, l: 2},
  {n: 'Fit-off', d: 15, x: 990, y: 560, es: 79, tf: 12, k: 2, l: 1},
  {n: 'Dead testing', d: 5, x: 1420, y: 370, es: 106, tf: 0, k: 3, l: 0},
];
const Network: React.FC = () => {
  const {f, at, p} = useT();
  const fw = at('c3', 'left to right'), bk = at('c4', 'right to left');
  const step = (at('c3') + (S ? 230 : 0) - fw) / 4;
  const red = p(at('c7'), 26), tfAt = at('c5');
  const cell = (n: N, v: number | string, x: number, y: number, o: number, c = C.ink) => <text x={n.x + x} y={n.y + y} textAnchor="middle" fontSize={44} fontWeight={700} fill={c} opacity={o} fontFamily={UI}>{v}</text>;
  const NW = 360, NH = 210;
  const edges: [number, number][] = [[3, 4], [4, 5], [0, 1], [1, 2], [2, 5]];
  return (
    <>
      <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
        {edges.map(([a, b]) => { const A = NODES[a], B = NODES[b]; const cr = A.tf === 0 && B.tf === 0; const x1 = A.x + NW, y1 = A.y + NH / 2, x2 = B.x, y2 = B.y + NH / 2, m = (x1 + x2) / 2;
          return <g key={a + '-' + b}><path d={`M${x1} ${y1} H${m} V${y2} H${x2 - 4}`} fill="none" stroke={cr && red > 0 ? C.crit : C.dim} strokeWidth={cr ? 6 + red * 4 : 6} /><path d={`M${x2 - 24} ${y2 - 14} L${x2 - 2} ${y2} L${x2 - 24} ${y2 + 14} Z`} fill={cr && red > 0 ? C.crit : C.dim} /></g>; })}
        {NODES.map((n) => {
          const o1 = p(fw + n.k * step), o2 = p(bk + n.l * 42), cr = n.tf === 0;
          return <g key={n.n}>
            <rect x={n.x} y={n.y} width={NW} height={NH} fill={C.paper} rx={6} stroke={cr && red > 0 ? C.crit : 'transparent'} strokeWidth={12 * red} />
            <rect x={n.x} y={n.y + 70} width={NW} height={70} fill="#DCE8EC" />
            <text x={n.x + NW / 2} y={n.y + 118} textAnchor="middle" fontSize={34} fontWeight={600} fill={C.ink}>{n.n}</text>
            {cell(n, n.es, 60, 52, o1)}{cell(n, `${n.d}d`, 180, 52, 1, C.ink2)}{cell(n, n.es + n.d, 300, 52, o1)}
            {cell(n, n.es + n.tf, 60, 192, o2)}{cell(n, n.es + n.d + n.tf, 300, 192, o2)}
            {f >= tfAt && <><rect x={n.x + 118} y={n.y + 147} width={124} height={56} rx={5} fill={cr && red > 0 ? C.crit : C.ink} opacity={p(tfAt + n.k * 5)} /><text x={n.x + 180} y={n.y + 190} textAnchor="middle" fontSize={40} fontWeight={700} fill="#fff" opacity={p(tfAt + n.k * 5)}>{n.tf}</text></>}
          </g>;
        })}
      </svg>
      <Txt x={130} y={60} s={40} b>{f < at('c3') ? 'Our job in six blocks, durations in working days' : f < at('c4') ? 'Forward pass: earliest start and finish (top row)' : f < tfAt ? 'Backward pass: latest start and finish (bottom row)' : f < at('c7') ? 'Total float = latest finish - earliest finish' : 'Zero float = critical'}</Txt>
      <Txt x={130} y={850} s={34} c={C.dim} o={f > at('c3', 'Where two') && f < at('c4') ? p(at('c3', 'Where two')) : 0}>Dead testing waits for day 106, not day 94</Txt>
    </>
  );
};

export const Cpm: React.FC = () => {
  const {f, at, p, m, cue, end} = useT();
  const go = cue('sched') + 10;
  const crit = S.baseline.rows.filter((r: any) => r.crit).map((r: any) => r.id);
  const chain = ['Drawings', 'fabrication', 'delivery', 'install', 'terminate', 'test', 'energize', 'commission'];
  const chIds = ['A1010', 'A1020', 'A1025', 'A4000', 'A4020', 'A6000', 'A6010', 'A6020'];
  const lit = chIds.filter((_, i) => f >= at('c8', chain[i]) && f < at('c9'));
  const flt = f > at('c12', 'filter');
  return (
    <>
      <Show from={0} to={at('c2') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}]}>
          <P6Window><Grid a={S.plain} unlinked blank rowMax={25} p={clamp((f - go) / 80)} links={p(go + 70)} crit={1} /></P6Window>
          <ScheduleDlg from={cue('f9a') + 6} to={go} dd="01-Feb-27" press={cue('sched') + 4} hiDD={p(at('c1', 'data date'))} />
          <Cursor moves={[{t: cue('f9a') + 26, x: 1200, y: 760}, {t: cue('sched') + 4, x: 712, y: 508, click: true}]} until={go + 14} />
        </Camera>
      </Show>
      <Show from={at('c2') - 2} to={at('c8') - 6}><Network /></Show>
      <Show from={at('c8') - 4} to={at('c10') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('c8') + 10, x: 960, y: 480, z: 1.03, d: 60}, {t: at('c9') + 10, x: 700, y: 650, z: 1.4}]}>
          <P6Window><Grid a={S.plain} rowMax={25} hi={f < at('c9') ? lit : ['A3000', 'A3010', 'A3020', 'A3030']} hip={f < at('c9') ? 1 : p(at('c9', 'Rough-in'))} /></P6Window>
        </Camera>
      </Show>
      <Show from={at('c10') - 2} to={at('c11') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1.1}]}>
          <P6Window><Grid a={S.plain} rowMax={25} /></P6Window>
          <AbsoluteFill style={{background: '#0D293299'}} />
          <Dialog title="Schedule Options: General" x={420} y={170} w={1080} h={600} from={at('c10') + 2}>
            <div style={{padding: '34px 44px', fontSize: 29}}>
              <div style={{marginBottom: 14, color: C.ink2}}>When scheduling progressed activities use</div>
              <div style={{display: 'flex', gap: 44, marginBottom: 44}}>{['Retained Logic', 'Progress Override', 'Actual Dates'].map((x, i) => <Radio key={x} on={i === 0}>{x}</Radio>)}</div>
              <div style={{marginBottom: 18, color: C.ink2}}>Define critical activities as</div>
              {['Total Float less than or equal to 0', 'Longest Path'].map((x, i) => { const on = (f > at('c10', 'longest path is')) === (i === 1); const h = i === 0 ? at('c10', 'by total') : at('c10', 'longest path'); return <div key={x} style={{padding: '16px 18px', background: `rgba(255,233,154,${p(h) * (on || f < at('c10', 'If you use') ? 1 : 0.2)})`, marginBottom: 10}}><Radio on={on}>{x}</Radio></div>; })}
              <div style={{marginTop: 24, fontSize: 28, opacity: p(at('c10', 'If you use'))}}>Several calendars or date constraints? Use Longest Path.</div>
            </div>
          </Dialog>
        </Camera>
      </Show>
      <Show from={at('c11') - 2} to={at('c12') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('c11', 'Practical'), x: 800, y: 560, z: 1.2}]}>
          <P6Window><Grid a={S.baseline} rowMax={34} h={BH - 300} groups={false} ids={['A9000', 'A6000', 'A6010', 'A6020', 'A6030']} hi={['A9000']} />
            <Details tab="Status" act="A9000   Practical Completion"><Field l="Primary Constraint" v={<b>Finish On or Before</b>} w={330} hi={p(at('c11', 'finish on'))} /><Field l="Constraint Date" v={<b>23-Jul-27</b>} w={230} hi={p(at('c11', 'July'))} /><Field l="Total Float" v="0d" w={150} /></Details></P6Window>
        </Camera>
      </Show>
      <Show from={at('c12') - 2} to={at('c13') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('c12') + 20, x: 900, y: 420, z: 1.12}]}>
          <P6Window filter={flt ? 'Critical' : 'All Activities'} menu="View"><Grid key={String(flt)} a={S.plain} ids={flt ? crit : undefined} rowMax={36} mark={{tf: f > at('c12', 'Total Float')}} /></P6Window>
        </Camera>
      </Show>
      <Quiz tq={at('c13') - 2} ta={at('c14')} think={at('c13') + 160} to={1e6} q="Your cable and lights will be ten days late. Does handover move?" a={<>No. 12 days of float, minus 10 late, leaves 2.<br />Chase the supplier, but don't panic the client.</>} />
      <Strip notes={[{t: at('c1'), path: ['Tools', 'Schedule'], keys: 'F9'}, {t: at('c2'), text: 'How P6 gets its dates'}, {t: at('c5'), text: 'Total float = days you can slip'}, {t: at('c8'), text: 'Red = critical'}, {t: at('c10'), path: ['Tools', 'Schedule', 'Options']}, {t: at('c11'), path: ['Status', 'Primary Constraint']}, {t: at('c12'), path: ['View', 'Columns']}, {t: at('c12', 'filter'), path: ['View', 'Filters']}, {t: at('c13'), text: ' '}]} />
    </>
  );
};
export const Radio: React.FC<{on: boolean; children: React.ReactNode}> = ({on, children}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontWeight: on ? 600 : 400}}><span style={{width: 26, height: 26, borderRadius: 20, border: `3px solid ${C.ink}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#fff'}}>{on && <span style={{width: 12, height: 12, borderRadius: 9, background: C.ink}} />}</span>{children}</span>
);

/* ---------- 7. Resources ---------- */
const Histo: React.FC<{q: number; hi: number}> = ({q, hi}) => {
  const x0 = 230, w = 1560, y0 = 780, u = 62, d0 = 38, d1 = 125;
  const bw = w / (d1 - d0);
  const A: number[] = S.hist.plain, B: number[] = S.hist.levelled;
  const mon = [['Apr', 41], ['May', 62], ['Jun', 83], ['Jul', 105]].map(([l, d]) => ({l, d: S.workdays.findIndex((s: string) => s >= `2027-0${{Apr: 4, May: 5, Jun: 6, Jul: 7}[l as string]}-01`)}));
  return (
    <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
      {[0, 2, 4, 6, 8, 10].map((v) => <g key={v}><line x1={x0} x2={x0 + w} y1={y0 - v * u} y2={y0 - v * u} stroke={C.line} strokeWidth={2} /><text x={x0 - 24} y={y0 - v * u + 12} textAnchor="end" fontSize={34} fill={C.dim}>{v}</text></g>)}
      {A.slice(d0, d1).map((a, i) => { const v = lerp(a, B[d0 + i], q); const over = Math.max(0, v - 8); return <g key={i}><rect x={x0 + i * bw} y={y0 - v * u} width={bw - 2} height={v * u} fill={C.ok} />{over > 0 && <rect x={x0 + i * bw} y={y0 - v * u} width={bw - 2} height={over * u} fill={C.crit} />}</g>; })}
      <line x1={x0} x2={x0 + w} y1={y0 - 8 * u} y2={y0 - 8 * u} stroke={C.text} strokeWidth={6} />
      <text x={x0 + w} y={y0 - 8 * u - 18} textAnchor="end" fontSize={34} fontWeight={600} fill={C.text}>8 electricians available</text>
      {mon.map((m) => <text key={m.l} x={x0 + (m.d - d0) * bw} y={y0 + 50} fontSize={34} fill={C.dim}>{m.l}</text>)}
      <g opacity={hi}><text x={x0 + (79 - d0) * bw - 20} y={y0 - 9 * u - 26} fontSize={40} fontWeight={700} fill={C.text} textAnchor="end">Late May: 9 needed</text></g>
    </svg>
  );
};
export const Res: React.FC = () => {
  const {f, at, p, m, cue} = useT();
  const dbl = m(at('r5', 'Now double'), 36);
  const crews = [['A3000', 'Cable Tray: Level 1', 3, 'three'], ['A3020', 'Rough-In: Level 1', 4, 'four'], ['A5000', 'Fit-Off: Lights & Power', 5, 'five for']] as const;
  const ci = f < at('r3', 'four') ? 0 : f < at('r3', 'five for') ? 1 : 2;
  const lvl = m(at('r10', 'pushes'), 50);
  const cw = 46, ch = 27;
  const Block: React.FC<{x: number; w: number; h: number; t: string; s: string; o: number}> = ({x, w, h, t, s, o}) => (
    <g opacity={o}><rect x={x} y={760 - h * ch * 2} width={w * cw} height={h * ch * 2} fill={C.ok} />
      {Array.from({length: Math.max(0, Math.round(h) - 1)}, (_, i) => <line key={i} x1={x} x2={x + w * cw} y1={760 - (i + 1) * ch * 2} y2={760 - (i + 1) * ch * 2} stroke={C.bg} strokeWidth={3} />)}
      <text x={x} y={808} fontSize={36} fontWeight={600} fill={C.text}>{t}</text><text x={x} y={854} fontSize={36} fill={C.dim}>{s}</text></g>);
  const a6 = m(at('r6', 'duration drops') - 20, 36), a7 = p(at('r7'), 20), g7 = m(at('r7', 'stays'), 40);
  const pathIds = ['A2010', 'A3000', 'A3020', 'A3030', 'A2030', 'A5000', 'A5010', 'A6000'];
  return (
    <>
      <Show from={at('r1') - 6} to={at('r2') - 4}><Big size={130} style={{position: 'absolute', left: 140, top: 330, width: 1500}}>Dates without people<br />are a wish</Big></Show>
      <Show from={at('r2') - 2} to={at('r3') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('r2') + 20, x: 700, y: 360, z: 1.45}]}>
          <P6Window tab="Resources" menu="Enterprise">
            <div style={{fontFamily: UI, fontSize: 26}}>
              {[['Resource ID', 'Resource Name', 'Resource Type', 'Max Units / Time'], ['ELEC', 'Electricians', 'Labor', '64h/d  (8 people)'], ['SUP', 'Site Supervisor', 'Labor', '8h/d  (1 person)']].map((r, i) => <div key={i} style={{display: 'grid', gridTemplateColumns: '200px 380px 240px 400px', padding: '17px 20px', borderBottom: '1px solid #DDE4E6', background: i === 0 ? '#E6ECEE' : i === 1 ? `rgba(255,233,154,${p(at('r2', 'add your'))})` : '#fff', fontWeight: i === 0 ? 700 : 400, opacity: i === 0 ? 1 : p(at('r2') + 20 + i * 20)}}>{r.map((x) => <span key={x}>{x}</span>)}</div>)}
            </div>
          </P6Window>
        </Camera>
      </Show>
      <Show from={at('r3') - 2} to={at('r4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: cue('restab') + 4, x: 700, y: 640, z: 1.36}]}>
          <P6Window><Grid a={S.plain} rowMax={34} h={BH - 300} groups={false} ids={['A3000', 'A3010', 'A3020', 'A3030', 'A5000', 'A5010', 'A6000']} hi={[crews[ci][0]]} />
            <Details tab={f < cue('restab') ? 'General' : 'Resources'} act={`${crews[ci][0]}   ${crews[ci][1]}`}>
              {f >= cue('restab') && <div style={{display: 'grid', gridTemplateColumns: '360px 300px 300px', rowGap: 16, fontSize: 27}}>{['Resource ID Name', 'Budgeted Units/Time', 'Budgeted Units'].map((x) => <b key={x} style={{fontSize: 21}}>{x}</b>)}<span>ELEC  Electricians</span><b>{crews[ci][2] * 8}h/d  ({crews[ci][2]} people)</b><span>{crews[ci][2] * 8 * R(S.plain, crews[ci][0]).dur}h</span></div>}
            </Details></P6Window>
        </Camera>
      </Show>
      <Show from={at('r4') - 2} to={at('r8') - 4}>
        <Big size={86} style={{position: 'absolute', left: 130, top: 50}}>{f < at('r5') ? 'Duration type' : 'Rough-in: double the crew, 4 to 8'}</Big>
        <Show to={at('r5') - 2} from={at('r4') + 20}>{['Fixed Units', 'Fixed Duration & Units/Time', 'Fixed Duration & Units', 'Fixed Units/Time'].map((x, i) => <Panel key={x} x={130 + (i % 2) * 850} y={250 + Math.floor(i / 2) * 210} w={800} h={160} o={p(at('r4') + 24 + i * 8)}><Big size={68} style={{color: C.ink, marginTop: 14}}>{x}</Big></Panel>)}</Show>
        {f >= at('r5') - 2 && <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          <Block x={130} w={12} h={4} o={p(at('r5'))} t="4 people x 12 days" s="384 hours" />
          <Block x={760} w={lerp(12, 6, a6)} h={lerp(4, 8, dbl)} o={p(at('r5', 'Now double')) } t={a6 > 0.5 ? '8 people x 6 days' : '8 people x ?'} s={a6 > 0.5 ? '384 hours, half the time' : ''} />
          <Block x={1300} w={lerp(6, 12, g7)} h={8} o={a7} t="8 people x 12 days" s="768 hours, same time" />
          <text x={130} y={262} fontSize={36} fill={C.dim}>Before</text>
          <text x={760} y={262} fontSize={40} fontWeight={700} fill={C.text} opacity={p(at('r6'))}>Fixed Units</text>
          <text x={1300} y={262} fontSize={40} fontWeight={700} fill={C.text} opacity={a7}>Fixed Duration &amp; Units/Time</text>
        </svg>}
      </Show>
      <Show from={at('r8') - 2} to={at('r11') - 4}>
        <Big size={80} style={{position: 'absolute', left: 130, top: 40}}>{lvl > 0.5 ? 'Peak: 8. Handover: still 23 July.' : 'Electricians needed each day'}</Big>
        <Histo q={lvl} hi={p(at('r8', 'late May')) * (1 - lvl)} />
        <Panel x={1180} y={306} w={600} o={f >= at('r9') && f < at('r10') - 6 ? p(at('r9')) : 0} dark>Lights &amp; power: 5 people<br />Distribution boards: 4 people</Panel>
      </Show>
      <Show from={at('r11') - 2} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('r11') + 20, x: 850, y: 430, z: 1.15}, {t: at('r12') - 10, x: 880, y: 430, z: 1.1}]}>
          <P6Window>
            {f < at('r12') - 6
              ? <Grid a={S.baseline} b={S.plain} rowMax={36} groups={false} cols={['id', 'name', 'start', 'finish', 'tf']} ids={['A2030', 'A5000', 'A5010', 'A6000', 'A9000']} p={m(at('r11', 'Press'), 24) * (1 - m(at('r11', 'finish to start') - 26, 30))} hi={['A5010']} links={1} range={[62, 130]} stagger={0} />
              : <Grid a={S.plain} b={S.baseline} rowMax={36} groups={false} ids={pathIds} p={m(at('r12', 'twelve'), 40)} hi={pathIds.slice(0, -1)} hip={p(at('r12', 'whole'))} mark={{tf: true}} stagger={0.3} />}
          </P6Window>
          {f < at('r12') - 6 && <Panel x={860} y={520} w={820} o={p(at('r11') + 14)}>{f < at('r11', 'So if') ? <>F9 without leveling: the overlap comes back</> : <>Same crew? Link A5000 to A5010, FS</>}</Panel>}
          {f >= at('r12') - 6 && <Panel x={760} y={600} w={900} o={p(at('r12') + 10)}><Big size={90} style={{color: C.ink}}>Float: {Math.round(lerp(12, 4, m(at('r12', 'twelve'), 40)))} days</Big>Same handover date, thinner margin</Panel>}
        </Camera>
      </Show>
      <Strip notes={[{t: at('r2'), path: ['Enterprise', 'Resources']}, {t: at('r3'), path: ['Activity Details', 'Resources']}, {t: at('r4'), path: ['General', 'Duration Type']}, {t: at('r8'), text: 'Resource Usage Profile'}, {t: at('r10'), path: ['Tools', 'Level Resources']}, {t: at('r11'), text: 'Make crew order permanent with a link'}, {t: at('r12'), text: 'Leveling spends float'}]} />
    </>
  );
};

/* ---------- 8. Baseline ---------- */
export const Base: React.FC = () => {
  const {f, at, p, m, cue} = useT();
  const rows = S.baseline.rows; const rel = rows.reduce((s: number, r: any) => s + r.preds.length, 0);
  const lag = rows.reduce((s: number, r: any) => s + r.preds.filter((q: any) => q.lag > 0).length, 0);
  const chk = [['Missing logic', '2', 'First and last only', 'missing'], ['Negative lags', '0', '', 'negative'], ['Positive lags', String(lag), `of ${rel} links`, 'negative'], ['Hard constraints', '0', '', 'hard'], ['Durations over 44 days', '1', 'Switchboard: Fabricate, 50 d', 'long']] as const;
  return (
    <>
      <Show from={0} to={at('q3') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}]}>
          <P6Window menu={f > cue('check') ? 'Tools' : undefined}><Grid a={S.baseline} rowMax={25} /></P6Window>
          {f > cue('check') && <AbsoluteFill style={{background: '#0D2932AA', opacity: p(cue('check'))}} />}
          <Dialog title="Schedule Check Report: HSO" x={340} y={130} w={1240} h={680} from={cue('check') + 10}>
            <div style={{padding: '20px 40px'}}>{chk.map(([n, v, s, w]) => <div key={n} style={{display: 'grid', gridTemplateColumns: '460px 120px 1fr', alignItems: 'center', height: 106, borderBottom: '2px solid #D5DFE2', opacity: p(at('q2', w)), fontSize: 34}}><span>{n}</span><b style={{fontFamily: HEAD, fontSize: 64}}>{v}</b><span style={{fontSize: 29, color: C.ink2}}>{s}</span></div>)}</div>
          </Dialog>
        </Camera>
      </Show>
      <Show from={at('q3') - 2} to={at('q4') - 4}>
        <Big size={120} style={{position: 'absolute', left: 140, top: 120}}>A frozen copy of the plan</Big>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>{[0, 1, 2].map((i) => <g key={i}><rect x={300 + i * 330 + 60 * p(at('q3', 'everything'), 40) * (i > 0 ? 1 : 0)} y={390 + i * 130} width={380} height={42} fill={C.ok} opacity={p(at('q3') + 8 * i)} /><rect x={300 + i * 330} y={438 + i * 130} width={380} height={26} fill={C.base} opacity={p(at('q3', 'frozen') + 8 * i)} /></g>)}
          <rect x={300} y={800} width={44} height={26} fill={C.ok} /><text x={360} y={824} fontSize={34} fill={C.text}>Live schedule</text><rect x={680} y={800} width={44} height={26} fill={C.base} /><text x={740} y={824} fontSize={34} fill={C.text}>Baseline</text></svg>
      </Show>
      <Show from={at('q4') - 2} to={at('q6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('q4') + 12, x: 960, y: 480, z: 1.12}]}>
          <P6Window menu="Project"><Grid a={S.baseline} rowMax={25} /></P6Window><AbsoluteFill style={{background: '#0D293288'}} />
          <Dialog title="Maintain Baselines" x={440} y={190} w={1040} h={540} from={at('q4') + 4} to={at('q5') - 4}>
            <div style={{padding: 34, fontSize: 28}}>
              <div style={{background: '#fff', border: '1px solid #93A5AC', height: 210, marginBottom: 28}}><div style={{padding: '14px 20px', background: '#DCE8EC', fontWeight: 700}}>HSO  Harbour Street Office</div>{f > cue('blsave') + 24 && <div style={{padding: '14px 50px', background: '#FFE99A', opacity: p(cue('blsave') + 24)}}>Harbour Street Office - B1</div>}</div>
              {f > cue('bladd') + 6 && <div style={{marginBottom: 26, opacity: p(cue('bladd') + 6)}}><Radio on={true}>Save a copy of the current project as a new baseline</Radio></div>}
              <div style={{position: 'absolute', bottom: 30, right: 34, display: 'flex', gap: 16}}><Btn on={f > cue('bladd') && f < cue('bladd') + 12}>Add</Btn><Btn>Close</Btn></div>
            </div>
          </Dialog>
          <Dialog title="Assign Baselines" x={440} y={190} w={1040} h={540} from={at('q5') + 4}>
            <div style={{padding: '40px 44px', fontSize: 28}}>
              {[['Project', 'HSO  Harbour Street Office', 0], ['Project Baseline', f > cue('blassign') ? 'Harbour Street Office - B1' : '<Current Project>', p(cue('blassign'))], ["User's Primary Baseline", f > cue('blassign') + 20 ? 'Harbour Street Office - B1' : '<None>', 0]].map(([l, v, h]) => <div key={l as string} style={{display: 'flex', alignItems: 'center', marginBottom: 26}}><span style={{width: 380}}>{l}</span><div style={{flex: 1, height: 62, border: '1px solid #93A5AC', background: h ? `rgba(255,233,154,${h})` : '#fff', padding: '0 18px', display: 'flex', alignItems: 'center', fontWeight: 600}}>{v}</div></div>)}
              <div style={{opacity: p(at('q5', "If you don't")), fontSize: 28, marginTop: 34}}>Left on "Current Project", it compares the job with itself.</div>
            </div>
          </Dialog>
        </Camera>
      </Show>
      <Show from={at('q6') - 2} still><Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('q6') + 10, x: 1200, y: 420, z: 1.25, d: 60}]}><P6Window><Grid a={S.baseline} bl={S.baseline} blp={m(at('q6') + 6, 60)} rowMax={27} cols={['id', 'name', 'finish', 'bl', 'tf']} /></P6Window></Camera></Show>
      <Strip notes={[{t: at('q1'), path: ['Tools', 'Check Schedule Report']}, {t: at('q3'), text: 'Baseline = the approved plan'}, {t: at('q4'), path: ['Project', 'Maintain Baselines', 'Add']}, {t: at('q5'), path: ['Project', 'Assign Baselines']}, {t: at('q6'), path: ['View', 'Bars']}]} />
    </>
  );
};

/* ---------- 9. Update ---------- */
const UCOL: Col[] = ['id', 'name', 'rd', 'start', 'finish', 'tf'];
export const Update: React.FC = () => {
  const {f, at, p, m, cue} = useT();
  const go = cue('f9b') + 20;
  const {pv, ev, ac, spi, cpi} = S.ev;
  const eb = [['Planned', pv, '808 labor'], ['Earned', ev, 'earned 640'], ['Spent', ac, 'spent 700']] as const;
  const act = f < at('u4') ? ['A3000', 'Cable Tray: Level 1'] : ['A1020', 'Switchboard: Fabricate'];
  const hist = ['A2010', 'A3000', 'A3020'];
  // P6 shows an actual date as soon as it is typed, before F9
  const typed = {...S.baseline, rows: S.baseline.rows.map((r: any) => (r.id === 'A3000' && f > at('u3', 'tick Finished') + 6) || (r.id === 'A1020' && f > cue('rd')) ? R(S.update, r.id) : r)};
  return (
    <>
      <Show from={0} to={at('u3') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('u2') - 10, x: 1240, y: 430, z: 1.32}]}>
          <P6Window><Grid a={S.baseline} bl={S.baseline} rowMax={27} dd={lerp(0, 53, m(at('u1'), 60))} /></P6Window>
          <Panel x={940} y={560} w={330} o={p(at('u2', 'Actuals')) }><b>Actuals</b><br />What happened</Panel>
          <Panel x={1420} y={560} w={330} o={p(at('u2', 'Remaining'))}><b>Remaining</b><br />What's forecast</Panel>
        </Camera>
      </Show>
      <Show from={at('u3') - 2} to={at('u5a') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('u3') + 8, x: 800, y: 560, z: 1.2}]}>
          <P6Window><Grid a={typed} rowMax={36} h={BH - 300} groups={false} cols={UCOL} ids={['A1020', 'A1025', 'A2010', 'A3000', 'A3010', 'A3020']} dd={53} hi={[act[0]]} />
            <Details tab="Status" act={act.join('   ')}>
              {f < at('u4') ? <><Field check={f > cue('started') + 6} l="Started" v={f > at('u3', 'enter') ? <b>05-Apr-27</b> : '31-Mar-27'} w={220} hi={p(cue('started'))} /><Field check={f > at('u3', 'tick Finished') + 6} l="Finished" v={f > at('u3', 'tick Finished') ? <b>16-Apr-27</b> : '13-Apr-27'} w={220} hi={p(at('u3', 'tick Finished'))} /><Field l="Remaining Duration" v={f > at('u3', 'tick Finished') ? '0d' : '10d'} w={210} /></>
                : <><Field check l="Started" v="22-Feb-27 A" w={220} /><Field check={false} l="Finished" v="04-May-27" w={220} /><Field l="Remaining Duration" v={<b>{f > cue('rd') ? '12d' : f > at('u4', 'how many') ? '?' : '50d'}</b>} w={210} hi={p(at('u4', 'how many'))} /><Field l="Duration % Complete" v={f > cue('rd') ? '76%' : '0%'} w={190} /></>}
            </Details></P6Window>
        </Camera>
      </Show>
      <Show from={at('u5a') - 2} to={at('u6') - 4}>
        <Big size={96} style={{position: 'absolute', left: 130, top: 80}}>Percent complete: three types</Big>
        {([['Duration', 'Remaining days', 'Duration comes', '76%', '12 of 50 days left'], ['Units', 'Labor hours', 'Units comes', '55%', '211 of 384 hours used'], ['Physical', 'What you measure', 'Physical is what', '60%', '90 of 150 m of tray up']] as const).map(([t, s, w, v, e], i) => { const best = i === 2 ? p(at('u5a', 'For installation')) : 0; const o = p(at('u5a', w)); return (
          <div key={t} style={{position: 'absolute', left: 130 + i * 570, top: 290, width: 520, height: 470, background: best > 0.5 ? C.paper : C.panel, color: best > 0.5 ? C.ink : C.text, borderRadius: 10, padding: 40, boxSizing: 'border-box', opacity: o}}>
            <Big size={80} style={{color: 'inherit'}}>{t}</Big><div style={{fontFamily: UI, fontSize: 36, margin: '8px 0 46px'}}>{s}</div>
            <div style={{height: 40, background: best > 0.5 ? '#C9D3D6' : C.bg}}><div style={{height: '100%', width: `${parseInt(v) * p(at('u5a', w) + 8, 30)}%`, background: C.act}} /></div>
            <Big size={90} style={{color: 'inherit', marginTop: 24}}>{v}</Big><div style={{fontFamily: UI, fontSize: 32}}>{e}</div></div>); })}
      </Show>
      <Show from={at('u6') - 2} to={at('u9a') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('u6') + 6, x: 1180, y: 470, z: 1.2}, {t: at('u7'), x: 960, y: 480, z: 1}, {t: at('u8', 'Those three'), x: 720, y: 530, z: 1.35}]}>
          <P6Window><Grid a={S.baseline} b={S.update} p={m(go, 56)} stagger={0.4} bl={S.baseline} rowMax={27} cols={UCOL} dd={53} hi={f < at('u7') ? hist : f < at('u8', 'Those three') ? ['A9000'] : ['A2030', 'A3020', 'A3030', 'A5000', 'A5010']} hip={f < at('u7') ? 1 : p(at('u8'))} mark={{tf: f > at('u8', 'Those three')}} /></P6Window>
          {f < at('u7') && <Panel x={1130} y={520} w={700} o={p(at('u6', 'three days'))}><b>Slabs: 3 days late</b><br />Planned {fmt(R(S.baseline, 'A2010').finish)}, actual {fmt(R(S.update, 'A2010').finish)}</Panel>}
          <ScheduleDlg from={at('u7') + 4} to={go - 2} dd="19-Apr-27" press={cue('f9b') + 8} hiDD={p(at('u7', 'April'))} />
          {f > at('u9') && <Panel x={760} y={250} w={760} o={p(at('u9'))}><Big size={76} style={{color: C.ink}}>4 days of float, now 1</Big></Panel>}
        </Camera>
      </Show>
      <Show from={at('u9a') - 2} to={at('u10') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('u9a') + 8, x: 800, y: 560, z: 1.2}]}>
          <P6Window><Grid a={S.update} rowMax={36} h={BH - 300} groups={false} cols={UCOL} ids={['A2010', 'A3000', 'A3010', 'A3020', 'A3030']} dd={53} hi={['A2010']} />
            <Details tab="Notebook" act="A2010   Slabs & Structure"><div style={{fontSize: 27, lineHeight: 1.6}}><div style={{opacity: p(at('u9a', 'date'))}}><b>02-Apr-27.</b> Slab finished 3 working days late.</div><div style={{opacity: p(at('u9a', 'cause'))}}><b>Cause:</b> second pour postponed by the builder.</div><div style={{opacity: p(at('u9a', 'dispute'))}}><b>Evidence:</b> site diary, photos, builder's notice.</div></div></Details></P6Window>
        </Camera>
      </Show>
      <Show from={at('u10') - 2} to={at('u11') - 4}>
        <Big size={96} style={{position: 'absolute', left: 130, top: 60}}>Out of sequence work</Big>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI} fontSize={36}>
          {[['Retained Logic (default)', 240, 1], ['Progress Override', 580, 0]].map(([t, y, ret]: any) => { const o = p(ret ? at('u10', 'retained') : at('u10', "It's the default") - 20); return <g key={t} opacity={o} transform={`translate(0 ${y})`}>
            <text x={130} y={20} fontSize={42} fontWeight={700} fill={C.text}>{t}</text>
            <text x={130} y={92} fill={C.dim}>Tray</text><rect x={330} y={60} width={430} height={46} fill={C.act} /><rect x={760} y={60} width={330} height={46} fill={C.ok} />
            <text x={130} y={172} fill={C.dim}>Rough-in</text><rect x={560} y={140} width={200} height={46} fill={C.act} /><rect x={ret ? 1090 : 760} y={140} width={420} height={46} fill={C.ok} />{ret && <line x1={764} x2={1086} y1={163} y2={163} stroke={C.text} strokeWidth={5} strokeDasharray="12 10" />}
            <line x1={760} x2={760} y1={40} y2={206} stroke={C.text} strokeWidth={6} />
            <text x={130} y={262} fill={C.text}>{ret ? 'Remaining rough-in waits for the tray to finish' : 'Ignores the link: looks faster, and is easier to challenge'}</text></g>; })}
        </svg>
      </Show>
      <Show from={at('u11') - 2}>
        <Big size={92} style={{position: 'absolute', left: 130, top: 50}}>Earned value, electrical labor</Big>
        {eb.map(([n, v, w], i) => <div key={n} style={{position: 'absolute', left: 130, top: 210 + i * 125, opacity: p(at('u11', w) - 6)}}><div style={{display: 'flex', alignItems: 'center', fontFamily: UI, fontSize: 40, color: C.text}}><span style={{width: 190}}>{n}</span><div style={{height: 74, width: 1.05 * v * p(at('u11', w), 30), background: i === 0 ? C.base : i === 1 ? C.act : C.dim}} /><b style={{marginLeft: 24, whiteSpace: 'nowrap'}}>{v} h</b></div></div>)}
        {([['SPI', spi, 'schedule performance', 'Earned / planned'], ['CPI', cpi, 'cost index', 'Earned / spent']] as const).map(([n, v, w, d], i) => <div key={n} style={{position: 'absolute', left: 1410, top: 190 + i * 200, opacity: p(at('u12', w))}}><Big size={130}>{n} {v.toFixed(2)}</Big><Txt x={4} y={136} s={32} c={C.dim} w={500}>{d}</Txt></div>)}
        <div style={{position: 'absolute', left: 130, top: 620, right: 130, height: 260, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40}}>
          {[['Hours say: behind', 'SPI 0.79', 'says we'], ['Critical path says: on time', '23 July, 0 days late', 'while the']].map(([a, b, w]) => <div key={a} style={{background: C.panel, borderRadius: 10, padding: '34px 40px', opacity: p(at('u13', w))}}><div style={{fontFamily: UI, fontSize: 36, color: C.dim}}>{a}</div><Big size={92} style={{marginTop: 22}}>{b}</Big></div>)}
        </div>
      </Show>
      <Strip notes={[{t: at('u1'), text: 'Data date: 19-Apr-27'}, {t: at('u3'), path: ['Activity Details', 'Status']}, {t: at('u4'), text: 'Ask: how many days are left?'}, {t: at('u5a'), path: ['General', '% Complete Type']}, {t: at('u6'), text: 'One late slab moves the work behind it'}, {t: at('u7'), path: ['Tools', 'Schedule'], keys: 'F9'}, {t: at('u8'), text: 'Blue = actual, yellow = baseline'}, {t: at('u9'), text: 'Watch float, not just the end date'}, {t: at('u9a'), path: ['Activity Details', 'Notebook']}, {t: at('u10'), path: ['Tools', 'Schedule', 'Options']}, {t: at('u11'), text: 'SPI and CPI: 1.00 is on plan'}, {t: at('u13'), text: 'Read both'}]} />
    </>
  );
};

/* ---------- 10. Delay ---------- */
export const Delay: React.FC = () => {
  const {f, at, p, m, cue} = useT();
  const go = cue('f9c') + 12;
  const ids = ['A9000', 'A1020', 'V3010', 'V3020', 'A1025', 'A4000', 'A4020', 'A5000', 'A6000', 'A6010', 'A6020'];
  const ord = (c: any) => ({...c, rows: ids.map((i) => R(c, i)).filter(Boolean)});
  const vRows = (c: any) => ({...c, rows: [...c.rows, ...['V3010', 'V3020'].map((i) => ({...R(S.impact, i), preds: [], crit: false, tf: null}))]});
  const pre = ord(vRows(S.update)), imp = ord(S.impact), wrong = ord(S.wrongCrash), rec = ord(S.recovery);
  const second = f >= at('d9') - 2;
  const DCOL: Col[] = ['id', 'name', 'rd', 'finish', 'tf'];
  const r1 = m(at('d11', 'A second crew'), 40), r2 = m(at('d11', 'Commissioning'), 40);
  const hand = f < at('d11', 'Commissioning') + 40 ? '06-Aug-27' : '29-Jul-27';
  return (
    <>
      <Show from={0} to={at('d2') - 4}>
        <div style={{position: 'absolute', left: 660, top: 120, width: 1050}}><Building ev={m(at('d1', 'electric vehicle'), 60)} /></div>
        <Big size={120} style={{position: 'absolute', left: 110, top: 170, width: 600, opacity: p(at('d1', 'variation'))}}>Variation 03</Big>
        <Txt x={114} y={450} s={42} w={480} o={p(at('d1', 'electric vehicle'))}>Add an EV charging section to the main switchboard</Txt>
      </Show>
      <Show from={at('d2') - 2} to={at('d3') - 4}>
        <Big size={150} style={{position: 'absolute', left: 130, top: 230}}>Time impact analysis</Big>
        {['Copy the update', 'Add the new work', 'Link it in', 'F9 and compare'].map((x, i) => <div key={x} style={{position: 'absolute', left: 134 + i * 430, top: 500, opacity: p(at('d2', 'Model it') + i * 12)}}><Big size={90} style={{color: C.dim}}>{i + 1}</Big><Txt x={0} y={96} s={40} w={400}>{x}</Txt></div>)}
      </Show>
      <Show from={at('d3') - 2} to={at('d4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('d3') + 4, x: 690, y: 380, z: 1.45}]}>
          <P6Window tab="Projects" menu="Edit"><div style={{fontFamily: UI, fontSize: 29}}>{[['City Offices', '', 0], ['HSO', 'Harbour Street Office', 1], ['HSO-U11', 'Update 19-Apr-27', 1], ['HSO-U11-TIA', 'Update 19-Apr-27, Variation 03 impact', 1]].map(([a, b, l], i) => <div key={a as string} style={{display: 'flex', padding: `17px 20px 17px ${20 + (l as number) * 50}px`, borderBottom: '1px solid #DDE4E6', background: i === 0 ? '#DCE8EC' : i === 3 ? '#FFE99A' : '#fff', fontWeight: i === 0 ? 700 : 500, opacity: i === 3 ? p(cue('copy') + 14) : 1}}><span style={{width: 260}}>{a}</span>{b}</div>)}</div></P6Window>
        </Camera>
      </Show>
      <Show from={at('d4') - 2} to={at('d6') - 4}>
        <Big size={88} style={{position: 'absolute', left: 130, top: 60}}>The fragnet</Big>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI} fontWeight={600}>
          {([['Fabricate (12 d left)', 130, 640, 460, false, at('d4')], ['Assemble, test, deliver', 1330, 640, 460, false, at('d4')], ['Revised drawings, 5 d', 130, 300, 460, true, at('d4', 'Five days')], ['Fabricate EV cubicle, 10 d', 730, 300, 500, true, at('d4', 'then ten')]] as const).map(([t, x, y, w, nw, a]) => <g key={t} opacity={p(a)}><rect x={x} y={y} width={w} height={130} rx={6} fill={nw ? C.paper : C.panel} /><text x={x + w / 2} y={y + 77} textAnchor="middle" fontSize={34} fill={nw ? C.ink : C.text}>{t}</text></g>)}
          <g stroke={C.text} strokeWidth={7} fill="none">
            <path d="M590 365 H720 m-22 -15 l22 15 l-22 15" opacity={p(at('d4', 'then ten') + 8)} />
            <path d="M590 705 H1320 m-22 -15 l22 15 l-22 15" stroke={C.dim} opacity={1 - p(at('d5', 'after'))} />
            <path d="M590 705 H660 V400 H720 m-22 -15 l22 15 l-22 15" strokeDasharray={600} strokeDashoffset={600 * (1 - p(at('d5', 'after'), 40))} />
            <path d="M1230 365 H1280 V705 H1320 m-22 -15 l22 15 l-22 15" strokeDasharray={600} strokeDashoffset={600 * (1 - p(at('d5', 'before'), 40))} />
          </g>
        </svg>
      </Show>
      <Show from={at('d6') - 2} to={at('d7') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: go + 50, x: 930, y: 465, z: 1.04}]}>
          <P6Window><Grid a={pre} b={imp} p={clamp((f - go) / 70)} rowMax={44} groups={false} cols={DCOL} dd={53} range={[40, 141]} hi={f > go + 40 ? ['A9000'] : ['V3010', 'V3020']} mark={{tf: f > at('d6', 'total float')}} links={f > go ? 1 : 0} /></P6Window>
        </Camera>
        <Panel x={1010} y={775} w={840} o={p(at('d6', 'That'))} dark><Big size={74}>23 July to 6 August: 10 days</Big></Panel>
      </Show>
      <Show from={at('d7') - 2} to={at('d8') - 4}>
        <Big size={104} style={{position: 'absolute', left: 130, top: 70}}>15 days of work, 10 days of delay</Big>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI} fontSize={38} fill={C.text}>
          {[['Current fabrication', 0, 12, C.ok, 300], ['Revised drawings', 0, 5, C.dim, 480], ['Fabricate EV cubicle', 12, 10, C.crit, 660]].map(([t, s, d, c, y]: any, i) => <g key={t} opacity={p(at('d7') + i * 14)}><text x={130} y={y + 60}>{t}</text><rect x={560 + s * 50} y={y} width={d * 50} height={96} fill={c} /><text x={560 + (s + d) * 50 + 22} y={y + 60} fontWeight={700}>{d} days</text></g>)}
          <rect x={550} y={284} width={270} height={308} fill="none" stroke={C.text} strokeWidth={6} strokeDasharray="14 10" opacity={p(at('d7', 'The drawings'))} /><text x={560} y={640} fill={C.dim} opacity={p(at('d7', 'The drawings'))}>Overlap: costs no time</text>
        </svg>
      </Show>
      <Show from={at('d8') - 2} to={at('d9') - 4}>
        <Big size={104} style={{position: 'absolute', left: 130, top: 70}}>Total float: -10</Big>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI} fontSize={40} fill={C.text}>
          <line x1={130} x2={1790} y1={560} y2={560} stroke={C.dim} strokeWidth={6} />
          <g opacity={p(at('d8'))}><path d="M600 520 l40 40 l-40 40 l-40 -40 z" fill={C.text} /><text x={600} y={680} textAnchor="middle" fontWeight={700}>23 July</text><text x={600} y={735} textAnchor="middle" fill={C.dim}>Contract date</text></g>
          <g opacity={p(at('d8', 'forecast'))}><path d="M1400 520 l40 40 l-40 40 l-40 -40 z" fill={C.crit} /><text x={1400} y={680} textAnchor="middle" fontWeight={700}>6 August</text><text x={1400} y={735} textAnchor="middle" fill={C.dim}>Forecast</text><path d="M650 460 H1350 M650 440 v40 M1350 440 v40" stroke={C.crit} strokeWidth={8} fill="none" /><text x={1000} y={430} textAnchor="middle" fontWeight={700} fontSize={48}>10 working days short</text></g>
        </svg>
      </Show>
      {second && <Show from={at('d9') - 2} to={at('d13') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}]}>
          <P6Window>
            {f < at('d11') - 4
              ? <Grid a={imp} b={wrong} p={m(at('d9', 'cut it'), 40)} stagger={0} rowMax={44} groups={false} cols={DCOL} dd={53} range={[40, 141]} hi={f < at('d10') ? ['A5000'] : ['A9000']} />
              : <Grid a={imp} b={rec} p={(r1 + r2) / 2} stagger={0} rowMax={44} groups={false} cols={DCOL} dd={53} range={[40, 141]} hi={f < at('d11', 'Commissioning') ? ['A4020'] : f < at('d12') ? ['A6020'] : ['A9000']} />}
          </P6Window>
        </Camera>
        <Panel x={90} y={740} w={900} o={p(at('d9') + 10)} dark>
          <span style={{color: C.dim}}>{f < at('d11') ? 'Fit-off: 15 days to 8' : f < at('d12') ? 'Terminate 6 to 3, commission 10 to 7' : 'Four days late, not ten'}</span><Big size={78}>Handover: {hand}</Big></Panel>
      </Show>}
      <Show from={at('d13') - 2} to={at('d14') - 4}>
        <Big size={104} style={{position: 'absolute', left: 130, top: 110}}>P6 shows the delay.<br />The contract decides who pays.</Big>
        {[['Extension of time clause', 'What counts, and how it must be shown', 'extension of time'], ['Notice deadline', 'Often counted in days from the event', 'give notice']].map(([a, b, w], i) => <Panel key={a} x={130 + i * 850} y={480} w={810} h={260} o={p(at('d13', w))}><Big size={76} style={{color: C.ink, marginBottom: 14}}>{a}</Big>{b}</Panel>)}
      </Show>
      <Show from={at('d14') - 2}>
        <Big size={104} style={{position: 'absolute', left: 130, top: 80}}>Concurrent delay</Big>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI} fontSize={40} fill={C.text}>
          <text x={130} y={330}>Client's delay</text><rect x={520} y={280} width={900 * p(at('d14') + 10, 40)} height={84} fill={C.crit} />
          <text x={130} y={490}>Your delay</text><rect x={820} y={440} width={400 * p(at('d14', 'If one'), 40)} height={84} fill={C.crit} />
          <g opacity={p(at('d14', "that's called"))}><rect x={820} y={250} width={400} height={304} fill="none" stroke={C.text} strokeWidth={7} strokeDasharray="16 12" /><text x={820} y={640} fontSize={44} fontWeight={700}>Both critical at once: expect an argument here</text></g>
        </svg>
      </Show>
      <Strip notes={[{t: at('d1'), text: 'A client change, after the baseline'}, {t: at('d2'), text: 'Model it, then discuss it'}, {t: at('d3'), text: 'Never edit the original update'}, {t: at('d4'), text: 'Fragnet = only the new work'}, {t: at('d6'), path: ['Tools', 'Schedule'], keys: 'F9'}, {t: at('d7'), text: 'Claim what the logic shows'}, {t: at('d8'), text: 'Negative float = missing a constraint'}, {t: at('d9'), text: 'Speeding up green bars'}, {t: at('d11'), text: 'Speeding up red bars'}, {t: at('d13'), text: 'Get contract advice for a real claim'}, {t: at('d14'), text: 'Check your own delays too'}]} />
    </>
  );
};

/* ---------- 11. Wrap ---------- */
export const Wrap: React.FC = () => {
  const {f, at, p, m, cue} = useT();
  const mist = [['Typing in dates', 'Typing'], ['Activities with no successor', 'Leaving'], ["Forgetting the builder's work", 'Forgetting'], ['Never assigning the baseline', 'Never'], ['Updating with guesses', 'And updating']];
  const steps = ['Structure', 'Activities', 'Logic', 'Calculate', 'Crews', 'Baseline', 'Update', 'Analyze'];
  const crit = S.update.rows.filter((r: any) => r.crit && !r.done).map((r: any) => r.id);
  const look = S.update.rows.filter((r: any) => !r.done && r.rs < 73).map((r: any) => r.id);
  const v = f < at('w1', 'four week') - 6 ? 0 : f < at('w1', 'the critical path') - 6 ? 1 : 2;
  const on = m(at('w5') + 30, 170);
  return (
    <>
      <Show from={0} to={at('w1a') - 4} still>
        <P6Window filter={v === 0 ? 'All Activities' : v === 1 ? 'Four week lookahead' : 'Critical'} menu={v === 0 && f > cue('export') ? 'File' : undefined}>
          <Grid key={v} a={S.update} cols={UCOL} dd={53} rowMax={v ? 42 : 25} ids={v === 1 ? look : v === 2 ? crit : undefined} range={v === 1 ? [50, 74] : [-2, 137]} />
        </P6Window>
        <Dialog title="Export" x={640} y={300} w={640} h={280} from={cue('export') + 4} to={at('w1', 'For everyone')}><div style={{padding: 34, fontSize: 28}}><Radio on>Primavera PM (XER)</Radio><div style={{marginTop: 26, height: 60, border: '1px solid #93A5AC', background: '#fff', display: 'flex', alignItems: 'center', padding: '0 18px', fontWeight: 600}}>HSO_Update_19-Apr-27.xer</div></div></Dialog>
      </Show>
      <Show from={at('w1a') - 2} to={at('w2') - 4}>
        <Big size={104} style={{position: 'absolute', left: 130, top: 60}}>Five mistakes to avoid</Big>
        {mist.map(([t, w], i) => { const o = p(at('w1a', w)); return <div key={t} style={{position: 'absolute', left: 130, top: 235 + i * 128, opacity: o, transform: `translateX(${(1 - o) * -30}px)`, display: 'flex', alignItems: 'center', gap: 36}}><svg width="54" height="54" viewBox="0 0 54 54"><path d="M8 8 L46 46 M46 8 L8 46" stroke={C.text} strokeWidth="9" /></svg><Txt2>{t}</Txt2></div>; })}
      </Show>
      <Show from={at('w2') - 2} to={at('w3') - 4}>
        {steps.map((s, i) => { const o = p(at('w2', s + '.'), 14); return <div key={s} style={{position: 'absolute', left: 130 + (i % 4) * 425, top: 230 + Math.floor(i / 4) * 320, opacity: 0.18 + 0.82 * o}}><Big size={96} style={{color: C.dim}}>{i + 1}</Big><Big size={92}>{s}</Big></div>; })}
      </Show>
      <Show from={at('w3') - 2} to={at('w4') - 4}><Big size={160} style={{position: 'absolute', left: 130, top: 240, width: 1500}}>Watching isn't learning.<br /><span style={{opacity: p(at('w3', 'Building'))}}>Building is.</span></Big></Show>
      <Show from={at('w4') - 2} to={at('w5') - 4}>
        <Big size={104} style={{position: 'absolute', left: 130, top: 80}}>Practice: shop fitout, 12 activities</Big>
        {([['1', 'Build it from the table', 'Build it'], ['2', 'Press F9', 'press F9'], ['3', 'Check the answer key', 'see whether']] as const).map(([n, t, w], i) => <Panel key={n} x={130 + i * 570} y={330} w={520} h={350} o={p(at('w4', w))}><Big size={130} style={{color: C.ink}}>{n}</Big><div style={{fontSize: 40, fontWeight: 600, marginTop: 20}}>{t}</div></Panel>)}
        <Txt x={130} y={760} s={38} c={C.dim}>Exercise and answer key come with this video</Txt>
      </Show>
      <Show from={at('w5') - 2}>
        <div style={{position: 'absolute', left: 660, top: 130, width: 1130}}><Building on={on} /></div>
        <Big size={104} style={{position: 'absolute', left: 110, top: 190, width: 620}}>Predict it.<br />Then press F9.</Big>
        <Txt x={114} y={500} s={42} w={480} c={C.dim} o={p(at('w5', 'When you get'))}>Right every time? You understand P6.</Txt>
      </Show>
      <Strip notes={[{t: at('w1'), path: ['File', 'Export']}, {t: at('w1', 'four week'), path: ['View', 'Filters']}, {t: at('w1a'), text: 'All five are common in real jobs'}, {t: at('w2'), text: 'The whole process'}, {t: at('w3'), text: ' '}, {t: at('w4'), text: 'Practice next'}, {t: at('w5'), text: ' '}]} />
    </>
  );
};
const Txt2: React.FC<{children: React.ReactNode}> = ({children}) => <Big size={84}>{children}</Big>;
