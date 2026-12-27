import React from 'react';
import {Big, C, Camera, HEAD, Quiz, Show, Strip, UI, lerp, useT} from '../lib';
import {Btn, Col, Details, Dialog, Field, Grid, Job, P6Window, W, fmt} from '../p6';
import {Panel, Radio, Txt} from './b';
import {Arrow, Combo, Dim, G, List, Mini, Tbl, Tick, Title, scale} from './kit';
import raw from '../data/dc.json';

/** Data centers. Every date and float comes from dc.json (scripts/dc.mjs). */
const DC = raw as any, K = DC.cases;
const JOB: Job = {workdays: DC.workdays, WBS: DC.WBS, band: 'DC1  Two-Hall Data Center', star: ['D4090', 'D5090']};
const R = (c: string, id: string) => K[c].rows.find((r: any) => r.id === id);
const fin = (c: string, id: string) => fmt(R(c, id).finish);
const day = (i: number) => fmt(DC.workdays[i]);
const PLN: Col[] = ['id', 'name', 'dur', 'start', 'finish', 'tf'];
const Win: React.FC<{children: React.ReactNode; layout?: string; filter?: string; menu?: string}> = (q) => <P6Window job="DC1 (Two-Hall Data Center)" {...q} />;
const D: React.FC<React.ComponentProps<typeof Grid>> = (q) => <G job={JOB} cols={PLN} groups={false} rowMax={50} {...q} />;
const cam = (t = 8) => [{t: 0, x: 960, y: 480, z: 1}, {t, x: 960, y: 478, z: 1.03}];
const Card: React.FC<{x: number; y: number; w: number; h: number; t: string; v: React.ReactNode; s?: React.ReactNode; on?: boolean; o?: number; vs?: number}> = ({x, y, w, h, t, v, s, on, o = 1, vs = 130}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: on ? C.paper : C.panel, color: on ? C.ink : C.text, borderRadius: 10, padding: '30px 38px', boxSizing: 'border-box', opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}><div style={{fontFamily: UI, fontSize: 33}}>{t}</div><Big size={vs} style={{color: 'inherit'}}>{v}</Big>{s && <div style={{fontFamily: UI, fontSize: 32, lineHeight: 1.35, marginTop: 26}}>{s}</div>}</div>;
/** Box in a flow diagram. */
const Box: React.FC<{x: number; y: number; w?: number; h?: number; t: string; s?: string; on?: boolean; o?: number}> = ({x, y, w = 300, h = 130, t, s, on, o = 1}) => <g opacity={o}><rect x={x} y={y} width={w} height={h} rx={10} fill={on ? C.paper : C.panel} stroke={on ? C.paper : C.line} strokeWidth={3} /><text x={x + w / 2} y={y + h / 2 + (s ? -2 : 13)} textAnchor="middle" fontSize={35} fontWeight={600} fill={on ? C.ink : C.text}>{t}</text>{s && <text x={x + w / 2} y={y + h / 2 + 38} textAnchor="middle" fontSize={27} fill={on ? C.ink2 : C.dim}>{s}</text>}</g>;

export const Hook: React.FC = () => {
  const {f, at, p, m} = useT();
  const X = scale([0, 35], 420, 1330);
  return (
    <>
      <Show from={0} to={at('5h2') - 4} still>
        <Camera keys={cam()}><Win><D job={{...JOB, star: []}} a={K.lump} ids={['D3010', 'D3020', 'D3030', 'D4010', 'D3040', 'D3050', 'D4090']} rowMax={56} range={[276, 372]} hi={['D3050']} hip={p(at('5h1', 'testing gets'))} /></Win>
          <Panel x={300} y={625} w={900} o={p(at('5h1', 'Ten days'))}><Big size={76} style={{color: C.ink}}>Hall A ready: June 2</Big>One bar for all the testing</Panel></Camera></Show>
      <Show from={at('5h2') - 2} to={at('5h3') - 4}><Title>July 7, not June 2</Title>
        <Mini range={[0, 35]} x0={420} w={1330} y={300} rh={200} bh={110} rows={[{l: 'The plan', sub: '1 bar', bars: [{s: 0, e: 10, c: C.dim, t: '10 days'}]}, {l: 'Real', sub: '3 tests', bars: [{s: 0, e: 35 * m(at('5h2') + 8, 60), c: C.crit, t: f > at('5h2') + 50 ? '35 days' : ''}]}]}>
          <g opacity={p(at('5h2', 'Five weeks'))}><path d={`M${X(10)} 680 V710 H${X(35)} V680`} fill="none" stroke={C.text} strokeWidth={5} /><text x={(X(10) + X(35)) / 2} y={780} textAnchor="middle" fontSize={56} fontWeight={700} fontFamily={HEAD} fill={C.text}>5 weeks missing</text></g></Mini></Show>
      <Show from={at('5h3') - 2} to={at('5h4') - 4}><Big size={176} style={{position: 'absolute', left: 130, top: 130, opacity: p(at('5h3'))}}>Data centers in P6</Big>
        <List num={false} y={400} gap={160} size={68} items={[{t: at('5h3', 'commissioning'), h: 'Commissioning', s: 'Five levels of testing'}, {t: at('5h3', 'long lead'), h: 'Long lead equipment', s: 'A year or more from order to site'}, {t: at('5h3', 'halls that'), h: 'Phased halls', s: 'One goes live while the next is still being tested'}]} /></Show>
      <Show from={at('5h4') - 2} still><Win><Grid job={JOB} a={K.base} cols={PLN} range={[-4, 392]} rowMax={30} /></Win>
        <Panel x={925} y={650} w={655} o={p(at('5h4', 'It has 27'))} dark><b>27 activities, on the practice sheet</b><br />Made-up job, calculated dates</Panel></Show>
      <Strip notes={[{t: at('5h1'), text: 'Testing: 10 days?'}, {t: at('5h2'), text: '5 weeks missing'}, {t: at('5h3'), text: 'An overview for electrical contractors'}, {t: at('5h4'), text: 'Practice job: DC1'}]} />
    </>
  );
};

