import React from 'react';
import {Big, C, Camera, HEAD, Quiz, Show, Strip, UI, lerp, useT} from '../lib';
import {Btn, Col, Details, Dialog, Field, P6Window} from '../p6';
import {Panel, Radio, Txt} from './b';
import {Arrow, BH, Combo, D, Dim, EndCard, G, J, List, Mini, Shop, Tbl, Tick, Title, TitleCard, scale} from './kit';

const KEY = ['A1020', 'A1025', 'A3020', 'A3030', 'A2030', 'A5000', 'A5010', 'A4000', 'A4020', 'A6000', 'A9000'];
const UPC: Col[] = ['id', 'name', 'rd', 'start', 'finish', 'tf'];
const Stat: React.FC<{rd: React.ReactNode; pct: React.ReactNode; hr?: number; hp?: number; type?: string}> = ({rd, pct, hr = 0, hp = 0, type = 'Duration %'}) => <><Field l="Started" v="12-Apr-27" w={190} check /><Field l="Finished" v="" w={190} check={false} /><Field l={type} v={<b>{pct}</b>} w={170} hi={hp} /><Field l="Remaining Duration" v={<b>{rd}</b>} w={210} hi={hr} /></>;

export const Hook: React.FC = () => {
  const {f, at, p} = useT();
  return (
    <>
      <Show from={0} to={at('3h2') - 6}>
        <Title>One number</Title>
        {[['The foreman', 'On track', at('3h1')], ['The schedule', '23 July', at('3h1', 'The schedule')]].map(([a, b, t], i) => <div key={a} style={{position: 'absolute', left: 130 + i * 850, top: 240, width: 810, height: 260, background: C.panel, borderRadius: 10, padding: '34px 44px', boxSizing: 'border-box', opacity: p(t as number)}}><div style={{fontFamily: UI, fontSize: 36, color: C.dim}}>{a}</div><Big size={140}>{b}</Big></div>)}
        <div style={{position: 'absolute', left: 130, top: 540, width: 1660, height: 260, background: C.paper, borderRadius: 10, padding: '34px 44px', boxSizing: 'border-box', opacity: p(at('3h1', 'Both'))}}><div style={{fontFamily: UI, fontSize: 36, color: C.ink}}>The truth</div><Big size={140} style={{color: C.ink}}>29 July, 4 working days late</Big></div>
      </Show>
      <Show from={at('3h2') - 4}><TitleCard n={3} sub="Two updates, and the setting that can hide a week" /><Txt x={138} y={800} s={38} b o={p(at('3h3', "It's"))}>Is the plan still true?</Txt></Show>
      <Strip notes={[{t: at('3h1'), text: 'Remaining duration'}, {t: at('3h2'), text: 'Deep dive 3 of 4'}]} />
      {f < 0 && null}
    </>
  );
};
export const Before: React.FC = () => {
  const {f, at, p} = useT();
  const X = scale([33, 78], 420, 1400);
  return (
    <>
      <Show from={0} to={at('3b2') - 4} still>
        <P6Window menu="Project"><G a={J.base} rowMax={26} groups /></P6Window><Dim o={p(at('3b1', 'Go to'))} />
        <Dialog title="Maintain Baselines" x={400} y={170} w={1120} h={560} from={at('3b1', 'Go to') + 4}><div style={{padding: '30px 36px'}}>
          <Tbl w={[620, 300]} fs={28} pad={17} hi={2} hip={p(at('3b1', 'click'))} o={[1, 1, p(at('3b1', 'click'))]} rows={[['Baseline Name', 'Data Date'], ['HSO: Contract Plan', '01-Feb-27'], [<b key="b">HSO: {f < at('3b1', 'Name it') ? 'Copy of current project' : 'Before update, 19-Apr-27'}</b>, '01-Feb-27']]} />
          <div style={{display: 'flex', gap: 16, marginTop: 50}}><Btn on={f > at('3b1', 'click') && f < at('3b1', 'click') + 14}>Add</Btn><Btn>Close</Btn></div></div></Dialog>
      </Show>
      <Show from={at('3b2') - 2} to={at('3b3') - 4}><Title>Ask four things, never "what percent?"</Title><List y={220} gap={145} items={[{t: at('3b2', 'when did'), h: 'When did it start?'}, {t: at('3b2', 'did it finish'), h: 'Did it finish?'}, {t: at('3b2', 'how many'), h: 'How many working days are left?'}, {t: at('3b2', 'and why'), h: 'Why did it move?'}]} /></Show>
      <Show from={at('3b3') - 2} to={at('3b4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3b3') + 14, x: 850, y: 440, z: 1.12}]}>
          <P6Window menu="View"><G a={J.base} ids={['A1010', 'A1020', 'A1030', 'A2000', 'A2010', 'A2020', 'A3000', 'A3020', 'A3010', 'A3030', 'A2030', 'A4010', 'A1025']} groups={false} rowMax={50} range={[-2, 96]} dd={0} hi={['A1010', 'A1020', 'A1030', 'A2000', 'A2010', 'A2020', 'A3000', 'A3020', 'A3010']} hip={p(at('3b3', 'It highlights'))} /></P6Window>
        </Camera>
      </Show>
      <Show from={at('3b4') - 2}><Title>One rule for dates</Title>
        <Mini range={[33, 78]} x0={420} w={1400} y={330} rh={150} bh={74} rows={[{l: 'Done', o: p(at('3b4', 'Every')), bars: [{s: 36, e: 50, c: C.act, t: 'Actual'}]}, {l: 'In progress', o: p(at('3b4', 'Every')), bars: [{s: 45, e: 53, c: C.act, t: 'Actual'}, {s: 53, e: 63, c: C.ok, t: 'Remaining', o: p(at('3b4', 'All remaining'))}]}, {l: 'Not started', o: p(at('3b4', 'All remaining')), bars: [{s: 58, e: 73, c: C.ok, t: 'Remaining'}]}]}>
          <line x1={X(53)} x2={X(53)} y1={250} y2={780} stroke={C.text} strokeWidth={7} /><text x={X(53)} y={232} textAnchor="middle" fontSize={40} fontWeight={700} fill={C.text}>Data date</text>
          <text x={X(53) - 30} y={840} textAnchor="end" fontSize={38} fill={C.text} opacity={p(at('3b4', 'Every'))}>What happened</text><text x={X(53) + 30} y={840} fontSize={38} fill={C.text} opacity={p(at('3b4', 'All remaining'))}>What's left</text>
        </Mini></Show>
      <Strip notes={[{t: at('3b1'), path: ['Project', 'Maintain Baselines', 'Add']}, {t: at('3b2'), text: 'Ask before you open P6'}, {t: at('3b3'), path: ['View', 'Progress Spotlight']}, {t: at('3b4'), text: 'Actuals before, remaining after'}]} />
    </>
  );
};

