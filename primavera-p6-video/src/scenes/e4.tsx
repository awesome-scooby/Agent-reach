import React from 'react';
import {Big, C, Camera, HEAD, Quiz, Show, Strip, UI, lerp, useT} from '../lib';
import {Col, P6Window} from '../p6';
import {Panel, Txt} from './b';
import {Arrow, D, EndCard, G, J, List, Mini, Shop, Tbl, Title, TitleCard, scale} from './kit';

const UPC: Col[] = ['id', 'name', 'rd', 'start', 'finish', 'tf'], PLN: Col[] = ['id', 'name', 'dur', 'start', 'finish', 'tf'];
const Card: React.FC<{x: number; y: number; w: number; h: number; t: string; v: React.ReactNode; s?: React.ReactNode; on?: boolean; o?: number; vs?: number}> = ({x, y, w, h, t, v, s, on, o = 1, vs = 150}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: on ? C.paper : C.panel, color: on ? C.ink : C.text, borderRadius: 10, padding: '30px 38px', boxSizing: 'border-box', opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}><div style={{fontFamily: UI, fontSize: 33}}>{t}</div><Big size={vs} style={{color: 'inherit'}}>{v}</Big>{s && <div style={{fontFamily: UI, fontSize: 32, lineHeight: 1.35, marginTop: 26}}>{s}</div>}</div>;