const Power: React.FC = () => {
  const {f, at, p} = useT();
  const t = (w: string) => p(at('5j1', w)), hall = (w: string) => p(at('5j2', w));
  const gen = f >= at('5j1', 'If the utility'), cut = f >= at('5j3', 'cuts the power');
  const off = gen || cut;
  return (
    <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
      <Arrow d="M430 315 H560 V430 H640" ex={654} ey={430} o={t('main')} c={off ? C.dim : C.text} dash={off} w={7} />
      <Arrow d="M430 645 H560 V530 H640" ex={654} ey={530} o={t('generators')} w={7} />
      <Arrow d="M970 480 H1040" ex={1054} ey={480} o={t('carries')} w={7} />
      <Arrow d="M1370 450 H1430 V315 H1476" ex={1490} ey={315} o={hall('Hall A')} w={7} /><Arrow d="M1370 510 H1430 V645 H1476" ex={1490} ey={645} o={hall('Hall B')} w={7} />
      <Box x={110} y={240} w={320} h={150} t="Utility" s={off ? 'Off' : 'Normal supply'} o={t('utility')} />
      <Box x={110} y={570} w={320} h={150} t="Generators" s={gen ? 'Running' : 'Standby'} o={t('generators')} on={gen} />
      <Box x={660} y={390} w={310} h={180} t="Main switchgear" o={t('main')} />
      <Box x={1060} y={390} w={310} h={180} t="UPS" s="Batteries fill the gap" o={t('UPS')} on={f >= at('5j1', 'carries')} />
      <Box x={1496} y={240} w={310} h={150} t="Hall A" s={cut ? 'Still running' : 'Servers'} o={hall('Hall A')} on={cut} /><Box x={1496} y={570} w={310} h={150} t="Hall B" s={cut ? 'Still running' : 'Servers'} o={hall('Hall B')} on={cut} />
      <g opacity={hall('All of') * (cut ? 0 : 1)}><rect x={80} y={200} width={1318} height={560} rx={16} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="16 12" /><text x={739} y={820} textAnchor="middle" fontSize={42} fontWeight={600} fill={C.text}>Shared by both halls</text></g>
      <text x={80} y={840} fontSize={46} fontWeight={600} fill={C.text} opacity={p(at('5j3', "You're finished"))}>Finished = the power is cut, and nothing in the hall goes off</text>
    </svg>
  );
};
export const JobS: React.FC = () => {
  const {f, at, p} = useT();
  const own = [{name: 'Builder', ids: ['D2020', 'D2030', 'D2040']}, {name: 'Client', ids: ['D2010']}, {name: 'Cooling Contractor', ids: ['D4020', 'D5020']}, {name: 'Utility', ids: ['D2050']}];
  const half = (n: string) => K.base.rows.filter((r: any) => r.id[1] === n && r.id !== `D${n}090`).map((r: any) => [<b key="i">{r.id}</b>, r.name]);
  return (
    <>
      <Show from={0} to={at('5j4') - 4}><Title>{f < at('5j3') ? 'One power system, two halls' : 'What finished means'}</Title><Power /></Show>
      <Show from={at('5j4') - 2} to={at('5j5') - 4}><Title>Four dates that aren't yours</Title><List num={false} y={230} gap={155} size={64} items={[{t: at('5j4', 'The utility'), h: 'Utility', s: `Permanent power on: ${fin('base', 'D2050')}`}, {t: at('5j4', 'the builder'), h: 'Builder', s: `Power rooms ready: ${fin('base', 'D2020')}`}, {t: at('5j4', 'the cooling'), h: 'Cooling contractor', s: `Hall A cooling ready: ${fin('base', 'D4020')}`}, {t: at('5j4', 'and the client'), h: 'Client', s: `Generators to site: ${fin('base', 'D2010')}`}]} /></Show>
      <Show from={at('5j5') - 2} to={at('5j6') - 4} still>
        <Camera keys={[{t: at('5j5'), x: 960, y: 480, z: 1}, {t: at('5j5', 'Then filter'), x: 960, y: 478, z: 1.03}]}>
          {f < at('5j5', 'Then filter') ? <><Win menu="Enterprise"><D a={K.base} range={[-4, 392]} ids={['D1010', 'D1020', 'D2010', 'D2020', 'D2030', 'D2040', 'D2050', 'D3010', 'D3020', 'D4010', 'D4020', 'D5010', 'D5020']} /></Win><Dim />
            <Dialog title="Activity Codes" x={460} y={140} w={1000} h={640} from={at('5j5', 'make an') - 4}><div style={{padding: '36px 44px', fontSize: 30}}><Combo l="Activity Code" v="Responsible" hi={p(at('5j5', 'called'))} /><div style={{opacity: p(at('5j5', 'and give'))}}><Tbl fs={29} pad={15} w={[340, 500]} rows={[['Code Value', 'Description'], ...['Us', 'Builder', 'Client', 'Cooling Contractor', 'Utility'].map((x, i) => [x, i ? 'By others' : 'Electrical contractor'])]} /></div></div></Dialog></>
            : <Win filter="Responsible is not Us" layout="Call List"><Grid job={{...JOB, band: 'By others'}} a={K.base} groupBy={own} cols={PLN} rowMax={47} range={[-4, 392]} /></Win>}
          <Panel x={300} y={790} w={1000} o={p(at('5j5', "that's your"))}><b>Your call list before every update</b><br />Who to ring, and which date to ask about</Panel>
        </Camera></Show>
      <Show from={at('5j6') - 2}><Title>Number the halls the same way</Title>
        {['4', '5'].map((n, i) => <div key={n} style={{position: 'absolute', left: 130 + i * 850, top: 230, width: 810, borderRadius: 10, overflow: 'hidden', color: C.ink, fontFamily: UI, background: '#fff', opacity: p(at('5j6', i ? 'and everything' : 'everything in Hall A'))}}><Tbl fs={33} pad={24} w={[180, 600]} rows={[[`D${n}`, `Hall ${i ? 'B' : 'A'}`], ...half(n)]} /></div>)}
        <Txt x={138} y={740} s={44} b o={p(at('5j6', 'In a few'))}>D4010 and D5010: same work, next hall</Txt></Show>
      <Strip notes={[{t: at('5j1'), text: 'How the power flows'}, {t: at('5j3'), text: 'Cut the power. Nothing goes off.'}, {t: at('5j4'), text: 'Put their dates in your schedule'}, {t: at('5j5'), path: ['Enterprise', 'Activity Codes']}, {t: at('5j5', 'Then filter'), path: ['View', 'Filters']}, {t: at('5j6'), text: 'A pattern makes copying easy'}]} />
    </>
  );
};

