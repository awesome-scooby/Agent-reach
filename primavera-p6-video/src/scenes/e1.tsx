import React from 'react';
import {Big, C, Camera, Quiz, Show, Strip, UI, clamp, lerp, useT} from '../lib';
import {Col, Details, Dialog, Field, P6Window} from '../p6';
import {Building} from '../building';
import {Panel, Radio, Txt} from './b';
import {Arrow, BH, Combo, D, Dim, EndCard, G, J, List, Mini, Shop, Tbl, Tick, Title, TitleCard, scale} from './kit';

const FF: Col[] = ['id', 'name', 'dur', 'start', 'finish', 'tf', 'ff'];
const PATH = ['A2010', 'A3000', 'A3020', 'A3030', 'A2030', 'A5000', 'A5010'];

export const Hook: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['A3020', 'A3030', 'A2030', 'A5000', 'A5010', 'A6000', 'A9000'];
  return (
    <>
      <Show from={0} to={at('1h2') - 6} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1h1', 'fit-off crew'), x: 820, y: 420, z: 1.19, d: 60}]}>
          <P6Window><G a={J.noLink} ids={ids} groups={false} rowMax={52} hi={['A5000']} hip={p(at('1h1', 'fit-off'))} mark={{tf: f > at('1h1', 'twelve')}} range={[40, 128]} links={0} /></P6Window>
          <Panel x={330} y={585} w={430} o={p(at('1h1', 'twelve'))}>P6 shows<Big size={104} style={{color: C.ink}}>12 days</Big></Panel>
          <Panel x={800} y={585} w={430} o={p(at('1h1', 'four'))} dark>Really<Big size={104}>4 days</Big></Panel>
        </Camera>
      </Show>
      <Show from={at('1h2') - 4} to={at('1h3') - 6}><TitleCard n={1} sub="Find the link that's missing, and the float that isn't there" /></Show>
      <Show from={at('1h3') - 4} to={at('1h4') - 6}>
        <div style={{position: 'absolute', left: 700, top: 110, width: 1050}}><Building on={m(at('1h3') + 30, 70)} /></div>
        <Big size={104} style={{position: 'absolute', left: 110, top: 190, width: 600}}>Harbour Street Office</Big><Txt x={114} y={440} s={40} c={C.dim} o={p(at('1h3', 'handing'))}>Handover 23 July</Txt>
      </Show>
      <Show from={at('1h4') - 4}><Title>Practice job: SHOP</Title><Shop a={D.base} ids={['S1020', 'S1060', 'S1070', 'S1080', 'S1090', 'S1100']} show="none" /></Show>
      <Strip notes={[{t: at('1h1', 'One link'), text: 'One link is missing'}, {t: at('1h2'), text: 'Deep dive 1 of 4'}, {t: at('1h3'), text: 'Same job as the first video'}, {t: at('1h4'), text: 'Keep it open in P6'}]} />
    </>
  );
};