export const Hook: React.FC = () => {
  const {at, p, f} = useT();
  return (
    <>
      <Show from={0} to={at('4h3') - 6}><Title>{f < at('4h2') ? '10 days late. Who pays?' : 'Same facts, two answers'}</Title>
        {f < at('4h2') - 4 ? <><Card x={130} y={250} w={810} h={360} t="Handover" v="6 August" s="10 working days late" o={p(at('4h1', 'August'))} /><Card on x={980} y={250} w={810} h={360} t="The client's change" v="+10 days" s="So the client owes you 10?" o={p(at('4h1', 'The client added'))} /></>
          : <><Card x={130} y={250} w={810} h={360} t="One method" v="10 days" s="Window by window, looking forward" o={p(at('4h2', 'One accepted'))} /><Card on x={980} y={250} w={810} h={360} t="Another method" v="6 days" s="From the end, looking back" o={p(at('4h2', 'Another'))} /></>}</Show>
      <Show from={at('4h3') - 4}><TitleCard n={4} line={2} sub="Show who caused each day, and prove it" /><Txt x={138} y={800} s={34} c={C.dim} o={p(at('4h4'))}>General education, not legal advice. Read your contract first.</Txt></Show>
      <Strip notes={[{t: at('4h1'), text: 'Same finished job, two answers'}, {t: at('4h3'), text: 'Deep dive 4 of 4'}, {t: at('4h4'), text: 'Your contract decides'}]} />
    </>
  );
};
export const Need: React.FC = () => {
  const {at, p} = useT();
  return (
    <>
      <Show from={0} to={at('4n3') - 4}><Title>Collect four things first</Title><List y={220} gap={145} items={[{t: at('4n2'), h: 'The agreed baseline', s: 'Untouched'}, {t: at('4n2', 'Every monthly'), h: 'Every monthly update', s: 'Each saved as its own copy'}, {t: at('4n2', 'The site'), h: 'Site records', s: 'Diaries, photos, deliveries'}, {t: at('4n2', 'And the'), h: 'Letters', s: 'Including your notice'}]} /></Show>
      <Show from={at('4n3') - 2} to={at('4n4') - 4}><Title>Check the notice first</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}><line x1={230} x2={1690} y1={470} y2={470} stroke={C.dim} strokeWidth={6} /><rect x={330} y={440} width={780 * p(at('4n3', 'Many'), 40)} height={60} fill={C.dim} /><text x={720} y={483} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.ink} opacity={p(at('4n3', 'fixed'))}>Your notice period</text>
          {[[330, 'Event', at('4n3')], [1110, 'Deadline', at('4n3', 'fixed')], [1500, 'Your analysis', at('4n3', 'a perfect')]].map(([x, l, t]) => <g key={l} opacity={p(t as number)}><circle cx={x as number} cy={470} r={22} fill={C.text} /><text x={x as number} y={400} textAnchor="middle" fontSize={46} fontWeight={700} fill={C.text}>{l}</text></g>)}</svg>
        <Txt x={138} y={650} s={44} b o={p(at('4n3', 'If you miss'))}>Miss the deadline, and a perfect analysis may be worth nothing</Txt></Show>
      <Show from={at('4n4') - 2}><Big size={170} style={{position: 'absolute', left: 130, top: 210}}>No monthly updates,</Big><Big size={170} style={{position: 'absolute', left: 130, top: 410, opacity: p(at('4n4', 'some of'))}}>fewer methods.</Big></Show>
      <Strip notes={[{t: at('4n1'), text: 'Records first, method second'}, {t: at('4n3'), text: 'Your contract sets the number of days'}, {t: at('4n4'), text: 'This is why you update monthly'}]} />
    </>
  );
};
export const Method: React.FC = () => {
  const {f, at, p} = useT();
  const cols = [['Look forward', 'Stand before the delay', 'Impacted as-planned', 'Time impact analysis', '4m2'], ['In slices', 'Measure each window', 'Time slice windows', 'As-planned vs as-built windows', '4m3'], ['Look back', 'Stand at the end', 'Longest path', 'Collapsed as-built', '4m4']];
  return (
    <>
      <Show from={0} to={at('4m5') - 4}><Title>Six methods, three places to stand</Title>
        {cols.map(([h, s, a, b, l], i) => { const t = at(l), on = f >= t && (i === 2 || f < at(cols[i + 1][4])); return <div key={h} style={{position: 'absolute', left: 130 + i * 560, top: 230, width: 540, height: 540, background: on ? C.paper : C.panel, color: on ? C.ink : C.text, borderRadius: 10, padding: '40px 36px', boxSizing: 'border-box', opacity: p(at('4m1', 'It describes') + i * 8)}}>
          <Big size={84} style={{color: 'inherit'}}>{h}</Big><div style={{fontFamily: UI, fontSize: 32, margin: '10px 0 50px'}}>{s}</div>
          {[a, b].map((x, k) => <div key={x} style={{fontFamily: UI, fontSize: 32, fontWeight: 600, padding: '24px 0', borderTop: `2px solid ${on ? '#C4CFD3' : C.line}`, opacity: p(t + k * 10)}}>{x}</div>)}</div>; })}</Show>
      <Show from={at('4m5') - 2}><Title>Which one? It depends on</Title><List num={false} y={230} gap={170} size={68} items={[{t: at('4m5', 'your contract'), h: 'Your contract', s: 'It may name the method'}, {t: at('4m5', 'your records'), h: 'Your records', s: 'Updates, or only a baseline?'}, {t: at('4m5', 'how much'), h: 'The money at stake', s: 'Effort should match the claim'}]} /></Show>
      <Strip notes={[{t: at('4m1'), text: 'SCL Delay and Disruption Protocol, 2nd edition'}]} />
    </>
  );
};
const WIN = [['1', 'to 19 April', '0', 'Slabs: 3 days, out of float', '4w2'], ['2', 'to 17 May', '+10', 'Client change V03', '4w3'], ['3', 'to 21 June', '+3', 'Factory: yours', '4w4'], ['4', 'to the finish', '-3', 'Second crew: yours', '4w5']];
export const Win: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['A1020', 'V3010', 'V3020', 'A1025', 'A4000', 'A4020', 'A6000', 'A6020', 'A9000'];
  const H = [123, 123, 133, 136, 133], lab = ['23 Jul', '23 Jul', '6 Aug', '11 Aug', '6 Aug'];
  const Y = (d: number) => 520 - (d - 123) * 17, X = (i: number) => 230 + i * 400;
  const sum = f >= at('4w6') - 2 && f < at('4w7') - 4;
  const s = f < at('4w3') ? 0 : f < at('4w4') ? 1 : f < at('4w5') ? 2 : 3;
  const A = [J.base, J.win1, J.win2, J.win3][s], B = [J.win1, J.win2, J.win3, J.win4][s], l = WIN[s][4], t0 = at(l) + 26;
  const rows = s === 0 ? ['A2010', 'A3000', 'A3010', 'A3020', 'A3030', 'A1020', 'A1025', 'A4000', 'A9000'] : ids;
  return (
    <>
      <Show from={0} to={at('4w2') - 4}><Title>Four updates, four windows</Title>{WIN.map(([n, d], i) => <Card key={n} x={130 + i * 422} y={240} w={400} h={270} t={`Window ${n}`} v={<span style={{fontSize: 74}}>{d}</span>} o={p(8 + i * 8)} />)}
        <Txt x={138} y={600} s={52} b o={p(at('4w1', 'How far'))}>How far did handover move?</Txt><Txt x={138} y={690} s={52} b o={p(at('4w1', 'And what'))}>And what moved it?</Txt></Show>
      <Show from={at('4w2') - 2} to={at('4w6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('4w2') + 8, x: 870, y: 450, z: 1.1}]}>
          <P6Window><G key={s} a={A} b={B} p={m(t0, 46)} stagger={0.3} ids={rows} cols={UPC} groups={false} rowMax={46} dd={lerp([0, 53, 73, 98][s], [53, 73, 98, 133][s], m(at(l), 30))} range={[s ? 44 : 8, 140]} hi={[['A2010'], ['V3010', 'V3020'], ['A1025'], ['A4020']][s]} hip={p(at(l) + 40)} /></P6Window>
          <Panel x={300} y={655} w={1120} o={p(at('4w2', 'So, zero')) * (s ? 0 : 1) + (s ? p(at(l, ['', 'Plus ten', 'Handover moved', 'and won'][s])) : 0)}><div style={{display: 'flex', alignItems: 'center', gap: 40}}><Big size={130} style={{color: C.ink}}>{WIN[s][2]}</Big><div><b>Window {WIN[s][0]}: handover {['23-Jul, no change', '23-Jul to 06-Aug', '06-Aug to 11-Aug', '11-Aug to 06-Aug'][s]}</b><br />{WIN[s][3]}</div></div></Panel>
        </Camera></Show>
      {sum && <Show from={at('4w6') - 2} to={at('4w7') - 4}><Title>0 + 10 + 3 - 3 = 10 days late</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          <line x1={X(0)} x2={X(4) - 20} y1={Y(123)} y2={Y(123)} stroke={C.dim} strokeWidth={3} strokeDasharray="12 10" />
          {[0, 1, 2, 3].map((i) => { const q = m(at('4w6', ['Zero', 'plus ten', 'plus three', 'minus three'][i]), 24), y0 = Y(H[i]), y1 = Y(H[i + 1]); return <g key={i} opacity={p(at('4w6', ['Zero', 'plus ten', 'plus three', 'minus three'][i]))}>
            <rect x={X(i) + 30} y={Math.min(y0, lerp(y0, y1, q))} width={300} height={Math.max(8, Math.abs(y1 - y0) * q)} fill={i === 1 ? C.paper : C.dim} />
            <text x={X(i) + 180} y={Math.min(y0, y1) - 22} textAnchor="middle" fontSize={62} fontWeight={700} fontFamily={HEAD} fill={C.text}>{WIN[i][2]}</text>
            <text x={X(i) + 180} y={610} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.text}>Window {i + 1}: {lab[i + 1]}</text><text x={X(i) + 180} y={660} textAnchor="middle" fontSize={29} fill={C.dim}>{['Out of float', 'The client', 'Your supplier', 'Your recovery'][i]}</text></g>; })}
        </svg></Show>}
      <Show from={at('4w7') - 2}><Title>What a simple comparison hides</Title>
        <Card x={130} y={240} w={520} h={420} t="Planned beside actual" v="10 days" vs={130} s="One number, no reasons" o={p(at('4w7', 'planned'))} />
        <Card on x={690} y={240} w={530} h={420} t="Hidden: factory" v="+3" vs={170} s="The other side will find it" o={p(at('4w7', "the factory's"))} />
        <Card on x={1260} y={240} w={530} h={420} t="Hidden: your recovery" v="-3" vs={170} s="You'll have to prove it" o={p(at('4w7', 'your recovery'))} /></Show>
      <Strip notes={[{t: at('4w1'), text: 'One window per update'}, {t: at('4w2'), text: 'Window 1: absorbed by float'}, {t: at('4w3'), text: 'Window 2: the client'}, {t: at('4w4'), text: 'Window 3: your supplier'}, {t: at('4w5'), text: 'Window 4: your recovery'}, {t: at('4w6'), text: 'Every day has a name on it'}, {t: at('4w7'), text: 'Same total, no story'}]} />
    </>
  );
};
export const Conc: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['V3020', 'A1025', 'A4000', 'A4020', 'A3030', 'A2030', 'A5000', 'A6000', 'A9000'];
  const cut = f >= at('4c3', 'delete');
  return (
    <>
      <Show from={0} to={at('4c4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('4c1') + 10, x: 870, y: 450, z: 1.1}]}>
          <P6Window layout={f < at('4c3') ? 'Classic Schedule Layout' : 'Test copy: V03 removed'}><G key={String(cut)} a={cut ? J.win2 : J.win2} b={cut ? J.winHis : J.win2} p={m(at('4c3', 'press') + 12, 44)} stagger={0.3} ids={cut ? ids.slice(1) : ids} cols={UPC} groups={false} rowMax={50} dd={73} range={[56, 138]} mark={{tf: f >= at('4c2') && !cut}} hi={cut ? ['A9000'] : f < at('4c2', 'But') ? ids.slice(0, 4) : ['A3030', 'A2030', 'A5000']} hip={p(cut ? at('4c3', 'Handover') : at('4c2'))} /></P6Window>
          <Panel x={300} y={660} w={1120} o={cut ? p(at('4c3', 'Handover')) : f < at('4c2') ? 0 : p(at('4c2')) * (f < at('4c3') ? 1 : 0)}>{cut ? <><Big size={66} style={{color: C.ink}}>Without the change: 29-Jul</Big>4 days late anyway</> : <><b>Switchboard: -10. The client's change.</b><br /><span style={{opacity: p(at('4c2', 'Your own'))}}><b>Rough-in and fit-off: -4. Your crew.</b></span></>}</Panel>
        </Camera></Show>
      <Show from={at('4c4') - 2} to={at('4c5') - 4}><Title>Two causes, one from each side</Title>
        <Mini range={[0, 12]} x0={760} w={960} y={300} rh={190} bh={96} rows={[{l: "Client's change", sub: '10 days late', o: p(at('4c4')), bars: [{s: 0, e: 10 * m(at('4c4', 'two causes'), 40), c: C.crit}]}, {l: 'Your slow rough-in', sub: '4 days late', o: p(at('4c4', 'one from')), bars: [{s: 0, e: 4 * m(at('4c4', 'one from'), 30), c: C.crit}]}]}><rect x={760} y={280} width={320} height={330} fill="none" stroke={C.text} strokeWidth={5} strokeDasharray="14 10" opacity={p(at('4c4', 'both of them'))} /><text x={760} y={670} fontSize={40} fontWeight={700} fill={C.text} opacity={p(at('4c4', 'both of them'))}>The argument is about these 4 days</text></Mini></Show>
      <Show from={at('4c5') - 2} to={at('4c6') - 4}><Title>A common position on concurrency</Title>
        <Card on x={130} y={240} w={810} h={400} t="Time" v="Yes" vs={180} s="True concurrency still gets you the extra days" o={p(at('4c5', 'true'))} /><Card x={980} y={240} w={810} h={400} t="Money" v="Only some" vs={180} s="Only costs you can separate from your own delay" o={p(at('4c5', 'But you'))} />
        <Txt x={138} y={710} s={42} b o={p(at('4c5', 'Other contracts'))}>Other contracts and countries differ. Check yours.</Txt></Show>
      <Show from={at('4c6') - 2}><Title>Pacing: say it at the time</Title><List num={false} y={250} gap={200} size={70} items={[{t: at('4c6', 'If you'), h: 'You slow down on purpose', s: <>The switchboard is late anyway,<br />so there's no reason to rush</>}, {t: at('4c6', 'Say so'), h: 'Write it down that week', s: <>A year later,<br />it sounds like an excuse</>}]} /></Show>
      <Strip notes={[{t: at('4c1'), text: 'Look at the second worst path'}, {t: at('4c3'), text: 'Test on a copy, never the original'}, {t: at('4c4'), text: 'Concurrent delay'}, {t: at('4c5'), text: 'SCL Protocol position, not a universal rule'}, {t: at('4c6'), text: 'Pacing'}]} />
    </>
  );
};
export const But: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['A1020', 'V3010', 'V3020', 'A1025', 'A4000', 'A4020', 'A3020', 'A3030', 'A2030', 'A5000', 'A6000', 'A9000'];
  const cut = f >= at('4b3', 'remove');
  const X = scale([0, 10], 300, 1320);
  return (
    <>
      <Show from={0} to={at('4b4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('4b2') - 4, x: 880, y: 460, z: 1.09}]}>
          <P6Window layout="As-built durations"><G key={String(cut)} a={J.asBuilt} b={cut ? J.collapsed : J.asBuilt} p={m(at('4b3', 'Handover'), 50)} stagger={0.2} ids={cut ? ids.filter((x) => x[0] !== 'V') : ids} cols={PLN} groups={false} rowMax={42} range={[12, 138]} hi={['A9000']} hip={p(at('4b2', 'It does'))} mark={{dur: f < at('4b2')}} /></P6Window>
          <Panel x={300} y={735} w={1100} o={cut ? p(at('4b3', 'Handover')) : p(at('4b2', 'It does'))}><Big size={64} style={{color: C.ink}}>{cut ? 'Without the change: 29-Jul' : 'Model 06-Aug. Real 06-Aug.'}</Big></Panel>
        </Camera></Show>
      <Show from={at('4b4') - 2} to={at('4b5') - 4}><Title>6 days sooner, not 10</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          <rect x={X(0)} y={330} width={X(4) - X(0) - 6} height={170} fill={C.dim} opacity={p(at('4b4', 'The missing'))} /><text x={(X(0) + X(4)) / 2} y={435} textAnchor="middle" fontSize={52} fontWeight={700} fill={C.ink} opacity={p(at('4b4', 'The missing'))}>4: your rough-in</text>
          <rect x={X(4)} y={330} width={(X(10) - X(4)) * m(at('4b4', "you'd have"), 36)} height={170} fill={C.paper} /><text x={(X(4) + X(10)) / 2} y={435} textAnchor="middle" fontSize={52} fontWeight={700} fill={C.ink} opacity={p(at('4b4', 'six days'))}>6: the client's change</text>
          {[[0, '23 July'], [4, '29 July'], [10, '6 August']].map(([d, l]) => <g key={l}><line x1={X(d as number) - 3} x2={X(d as number) - 3} y1={300} y2={560} stroke={C.text} strokeWidth={4} /><text x={X(d as number)} y={620} textAnchor="middle" fontSize={40} fontWeight={600} fill={C.text}>{l}</text></g>)}
        </svg><Txt x={300} y={720} s={42} b o={p(at('4b4', 'It was hidden'))}>Hidden behind the switchboard the whole time</Txt></Show>
      <Show from={at('4b5') - 2}><Title>Both answers are right</Title>
        <Card x={130} y={240} w={810} h={440} t="Windows" v="10 days" vs={180} s={<>What it did to the forecast.<br /><span style={{opacity: p(at('4b5', 'A claim'))}}>Often the start of a time claim.</span></>} o={p(at('4b5', 'Ten measures'))} /><Card on x={980} y={240} w={810} h={440} t="Collapsed as-built" v="6 days" vs={180} s={<>What it cost in the end.<br /><span style={{opacity: p(at('4b5', 'An argument'))}}>Often nearer the money answer.</span></>} o={p(at('4b5', 'Six measures'))} /></Show>
      <Strip notes={[{t: at('4b1'), text: 'Collapsed as-built'}, {t: at('4b2'), text: 'Step 1: does it match real life?'}, {t: at('4b3'), text: 'Step 2: take the change out'}, {t: at('4b4'), text: '10 days late: 6 + 4'}, {t: at('4b5'), text: 'Know both numbers'}]} />
    </>
  );
};
export const Write: React.FC = () => {
  const {f, at, p} = useT();
  const cmp = [['Handover', '23-Jul-27', '06-Aug-27', 'Client change V03'], ['V3010, V3020', 'Not there', 'Added', 'Instructed 19 April'], ['A1025 predecessor', 'A1020', 'A1020, V3020', 'New cubicle must fit first'], ['A3030 finish', '13-May-27', '20-May-27', 'Slow rough-in, your crew']];
  return (
    <>
      <Show from={0} to={at('4p3') - 4}><Title>{f < at('4p2') ? 'Compare two copies' : 'Every change needs a reason'}</Title>
        <div style={{position: 'absolute', left: 130, top: 230, width: 1660, borderRadius: 10, overflow: 'hidden', color: C.ink, fontFamily: UI, background: '#fff', opacity: p(at('4p1', 'run a'))}}><Tbl fs={33} pad={28} w={[440, 330, 370, 480]} o={[1, ...cmp.map((_, i) => p(at('4p1', 'It lists') + i * 12))]} rows={[['What changed', 'Update 1', 'Update 2', f < at('4p2', 'you need') ? '' : 'Reason, in writing'], ...cmp.map((r) => [r[0], r[1], <b key="b">{r[2]}</b>, <span key="c" style={{opacity: p(at('4p2', 'you need'))}}>{r[3]}</span>])]} /></div></Show>
      <Show from={at('4p3') - 2} to={at('4p4') - 4}><Title>One delay, four parts</Title><List y={220} gap={145} items={[{t: at('4p3', 'The cause'), h: 'Cause', s: 'Change V03, instructed on 19 April'}, {t: at('4p3', 'The effect'), h: 'Effect', s: 'Handover moved 10 days'}, {t: at('4p3', 'The clause'), h: 'Clause', s: 'The one that gives you the time'}, {t: at('4p3', 'And the evidence'), h: 'Evidence', s: 'The update, the letter, the delivery ticket'}]} /></Show>
      <Show from={at('4p4') - 2}><Title>Include your own delays</Title><Card x={130} y={250} w={620} h={380} t="Against you" v="3 days" vs={170} s="The factory, stated openly" o={p(at('4p4'))} /><Card on x={790} y={250} w={1000} h={380} t="For you" v="10 days" vs={170} s="Much easier to believe" o={p(at('4p4', 'makes the'))} /></Show>
      <Strip notes={[{t: at('4p1'), path: ['Tools', 'Visualizer', 'Schedule Comparison']}, {t: at('4p2'), text: 'Before the other side does it'}, {t: at('4p3'), text: 'Cause, effect, clause, evidence'}, {t: at('4p4'), text: 'Honest beats perfect'}]} />
    </>
  );
};
export const Sink: React.FC = () => {
  const {at, p, m} = useT();
  return (
    <>
      <Show from={0} to={at('4s2', 'The change took') - 4}><Title>Four ways to sink a claim</Title><List y={220} gap={145} items={[{t: at('4s2'), h: 'Claim the event, not its effect'}]} /></Show>
      <Show from={at('4s2', 'The change took') - 2} to={at('4s3') - 4}><Title>Ask for 10, not 15</Title>
        <Mini range={[0, 16]} x0={620} w={1170} y={300} rh={190} bh={100} rows={[{l: 'The change', sub: 'work involved', bars: [{s: 0, e: 15 * m(at('4s2', 'The change took'), 40), c: C.dim, t: '15 days'}]}, {l: 'Handover', sub: 'what it moved', o: p(at('4s2', 'but it only')), bars: [{s: 0, e: 10 * m(at('4s2', 'but it only'), 36), c: C.crit, t: '10 days'}]}]} /></Show>
      <Show from={at('4s3') - 2}><Title>Four ways to sink a claim</Title><List y={220} gap={145} items={[{t: 0, h: 'Claim the event, not its effect', s: 'Ask for 10, not 15'}, {t: at('4s3'), h: 'Change the baseline afterwards', s: 'Work from a copy'}, {t: at('4s4'), h: 'One big lump', s: 'Tie each cause to its effect'}, {t: at('4s5'), h: 'Wait until the end', s: 'Model it when it happens'}]} /></Show>
      <Strip notes={[{t: at('4s1'), text: 'Good claims, simple mistakes'}, {t: at('4s2'), text: '1. Event or effect?'}, {t: at('4s3'), text: '2. Keep the agreed baseline'}, {t: at('4s4'), text: '3. No lump claims'}, {t: at('4s5'), text: "4. Don't wait and see"}]} />
    </>
  );
};
export const Try: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['S1070', 'S1020', 'S1090', 'V0100', 'V0110', 'V0120', 'S1100'];
  const b12 = f >= at('4t4', 'With twelve');
  return (
    <>
      <Quiz tq={0} ta={at('4t2')} think={at('4t1') + 210} to={at('4t3') - 4} q="A change adds 8 days to work with 10 days of float. How many extra days do you ask for?" a={<>None. Handover didn't move.<br />You may still be owed the cost of the work.</>} />
      <Show from={at('4t3') - 2} to={at('4t4') - 4}><Title s={80}>Add this fragnet to the updated shop job</Title>
        <div style={{position: 'absolute', left: 130, top: 220, width: 1660, borderRadius: 10, overflow: 'hidden', color: C.ink, fontFamily: UI, background: '#fff'}}><Tbl fs={33} pad={26} w={[200, 620, 220, 560]} rows={[['ID', 'Activity', 'Days', 'Predecessors'], ['V0100', 'Sign circuit design', '2', 'None'], ['V0110', 'Sign driver delivery', <b key="d">8, then 12</b>, 'V0100'], ['V0120', 'Install sign circuit', '2', 'V0110 and S1070 (walls)'], ['S1100', 'Test, Inspect & Energize', '3', 'Add V0120']]} /></div>
        <Txt x={138} y={730} s={44} b o={p(at('4t3', 'Run it'))}>Data date 22 February. When does the job finish?</Txt></Show>
      <Show from={at('4t4') - 2} to={at('4t5') - 4}><Title s={80}>{b12 ? '12 day delivery: 18 March, 1 day later' : '8 day delivery: 17 March, no change'}</Title>
        <Shop a={D.sign8} b={D.sign12} q={m(at('4t4', 'With twelve'), 36)} ids={ids} dd={15} y={270} rh={82} show="finish" />
        <Txt x={138} y={880} s={34} b o={p(at('4t4', 'Four extra'))}>4 extra days on the delivery, 1 day on the job</Txt></Show>
      <Show from={at('4t5') - 2} to={at('4t6') - 4}><Title>One skill, really</Title><List y={220} gap={145} items={[{t: at('4t5', 'Logic'), h: 'Logic'}, {t: at('4t5', 'crews'), h: 'Crews'}, {t: at('4t5', 'updates'), h: 'Updates'}, {t: at('4t5', 'and delay'), h: 'Delay', s: 'Know what moves the finish date, and prove it'}]} /></Show>
      <Show from={at('4t6') - 2}><EndCard n={4} t={at('4t6')} /></Show>
      <Strip notes={[{t: at('4t1'), text: ' '}, {t: at('4t3'), text: 'Practice job: SHOP'}, {t: at('4t5'), text: ' '}, {t: at('4t6'), text: 'One real job, every month'}]} />
    </>
  );
};
void Arrow;