export const Remain: React.FC = () => {
  const {f, at, p, m} = useT();
  const X = scale([0, 18], 420, 1360), go = at('3r5', 'press') + 14;
  const hon = f >= at('3r5') - 2;
  const L = (d: number, y: number, t: string, o: number) => <text x={X(d) + 14} y={y} fontSize={36} fontWeight={700} fill={C.text} opacity={o}>{t}</text>;
  return (
    <>
      <Show from={0} to={at('3r2') - 4}><Title>Rough-in, Level 1: 19 April</Title>
        <Mini range={[0, 18]} x0={420} w={1360} y={330} rh={170} bh={90} ticks={[[0, 'Day 1'], [5, 'Today'], [12, 'Planned finish']]} rows={[{l: 'Planned', sub: '12 days', bars: [{s: 0, e: 12, c: C.dim}]}, {l: 'Worked', sub: '5 days', o: p(at('3r1', 'and the crew')), bars: [{s: 0, e: 5 * m(at('3r1', 'and the crew'), 36), c: C.act}]}]} /></Show>
      <Show from={at('3r2') - 2} to={at('3r3') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3r2') + 8, x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.up1} ids={KEY.filter((k) => !['A5010', 'A4020', 'A6000'].includes(k))} cols={UPC} groups={false} rowMax={42} h={BH - 330} dd={53} range={[36, 128]} hi={f < at('3r2', 'Handover') ? ['A3020'] : ['A9000']} />
            <Details h={330} tab="Status" act="A3020   Rough-In: Level 1"><Stat rd={f < at('3r2', 'Type in') ? '' : '7'} pct={f < at('3r2', 'shows') ? '' : '41.7%'} hr={p(at('3r2', 'Type in'))} hp={p(at('3r2', 'shows'))} /></Details></P6Window>
        </Camera></Show>
      <Show from={at('3r3') - 2} to={at('3r5') - 4}><Title>{f < at('3r4') ? 'Now count what is on the wall' : f < at('3r4', 'So there') ? '5 days bought 30%' : '12 days left, not 7'}</Title>
        <Mini range={[0, 18]} x0={420} w={1360} y={300} rh={170} bh={90} rows={[
          {l: 'Time used', sub: '5 of 12 days', bars: [{s: 0, e: 12, c: C.panel}, {s: 0, e: 5, c: C.act, t: '42%'}]},
          {l: 'Work done', sub: 'counted on site', o: p(at('3r3', 'Thirty')), bars: [{s: 0, e: 12, c: C.panel}, {s: 0, e: 3.6 * m(at('3r3', 'Thirty'), 30), c: C.act, t: '30%'}]},
          {l: 'At this speed', sub: 'about 17 days', o: p(at('3r4', 'At that')), bars: [{s: 0, e: 5, c: C.act}, {s: 5, e: lerp(5, 17, m(at('3r4', 'the whole'), 40)), c: C.crit}]}]}>
          {L(5.2, 696, '12 days left', p(at('3r4', 'So there')))}
        </Mini></Show>
      {hon && <Show from={at('3r5') - 2} to={at('3r6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3r5') + 6, x: 800, y: 560, z: 1.2}, {t: at('3r5', 'Handover') - 6, x: 860, y: 470, z: 1.08}]}>
          <P6Window><G a={J.up1} b={J.honest} p={m(go, 44)} ids={KEY.filter((k) => !['A5010', 'A4020', 'A6000'].includes(k))} cols={UPC} groups={false} rowMax={42} h={BH - 330} dd={53} range={[36, 128]} hi={f < at('3r5', 'Handover') ? ['A3020'] : ['A9000']} mark={{finish: f > at('3r5', 'Handover')}} />
            <Details h={330} tab="Status" act="A3020   Rough-In: Level 1"><Stat rd={f < at('3r5', 'twelve') ? '7' : '12'} pct={f < at('3r5', 'twelve') ? '41.7%' : '0%'} hr={p(at('3r5', 'twelve'))} /></Details></P6Window>
          <Panel x={1070} y={690} w={660} o={p(at('3r5', 'Four days'))}><Big size={66} style={{color: C.ink}}>23-Jul becomes 29-Jul</Big>Known in April, with time to fix it</Panel>
        </Camera></Show>}
      <Show from={at('3r6') - 2} to={at('3r7') - 4}><Big size={170} style={{position: 'absolute', left: 130, top: 220}}>A fresh forecast.</Big><Big size={170} style={{position: 'absolute', left: 130, top: 430, color: C.dim, opacity: p(at('3r6', 'not a'))}}>Not 12 minus 5.</Big></Show>
      <Show from={at('3r7') - 2} to={at('3r8') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3r7') + 6, x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.honest} ids={KEY.filter((k) => !['A5010', 'A4020', 'A6000'].includes(k))} cols={UPC} groups={false} rowMax={42} h={BH - 330} dd={53} range={[36, 128]} hi={['A3020']} />
            <Details h={330} tab="Status" act="A3020   Rough-In: Level 1"><Stat type="Physical %" pct={f < at('3r7', 'changing') ? '0%' : '30%'} rd="12" hp={p(at('3r7', 'changing'))} hr={p(at('3r7', 'You have'))} /><div style={{marginTop: 30, fontSize: 28, opacity: p(at('3r7', 'does not'))}}><b>Physical: two boxes, and you fill in both</b></div></Details></P6Window>
        </Camera></Show>
      <Show from={at('3r8') - 2}><Title>First change the work. Then change the number.</Title><List y={240} gap={185} size={70} items={[{t: at('3r8', 'Add people'), h: 'Add people, or work a Saturday', s: 'Something on site is different'}, {t: at('3r8', 'and then'), h: 'Change the remaining duration', s: '12 becomes 7'}]} />
        <Txt x={138} y={680} s={42} b o={p(at('3r8', 'For the rest'))}>From here on: the crew doubled up, 7 days left</Txt></Show>
      <Strip notes={[{t: at('3r1'), text: 'Data date: 19-Apr-27'}, {t: at('3r2'), path: ['Status', 'Remaining Duration']}, {t: at('3r3'), text: 'Count, then forecast'}, {t: at('3r5', 'press'), keys: 'F9'}, {t: at('3r6'), text: 'How many days are left?'}, {t: at('3r7'), path: ['General', 'Percent Complete Type']}, {t: at('3r8'), text: 'Never the other way round'}]} />
    </>
  );
};
export const Steps: React.FC = () => {
  const {f, at, p, m} = useT();
  const st = [['Conduit', 40], ['Boxes', 20], ['Cable', 30], ['Checks', 10]] as const;
  const wd = at('3m2', 'Give each');
  return (
    <>
      <Show from={0} to={at('3m2') - 4}><Big size={190} style={{position: 'absolute', left: 130, top: 200}}>Where did 30%<br />come from?</Big></Show>
      <Show from={at('3m2') - 2} to={at('3m3') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3m2') + 6, x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.up1} ids={['A3000', 'A3010', 'A3020', 'A3030', 'A2030']} cols={UPC} groups={false} rowMax={42} h={BH - 400} dd={53} range={[36, 90]} hi={['A3020']} />
            <Details h={400} tab="Steps" act="A3020   Rough-In: Level 1"><Tbl w={[500, 240, 240]} fs={26} pad={12} o={[1, ...st.map(([n]) => p(at('3m2', n === 'Checks' ? 'and checks' : n)))]} rows={[['Step Name', 'Step Weight', 'Step % Complete'], ...st.map(([n, w], i) => [n, <b key={n} style={{opacity: p(wd + 34 + i * 12)}}>{w}</b>, '0%'])]} /></Details></P6Window>
        </Camera></Show>
      <Show from={at('3m3') - 2} to={at('3m4') - 4}><Title>{f < at('3m3', 'So the') ? '75% of 40 is 30' : 'So rough-in is 30% complete'}</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>{(() => { let x = 130; return st.map(([n, w], i) => { const x0 = x, ww = w * 16.6; x += ww; const q = i ? 0 : 0.75 * m(at('3m3', 'three'), 40); return <g key={n}><rect x={x0 + 4} y={320} width={ww - 8} height={210} fill={C.panel} /><rect x={x0 + 4} y={320} width={(ww - 8) * q} height={210} fill={C.act} /><text x={x0 + 24} y={600} fontSize={42} fontWeight={700} fill={C.text}>{n}</text><text x={x0 + 24} y={650} fontSize={34} fill={C.dim}>{w}</text>{!i && q > 0.6 && <text x={x0 + 30} y={440} fontSize={54} fontWeight={700} fill="#fff">30</text>}</g>; }); })()}</svg></Show>
      <Show from={at('3m4') - 2} to={at('3m5') - 4}><Title>Two settings make it work</Title>
        {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 130 + i * 850, top: 230, width: 810, height: 230, background: C.paper, borderRadius: 10, color: C.ink, fontFamily: UI, fontSize: 28, padding: '32px 38px', boxSizing: 'border-box', opacity: p(i ? at('3m4', 'Then') : at('3m4'))}}>
          <div style={{color: C.ink2, marginBottom: 34}}>{i ? 'Project Details: Calculations tab' : 'Activity Details: General tab'}</div>
          {i ? <Tick on={f > at('3m4', 'tick')} hi={p(at('3m4', 'tick'))}>Activity percent complete based on activity steps</Tick> : <Combo l="Percent Complete Type" lw={340} w={380} v={f < at('3m4', 'Physical') ? 'Duration' : 'Physical'} hi={p(at('3m4', 'Physical'))} />}
        </div>)}</Show>
      <Show from={at('3m5') - 2}><Big size={170} style={{position: 'absolute', left: 130, top: 200}}>10 good measurements</Big><Big size={170} style={{position: 'absolute', left: 130, top: 400, color: C.dim, opacity: p(at('3m5', 'a hundred') - 10)}}>beat 100 guesses.</Big></Show>
      <Strip notes={[{t: at('3m1'), text: 'Measure, then type'}, {t: at('3m2'), path: ['Activity Details', 'Steps']}, {t: at('3m3'), text: 'Weight x percent done'}, {t: at('3m4'), path: ['Projects', 'Calculations']}, {t: at('3m5'), text: 'Big activities only'}]} />
    </>
  );
};
export const Order: React.FC = () => {
  const {f, at, p, m} = useT();
  const X = scale([44, 74], 560, 1250), y = 330, rh = 190;
  const ov = f >= at('3o4') && f < at('3o5'), both = f >= at('3o5') && f < at('3o6');
  const r3 = at('3o3', 'those'), q = m(r3, 36), q4 = m(at('3o4', 'ignores'), 36);
  const s2 = f < at('3o3') ? 53 : lerp(lerp(53, 60, q), 53, q4), e2 = s2 + 8;
  return (
    <>
      <Show from={0} to={at('3o5') - 4}>
        <Title>{f < at('3o2') ? 'Level 2 started before Level 1 finished' : f < at('3o3') ? 'Out of sequence progress' : ov ? 'Progress override: ignore the link' : 'Retained logic: wait for the link'}</Title>
        <Mini range={[44, 74]} x0={560} w={1250} y={y} rh={rh} bh={90} ticks={[[53, '19 Apr'], [60, '28 Apr'], [68, '10 May']]} rows={[{l: 'Rough-in: Level 1', sub: '7 days left', bars: [{s: 48, e: 53, c: C.act}, {s: 53, e: 60, c: C.ok}]}, {l: 'Rough-in: Level 2', sub: '8 days left', o: p(at('3o1', 'But')), bars: [{s: 50, e: 53, c: C.act}, {s: s2, e: e2, c: C.ok, o: p(at('3o1', 'There are'))}]}]}>
          <line x1={X(53)} x2={X(53)} y1={y - 26} y2={y + 350} stroke={C.text} strokeWidth={6} />
          {!ov && f >= at('3o3') && <Arrow d={`M${X(60)} ${y + 45} H${X(60) + 22} V${y + rh - 20}`} ex={X(60) + 22} ey={y + rh - 4} dir="d" o={p(at('3o3'))} />}
          <text x={X(e2)} y={y + rh + 145} textAnchor="end" fontSize={40} fontWeight={700} fill={C.text} opacity={ov ? p(at('3o4', 'It finishes')) : f < at('3o3') ? 0 : p(at('3o3', 'Level 2 finishes'))}>{ov ? 'Ends 28 April' : 'Ends 7 May'}</text>
        </Mini>
        <Txt x={138} y={790} s={46} b o={ov ? p(at('3o4', 'with twelve')) : f < at('3o3') ? 0 : p(at('3o3', 'and the path'))}>{ov ? '12 days of float' : '5 days of float'}</Txt>
      </Show>
      {both && <Show from={at('3o5') - 2} to={at('3o6') - 4}><Title>Same site, same facts</Title>{[['Retained logic', '5 days', at('3o5')], ['Progress override', '12 days', at('3o5')]].map(([a, b, t], i) => <div key={a} style={{position: 'absolute', left: 130 + i * 850, top: 240, width: 810, height: 340, background: i ? C.paper : C.panel, color: i ? C.ink : C.text, borderRadius: 10, padding: '40px 46px', boxSizing: 'border-box', opacity: p(t as number)}}><div style={{fontFamily: UI, fontSize: 40}}>{a}</div><Big size={190} style={{color: 'inherit'}}>{b}</Big></div>)}<Txt x={138} y={650} s={46} b o={p(at('3o5', 'One setting'))}>One setting made 7 days of float</Txt></Show>}
      <Show from={at('3o6') - 2} to={at('3o7', 'Retained logic') - 6}><Title>Ask the foreman: same crew, or a second one?</Title><List num={false} y={250} gap={210} size={72} items={[{t: at('3o6', 'If it'), h: 'The same 4 people', s: <>One floor at a time:<br />keep retained logic</>}, {t: at('3o7'), h: 'A second crew', s: <>The link is wrong:<br />fix the link, not the setting</>}]} /></Show>
      <Show from={at('3o7', 'Retained logic') - 4} still><P6Window menu="Tools"><G a={J.retained} rowMax={26} dd={53} /></P6Window><Dim />
        <Dialog title="Schedule Options: General" x={400} y={190} w={1120} h={430} from={at('3o7', 'Retained logic') - 2}><div style={{padding: '34px 44px', fontSize: 30}}><div style={{marginBottom: 30}}>When scheduling progressed activities use</div><div style={{display: 'flex', gap: 60}}><Radio on>Retained Logic</Radio><Radio on={false}>Progress Override</Radio><Radio on={false}>Actual Dates</Radio></div></div></Dialog></Show>
      <Strip notes={[{t: at('3o1'), text: 'Started 14 April, 8 days left'}, {t: at('3o3'), path: ['Schedule', 'Options', 'Retained Logic']}, {t: at('3o4'), path: ['Schedule', 'Options', 'Progress Override']}, {t: at('3o5'), text: 'A setting is not progress'}, {t: at('3o6'), text: 'The site decides'}, {t: at('3o7', 'Retained logic'), path: ['Tools', 'Schedule', 'Options']}]} />
    </>
  );
};
export const Log: React.FC = () => {
  const {f, at, p} = useT();
  return (
    <>
      <Show from={0} to={at('3l2') - 4} still><P6Window menu="Tools"><G a={J.retained} rowMax={26} dd={53} /></P6Window><Dim o={p(4)} />
        <Dialog title="Schedule" x={480} y={210} w={960} h={420} from={at('3l1', 'In the')}><div style={{padding: '32px 38px', fontSize: 26}}><Field l="Projects to schedule" v="1" w={170} /><Field l="Current Data Date" v={<b>19-Apr-27</b>} w={250} />
          <div style={{marginTop: 34}}><Tick on={f > at('3l1', 'tick')} hi={p(at('3l1', 'tick'))}>Log to File</Tick></div>
          <div style={{display: 'flex', gap: 16, marginTop: 38}}><Btn>Schedule</Btn><Btn>Options...</Btn><Btn style={{background: f > at('3l1', 'click') ? '#FFE99A' : undefined}}>View Log...</Btn></div></div></Dialog></Show>
      <Show from={at('3l2') - 2} to={at('3l4') - 4}><Title>Four things to look for</Title><List y={220} gap={145} size={60} items={[{t: at('3l2', 'Activities with'), h: 'No predecessor or successor', s: 'Only the first and the last'}, {t: at('3l2', 'Activities out'), h: 'Out of sequence', s: 'Ask the foreman why'}, {t: at('3l3'), h: 'Actual dates after the data date', s: 'A typing mistake'}, {t: at('3l3', 'And constraints'), h: 'Constraints you didn\'t know about', s: 'Find out who added them'}]} /></Show>
      <Show from={at('3l4') - 2} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3l4', 'On the') - 6, x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.up1} ids={KEY.filter((k) => !['A5010', 'A4020', 'A6000'].includes(k))} cols={UPC} groups={false} rowMax={42} h={BH - 330} dd={53} range={[36, 128]} hi={['A3020']} />
            <Details h={330} tab="Status" act="A3020   Rough-In: Level 1"><Stat rd="7" pct="41.7%" /><div style={{marginTop: 24}}><Field l="Suspend" v={f > at('3l4', 'enter') ? <b>19-Apr-27</b> : ''} w={190} hi={p(at('3l4', 'enter'))} /><Field l="Resume" v={f > at('3l4', 'and a') ? <b>26-Apr-27</b> : ''} w={190} hi={p(at('3l4', 'and a'))} /><span style={{opacity: p(at('3l4', 'treats')), fontSize: 28, lineHeight: '96px'}}><b>5 days off, on the record</b></span></div></Details></P6Window>
        </Camera></Show>
      <Strip notes={[{t: at('3l1'), path: ['Tools', 'Schedule', 'Log to File']}, {t: at('3l2'), path: ['Schedule', 'View Log']}, {t: at('3l4'), path: ['Status', 'Suspend / Resume']}]} />
    </>
  );
};