const Back: React.FC = () => {
  const {f, at, p} = useT();
  const drop = f >= at('5c6', 'But leave') ? p(at('5c6', 'But leave')) : 0;
  const lb = f >= at('5c6');
  const a = at('5c5', 'keep asking');
  return (
    <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
      <Arrow d="M1330 455 H1456" ex={1470} ey={455} o={p(a + 8)} /><Arrow d="M890 455 H956" ex={970} ey={455} o={p(a + 34)} />
      {[265, 455, 645].map((y, i) => { const k = p(lb ? at('5c6', ['the power', 'the hall', 'and the'][i]) : 1e9); return <Arrow key={y} d={`M450 ${y} H500 V455 H516`} ex={530} ey={455} o={k * (i === 2 ? 1 - drop * 0.75 : 1)} dash={i === 2 && drop > 0.5} />; })}
      <Box x={1476} y={380} w={320} h={150} t="Hall A Handover" s={fin('base', 'D4090')} o={p(at('5c5', 'Start at'))} on={!lb && f < a + 8} />
      <Box x={976} y={380} w={354} h={150} t="Integrated test" s="10 days" o={p(a + 12)} />
      <Box x={536} y={380} w={354} h={150} t="Load bank test" s="10 days" o={p(a + 38)} on={lb} />
      <Box x={96} y={190} w={354} h={150} t="Power started up" s="Us" o={p(at('5c6', 'the power'))} /><Box x={96} y={380} w={354} h={150} t="Hall cabled" s="Us" o={p(at('5c6', 'the hall'))} />
      <Box x={96} y={570} w={354} h={150} t="Cooling ready" s="Cooling contractor" o={p(at('5c6', 'and the')) * (1 - drop * 0.6)} on={f >= at('5c6', 'Cooling isn') && !drop} />
      <text x={96} y={830} fontSize={44} fontWeight={600} fill={C.text} opacity={drop}>No link: P6 tests a hall with no cooling, and gives no warning</text>
    </svg>
  );
};
export const Cx: React.FC = () => {
  const {f, at, p, m} = useT();
  const lv = ['Level 1  Factory Test', 'Level 2  Site Checks', 'Level 3  Start-Up', 'Level 4  Load Bank Test', 'Level 5  Integrated Systems Test'].map((name, i) => ({name, ids: K.base.rows.filter((r: any) => r.lv === i + 1).map((r: any) => r.id)}));
  const X = scale([0, 35], 420, 1330), q = at('5c8');
  return (
    <>
      <Show from={0} to={at('5c5') - 4}><Title>Five levels of testing</Title><List y={190} gap={146} size={58} items={[{t: at('5c2'), h: 'Factory test', s: 'Before it ships'}, {t: at('5c2', 'Level two'), h: 'Site checks', s: 'Delivered, installed, and correct'}, {t: at('5c2', 'Level three'), h: 'Start-up', s: 'One system at a time'}, {t: at('5c3'), h: 'Load bank test', s: 'Full power and full heat, without servers'}, {t: at('5c4'), h: 'Integrated systems test', s: 'Pull the utility. Watch everything together.'}]} />
        <Txt x={138} y={250} s={44} o={f < at('5c2') - 4 ? p(at('5c1', 'The names')) : 0}>Names vary. Check your specification.</Txt></Show>
      <Show from={at('5c5') - 2} to={at('5c7') - 4}><Title>{f < at('5c6') ? 'What has to be finished just before this?' : 'The load bank test waits for three things'}</Title><Back /></Show>
      <Show from={at('5c7') - 2} to={at('5c8') - 4} still>
        <Camera keys={[{t: at('5c7'), x: 960, y: 480, z: 1}, {t: at('5c7', 'group by'), x: 960, y: 478, z: 1.03}]}>
          {f < at('5c7', 'and group') ? <><Win menu="Enterprise"><D a={K.base} range={[276, 392]} ids={lv.flatMap((x) => x.ids)} /></Win><Dim />
            <Dialog title="Activity Codes" x={460} y={140} w={1000} h={640} from={at('5c7', 'Open')}><div style={{padding: '36px 44px', fontSize: 30}}><Combo l="Activity Code" v="Commissioning Level" hi={p(at('5c7', 'called'))} /><div style={{opacity: p(at('5c7', 'called') + 10)}}><Tbl fs={29} pad={15} w={[240, 600]} rows={[['Code Value', 'Description'], ...lv.map((x) => [x.name.slice(0, 7), x.name.slice(9)])]} /></div></div></Dialog></>
            : <Win layout="Commissioning"><Grid job={{...JOB, band: 'DC1  By Commissioning Level'}} a={K.base} groupBy={lv} cols={PLN} rowMax={48} range={[276, 392]} /></Win>}
        </Camera></Show>
      <Show from={q - 2} to={at('5c9') - 4}><Title>7 weeks, not 2</Title>
        <Mini range={[0, 35]} x0={420} w={1330} y={300} rh={200} bh={110} rows={[{l: 'First plan', bars: [{s: 0, e: 10, c: C.dim, t: '2 weeks'}], o: p(at('5c8', 'The first plan'))}, {l: 'Real', bars: [{s: 0, e: 15 * m(at('5c8', 'Three weeks'), 26), c: C.crit, t: f > at('5c8', 'Three weeks') + 15 ? 'Start-up: 3 weeks' : ''}, {s: 15.15, e: 15.15 + 9.85 * m(at('5c8', 'two of load'), 22), c: C.crit, t: f > at('5c8', 'two of load') + 12 ? 'Load bank: 2' : ''}, {s: 25.15, e: 25.15 + 9.85 * m(at('5c8', 'and two'), 22), c: C.crit, t: f > at('5c8', 'and two') + 12 ? 'Integrated: 2' : ''}]}]}>
          <g opacity={p(at('5c8', "That's seven"))}><path d={`M${X(0)} 680 V710 H${X(35)} V680`} fill="none" stroke={C.text} strokeWidth={5} /><text x={(X(0) + X(35)) / 2} y={780} textAnchor="middle" fontSize={56} fontWeight={700} fontFamily={HEAD} fill={C.text}>7 weeks</text></g></Mini></Show>
      <Show from={at('5c9') - 2} to={at('5c10') - 4}><Title>First tests often fail</Title><List num={false} y={230} gap={160} size={66} items={[{t: at('5c9', 'A breaker'), h: 'A breaker trips'}, {t: at('5c9', 'a sensor'), h: 'A sensor reads wrong'}, {t: at('5c9', 'or a pump'), h: "A pump won't restart"}]} /><Txt x={138} y={760} s={46} b o={p(at('5c9', 'If every'))}>Where's the time to fix it and test again?</Txt></Show>
      <Show from={at('5c10') - 2} still><Camera keys={cam(at('5c10') + 8)}><Win><D a={K.base} b={K.retest} p={m(at('5c10', 'Hall A moves') - 12, 44)} stagger={0.3} ids={['D3050', 'D4030', 'D4040', 'D4090', 'D5030', 'D5040', 'D5090']} rowMax={58} range={[330, 400]} hi={f < at('5c10', 'Hall A moves') ? ['D4030', 'D5030'] : ['D4090', 'D5090']} hip={p(f < at('5c10', 'Hall A moves') ? at('5c10', 'Give') : at('5c10', 'Hall A moves'))} /></Win>
        <Panel x={250} y={645} w={600} o={p(at('5c10', 'Hall A moves'))}><Big size={64} style={{color: C.ink}}>Hall A: July 14</Big>1 week later</Panel><Panel x={890} y={645} w={600} o={p(at('5c10', 'Hall B moves'))}><Big size={64} style={{color: C.ink}}>Hall B: August 4</Big>2 weeks later</Panel></Camera></Show>
      <Strip notes={[{t: at('5c1'), text: 'Factory first, whole building last'}, {t: at('5c5'), text: 'Build it backwards'}, {t: at('5c6'), text: 'Link the work of others too'}, {t: at('5c7'), path: ['Enterprise', 'Activity Codes']}, {t: at('5c7', 'group by'), path: ['View', 'Group and Sort By']}, {t: at('5c8'), text: '3 + 2 + 2 weeks'}, {t: at('5c9'), text: 'Plan for a second try'}, {t: at('5c10'), text: 'Load bank test: 10 days becomes 15'}]} />
    </>
  );
};