const CH = [['A1010', 'Drawings'], ['A1020', 'Fabricate'], ['A1025', 'Assemble, deliver'], ['A4000', 'Install board'], ['A4020', 'Terminate'], ['A6000', 'Dead test'], ['A6010', 'Energize'], ['A6020', 'Com-mission'], ['A9000', 'Handover']];
const Trace: React.FC<{walk: number}> = ({walk}) => {
  const bw = 172, g = 27, X = (i: number) => 60 + i * (bw + g), Y = 420, bh = 120;
  const box = (x: number, y: number, t: string, red: number, k: string) => <g key={k}><rect x={x} y={y} width={bw} height={bh} fill={C.paper} rx={6} stroke={C.crit} strokeWidth={10 * red} /><foreignObject x={x} y={y} width={bw} height={bh}><div style={{height: bh, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: UI, fontSize: 25, fontWeight: 600, color: C.ink, lineHeight: 1.15, padding: 6, boxSizing: 'border-box'}}>{t.replace('Com-', 'Com\u00ad')}</div></foreignObject></g>;
  const side = [['Switchroom built', 2, 3, 200], ['Submain cables', 3, 4, 640], ['Board fit-off', 4, 5, 200]] as const;
  return <svg width={1920} height={960} style={{position: 'absolute'}}>
    {CH.slice(1).map((_, k) => { const on = clamp(walk - (CH.length - 2 - k)); return <Arrow key={k} d={`M${X(k) + bw} ${Y + 60} H${X(k + 1) - 8}`} ex={X(k + 1)} ey={Y + 60} c={on > 0.5 ? C.crit : C.text} w={on > 0.5 ? 9 : 5} />; })}
    {side.map(([t, a, b, y]) => <g key={t}>{box(X(a) - 20, y, t, 0, t)}<Arrow d={`M${X(a) - 20 + bw} ${y + 60} H${X(b) + bw / 2} V${y < Y ? Y - 6 : Y + bh + 6}`} ex={X(b) + bw / 2} ey={y < Y ? Y : Y + bh + 18} dir="d" c={C.dim} dash o={y < Y ? 1 : 0} />{y > Y && <><path d={`M${X(a) - 20 + bw} ${y + 60} H${X(b) + bw / 2} V${Y + bh + 16}`} fill="none" stroke={C.dim} strokeWidth={5} strokeDasharray="14 11" /><path d={`M${X(b) + bw / 2 - 12} ${Y + bh + 20} l12 -18 l12 18 Z`} fill={C.dim} /></>}</g>)}
    {CH.map(([, t], i) => box(X(i), Y, t, clamp(walk - (CH.length - 1 - i)), t))}
  </svg>;
};
export const Drive: React.FC = () => {
  const {f, at, p, m} = useT();
  const X = scale([38, 104]);
  const drv = at('1d5', 'add Driving');
  return (
    <>
      <Show from={0} to={at('1d3') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1d2') - 10, x: 830, y: 400, z: 1.15, d: 50}]}>
          <P6Window><G a={J.base} ids={['A1025', 'A2020', 'A4000', 'A4010', 'A4020', 'A6000', 'A6010']} groups={false} rowMax={60} range={[36, 118]} hi={f < at('1d2', 'the switchboard delivery') ? ['A4000'] : ['A1025', 'A2020']} hip={p(at('1d2') - 10)} /></P6Window>
          <Panel x={200} y={662} w={780} o={p(at('1d1', 'Why'))}><Big size={66} style={{color: C.ink}}>Why 16 June, and not sooner?</Big></Panel>
        </Camera>
      </Show>
      <Show from={at('1d3') - 2} to={at('1d5') - 4}>
        <Title>Two predecessors, one of them in charge</Title>
        <Mini range={[38, 104]} rows={[{l: 'Switchroom', sub: 'ready 20-Apr', bars: [{s: 40, e: 55, c: C.ok}]}, {l: 'Board delivery', sub: 'lands 15-Jun', bars: [{s: 65, e: 95, c: C.crit}], o: p(at('1d3', 'The delivery'))}, {l: 'Install board', sub: 'starts 16-Jun', bars: [{s: 95, e: 100, c: C.crit}]}]} y={290} rh={170} ticks={[[40, '31 Mar'], [62, '3 May'], [85, '2 Jun']]}>
          <Arrow d={`M${X(55)} 321 H${X(97.5)} V612`} ex={X(97.5)} ey={626} dir="d" c={C.dim} dash /><text x={X(75)} y={300} fontSize={32} fill={C.dim} textAnchor="middle">40 days waiting</text>
          <Arrow d={`M${X(95)} 491 H${X(96)} V612`} ex={X(96)} ey={626} dir="d" c={C.crit} o={p(at('1d3', 'So the'))} w={8} />
        </Mini>
        <Txt x={130} y={835} s={42} o={p(at('1d3', "That's called"))} b>{f < at('1d4') ? 'The delivery is the driving link' : 'Faster painting changes nothing here'}</Txt>
      </Show>
      <Show from={at('1d5') - 2} to={at('1d6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1d5') + 14, x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.base} rowMax={38} h={BH - 300} groups={false} ids={['A1025', 'A2020', 'A4000', 'A4010', 'A4020', 'A6000']} hi={['A4000']} range={[36, 118]} />
            <Details tab={f < at('1d5', 'open') ? 'General' : 'Predecessors'} act="A4000   Install Main Switchboard">{f >= at('1d5', 'open') && <Tbl w={[170, 480, 150, 110, 150]} hi={1} hip={p(drv)} rows={[['Activity ID', 'Activity Name', 'Type', 'Lag', <span key="d" style={{opacity: p(drv)}}>Driving</span>], ['A1025', 'Switchboard: Assemble, Test, Deliver', 'FS', '0d', <b key="y" style={{opacity: p(drv)}}>Yes</b>], ['A2020', 'Switchroom Built & Painted', 'FS', '0d', <span key="n" style={{opacity: p(drv)}}>No</span>]]} />}</Details></P6Window>
        </Camera>
      </Show>
      <Show from={at('1d6') - 2}>
        <Title s={72}>{f < at('1d7') ? 'Solid = driving.  Dashed = has slack.' : 'Walk back from handover'}</Title>
        <Trace walk={f < at('1d7') ? 0 : lerp(0, 9, m(at('1d7', 'walk backwards'), 110))} />
        <Txt x={130} y={820} s={40} b o={p(at('1d7', 'That walk'))}>Every solid link, end to end: the critical path</Txt>
      </Show>
      <Strip notes={[{t: at('1d1'), text: 'Ask why, not just when'}, {t: at('1d3', "That's"), text: 'Driving link = the one that sets the date'}, {t: at('1d5'), path: ['Activity Details', 'Predecessors']}, {t: at('1d6'), path: ['View', 'Show on Bottom', 'Trace Logic']}, {t: at('1d7'), text: 'Follow the solid lines'}]} />
    </>
  );
};

export const Ladder: React.FC = () => {
  const {f, at, p, m} = useT();
  const rg: [number, number] = [37, 68], X = scale(rg), y = 300, rh = 230, bh = 90;
  const q = m(at('1l2', 'takes twenty'), 40), z = m(at('1l6'), 34);
  const te = lerp(50, 60, q), rs = lerp(45, 50, z);
  const cell = 118, cx = (i: number) => 130 + i * cell;
  const DAY = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
  return (
    <>
      <Show from={0} to={at('1l8') - 4}>
        <Title s={78}>{f < at('1l3') ? 'Rough-in follows the tray, 5 days behind' : f < at('1l5') ? 'Finished before the work it depends on?' : f < at('1l7') ? 'A ladder: SS and FF together' : 'P6 keeps the work in one block'}</Title>
        <Mini range={rg} rows={[{l: 'Cable tray L1', sub: q > 0.5 ? '20 days' : '10 days', bars: [{s: 40, e: te, c: q > 0.6 ? C.crit : C.ok}]}, {l: 'Rough-in L1', sub: '12 days', bars: [{s: rs, e: rs + 12, c: C.ok}]}]} y={y} rh={rh} bh={bh} ticks={[[40, '31 Mar'], [45, '7 Apr'], [50, '14 Apr'], [57, '23 Apr'], [62, '30 Apr']]}>
          <Arrow d={`M${X(40)} ${y + bh / 2} H${X(38.6)} V${y + rh + bh / 2} H${X(rs) - 6}`} ex={X(rs)} ey={y + rh + bh / 2} />
          <text x={X(38.9)} y={y + rh - 30} fontSize={32} fontWeight={600} fill={C.text}>SS + 5 days</text>
          <g opacity={p(at('1l3', 'April 22')) * (1 - p(at('1l5'), 8))}><text x={X(57) + 16} y={y + rh + 58} fontSize={36} fontWeight={700} fill={C.text}>ends 22-Apr</text></g>
          <g opacity={p(at('1l3', 'April 27')) * (1 - p(at('1l5')))}><text x={X(60) + 16} y={y + 58} fontSize={36} fontWeight={700} fill={C.text}>ends 27-Apr</text></g>
          <Arrow d={`M${X(60)} ${y + bh / 2} H${X(63.6)} V${y + rh + bh / 2} H${X(rs + 12) + 14}`} ex={X(rs + 12)} ey={y + rh + bh / 2} dir="l" o={p(at('1l5', 'finish to finish'))} />
          <text x={X(63.6) + 14} y={y + rh - 30} fontSize={32} fontWeight={600} fill={C.text} opacity={p(at('1l5', 'plus two'))}>FF + 2 days</text>
          <g opacity={p(at('1l6') + 20)}><text x={X(62)} y={y + rh + bh + 46} fontSize={36} fontWeight={700} textAnchor="end" fill={C.text}>now ends 29-Apr</text></g>
          <g opacity={p(at('1l7', 'April 7'))}><rect x={X(45)} y={y + rh} width={X(50) - X(45)} height={bh} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="12 9" /><text x={X(45)} y={y + rh + bh + 46} fontSize={36} fontWeight={700} fill={C.text}>start pushed too</text></g>
        </Mini>
        <div style={{position: 'absolute', left: 130, top: 730, display: 'flex', gap: 30, opacity: p(at('1l4')) * (1 - p(at('1l5'), 8))}}>{[['Start', 'held by SS + 5'], ['Finish', 'held by nothing']].map(([a, b], i) => <div key={a} style={{background: i ? C.paper : C.panel, color: i ? C.ink : C.text, borderRadius: 10, padding: '22px 34px', width: 560, opacity: p(at('1l4', i ? 'Nothing' : 'Start to'))}}><Big size={64} style={{color: 'inherit'}}>{a}</Big><div style={{fontFamily: UI, fontSize: 34}}>{b}</div></div>)}</div>
        <div style={{position: 'absolute', left: 130, top: 706, width: 1100, borderRadius: 8, overflow: 'hidden', fontFamily: UI, color: C.ink, opacity: p(at('1l5') + 10) * (1 - p(at('1l7'), 8))}}><Tbl w={[210, 440, 280, 120]} fs={27} pad={12} hi={2} hip={p(at('1l5', 'finish to finish'))} o={[1, 1, p(at('1l5', 'finish to finish'))]} rows={[['Predecessor', 'Activity Name', 'Relationship Type', 'Lag'], ['A3000', 'Cable Tray: Level 1', 'SS', '5d'], ['A3000', 'Cable Tray: Level 1', 'FF', '2d']]} /></div>
      </Show>
      <Show from={at('1l8') - 2}>
        <Title s={78}>Curing doesn't take the weekend off</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          {DAY.map((d, i) => <g key={i} opacity={p(at('1l8') + i * 2)}><rect x={cx(i)} y={230} width={cell - 8} height={64} fill={d[0] === 'S' ? '#0A2027' : C.panel} rx={5} /><text x={cx(i) + 55} y={272} fontSize={30} textAnchor="middle" fill={d[0] === 'S' ? C.dim : C.text}>{d}</text></g>)}
          <g opacity={p(at('1l8', 'a lag usually'))}><text x={130} y={372} fontSize={38} fontWeight={700} fill={C.text}>As a 7 day lag on a 5-day calendar</text>
            <rect x={cx(0)} y={396} width={cell - 8} height={66} fill={C.ok} /><text x={cx(0) + 55} y={440} fontSize={29} fontWeight={700} textAnchor="middle" fill="#fff">Pour</text>
            <line x1={cx(1)} x2={cx(12) - 12} y1={429} y2={429} stroke={C.text} strokeWidth={5} strokeDasharray="14 11" /><rect x={cx(12)} y={396} width={2 * cell - 8} height={66} fill={C.ok} /><text x={cx(13)} y={440} fontSize={29} fontWeight={700} textAnchor="middle" fill="#fff">Next job</text></g>
          <g opacity={p(at('1l8', 'So make curing'))}><text x={130} y={582} fontSize={38} fontWeight={700} fill={C.text}>As its own activity on a 7-day calendar</text>
            <rect x={cx(0)} y={606} width={cell - 8} height={66} fill={C.ok} /><text x={cx(0) + 55} y={650} fontSize={29} fontWeight={700} textAnchor="middle" fill="#fff">Pour</text>
            <rect x={cx(1)} y={606} width={7 * cell - 8} height={66} fill={C.ok} /><text x={cx(4.5)} y={650} fontSize={29} fontWeight={700} textAnchor="middle" fill="#fff">Cure, 7 days</text>
            <rect x={cx(10)} y={606} width={4 * cell - 8} height={66} fill={C.ok} /><text x={cx(12)} y={650} fontSize={29} fontWeight={700} textAnchor="middle" fill="#fff">Next job, 2 days sooner</text></g>
        </svg>
      </Show>
      <Strip notes={[{t: at('1l1'), text: 'Start to start, + 5 days'}, {t: at('1l3'), text: 'Always compare the finish dates'}, {t: at('1l4'), text: 'SS controls the start only'}, {t: at('1l5'), path: ['Predecessors', 'Assign']}, {t: at('1l6'), text: 'Every SS needs something holding the finish'}, {t: at('1l7'), text: 'Finish pushed, so start is pushed'}, {t: at('1l8'), path: ['Tools', 'Schedule', 'Options']}]} />
    </>
  );
};

export const Float: React.FC = () => {
  const {f, at, p, m} = useT();
  const X = scale([0, 100]);
  const go = at('1f4', 'ten days'), sl = at('1f8', 'three days');
  return (
    <>
      <Show from={0} to={at('1f3') - 4}>
        <Title>Two kinds of float</Title>
        <Mini range={[0, 100]} y={300} rh={140} rows={[{l: 'This activity', bars: [{s: 5, e: 35, c: C.ok}]}, {l: 'Next activity', bars: [{s: 47, e: 67, c: C.ok}]}, {l: 'Handover', bars: []}]}>
          <path d={`M${X(92)} ${580} l34 34 l-34 34 l-34 -34 Z`} fill={C.text} />
          <g opacity={p(at('1f2', 'Free float'))}><rect x={X(35)} y={300} width={X(47) - X(35)} height={62} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="10 8" /><text x={X(47) + 18} y={343} fontSize={36} fontWeight={700} fill={C.text}>Free float: before the next one moves</text></g>
          <g opacity={p(at('1f2'))}><rect x={X(67)} y={440} width={X(92) - X(67)} height={62} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="10 8" /><rect x={X(35)} y={300} width={X(47) - X(35)} height={62} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="10 8" /><text x={X(5)} y={760} fontSize={40} fontWeight={700} fill={C.text}>Total float: both gaps, before handover moves</text></g>
        </Mini>
      </Show>
      <Show from={at('1f3') - 2} to={at('1f7') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1f3') + 8, x: 860, y: 420, z: 1.1}]}>
          <P6Window><G a={J.base} b={J.room10} p={m(go, 40)} stagger={0.2} ids={['A2020', 'A3000', 'A3010', 'A4010', 'A4000', 'A4020', 'A6000', 'A9000']} groups={false} rowMax={54} cols={FF} range={[36, 128]} hi={f < at('1f5', 'Handover') ? ['A2020'] : f < at('1f5', 'But your') ? ['A9000'] : ['A4010']} mark={{tf: f > at('1f3', 'total') && f < at('1f4') || f > at('1f6'), ff: f > at('1f3', 'free') && f < at('1f4') || f > at('1f6', 'free')}} /></P6Window>
          <Panel x={910} y={668} w={760} o={p(at('1f5', 'April 28'))}><b>Cable crew: 28-Apr becomes 05-May</b><br />5 days with nowhere to go</Panel>
          <Panel x={130} y={668} w={740} o={p(at('1f5'))}><b>Handover: still 23-Jul</b><br />Total float covers it</Panel>
        </Camera>
      </Show>
      <Show from={at('1f7') - 2} to={at('1f9') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1f7') + 8, x: 880, y: 430, z: 1.12}]}>
          <P6Window><G a={J.base} b={J.slab3} p={m(sl, 44)} stagger={0.5} ids={[...PATH, 'A9000']} groups={false} rowMax={54} range={[6, 128]} hi={PATH} hip={p(at('1f7', 'Slabs'))} mark={{tf: f > at('1f7', 'four days')}} /></P6Window>
          <Panel x={300} y={668} w={1060} o={p(at('1f7', "That isn't"))}><Big size={78} style={{color: C.ink}}>{f < at('1f8', 'drops') ? '4 days, shared by 7 activities' : 'Slabs took 3. Everyone has 1.'}</Big></Panel>
        </Camera>
      </Show>
      <Show from={at('1f9') - 2}><Big size={130} style={{position: 'absolute', left: 130, top: 270}}>Who owns the float?</Big><Txt x={138} y={470} s={48} c={C.dim} o={p(at('1f9', 'Check'))} w={1500}>Look for the word "float" in your contract.<br />Silence doesn't make it yours.</Txt></Show>
      <Strip notes={[{t: at('1f2'), text: 'Total: handover.  Free: the next activity.'}, {t: at('1f3'), path: ['View', 'Columns']}, {t: at('1f4'), text: 'Switchroom: 15 days becomes 25'}, {t: at('1f6'), text: 'Total for the client, free for the foreman'}, {t: at('1f7'), text: 'Float belongs to the path'}, {t: at('1f9'), text: 'Contract first'}]} />
    </>
  );
};

const LOG = [['Activities without predecessors', 'A1000  Contract Award', 1], ['Activities without successors', 'A9000  Practical Completion', 1], ['', 'A5010  Fit-Off: Distribution Boards', 0]] as const;
export const False: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['A2030', 'A5000', 'A5010', 'A6000', 'A9000'], fx = ['A1010', 'A1020', 'A1025', 'A4000', 'A4020', 'A6000', 'A6020', 'A9000'];
  const link = at('1x3', 'link it'), go = at('1x3', 'F9');
  const g1 = at('1x5', 'Handover should'), g2 = at('1x6', 'Press'), g3 = at('1x8', 'So use') + 30;
  const mand = f >= g2;
  return (
    <>
      <Show from={0} to={at('1x4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1x1', 'distribution'), x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.noLink} b={f < link ? J.noLink : J.base} p={m(go, 34)} stagger={0} rowMax={44} h={BH - 300} groups={false} ids={ids} hi={f > at('1x2', 'twelve') && f < at('1x3') ? ['A5000'] : ['A5010']} range={[64, 128]} mark={{tf: f > at('1x2', 'Twenty')}} />
            <Details tab="Successors" act="A5010   Fit-Off: Distribution Boards"><Tbl w={[190, 460, 270, 120]} hi={1} hip={p(link)} o={[1, p(link)]} rows={[['Successor', 'Activity Name', 'Relationship Type', 'Lag'], ['A6000', 'Dead Testing', 'FS', '0d']]} />{f < link && <div style={{padding: '20px 16px', color: C.ink2}}>No successors assigned</div>}</Details></P6Window>
        </Camera>
      </Show>
      <Show from={at('1x4') - 2} to={at('1x5') - 4} still>
        <P6Window><G a={J.noLink} rowMax={25} /></P6Window><Dim />
        <Dialog title="Schedule Log" x={380} y={130} w={1160} h={690} from={at('1x4') + 2}>
          <div style={{padding: '30px 40px', fontSize: 28, lineHeight: 1.5}}><b>Warnings</b><div style={{height: 12}} />
            {LOG.map(([h, a, ok], i) => <div key={a} style={{opacity: p(at('1x4', i === 0 ? 'no predecessor' : 'no successor') + i * 6)}}>{h && <div style={{marginTop: 14, color: C.ink2}}>{h}</div>}<div style={{padding: '10px 16px', background: ok ? '#fff' : `rgba(255,233,154,${p(at('1x4', 'Only the'))})`, fontWeight: ok ? 400 : 700, display: 'flex'}}>{a}<span style={{marginLeft: 'auto', color: C.ink2, opacity: p(at('1x4', 'Only the'))}}>{ok ? (i ? 'Last: expected' : 'First: expected') : 'Fix this one'}</span></div></div>)}
          </div>
        </Dialog>
      </Show>
      <Show from={at('1x5') - 2} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1x6') + 6, x: 800, y: 560, z: 1.2}, {t: at('1x7'), x: 890, y: 440, z: 1.08}, {t: at('1x8'), x: 800, y: 560, z: 1.2}]}>
          <P6Window>{f < g2 ? <G key="a" a={J.base} b={J.fabLate} p={m(g1, 40)} stagger={0.4} rowMax={44} h={BH - 300} groups={false} ids={fx} range={[0, 136]} hi={f < g1 ? ['A1020'] : ['A9000']} />
            : <G key="b" a={f < g3 - 2 ? J.fabLate : J.fabMand} b={f < g3 - 2 ? J.fabMand : J.fabLate} p={f < g3 - 2 ? m(g2, 34) : m(g3, 40)} stagger={0} rowMax={44} h={BH - 300} groups={false} ids={fx} range={[0, 136]} hi={f < at('1x7') ? ['A9000'] : f < at('1x8') ? ['A1020', 'A1025'] : ['A1025', 'A9000']} mark={{tf: f > at('1x7', 'The only')}} />}
            <Details tab="Status" act="A1025   Switchboard: Assemble, Test, Deliver">
              <Field l="Primary Constraint" v={<b>{f < at('1x6', 'mandatory') ? '<None>' : f < at('1x8', 'Finish On') ? 'Mandatory Finish' : 'Finish On or Before'}</b>} w={330} hi={Math.max(p(at('1x6', 'mandatory')) * (f < at('1x7') ? 1 : 0), p(at('1x8', 'Finish On')))} /><Field l="Constraint Date" v={f < at('1x6', 'June') ? '' : <b>15-Jun-27</b>} w={230} hi={p(at('1x6', 'June')) * (mand ? 0 : 1)} /></Details></P6Window>
          {f >= at('1x7') && f < at('1x8') - 4 && <Panel x={930} y={392} w={480} o={p(at('1x7', 'Assembly'))}><b>Assembly starts 05-May</b><br /><b style={{opacity: p(at('1x7', 'but fab'))}}>Fabrication ends 18-May</b></Panel>}
        </Camera>
      </Show>
      <Strip notes={[{t: at('1x1'), text: 'No successor = nothing to be late for'}, {t: at('1x3'), path: ['Activity Details', 'Successors']}, {t: at('1x3', 'F9'), keys: 'F9'}, {t: at('1x4'), path: ['Tools', 'Schedule', 'View Log']}, {t: at('1x5'), text: 'Fabrication: 50 days becomes 60'}, {t: at('1x6'), path: ['Status', 'Primary Constraint']}, {t: at('1x7'), text: 'Mandatory dates beat your logic'}, {t: at('1x8'), text: 'Finish On or Before: warns, never overrides'}]} />
    </>
  );
};

const P1 = ['A1010', 'A1020', 'A1025', 'A4000', 'A4020', 'A6000', 'A6010', 'A6020', 'A9000'], P2 = ['A1030', 'A3020', 'A3030', 'A2030', 'A5000', 'A5010'];
export const Rank: React.FC = () => {
  const {f, at, p} = useT();
  return (
    <>
      <Show from={0} to={at('1r2') - 4}><Big size={130} style={{position: 'absolute', left: 130, top: 260}}>The worst path is easy.</Big><Big size={130} style={{position: 'absolute', left: 130, top: 430, opacity: p(at('1r1', 'You also'))}}>What's the second worst?</Big></Show>
      <Show from={at('1r2') - 2} to={at('1r3') - 4} still>
        <P6Window><G a={J.base} rowMax={25} /></P6Window><Dim />
        <Dialog title="Schedule Options: Advanced" x={400} y={170} w={1120} h={560} from={at('1r2') + 2}>
          <div style={{padding: '34px 44px', fontSize: 29}}>
            <Tick on={f > at('1r2', 'Tick')} hi={p(at('1r2', 'Tick'))}>Calculate multiple float paths</Tick>
            <div style={{display: 'flex', gap: 50, margin: '26px 0 30px 58px'}}><Radio on>Total Float</Radio><Radio on={false}>Free Float</Radio></div>
            <div style={{marginLeft: 58}}><Combo l="Ending with activity" lw={400} w={560} v={f > at('1r2', 'end them') ? 'A9000  Practical Completion' : ''} hi={p(at('1r2', 'end them'))} /><Combo l="Number of paths" lw={400} w={160} v="5" /></div>
          </div>
        </Dialog>
      </Show>
      <Show from={at('1r3') - 2} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1r3', 'Path one'), x: 900, y: 430, z: 1.1}, {t: at('1r3', 'Path two') - 10, x: 900, y: 524, z: 1.1}]}>
          <P6Window layout="Float Paths"><G a={J.base} ids={[...P1, ...P2]} groupBy={[{name: 'Float Path: 1', ids: P1}, {name: 'Float Path: 2', ids: P2}]} rowMax={42} range={[0, 128]} hi={f < at('1r3', 'Path one') ? [] : f < at('1r3', 'Path two') ? P1 : P2} hip={0.7} mark={{tf: true}} /></P6Window>
          <Panel x={935} y={410} w={640} o={p(at('1r4'))}><Big size={64} style={{color: C.ink}}>Path 2: 4 days of float</Big>Less than one week</Panel>
        </Camera>
      </Show>
      <Strip notes={[{t: at('1r1'), text: 'Rank every path, not just the first'}, {t: at('1r2'), path: ['Tools', 'Schedule', 'Options', 'Advanced']}, {t: at('1r3'), path: ['View', 'Group and Sort By']}, {t: at('1r4'), text: 'Report path 1 and path 2'}]} />
    </>
  );
};

export const Check: React.FC = () => {
  const {f, at, p, m} = useT();
  return (
    <>
      <Show from={0} to={at('1c4') - 4}><Title>Five minute logic check</Title>
        <List y={210} gap={160} items={[{t: at('1c2', 'One.'), h: 'Open ends', s: 'Only the first and the last activity'}, {t: at('1c2', 'Two.'), h: 'Every start to start', s: 'What controls the finish?'}, {t: at('1c2', 'Three.'), h: 'Constraints', s: f < at('1c3') ? 'Contract dates only' : <>Start On or After: fine, if it's true.<br />Write the reason in the Notebook.</>}, {t: at('1c4') - 40, h: 'Stress test', s: 'Break it on purpose'}]} />
      </Show>
      <Show from={at('1c4') - 2} to={at('1c6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('1c4', 'Our switchboard'), x: 860, y: 420, z: 1.12}]}>
          <P6Window><G a={J.base} b={J.fabLate} p={m(at('1c5'), 50)} stagger={0.5} ids={P1.filter((x) => x !== 'A6010' && x !== 'A4020')} groups={false} rowMax={52} range={[0, 136]} hi={f < at('1c5', 'Handover') ? ['A1020'] : ['A9000']} hip={p(at('1c4', 'Our'))} /></P6Window>
          <Panel x={300} y={600} w={500} o={p(at('1c4', 'fifty'))}>Fabricate<Big size={80} style={{color: C.ink}}>50 to 60 days</Big></Panel>
          <Panel x={840} y={600} w={600} o={p(at('1c5', 'ten working'))}>Handover<Big size={80} style={{color: C.ink}}>+10: 06-Aug-27</Big></Panel>
        </Camera>
      </Show>
      <Show from={at('1c6') - 2}><Title>If handover doesn't move by 10</Title><List y={240} gap={170} num={false} items={[{t: at('1c6', 'A missing'), h: 'A missing link', s: 'Check the log'}, {t: at('1c6', 'a hard'), h: 'A hard constraint', s: 'Check Primary Constraint'}, {t: at('1c6', 'or a different'), h: 'A different critical path', s: 'Check path 2'}]} /></Show>
      <Strip notes={[{t: at('1c1'), text: 'Before you trust a date'}, {t: at('1c4'), text: 'Stress test: add 10 days'}, {t: at('1c5'), keys: 'F9'}, {t: at('1c6'), text: 'Then take the 10 days back out'}]} />
    </>
  );
};

export const Try: React.FC = () => {
  const {f, at, m, p} = useT();
  const ids = ['S1020', 'S1070', 'S1080', 'S1090', 'S1100'];
  return (
    <>
      <Quiz tq={0} ta={at('1t2')} think={at('1t1') + 200} to={at('1t3') - 4} q="Total float 10, free float 0. It runs 3 days late. What moves?" a={<>The next activity, by 3 days.<br />Handover stays where it is.</>} />
      <Show from={at('1t3') - 2} to={at('1t6') - 4}>
        <Title s={76}>{f < at('1t4') ? "Delete Fit-Off to Test. What's Fit-Off's float?" : 'Fit-Off: 2 days of float becomes 5'}</Title>
        <Shop a={D.base} b={D.noLink} q={m(at('1t4'), 24)} ids={ids} hi="S1080" show={f < at('1t4') ? 'none' : 'tf'} />
        <Txt x={130} y={850} s={38} b o={p(at('1t4', 'Nothing'))}>{f < at('1t5') ? 'The site is the same. The schedule got more hopeful.' : 'Put the link back, then do drill 1 on the sheet'}</Txt>
      </Show>
      <Show from={at('1t6') - 2}><EndCard n={1} t={at('1t6')} /></Show>
      <Strip notes={[{t: at('1t3'), text: 'Practice job: SHOP'}, {t: at('1t5'), text: 'Drill sheet 1'}, {t: at('1t6'), text: ' '}]} />
    </>
  );
};