export const Second: React.FC = () => {
  const {f, at, p, m} = useT();
  const go = at('3s2', 'press') + 14, cmp = f >= at('3s5');
  const lateIds = ['A1025', 'A4000', 'A4020', 'A3030', 'A2030', 'A5000', 'A5010', 'A6000', 'A9000'];
  return (
    <>
      <Show from={0} to={at('3s2', 'Move the') - 6}><Title>Monday 17 May: the facts</Title><List num={false} y={220} gap={145} items={[{t: at('3s1', 'The factory'), h: 'Fabrication: done', s: '2 days late'}, {t: at('3s1', 'and has'), h: 'Assembly: 24 days left', s: 'Started 7 May'}, {t: at('3s2'), h: 'Rough-in, Level 1: done', s: 'Finished 28 April'}, {t: at('3s2', 'and Level 2'), h: 'Rough-in, Level 2: 2 days left', s: 'Started 29 April'}]} /></Show>
      <Show from={at('3s2', 'Move the') - 4} to={at('3s4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3s3') - 6, x: 860, y: 480, z: 1.1}]}>
          <P6Window><G a={J.up1} b={J.up2} p={m(go, 46)} stagger={0.3} ids={KEY} cols={UPC} groups={false} rowMax={44} dd={lerp(53, 73, m(at('3s2', 'Move the'), 26))} range={[36, 130]} hi={['A9000']} hip={p(at('3s3'))} mark={{finish: f > at('3s3')}} /></P6Window>
          <Panel x={300} y={735} w={900} o={p(at('3s3', 'July'))}><Big size={70} style={{color: C.ink}}>Handover: 27-Jul, 2 days late</Big></Panel>
        </Camera></Show>
      <Show from={at('3s4') - 2} to={at('3s5') - 4} still><P6Window menu="Project"><G a={J.up2} rowMax={26} dd={73} /></P6Window><Dim />
        <Dialog title="Assign Baselines" x={330} y={190} w={1260} h={470} from={at('3s4', 'In Project')}><div style={{padding: '40px 46px', fontSize: 29}}><Combo l="Project Baseline" lw={420} w={720} v="HSO: Contract Plan" hi={p(at('3s4', 'keep'))} /><div style={{height: 18}} /><Combo l="User Baseline: Primary" lw={420} w={720} v={f < at('3s4', 'set last') ? '<None>' : 'HSO: Update 1, 19-Apr-27'} hi={p(at('3s4', 'set last'))} /><div style={{display: 'flex', gap: 16, marginTop: 40}}><Btn>OK</Btn><Btn>Cancel</Btn></div></div></Dialog></Show>
      {cmp && <Show from={at('3s5') - 2} to={at('3s7') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('3s5') + 6, x: 880, y: 460, z: 1.09}]}>
          <P6Window>{f < at('3s6') ? <G a={J.up2} ids={KEY} cols={['id', 'name', 'finish', 'bl', 'bl2', 'tf']} bl={J.base} bl2={J.up1} groups={false} rowMax={44} dd={73} range={[36, 130]} mark={{bl: f < at('3s5', "Last month"), bl2: f >= at('3s5', "Last month")}} hi={f > at('3s5', 'You need') ? ['A9000'] : []} />
            : <G a={J.up2} ids={lateIds} cols={UPC} groups={false} rowMax={56} dd={73} range={[60, 130]} mark={{tf: true}} hi={f < at('3s6', 'But so') ? ['A1025', 'A4000', 'A4020'] : ['A3030', 'A2030', 'A5000', 'A5010']} hip={p(at('3s6', 'The switchboard'))} />}</P6Window>
          <Panel x={300} y={735} w={1080} o={f < at('3s6') ? p(at('3s5')) : p(at('3s6', 'Both'))}>{f < at('3s6') ? <><b>BL Project Finish:</b> how late are you?<br /><b>BL1 Finish:</b> what changed since last month?</> : <Big size={66} style={{color: C.ink}}>Two paths, both at -2</Big>}</Panel>
        </Camera></Show>}
      <Show from={at('3s7') - 2}><Title>Fix one path, and handover stays late</Title>
        <Mini range={[0, 12]} x0={760} w={960} y={300} rh={190} bh={96} rows={[{l: 'Switchboard path', sub: f > at('3s7', "handover doesn't") ? 'recovered' : '2 days late', bars: [{s: 0, e: 10, c: C.ok}, {s: 10, e: lerp(12, 10, m(at('3s7', 'speed up'), 36)), c: C.crit}]}, {l: 'Rough-in and fit-off path', sub: f > at('3s7', 'You have') + 20 ? 'recovered' : '2 days late', bars: [{s: 0, e: 10, c: C.ok}, {s: 10, e: lerp(12, 10, m(at('3s7', 'You have'), 36)), c: C.crit}]}]}><line x1={1560} x2={1560} y1={250} y2={630} stroke={C.text} strokeWidth={6} strokeDasharray="14 10" /><text x={1560} y={690} textAnchor="middle" fontSize={40} fontWeight={700} fill={C.text}>23 July</text></Mini>
        <Txt x={138} y={760} s={46} b o={p(at('3s7', 'You have'))}>Fix both, and 23 July comes back</Txt></Show>
      <Strip notes={[{t: at('3s1'), text: 'Data date: 17-May-27'}, {t: at('3s2', 'press'), keys: 'F9'}, {t: at('3s4'), path: ['Project', 'Assign Baselines']}, {t: at('3s5'), path: ['View', 'Columns']}, {t: at('3s6'), text: 'Look at every late path'}]} />
    </>
  );
};
export const Report: React.FC = () => {
  const {at, p} = useT();
  return (
    <>
      <Show from={0} to={at('3p2') - 4}><Big size={170} style={{position: 'absolute', left: 130, top: 220, color: C.dim}}>Not 40 pages.</Big><Big size={170} style={{position: 'absolute', left: 130, top: 430, opacity: p(at('3p1', 'They want'))}}>Four sentences.</Big></Show>
      <Show from={at('3p2') - 2}><Title>The update, in four sentences</Title><List y={210} gap={158} size={52} items={[{t: at('3p2'), h: 'Where are we?', s: <>Handover is forecast for 27 July,<br />2 working days late.</>}, {t: at('3p3'), h: 'What changed?', s: <>Fabrication finished 2 days late,<br />and rough-in has used up its float.</>}, {t: at('3p4'), h: 'What are we doing?', s: <>Second crew: 3 days off terminations.<br />Extra person: 2 days off fit-off. Back to 23 July.</>}, {t: at('3p5'), h: 'What do you need?', s: <>The inspector's date,<br />confirmed by Friday.</>}]} /></Show>
      <Strip notes={[{t: at('3p1'), text: 'One page, four lines'}]} />
    </>
  );
};
export const Try: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['S1060', 'S1070', 'S1080', 'S1090', 'S1100'];
  const ov = f >= at('3t4', 'February 25');
  const ans = f >= at('3t4');
  return (
    <>
      <Quiz tq={0} ta={at('3t2')} think={at('3t1') + 190} to={at('3t3') - 4} q="90% complete, for three weeks. What do you ask?" a={<>How many working days are left?<br />And what's stopping you?</>} />
      <Show from={at('3t3') - 2} to={at('3t5', 'Last in') - 4}>
        <Title s={80}>{!ans ? 'The walls start early. When do they finish?' : ov ? 'Progress override: 25 February' : 'Retained logic: 1 March'}</Title>
        {ans ? <Shop a={D.retained} b={D.override} q={m(at('3t4', 'February 25'), 30)} ids={ids} dd={15} show="finish" hi="S1070" />
          : <Mini rows={ids.map((id) => { const x = D.retained.rows.find((r: any) => r.id === id); return {l: x.name, o: id === 'S1070' || id === 'S1060' ? 1 : 0.4, bars: x.started ? [{s: x.es, e: 15, c: C.act}] : []}; })} range={[0, 36]} x0={760} w={960} y={330} rh={96} bh={53} ticks={[[0, '01-Feb'], [10, '15-Feb'], [15, '22-Feb'], [20, '01-Mar'], [30, '15-Mar']]} />}
        <Txt x={138} y={845} s={36} b o={ans ? p(at('3t4', 'If you')) : p(at('3t3', 'The drill'))}>{ans ? 'Got February? Check your schedule options.' : 'Walls: started 19 February, 4 days left. Rough-in: 2 days left.'}</Txt>
      </Show>
      <Show from={at('3t5', 'Last in') - 2}><EndCard n={3} t={at('3t5', 'Last in')} /></Show>
      <Strip notes={[{t: at('3t1'), text: ' '}, {t: at('3t3'), text: 'Practice job: SHOP'}, {t: at('3t4'), path: ['Tools', 'Schedule', 'Options']}, {t: at('3t5'), text: 'Drill sheet 3'}]} />
    </>
  );
};
void HEAD;