export const Gear: React.FC = () => {
  const {f, at, p, m} = useT();
  const path = ['D1010', 'D1020', 'D1030', 'D1040', 'D3010', 'D3040', 'D3050', 'D4030', 'D4040', 'D4090', 'D5090'];
  const U = scale([215, 290], 420, 1330);
  const ls = at('5g5', 'Add the');
  return (
    <>
      <Show from={0} to={at('5g2') - 4} still><Camera keys={cam()}><Win><D a={K.base} ids={path} range={[-4, 392]} rowMax={48} hi={['D1010', 'D1020', 'D1030', 'D1040']} hip={p(at('5g1', "It's the switch"))} /></Win>
        <Panel x={300} y={770} w={900} o={p(at('5g1', "It's the switch"))}><Big size={64} style={{color: C.ink}}>61 weeks before it's on site</Big></Panel></Camera></Show>
      <Show from={at('5g2') - 2} to={at('5g3') - 4}><Title>Medium voltage switchgear, 2026</Title>
        <Mini range={[0, 80]} x0={420} w={1330} y={300} rh={200} bh={110} ticks={[[0, 'Order'], [52, '52 weeks'], [80, '80 weeks']]} rows={[{l: 'Published', sub: 'from order', bars: [{s: 0, e: 52 * m(at('5g2') + 6, 40), c: C.dim, t: ''}, {s: 52, e: 52 + 28 * m(at('5g2', 'from about'), 40), c: C.line, t: ''}]}, {l: 'Our job', bars: [{s: 0, e: 52 * m(at('5g2', 'Ours takes'), 36), c: C.crit, t: f > at('5g2', 'Ours takes') + 15 ? '52 weeks' : ''}], o: p(at('5g2', 'Ours takes'))}]} />
        <Txt x={138} y={760} s={44} b o={p(at('5g2', 'Get your'))}>Ranges change. Get your own quote, in writing.</Txt></Show>
      <Show from={at('5g3') - 2} to={at('5g4') - 4}><Title>Four bars, four people to chase</Title><List y={220} gap={150} items={[{t: at('5g3', 'approval'), h: 'Approval', s: "The client's engineer"}, {t: at('5g3', 'build'), h: 'Build', s: 'The factory planner'}, {t: at('5g3', 'factory test'), h: 'Factory test', s: 'Your witness'}, {t: at('5g3', 'and delivery'), h: 'Delivery', s: 'The freight company'}]} /></Show>
      <Show from={at('5g4') - 2} to={at('5g8') - 4} still><Camera keys={cam(at('5g4') + 8)}><Win><D a={K.base} b={K.appr45} p={m(at('5g4', 'Press') + 10, 50)} stagger={0.3} ids={path} range={[-4, 410]} rowMax={48} hi={f < at('5g4', 'Both halls') ? ['D1010'] : ['D4090', 'D5090']} hip={p(f < at('5g4', 'Both halls') ? at('5g4', 'nine') : at('5g4', 'Both halls'))} /></Win>
        <Panel x={300} y={770} w={1000} o={p(at('5g4', 'Both halls'))}><Big size={64} style={{color: C.ink}}>Both halls: 3 weeks late</Big>July 28 and August 11</Panel></Camera></Show>
      <Show from={at('5g8') - 2} to={at('5g5') - 4}><Title>Find it in the factory</Title><Card on x={130} y={250} w={810} h={400} t="Fault found in the factory" v="Fixed there" s="By the people who built it" o={p(at('5g8', 'A fault found'))} /><Card x={980} y={250} w={810} h={400} t="Same fault, found on site" v="Everyone stops" s="And the repair crew has to travel" o={p(at('5g8', 'The same fault'))} /></Show>
      <Show from={at('5g5') - 2} to={at('5g6') - 4} still><Camera keys={cam(at('5g5') + 8)}><Win><D key={String(f >= ls)} a={K.base} cols={f < ls ? PLN : ['id', 'name', 'dur', 'start', 'ls', 'finish', 'tf']} ids={['D1010', 'D1020', 'D1050', 'D1060', 'D2020', 'D3010', 'D3030', 'D3040', 'D4090']} range={[-4, 392]} rowMax={54} mark={{ls: f >= ls, tf: f < ls}} hi={['D1050']} hip={p(at('5g5', 'It has'))} /></Win>
        <Panel x={300} y={730} w={1000} o={p(at('5g5', "That's your"))}><Big size={64} style={{color: C.ink}}>Order the UPS by {day(R('base', 'D1050').lrs)}</Big>Late Start = your order-by date</Panel></Camera></Show>
      <Show from={at('5g6') - 2} to={at('5g7') - 4}><Title>Too early costs money too</Title>
        <Mini range={[215, 290]} x0={420} w={1330} y={300} rh={200} bh={110} ticks={[[230, 'Dec 20'], [280, 'Feb 28']]} rows={[{l: 'UPS', sub: 'if ordered first', bars: [{s: 215, e: 230, c: C.ok, t: 'Arrives'}, {s: 230, e: 230 + 50 * m(at('5g6', 'ten weeks'), 44), c: C.dim, t: f > at('5g6', 'ten weeks') + 24 ? '10 weeks in storage' : ''}]}, {l: 'Power room', sub: 'by the builder', bars: [{s: 215, e: 280, c: C.ok, t: 'Still being built'}]}]}><line x1={U(280)} x2={U(280)} y1={280} y2={640} stroke={C.text} strokeWidth={5} /></Mini>
        <Txt x={138} y={760} s={44} b o={p(at('5g6', 'Someone'))}>Who stores it, and who pays?</Txt></Show>
      <Show from={at('5g7') - 2} still><Camera keys={cam(at('5g7') + 8)}><Win><D a={K.base} ids={['D2010', 'D2020', 'D3010', 'D3020', 'D3030', 'D3040', 'D3050', 'D4090']} range={[-4, 392]} rowMax={56} hi={['D2010']} hip={p(at('5g7', 'So add'))} /></Win>
        <Panel x={300} y={690} w={1100} o={p(at('5g7', "it's called"))}><Big size={60} style={{color: C.ink}}>Owner furnished, contractor installed</Big><span style={{opacity: p(at('5g7', 'and agree'))}}>Agreed delivery: {fin('base', 'D2010')}, in writing</span></Panel></Camera></Show>
      <Strip notes={[{t: at('5g1'), text: 'The switchgear drives handover'}, {t: at('5g2'), text: 'Published ranges, not a quote'}, {t: at('5g3'), text: 'Approval, build, test, deliver'}, {t: at('5g4', 'Press'), keys: 'F9'}, {t: at('5g8'), text: 'Send someone who can say no'}, {t: at('5g5', 'Add the'), path: ['View', 'Columns', 'Late Start']}, {t: at('5g6'), text: 'Order-by date, not order-now'}, {t: at('5g7'), text: 'Someone else buys it, you install it'}]} />
    </>
  );
};

export const Halls: React.FC = () => {
  const {f, at, p, m} = useT();
  const A = ['D4010', 'D4020', 'D4030', 'D4040'], B = ['D5010', 'D5020', 'D5030', 'D5040'];
  const tests = ['D4030', 'D4040', 'D4090', 'D5020', 'D5030', 'D5040', 'D5090'];
  const x0 = 640, w = 1150, X = scale([283, 390], x0, w), row = (id: string, c = C.crit) => { const r = R('base', id); return {s: r.es, e: r.ef, c: r.crit ? c : C.ok}; };
  const L = (a: string, b: string, i: number, t: number) => { const s = X(R('base', a).ef), e = X(R('base', b).es), y = 205 + i * 100; return <Arrow key={a} o={p(t)} d={`M${s - 8} ${y + 58} V${y + 80} H${e + 14} V${y + 90}`} ex={e + 14} ey={y + 102} dir="d" />; };
  const cutL = f >= at('5a7', 'Delete'), one = f >= at('5a5', 'If you only') && f < at('5a5', 'It has none');
  const Y = scale([360, 392], 480, 1290);
  // Straight after a paste the copies still have Hall A's dates and names.
  const copy = (named: boolean) => ({...K.base, rows: K.base.rows.map((q: any) => (B.includes(q.id) ? {...R('base', q.id.replace('D5', 'D4')), id: q.id, name: named ? q.name : R('base', q.id.replace('D5', 'D4')).name, preds: []} : q))});
  const ren = f >= at('5a9', 'Then change');
  return (
    <>
      <Show from={0} to={at('5a2') - 4} still><Camera keys={cam()}><Win menu={f > at('5a1', 'Then Edit') ? 'Edit' : undefined}><D a={K.base} ids={A} links={0} range={[276, 392]} rowMax={56} hi={A} hip={p(at('5a1', 'Select'))} /></Win></Camera></Show>
      <Show from={at('5a2') - 2} to={at('5a9') - 4} still><Win menu="Edit"><D a={K.base} ids={A} links={0} range={[276, 392]} rowMax={56} /></Win><Dim />
        <Dialog title="Copy Activity Options" x={480} y={130} w={960} h={600} from={at('5a2')}><div style={{padding: '30px 44px', fontSize: 31}}><Tick on>Activity Codes</Tick><Tick on={f >= at('5a2', 'Tick Rel') + 8} hi={p(at('5a2', 'Tick Rel'))}>Relationships</Tick><div style={{marginLeft: 48}}><Tick on={f >= at('5a2', 'tick Only') + 8} hi={p(at('5a2', 'tick Only'))}>Only between copied activities</Tick></div><Tick on={false}>Expenses</Tick><Tick on={false}>Notebook</Tick><Tick on={false}>Steps</Tick><div style={{marginTop: 34, display: 'flex', gap: 16}}><Btn on>OK</Btn><Btn>Cancel</Btn></div></div></Dialog></Show>
      {f < at('5a9', "That's why") - 4 ? <Show from={at('5a9') - 2} to={at('5a9', "That's why") - 4} still><Win menu="Edit"><D a={K.base} ids={A} links={0} range={[276, 392]} rowMax={56} /></Win><Dim />
        <Dialog title="Renumber Activity IDs" x={480} y={150} w={960} h={520} from={at('5a9')}><div style={{padding: '34px 44px', fontSize: 31, display: 'flex', flexDirection: 'column', gap: 24}}><Radio on={false}>Auto-Number</Radio><Radio on={f >= at('5a9', 'Choose') + 8}>Replace Beginning Characters</Radio><div style={{display: 'flex', gap: 40, marginLeft: 48, opacity: p(at('5a9', 'The number'))}}><Field l="Number of Characters" v={<b>2</b>} w={300} hi={p(at('5a9', 'The number'))} /><Field l="Replace With" v={<b>{f >= at('5a9', 'replace with') + 6 ? 'D5' : ''}</b>} w={300} hi={p(at('5a9', 'replace with'))} /></div><div style={{marginTop: 20, display: 'flex', gap: 16}}><Btn on>OK</Btn><Btn>Cancel</Btn></div></div></Dialog></Show>
        : <Show from={at('5a9', "That's why") - 4} to={at('5a3') - 4} still><Camera keys={cam()}><Win><D key={String(ren)} a={copy(ren)} ids={[...A, ...B]} links={0} range={[276, 392]} rowMax={56} hi={B} hip={1} /></Win><Panel x={300} y={690} w={1000} o={p(at('5a9', "That's why") + 10)}><b>D4010 becomes D5010</b><br />Dates move once you add the links and press F9</Panel></Camera></Show>}
      <Show from={at('5a3') - 2} to={at('5a4') - 4}><Title>Three things the halls share</Title>
        <Mini range={[283, 390]} x0={x0} w={w} y={210} rh={100} bh={52} rows={[['D4010', 'Hall A: Cabling'], ['D5010', 'Hall B: Cabling'], ['D4030', 'Hall A: Load bank test'], ['D5030', 'Hall B: Load bank test'], ['D4040', 'Hall A: Integrated test'], ['D5040', 'Hall B: Integrated test']].map(([id, l], i) => ({l, bars: [row(id)], o: p(at('5a3', ['One crew', 'One set', 'And one'][Math.floor(i / 2)]))}))}>{[L('D4010', 'D5010', 0, at('5a3', 'then Hall B')), L('D4030', 'D5030', 2, at('5a3', 'then Hall B. And')), L('D4040', 'D5040', 4, at('5a3', 'one hall at'))]}</Mini>
        <Txt x={138} y={850} s={42} b o={p(at('5a3', 'one hall at'))}>One crew. One set of load banks. One commissioning team.</Txt></Show>
      <Show from={at('5a4') - 2} to={at('5a7') - 4} still><Camera keys={cam(at('5a4') + 8)}><Win layout="Links missing"><D a={K.noShare} ids={tests} range={[330, 392]} rowMax={56} hi={f < at('5a4', 'with one set') ? ['D5090'] : ['D4030', 'D5030']} hip={p(f < at('5a4', 'with one set') ? at('5a4', 'Hall B') : at('5a4', 'with one set'))} /></Win>
        <Panel x={300} y={650} w={1000} o={p(at('5a4', "That's a week"))}><Big size={64} style={{color: C.ink}}>July 14: a week too early</Big><span style={{opacity: p(at('5a4', 'with one set'))}}>Both halls need the load banks from June 19 to 23</span></Panel></Camera></Show>
      <Show from={at('5a7') - 2} to={at('5a5') - 4} still><Camera keys={cam(at('5a7') + 8)}><Win layout="Test copy: second set of load banks"><D key={String(cutL)} a={K.base} b={cutL ? K.banks2 : K.base} p={m(at('5a7', 'press') + 10, 40)} ids={tests} range={[330, 392]} rowMax={56} hi={f < at('5a8') ? ['D4030', 'D5030'] : f < at('5a8', 'because') ? ['D5090'] : ['D4040', 'D5040']} hip={p(f < at('5a8') ? at('5a7', 'Delete') : f < at('5a8', 'because') ? at('5a8') : at('5a8', 'because'))} /></Win>
        <Panel x={300} y={650} w={1100} o={p(at('5a8', 'Hall B'))}><Big size={64} style={{color: C.ink}}>Hall B: still July 21</Big><span style={{opacity: p(at('5a8', 'because'))}}>Its integrated test waits for Hall A's</span></Panel></Camera></Show>
      <Show from={at('5a5') - 2} to={at('5a6') - 4} still><Camera keys={[{t: at('5a5'), x: 960, y: 480, z: 1}, {t: at('5a5', 'with a') - 10, x: 800, y: 560, z: 1.2}, {t: at('5a5', 'If you only') - 10, x: 800, y: 400, z: 1.2}]}><Win><D key={String(one)} job={one ? {...JOB, star: ['D5090']} : JOB} a={one ? K.oneDate : K.base} ids={['D4030', 'D4040', 'D4090', 'D5030', 'D5040', 'D5090']} h={W.h - 432} rowMax={56} range={[354, 416]} mark={{tf: f >= at('5a5', 'If you only')}} hi={['D4090']} hip={p(at('5a5', 'give each'))} />
        <Details tab="Status" act="D4090   Hall A Handover"><Field l="Primary Constraint" v={<b>{one ? '<None>' : 'Finish On or Before'}</b>} w={330} hi={p(at('5a5', 'Finish On'))} /><Field l="Constraint Date" v={<b>{one ? '' : fin('base', 'D4090')}</b>} w={230} hi={p(at('5a5', 'Finish On'))} /><Field l="Total Float" v={<b>{one ? '10d' : '0d'}</b>} w={150} hi={p(at('5a5', 'If you only'))} /></Details></Win></Camera></Show>
      <Show from={at('5a6') - 2}><Title>{f < at('5a6', 'So test') ? 'Hall A is live. Hall B is testing.' : 'Test what is shared before Hall A goes live'}</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          {[[365, 375, 300, 'Integrated test', C.crit, 0], [375, 392, 300, 'Live', C.paper, 1], [365, 375, 490, 'Load bank test', C.crit, 0], [375, 385, 490, 'Integrated test', C.crit, 2]].map(([s, e, y, t, c, k]) => <g key={`${s}${y}`} opacity={k ? p(at('5a6', k === 1 ? 'after Hall A' : "Hall B's")) : 1}><rect x={Y(s as number)} y={y as number} width={Y(e as number) - Y(s as number) - 5} height={120} fill={c as string} /><text x={(Y(s as number) + Y(e as number)) / 2} y={(y as number) + 73} textAnchor="middle" fontSize={36} fontWeight={700} fill={c === C.paper ? C.ink : '#fff'}>{t}</text></g>)}
          <text x={440} y={372} textAnchor="end" fontSize={44} fontWeight={600} fill={C.text}>Hall A</text><text x={440} y={562} textAnchor="end" fontSize={44} fontWeight={600} fill={C.text}>Hall B</text>
          <rect x={Y(375) - 8} y={280} width={Y(385) - Y(375) + 10} height={350} fill="none" stroke={C.text} strokeWidth={5} strokeDasharray="14 10" opacity={p(at('5a6', "You'd be"))} />
          <text x={Y(375)} y={690} fontSize={38} fontWeight={600} fill={C.text} opacity={p(at('5a6', "You'd be"))}>July 10 to 21: cutting power to a live system</text>
        </svg>
        <Txt x={138} y={800} s={42} b o={p(at('5a6', 'and agree'))}>After that, agree in writing what you can switch off</Txt></Show>
      <Strip notes={[{t: at('5a1'), path: ['Edit', 'Copy', 'Paste']}, {t: at('5a2'), text: 'Copy Activity Options'}, {t: at('5a9'), text: 'Renumber Activity IDs'}, {t: at('5a3'), text: 'Add these links by hand'}, {t: at('5a4'), text: 'Missing links look like good news'}, {t: at('5a7'), text: 'Test it on a copy first'}, {t: at('5a7', 'press'), keys: 'F9'}, {t: at('5a8'), text: "Don't rent it until you've pressed F9"}, {t: at('5a5'), path: ['Status', 'Primary Constraint']}, {t: at('5a6'), text: 'Not in P6. Ask the question yourself.'}]} />
    </>
  );
};

export const Late: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['D2050', 'D3040', 'D3050', 'D4030', 'D4040', 'D4090', 'D5040', 'D5090'];
  const mv = m(at('5p5', 'So move'), 40), solved = f >= at('5p5', 'Press') - 6;
  const ux = lerp(470, 1330, mv);
  return (
    <>
      <Show from={0} to={at('5p3') - 4} still><Camera keys={cam()}><Win><D a={K.base} b={K.util40} p={m(at('5p1', 'eight weeks'), 50)} stagger={0.3} ids={ids} range={[270, 410]} rowMax={54} hi={f < at('5p2', 'So both') ? ['D2050'] : ['D4090', 'D5090']} hip={p(f < at('5p2', 'So both') ? at('5p1', 'The utility') : at('5p2', 'So both'))} /></Win>
        <Panel x={300} y={690} w={1100} o={p(at('5p2'))}><Big size={62} style={{color: C.ink}}>8 weeks late, minus 4 weeks of float</Big><span style={{opacity: p(at('5p2', 'So both'))}}>Hall A: {fin('util40', 'D4090')}. Hall B: {fin('util40', 'D5090')}. Both 4 weeks late.</span></Panel></Camera></Show>
      <Show from={at('5p3') - 2} to={at('5p4') - 4}><Big size={150} style={{position: 'absolute', left: 130, top: 230}}>Not waiting for people.</Big><Big size={150} style={{position: 'absolute', left: 130, top: 430, opacity: p(at('5p3', 'The link'))}}>Waiting for a link.</Big></Show>
      <Show from={at('5p4') - 2} to={at('5p5', 'Press') - 8}><Title>{f < at('5p5') ? 'Does start-up need the utility?' : 'Move the link to where it matters'}</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          <Arrow d="M630 495 H706" ex={720} ey={495} /><Arrow d="M1080 495 H1136" ex={1150} ey={495} />
          <Arrow d={`M${ux} 370 V400`} ex={ux} ey={414} dir="d" w={7} /><Box x={ux - 180} y={230} w={360} h={140} t="Utility power" s="8 weeks late" on />
          <Box x={270} y={420} w={360} h={150} t="Start-up" s="On generator power?" /><Box x={726} y={420} w={354} h={150} t="Load bank test" s="On generator power?" /><Box x={1156} y={420} w={354} h={150} t="Integrated test" s="Needs the real utility" />
          <g opacity={p(at('5p4', 'The generators'))}>{[450, 903].map((x) => <path key={x} d={`M${x} 660 V600 M${x - 12} 604 L${x} 586 L${x + 12} 604 Z`} stroke={C.text} fill={C.text} strokeWidth={6} />)}<Box x={270} y={660} w={810} h={120} t="Generators, already on site" s={fin('base', 'D3020')} on={f >= at('5p4', 'you can start')} /></g>
        </svg><Txt x={138} y={850} s={40} b o={p(at('5p4', 'If the engineer'))}>Only if the engineer and the client agree</Txt></Show>
      {solved && <Show from={at('5p5', 'Press') - 6} to={at('5p6') - 4} still><Camera keys={cam(at('5p5', 'Press') + 4)}><Win><D a={K.util40} b={K.utilFix} p={m(at('5p5', 'Press') + 10, 44)} stagger={0.3} ids={ids} range={[270, 410]} rowMax={54} hi={['D4090', 'D5090']} hip={p(at('5p5', 'Both halls'))} /></Win>
        <Panel x={300} y={690} w={1000} o={p(at('5p5', 'Both halls'))}><Big size={64} style={{color: C.ink}}>Back to July 7 and July 21</Big>One link moved. No overtime.</Panel></Camera></Show>}
      <Show from={at('5p6') - 2} to={at('5p7') - 4}><Title>What it costs, and what it saves</Title><Card x={130} y={250} w={810} h={480} t="Cost of generator power" v={<span style={{fontSize: 84, lineHeight: 1.4, display: 'block', marginTop: 14}}><span style={{opacity: p(at('5p6', "There's fuel"))}}>Fuel</span><br /><span style={{opacity: p(at('5p6', "there's noise"))}}>Noise</span><br /><span style={{opacity: p(at('5p6', 'permits'))}}>Permit hours</span></span>} /><Card on x={980} y={250} w={810} h={480} t="Cost of waiting" v="4 weeks" s="On both halls. The client decides." vs={180} o={p(at('5p6', 'But now'))} /></Show>
      <Show from={at('5p7') - 2}><Title>Recovered? Send the notice anyway</Title><List num={false} y={230} gap={165} size={64} items={[{t: at('5p7'), h: 'Send your notice', s: 'On time, even if you win it back'}, {t: at('5p7', 'Depending'), h: 'Check your contract', s: 'Who carries a late utility?'}, {t: at('5p7', 'Keep a copy'), h: 'Keep two copies', s: 'Before the change, and after it'}]} /></Show>
      <Strip notes={[{t: at('5p1'), text: 'Utility: April 21 becomes June 16'}, {t: at('5p3'), text: 'Change the logic, not the hours'}, {t: at('5p5'), path: ['Activity Details', 'Predecessors']}, {t: at('5p5', 'Press'), keys: 'F9'}, {t: at('5p6'), text: "It isn't free"}, {t: at('5p7'), text: 'See the delay analysis video'}]} />
    </>
  );
};
export const Check: React.FC = () => {
  const {at} = useT();
  return (
    <><Title>Five checks before you send it</Title><List y={190} gap={146} size={58} items={[{t: at('5k2'), h: 'Every level has its own time', s: 'No single bar called testing'}, {t: at('5k3'), h: 'Every load bank test waits for three', s: 'Power, cables, cooling'}, {t: at('5k4'), h: 'Every long lead item has a date', s: 'Order by when, and who owns it'}, {t: at('5k5'), h: 'Every hall has a handover', s: 'With its own contract date'}, {t: at('5k6'), h: 'Everything shared is linked', s: 'Crew, load banks, power'}]} />
      <Strip notes={[{t: at('5k1'), text: 'Before you send it'}]} /></>
  );
};
export const Try: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['D2010', 'D3010', 'D3020', 'D3040', 'D3050', 'D4030', 'D4040', 'D4090'];
  return (
    <>
      <Quiz tq={0} ta={at('5t2')} think={at('5t1') + 140} to={at('5t3') - 4} q="Cooling in Hall A will be 3 weeks late. What happens to handover?" a={<>Nothing, yet. 4 weeks of float becomes 1.<br />Call them today.</>} />
      <Show from={at('5t3') - 2} to={at('5t4') - 4} still><Win><Grid job={JOB} a={K.base} cols={PLN} range={[-4, 392]} rowMax={30} hi={['D4090', 'D5090']} hip={p(at('5t3', 'You should'))} /></Win>
        <Panel x={890} y={640} w={620} o={p(at('5t3', 'You should'))} dark><Big size={62}>Hall A: July 7, 2028<br />Hall B: July 21, 2028</Big></Panel></Show>
      <Show from={at('5t4') - 2} to={at('5t6') - 4} still><Camera keys={cam(at('5t4') + 8)}><Win><D a={K.base} b={K.gen20} p={m(at('5t5') - 6, 44)} stagger={0.3} ids={ids} range={[270, 400]} rowMax={54} hi={f < at('5t5') ? ['D2010'] : ['D4090']} hip={p(f < at('5t5') ? at('5t4', 'generators') : at('5t5'))} /></Win>
        <Panel x={300} y={690} w={1000}><Big size={64} style={{color: C.ink}}>{f < at('5t5') ? 'Generators 4 weeks late. Hall A?' : 'Hall A: 2 weeks late, July 21'}</Big>{f < at('5t5') ? 'Write your answer first' : 'The other 2 came out of float'}</Panel></Camera></Show>
      <Show from={at('5t6') - 2}><Big size={150} style={{position: 'absolute', left: 130, top: 200, opacity: p(at('5t6', 'So find'))}}>What is the load bank</Big><Big size={150} style={{position: 'absolute', left: 130, top: 370, opacity: p(at('5t6', 'So find'))}}>test waiting for?</Big><Txt x={138} y={620} s={46} c={C.dim} o={p(at('5t6'))}>An overview. Each topic can fill a schedule of its own.</Txt></Show>
      <Strip notes={[{t: at('5t1'), text: ' '}, {t: at('5t3'), text: 'Practice job: DC1'}, {t: at('5t4'), text: 'Predict, then press F9'}, {t: at('5t6'), text: 'Ask it on your next job'}]} />
    </>
  );
};
