import React from 'react';
import {Big, C, Camera, HEAD, Quiz, S, Show, Strip, UI, clamp, lerp, useT} from '../lib';
import {Btn, Col, Details, Dialog, Field, P6Window, W} from '../p6';
import {Panel, Txt} from './b';
import {BH, COST, Combo, D, Dim, EndCard, G, J, List, R, Shop, Tbl, Title, TitleCard, day, usd} from './kit';

const MON = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
const labor = new Map<string, any>(COST.labor.map((x: any) => [x.id, x]));
const loaded = {...J.base, rows: J.base.rows.map((r: any) => ({...r, hrs: labor.get(r.id)?.h ?? 0, cost: labor.get(r.id)?.cost ?? 0}))};

/** Monthly cost columns. q morphs the switchboard from uniform to end-of-activity. */
const Months: React.FC<{q: number; hi?: number[]; o?: number; cum?: number; late?: number; y0?: number; h?: number}> = ({q, hi = [], o = 1, y0 = 790, h = 500}) => {
  const x0 = 210, w = 1560, bw = w / 6, top = 350000;
  return <svg width={1920} height={960} style={{position: 'absolute', opacity: o}} fontFamily={UI}>
    {[0, 100, 200, 300].map((v) => <g key={v}><line x1={x0} x2={x0 + w} y1={y0 - (v * 1000 / top) * h} y2={y0 - (v * 1000 / top) * h} stroke={C.line} strokeWidth={2} /><text x={x0 - 22} y={y0 - (v * 1000 / top) * h + 11} textAnchor="end" fontSize={30} fill={C.dim}>${v}k</text></g>)}
    {MON.map((m, i) => { const v = lerp(COST.monthUniform[i], COST.monthEarly[i], q), on = hi.includes(i); return <g key={m}><rect x={x0 + i * bw + 34} y={y0 - (v / top) * h} width={bw - 68} height={(v / top) * h} fill={on ? C.paper : C.dim} opacity={on || !hi.length ? 1 : 0.55} /><text x={x0 + i * bw + bw / 2} y={y0 + 48} textAnchor="middle" fontSize={34} fontWeight={600} fill={C.text}>{m}</text>{(on || !hi.length) && <text x={x0 + i * bw + bw / 2} y={y0 - (v / top) * h - 18} textAnchor="middle" fontSize={36} fontWeight={700} fill={C.text}>${Math.round(v / 1000)}k</text>}</g>; })}
  </svg>;
};
export const Hook: React.FC = () => {
  const {at, p, m} = useT();
  const q = m(at('2h1', 'The right'), 44);
  return (
    <>
      <Show from={0} to={at('2h3') - 6}>
        <Title>{q < 0.5 ? 'What will May cost?' : 'Same job. Same total.'}</Title>
        <Months q={q} hi={[3, 4]} />
        <Txt x={1130} y={90} s={40} b o={p(at('2h2', 'One dropdown'))} w={700}>$152,000 in the wrong month</Txt>
      </Show>
      <Show from={at('2h3') - 4}><TitleCardAt t={at('2h3')} /><Txt x={138} y={800} s={34} c={C.dim} o={p(at('2h4', 'The rates'))}>Rates and prices are made up for teaching. Use your own.</Txt></Show>
      <Strip notes={[{t: at('2h1'), text: 'One question from accounts'}, {t: at('2h2', 'One dropdown'), text: 'One dropdown was wrong'}, {t: at('2h3'), text: 'Deep dive 2 of 4'}]} />
    </>
  );
};
const TitleCardAt: React.FC<{t: number}> = () => <TitleCard n={2} sub="Get the hours, the money and the months right" />;

export const Res: React.FC = () => {
  const {f, at, p} = useT();
  const tab = f < at('2r3') ? 'General' : 'Units & Prices';
  const pct = f > at('2r4') && f < at('2r5');
  return (
    <>
      <Show from={0} to={at('2r4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('2r1') + 20, x: 780, y: 470, z: 1.25}]}>
          <P6Window tab="Resources" menu="Enterprise">
            <Tbl w={[220, 420, 260]} fs={27} pad={16} hi={1} hip={p(at('2r1', 'add one'))} o={[1, p(at('2r1', 'add one'))]} rows={[['Resource ID', 'Resource Name', 'Resource Type'], ['ELEC', 'Electrician', 'Labor']]} />
            <div style={{position: 'absolute', left: 60, top: 210, opacity: p(at('2r2')) * (1 - p(at('2r3'), 8)), fontSize: 30, lineHeight: 1.6}}><b>ELEC = the whole team</b><br />Name people only if you track each person</div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, borderTop: '5px solid #AEBFC6', background: '#fff'}}>
              <div style={{display: 'flex', gap: 5, padding: '8px 14px 0', background: '#F1F4F4', fontSize: 21}}>{['General', 'Codes', 'Details', 'Units & Prices', 'Roles', 'Notes'].map((x) => <span key={x} style={{padding: '8px 18px', background: x === tab ? '#fff' : '#DDE5E8', fontWeight: x === tab ? 700 : 400, borderRadius: '5px 5px 0 0'}}>{x}</span>)}</div>
              {f >= at('2r3') && <div style={{padding: '26px 30px'}}><Tbl w={[280, 340, 300]} fs={26} pad={15} hi={1} hip={p(at('2r3', 'The maximum'))} rows={[['Effective Date', 'Max Units/Time', 'Price/Unit'], ['01-Feb-27', <b key="u">64h/d</b>, '']]} /><div style={{fontSize: 30, marginTop: 30, opacity: p(at('2r3', 'Eight'))}}><b>8 electricians x 8 hours = 64 hours a day</b></div></div>}
              {f < at('2r3') && <div style={{padding: '30px'}}><Field l="Resource ID" v="ELEC" w={200} /><Field l="Resource Name" v="Electrician" w={400} /></div>}
            </div>
          </P6Window>
        </Camera>
      </Show>
      <Show from={at('2r4') - 2} to={at('2r5') - 4} still>
        <P6Window tab="Resources" menu="Edit"><span /></P6Window><Dim />
        <Dialog title="User Preferences: Time Units" x={400} y={170} w={1120} h={600} from={at('2r4') + 2}>
          <div style={{padding: '40px 50px', fontSize: 30}}><div style={{color: C.ink2, marginBottom: 22}}>Units/Time Format</div>
            {[['Show as units/duration', '64h/d'], ['Show as a percentage', '800%']].map(([a, b], i) => <div key={a} style={{display: 'flex', alignItems: 'center', padding: '20px 24px', marginBottom: 18, background: `rgba(255,233,154,${p(at('2r4', i ? 'eight hundred' : 'might')) * (i ? 1 : 0.35)})`}}><span style={{width: 30, height: 30, borderRadius: 20, border: `3px solid ${C.ink}`, marginRight: 22, boxSizing: 'border-box', background: (f > at('2r4', 'eight hundred')) === (i === 1) ? C.ink : 'transparent', boxShadow: 'inset 0 0 0 5px #fff'}} />{a}<b style={{marginLeft: 'auto', fontFamily: HEAD, fontSize: 74, lineHeight: 0.9}}>{b}</b></div>)}
            <div style={{opacity: p(at('2r4', "It's the same")), marginTop: 26}}><b>Same 8 people, two ways to write it</b></div></div>
        </Dialog>
      </Show>
      <Show from={at('2r5') - 2}>
        <Big size={230} style={{position: 'absolute', left: 130, top: 120}}>$85 an hour</Big>
        <div style={{position: 'absolute', left: 130, top: 440, display: 'flex', gap: 8}}>{[['Hourly wage', 46, 'cost'], ['Leave', 9, 'leave'], ['Insurance', 11, 'insurance'], ['Overheads', 19, 'overheads']].map(([a, v, w], i) => <div key={a as string} style={{width: (v as number) * 18, height: 170, background: i ? C.panel : C.paper, color: i ? C.text : C.ink, opacity: p(at('2r5', w as string) - (i ? 0 : 20)), padding: '22px 18px', boxSizing: 'border-box', fontFamily: UI, fontSize: 28}}>{a}</div>)}</div>
        <Txt x={138} y={660} s={44} b o={p(at('2r5', 'and not'))}>Load the full cost, not the wage</Txt>
      </Show>
      <Strip notes={[{t: at('2r1'), path: ['Enterprise', 'Resources']}, {t: at('2r3'), path: ['Resources', 'Units & Prices']}, {t: at('2r4'), path: ['Edit', 'User Preferences', 'Time Units']}, {t: at('2r5'), path: ['Units & Prices', 'Price/Unit']}]} />
      {pct && null}
    </>
  );
};

export const Load: React.FC = () => {
  const {f, at, p, m} = useT();
  const bad = f >= at('2l3') && f < at('2l4');
  const cc: Col[] = ['id', 'name', 'dur', 'hrs', 'cost', 'start', 'finish'];
  const ids = COST.labor.map((x: any) => x.id);
  return (
    <>
      <Show from={0} to={at('2l4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('2l1', 'open the'), x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.base} rowMax={38} h={BH - 330} groups={false} ids={['A3000', 'A3010', 'A3020', 'A3030', 'A5000', 'A5010']} hi={['A3020']} range={[36, 118]} />
            <Details h={330} tab={f < at('2l1', 'open the') ? 'General' : 'Resources'} act="A3020   Rough-In: Level 1">
              {f >= at('2l1', 'open the') && <><Tbl w={[300, 330, 250, 220]} fs={26} hi={1} hip={bad ? 1 : p(at('2l1', 'click'))} o={[1, p(at('2l1', 'click'))]} rows={[['Resource ID Name', 'Budgeted Units/Time', 'Budgeted Units', 'Budgeted Cost'], ['ELEC  Electrician', <b key="a">{f < at('2l2', 'thirty-two hours') ? '' : bad && f > at('2l3', 'People type') ? '4h/d' : '32h/d'}</b>, f < at('2l2', 'three hundred') ? '' : bad && f > at('2l3', 'Now you') ? '48h' : '384h', f < at('2l2', '$32,640') ? '' : bad && f > at('2l3', 'Now you') ? '$4,080' : '$32,640']]} />
                <div style={{marginTop: 22, display: 'flex', gap: 14}}><Btn>Add Resource</Btn><Btn>Add Role</Btn></div></>}
            </Details></P6Window>
          <Panel x={860} y={500} w={700} o={bad ? p(at('2l3', 'P6 reads')) : p(at('2l2')) * (f < at('2l3') ? 1 : 0)}>{bad ? <><b>4 is read as 4 hours a day</b><br />One electrician, half a day</> : <b>4 people x 8h = 32h/d, for 12 days</b>}</Panel>
        </Camera>
      </Show>
      <Show from={at('2l4') - 2} to={at('2l5') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('2l4') + 10, x: 830, y: 440, z: 1.14}]}>
          <P6Window><G a={loaded} ids={ids} groups={false} cols={cc} rowMax={44} range={[-2, 128]} mark={{hrs: f > at('2l4', 'budgeted labor units'), cost: f > at('2l4', 'budgeted labor cost')}} /></P6Window>
        </Camera>
      </Show>
      <Show from={at('2l5') - 2}>
        <Title>Does it match the estimate?</Title>
        {[['P6', Math.round(lerp(0, COST.hours, m(at('2l5'), 40))).toLocaleString('en-US') + ' h', 'Budgeted labor units, whole project'], ['Estimate', '?', 'Hours you priced']].map(([a, b, c], i) => <div key={a} style={{position: 'absolute', left: 130 + i * 850, top: 250, width: 800, height: 380, background: i ? C.panel : C.paper, color: i ? C.text : C.ink, borderRadius: 10, padding: 44, boxSizing: 'border-box', opacity: p(i ? at('2l5', 'Put that') : at('2l5'))}}><div style={{fontFamily: UI, fontSize: 38}}>{a}</div><Big size={170} style={{color: 'inherit', margin: '14px 0'}}>{b}</Big><div style={{fontFamily: UI, fontSize: 32}}>{c}</div></div>)}
        <Txt x={138} y={700} s={42} b o={p(at('2l5', "If they don't"))}>Find the gap before you save the baseline</Txt>
      </Show>
      <Strip notes={[{t: at('2l1'), path: ['Activity Details', 'Resources', 'Add Resource']}, {t: at('2l3'), text: 'Units/Time is hours, not heads'}, {t: at('2l4'), path: ['View', 'Columns']}, {t: at('2l5'), text: 'Total: 3,112 hours, $264,520'}]} />
    </>
  );
};

export const Type: React.FC = () => {
  const {f, at, p, m} = useT();
  const ch = 58, cw = 44, y0 = 760;
  const a = m(at('2y3', 'goes from'), 40), b = m(at('2y4', 'so you'), 40), c = m(at('2y5', 'Change the'), 50);
  const Blk = (x: number, w: number, h: number, o: number, t: string, s: string, red?: [number, number]) => <g opacity={o}><rect x={x} y={y0 - h * ch} width={w * cw} height={h * ch} fill={C.ok} />{red && <rect x={x + red[0] * cw} y={y0 - h * ch} width={(w - red[0]) * cw} height={(h - red[1]) * ch || h * ch} fill={C.ok} />}{Array.from({length: Math.round(h)}, (_, i) => <line key={i} x1={x} x2={x + w * cw} y1={y0 - i * ch} y2={y0 - i * ch} stroke={C.bg} strokeWidth={3} />)}{Array.from({length: Math.floor(w) + 1}, (_, i) => <line key={i} y1={y0} y2={y0 - h * ch} x1={x + i * cw} x2={x + i * cw} stroke={C.bg} strokeWidth={2} opacity={0.5} />)}<text x={x} y={y0 + 54} fontSize={38} fontWeight={700} fill={C.text}>{t}</text><text x={x} y={y0 + 100} fontSize={32} fill={C.dim}>{s}</text></g>;
  const s = f < at('2y3') ? 0 : f < at('2y4') ? 1 : f < at('2y5') ? 2 : 3;
  return (
    <>
      <Show from={0} to={at('2y6') - 4}>
        <Title>{['Duration x hours per day = hours', 'Fixed Units/Time: the crew holds', 'Fixed Duration & Units/Time: the days hold', 'Fixed Units: the hours hold'][s]}</Title>
        {s < 1 && <div style={{position: 'absolute', left: 130, top: 330, display: 'flex', alignItems: 'baseline', gap: 40, fontFamily: HEAD, fontWeight: 700, color: C.text}}>{[['12', 'days', at('2y1', 'Duration')], ['x', '', at('2y1', 'times')], ['32', 'hours a day', at('2y1', 'times')], ['=', '', at('2y1', 'equals')], [f < at('2y2', '480') ? '384' : '480', 'hours', at('2y1', 'equals')]].map(([v, l, t], i) => <div key={i} style={{opacity: p(t as number)}}><div style={{fontSize: 210, lineHeight: 0.95}}>{v}</div><div style={{fontFamily: UI, fontWeight: 400, fontSize: 38, color: C.dim, height: 50}}>{l}</div></div>)}</div>}
        {s < 1 && <Txt x={138} y={680} s={44} b o={p(at('2y2', 'Say we'))}>96 more hours. What gives way: the days, or the crew?</Txt>}
        {s >= 1 && <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          <text x={130} y={400} fontSize={34} fill={C.dim}>Before: 384 hours</text>{Blk(130, 12, 4, 1, '4 people x 12 days', '384 hours')}
          {s === 1 && Blk(980, lerp(12, 15, a), 4, p(at('2y3')), `4 people x ${Math.round(lerp(12, 15, a))} days`, '480 hours')}
          {s === 2 && Blk(980, 12, lerp(4, 5, b), p(at('2y4')), `${Math.round(lerp(4, 5, b))} people x 12 days`, '480 hours')}
          {s === 3 && Blk(980, 48 / lerp(4, 6, c), lerp(4, 6, c), p(at('2y5')), c < 0.5 ? '4 people x 12 days' : '6 people x 8 days', '384 hours either way')}
        </svg>}
      </Show>
      <Show from={at('2y6') - 2} still>
        <P6Window tab="Projects" menu="Project">
          <div style={{padding: '18px 0'}}><Tbl w={[260, 600]} rows={[['Project ID', 'Project Name'], ['HSO', 'Harbour Street Office']]} hi={1} hip={0.6} /></div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 470, borderTop: '5px solid #AEBFC6', background: '#fff'}}><div style={{display: 'flex', gap: 5, padding: '8px 14px 0', background: '#F1F4F4', fontSize: 21}}>{['General', 'Notebook', 'Codes', 'Defaults', 'Resources', 'Settings', 'Calculations'].map((x) => { const on = x === (f < at('2y6', 'Defaults') ? 'General' : 'Defaults'); return <span key={x} style={{padding: '8px 18px', background: on ? '#fff' : '#DDE5E8', fontWeight: on ? 700 : 400, borderRadius: '5px 5px 0 0'}}>{x}</span>; })}</div>
            {f >= at('2y6', 'Defaults') && <div style={{padding: '40px 40px', fontSize: 28}}><div style={{marginBottom: 24, color: C.ink2}}>Defaults for New Activities</div><Combo l="Duration Type" v="Fixed Units" hi={p(at('2y6', 'Defaults') + 8)} /><Combo l="Percent Complete Type" v="Physical" /><Combo l="Activity Type" v="Task Dependent" /></div>}</div>
        </P6Window>
      </Show>
      <Strip notes={[{t: at('2y1'), text: 'P6 keeps this sum true'}, {t: at('2y2'), path: ['General', 'Duration Type']}, {t: at('2y6'), path: ['Projects', 'Defaults']}]} />
    </>
  );
};
const EXP = [['Main switchboard', 'A1025', '$240,000'], ['Cable and light fittings', 'A1030', '$160,000'], ['Design subcontract', 'A1010', '$20,000']];
export const Exp: React.FC = () => {
  const {f, at, p, m} = useT();
  const sw = at('2e6', 'So choose'), end = f >= sw;
  const X = (d: number) => 200 + (d - 60) * 34;
  const dr = m(at('2e6', 'the whole'), 40);
  return (
    <>
      <Show from={0} to={at('2e4') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('2e2') + 6, x: 800, y: 560, z: 1.2}]}>
          <P6Window><G a={J.base} rowMax={40} h={BH - 330} groups={false} ids={['A1010', 'A1020', 'A1025', 'A1030', 'A4000']} hi={[f < at('2e3', '$160') ? 'A1025' : f < at('2e3', '$20') ? 'A1030' : 'A1010']} hip={p(at('2e1', 'A switchboard'))} range={[-2, 112]} />
            <Details h={330} tab={f < at('2e2', 'open the') ? 'General' : 'Expenses'} act={f < at('2e3', '$160') ? 'A1025   Switchboard: Assemble, Test, Deliver' : f < at('2e3', '$20') ? 'A1030   Cable & Lights: Procure' : 'A1010   Shop Drawings & Approval'}>{f >= at('2e2', 'open the') && (() => { const i = f < at('2e3', '$160') ? 0 : f < at('2e3', '$20') ? 1 : 2; return <Tbl w={[440, 330, 260, 240]} fs={26} hi={1} hip={0.8} o={[1, p(at('2e2', 'add it'))]} rows={[['Expense Item', 'Accrual Type', 'Budgeted Units', 'Budgeted Cost'], [<b key="x">{EXP[i][0]}</b>, 'Uniform Over Activity', '1', <b key="y" style={{opacity: p(at('2e2', '$240'))}}>{EXP[i][2]}</b>]]} />; })()}</Details></P6Window>
        </Camera>
      </Show>
      <Show from={at('2e4') - 2} to={at('2e5') - 4}><Title>When does the cost land?</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>{['Start of Activity', 'End of Activity', 'Uniform Over Activity'].map((l, i) => { const x = 130 + i * 570, o = p(at('2e4', 'accrual') + i * 14); return <g key={l} opacity={0.35 + 0.65 * o}><rect x={x} y={250} width={520} height={430} rx={10} fill={C.panel} />{Array.from({length: 12}, (_, k) => { const h = i === 2 ? 55 : (i === 0 ? k === 0 : k === 11) ? 300 : 0; return <rect key={k} x={x + 38 + k * 37} y={610 - h * o} width={32} height={h * o} fill={C.paper} />; })}<line x1={x + 30} x2={x + 490} y1={611} y2={611} stroke={C.dim} strokeWidth={4} /><text x={x + 260} y={745} textAnchor="middle" fontSize={40} fontWeight={700} fill={C.text}>{l}</text></g>; })}</svg></Show>
      <Show from={at('2e5') - 2} to={at('2e7') - 4}>
        <div style={{position: 'absolute', left: 130, top: 60, width: 1660, background: C.paper, borderRadius: 10, padding: '26px 34px', boxSizing: 'border-box', fontFamily: UI, color: C.ink, fontSize: 30}}><Combo l="Main switchboard: Accrual Type" lw={560} w={560} v={end ? 'End of Activity' : 'Uniform Over Activity'} hi={end ? p(sw) : p(at('2e4', 'accrual'))} /></div>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          {[[62, 'May'], [83, 'June']].map(([d, l]) => <g key={l}><line x1={X(d as number)} x2={X(d as number)} y1={250} y2={790} stroke={C.line} strokeWidth={3} /><text x={X(d as number) + 12} y={280} fontSize={34} fill={C.dim}>{l}</text></g>)}
          {Array.from({length: 30}, (_, i) => { const o = p(at('2e5') + i * 2, 10); return <rect key={i} x={X(65 + i) + 2} y={lerp(790 - 60 * o, 790, clamp(dr * 2 - i / 30))} width={30} height={Math.max(0, 60 * o * (1 - clamp(dr * 2 - i / 30)))} fill={C.dim} />; })}
          <rect x={X(94) + 2} y={790 - 440 * clamp(dr * 2 - 1)} width={30} height={440 * clamp(dr * 2 - 1)} fill={C.paper} />
          <line x1={130} x2={1790} y1={791} y2={791} stroke={C.dim} strokeWidth={4} />
          <text x={X(65)} y={700} fontSize={42} fontWeight={700} fill={C.text} opacity={p(at('2e5', '$8,000')) * (1 - dr)}>$8,000 a day, 30 days</text>
          <text x={X(94) - 24} y={400} fontSize={46} fontWeight={700} textAnchor="end" fill={C.text} opacity={clamp(dr * 3 - 2)}>$240,000 on 15 June</text>
          <text x={X(94) - 24} y={620} fontSize={36} textAnchor="end" fill={C.text} opacity={p(at('2e6')) * (1 - dr)}>Invoice: 15 June</text>
          <text x={X(65)} y={845} fontSize={32} fill={C.dim}>5 May</text><text x={X(95)} y={845} fontSize={32} fill={C.dim} textAnchor="end">15 June</text>
        </svg>
      </Show>
      <Show from={at('2e7') - 2} to={at('2e8') - 4}><Title>Same total, right month</Title><Months q={m(at('2e7') + 10, 50)} hi={[3, 4]} /></Show>
      <Show from={at('2e8') - 2}><Title>Choose it one expense at a time</Title><List num={false} y={230} gap={180} size={66} items={[{t: at('2e8') + 4, h: 'Uniform', s: 'Design subcontract: spread out as they work'}, {t: at('2e8', 'like the'), h: 'End of Activity', s: 'Switchboard, cable and lights: invoiced on delivery'}, {t: at('2e8', 'So choose'), h: 'Start of Activity', s: 'Deposits and mobilization'}]} /></Show>
      <Strip notes={[{t: at('2e1'), text: 'Hours go in Resources, invoices go in Expenses'}, {t: at('2e2'), path: ['Activity Details', 'Expenses']}, {t: at('2e4'), path: ['Expenses', 'Accrual Type']}, {t: at('2e7'), text: 'May $196k becomes $44k'}, {t: at('2e8'), text: 'When does the invoice arrive?'}]} />
    </>
  );
};
export const Curve: React.FC = () => {
  const {f, at, p, m} = useT();
  const x0 = 210, w = 1560, y0 = 790, h = 560, top = 700000, X = (d: number) => x0 + (d / 123) * w, Y = (v: number) => y0 - (v / top) * h;
  const g = m(at('2c2', 'cumulative'), 70), lt = m(at('2c4'), 60);
  const line = (a: number[], q: number) => a.slice(0, Math.max(1, Math.round(123 * q))).map((v, i) => `${i ? 'L' : `M${X(0)} ${Y(0)} L`}${X(i + 1)} ${Y(v)}`).join(' ');
  const ms = [0, 20, 41, 62, 83, 105].map((d, i) => ({d, l: MON[i]}));
  const band = f >= at('2c4', 'Real');
  const rate = f >= at('2c6');
  return (
    <>
      <Show from={0} to={at('2c2') - 4} still>
        <P6Window menu="View"><G a={J.base} rowMax={26} groups={false} h={420} ids={['A1010', 'A1020', 'A1025', 'A1030', 'A3020', 'A3030', 'A4000', 'A5000', 'A5010', 'A6000', 'A6020']} range={[-2, 128]} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: W.h - 132 - 420, borderTop: '5px solid #AEBFC6', background: '#fff', opacity: p(at('2c1', 'Activity Usage'))}}><div style={{padding: '14px 20px', fontSize: 24, background: '#E6ECEE'}}><b>Activity Usage Profile</b></div>
            <svg width={W.w} height={300} fontFamily={UI}>{MON.map((l, i) => { const v = COST.monthEarly[i] / 330000 * 210 * p(at('2c1', 'switch'), 30), x = 900 + i * 150; return <g key={l}><rect x={x} y={240 - v} width={110} height={v} fill={C.ok} /><text x={x + 55} y={275} fontSize={22} textAnchor="middle" fill={C.ink}>{l}</text></g>; })}<text x={40} y={70} fontSize={27} fill={C.ink} fontWeight={600}>Display: {f < at('2c1', 'switch') ? 'Units' : 'Cost'}</text></svg></div>
        </P6Window>
      </Show>
      <Show from={at('2c2') - 2} to={at('2c5') - 4}>
        <Title s={76}>{f < at('2c3') ? 'Running total, week by week' : f < at('2c4') ? 'Two big steps, not a smooth S' : 'As early as possible, or as late'}</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
          {[0, 200, 400, 600].map((v) => <g key={v}><line x1={x0} x2={x0 + w} y1={Y(v * 1000)} y2={Y(v * 1000)} stroke={C.line} strokeWidth={2} /><text x={x0 - 22} y={Y(v * 1000) + 11} textAnchor="end" fontSize={30} fill={C.dim}>${v}k</text></g>)}
          {ms.map((k, i) => { const v = COST.monthEarly[i], q = p(at('2c2') + i * 4); return <g key={k.l}><text x={X(k.d) + 8} y={y0 + 46} fontSize={32} fill={C.dim}>{k.l}</text><rect x={X(k.d) + 10} y={y0 - (v / top) * h * q} width={X(ms[i + 1]?.d ?? 123) - X(k.d) - 20} height={(v / top) * h * q} fill={C.panel} /></g>; })}
          {band && <path d={`${line(COST.cumEarly, 1)} ${COST.cumLate.map((v: number, i: number) => [i, v]).reverse().map(([i, v]: number[]) => `L${X(i + 1)} ${Y(v)}`).join(' ')} Z`} fill={C.dim} opacity={0.45 * p(at('2c4', 'Real'))} />}
          <path d={line(COST.cumEarly, g)} fill="none" stroke={C.text} strokeWidth={8} strokeLinejoin="round" />
          {lt > 0 && <path d={line(COST.cumLate, lt)} fill="none" stroke={C.dim} strokeWidth={6} strokeDasharray="16 10" />}
          <text x={X(122)} y={Y(COST.total) - 24} textAnchor="end" fontSize={42} fontWeight={700} fill={C.text} opacity={p(at('2c2', '$685'))}>$685,000</text>
          <g opacity={p(at('2c3', 'cable')) * (1 - p(at('2c4'), 8))}><text x={X(42) - 30} y={Y(150000)} textAnchor="end" fontSize={34} fontWeight={700} fill={C.text}>Cable and lights</text></g>
          <g opacity={p(at('2c3', 'and the switchboard')) * (1 - p(at('2c4'), 8))}><text x={X(94) - 26} y={Y(500000)} textAnchor="end" fontSize={34} fontWeight={700} fill={C.text}>Switchboard</text></g>
          <text x={X(95) - 20} y={Y(520000)} textAnchor="end" fontSize={34} fontWeight={700} fill={C.text} opacity={p(at('2c4', 'The top'))}>Remaining Early</text>
          <text x={X(101) + 22} y={Y(520000)} fontSize={34} fontWeight={600} fill={C.dim} opacity={p(at('2c4', 'The lower'))}>Remaining Late</text>
        </svg>
      </Show>
      <Show from={at('2c5') - 2} to={at('2c6') - 4}><Title>Cost date is not payment date</Title>
        <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}><line x1={230} x2={1690} y1={470} y2={470} stroke={C.dim} strokeWidth={6} />{[[330, '15 June', 'Cost happens', at('2c5')], [1500, 'Mid July', 'Cash leaves', at('2c5', 'the cash')]].map(([x, a, b, t]) => <g key={a} opacity={p(t as number)}><circle cx={x as number} cy={470} r={26} fill={C.paper} /><text x={x as number} y={400} textAnchor="middle" fontSize={52} fontWeight={700} fill={C.text}>{a}</text><text x={x as number} y={560} textAnchor="middle" fontSize={38} fill={C.dim}>{b}</text></g>)}<text x={915} y={440} textAnchor="middle" fontSize={40} fill={C.text} opacity={p(at('2c5', 'If your'))}>30 days to pay</text></svg></Show>
      {rate && <Show from={at('2c6') - 2} still><P6Window menu="Tools"><G a={loaded} ids={COST.labor.map((x: any) => x.id)} groups={false} rowMax={40} cols={['id', 'name', 'dur', 'hrs', 'cost']} range={[-2, 128]} /></P6Window><Dim />
        <Dialog title="Recalculate Assignment Costs" x={430} y={200} w={1060} h={480} from={at('2c6') + 2}><div style={{padding: '34px 44px', fontSize: 30}}>
          {[['Price per hour', '$85', '$95', at('2c6', '$95')], ['Labor, 3,112 hours', usd(COST.laborCost), usd(COST.hours * 95), at('2c6', 'Labor goes')], ['Increase', '', usd(COST.hours * 10), at('2c6', 'Labor goes') + 14]].map(([a, b, c, t]) => <div key={a as string} style={{display: 'grid', gridTemplateColumns: '420px 260px 260px', padding: '20px 0', borderBottom: '1px solid #CDD6D9'}}><span>{a}</span><span style={{color: C.ink2}}>{b}</span><b style={{opacity: p(t as number)}}>{c}</b></div>)}
          <div style={{marginTop: 34}}><Btn on={f > at('2c6', 'Run Tools') && f < at('2c6', 'Run Tools') + 14}>Recalculate</Btn></div></div></Dialog></Show>}
      <Strip notes={[{t: at('2c1'), path: ['View', 'Show on Bottom', 'Activity Usage Profile']}, {t: at('2c2'), path: ['Profile Options', 'Data', 'Cumulative']}, {t: at('2c4'), path: ['Profile Options', 'Data', 'Remaining Late']}, {t: at('2c5'), text: 'Payment terms are not in P6'}, {t: at('2c6'), path: ['Tools', 'Recalculate Assignment Costs']}]} />
    </>
  );
};

const June: React.FC<{A: number[]; B: number[]; q: number; lab?: number}> = ({A, B, q, lab = 0}) => {
  const d0 = 79, d1 = 123, x0 = 230, w = 1560, y0 = 780, u = 62, bw = w / (d1 - d0);
  return <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>
    {[0, 2, 4, 6, 8].map((v) => <g key={v}><line x1={x0} x2={x0 + w} y1={y0 - v * u} y2={y0 - v * u} stroke={C.line} strokeWidth={2} /><text x={x0 - 24} y={y0 - v * u + 12} textAnchor="end" fontSize={34} fill={C.dim}>{v}</text></g>)}
    {A.slice(d0, d1).map((a, i) => { const v = lerp(a, B[d0 + i], q), over = Math.max(0, v - 7); return <g key={i}><rect x={x0 + i * bw} y={y0 - v * u} width={bw - 3} height={v * u} fill={C.ok} />{over > 0 && <rect x={x0 + i * bw} y={y0 - v * u} width={bw - 3} height={over * u} fill={C.crit} />}</g>; })}
    <line x1={x0} x2={x0 + w} y1={y0 - 7 * u} y2={y0 - 7 * u} stroke={C.text} strokeWidth={6} /><text x={x0 + w} y={y0 - 7 * u - 18} textAnchor="end" fontSize={34} fontWeight={600} fill={C.text}>7 electricians available</text>
    {[[83, '1 June'], [95, '16 June'], [105, '30 June'], [113, '12 July']].map(([d, l]) => <text key={l} x={x0 + ((d as number) - d0) * bw} y={y0 + 50} fontSize={32} fill={C.dim}>{l}</text>)}
    <text x={x0 + (95 - d0) * bw} y={y0 - 8 * u - 24} fontSize={38} fontWeight={700} fill={C.text} opacity={lab}>16 to 22 June: 8 needed</text>
  </svg>;
};
export const Short: React.FC = () => {
  const {f, at, p, m} = useT();
  const ids = ['A4000', 'A4020', 'A5000', 'A5010', 'A6000', 'A6020', 'A9000'];
  const lv = at('2s4', 'pushes'), fx = at('2s7', 'eight days');
  const fix = f >= at('2s7') - 2;
  return (
    <>
      <Show from={0} to={at('2s3') - 4}><Title>{f < at('2s2') ? 'You had 8. Now you have 7.' : 'Five days with one person too few'}</Title><June A={COST.hist} B={COST.hist} q={0} lab={p(at('2s2', 'For five'))} />
        <Panel x={1110} y={390} w={560} o={p(at('2s2', 'Four are'))} dark>Main switchboard: 4 people<br />Distribution boards: 4 people</Panel></Show>
      <Show from={at('2s3') - 2} to={at('2s4') - 4} still><P6Window menu="Tools"><G a={J.base} rowMax={25} /></P6Window><Dim />
        <Dialog title="Level Resources" x={420} y={150} w={1080} h={640} from={at('2s3') + 2}><div style={{padding: '30px 40px', fontSize: 28}}>
          {[['Consider assignments in other projects', false], ['Preserve scheduled early and late dates', true], ['Level all resources', true], ['Level resources only within activity Total Float', false]].map(([l, on]) => <div key={l as string} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18}}><span style={{width: 28, height: 28, border: `3px solid ${C.ink}`, boxSizing: 'border-box', display: 'inline-flex'}}>{on && <svg viewBox="0 0 20 20"><path d="M3 10 L8 15 L17 4" fill="none" stroke={C.ink} strokeWidth="3" /></svg>}</span>{l}</div>)}
          <div style={{margin: '26px 0 10px', color: C.ink2}}>Leveling priorities</div><Tbl w={[480, 260]} hi={1} hip={p(at('2s3', 'put total'))} o={[1, p(at('2s3', 'put total'))]} rows={[['Field Name', 'Sort Order'], ['Total Float', 'Ascending']]} />
          <div style={{marginTop: 24}}><Btn>Level</Btn></div></div></Dialog></Show>
      <Show from={at('2s4') - 2} to={at('2s6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('2s4') + 10, x: 880, y: 420, z: 1.1}]}>
          <P6Window menu="Tools"><G a={J.base} b={f < at('2s5') ? J.level7 : J.base} p={f < at('2s5') ? m(lv, 44) : 1} key={String(f < at('2s5'))} stagger={0.3} links={0} ids={ids} cols={f < at('2s5') ? ['id', 'name', 'dur', 'start', 'finish'] : undefined} groups={false} rowMax={54} range={[76, 128]} hi={f < at('2s4', 'but handover') ? ['A5010'] : f < at('2s5') ? ['A9000'] : ['A4000', 'A5010']} /></P6Window>
          <Panel x={300} y={610} w={1000} o={f < at('2s5') ? p(at('2s4', 'but handover')) : p(at('2s5', 'Then'))}>{f < at('2s5') ? <><Big size={70} style={{color: C.ink}}>Crew fixed. Handover 2 days late.</Big></> : <><b>Handover: 23-Jul. Overload: still there.</b><br />Boards have 4 days of float and need 6</>}</Panel>
        </Camera>
      </Show>
      <Show from={at('2s6') - 2} to={at('2s7') - 4}><Big size={150} style={{position: 'absolute', left: 130, top: 250}}>Leveling only delays.</Big><Big size={150} style={{position: 'absolute', left: 130, top: 440, opacity: p(at('2s6', 'So think'))}}>Foremen re-plan.</Big></Show>
      {fix && <Show from={at('2s7') - 2}>
        <Title s={80}>{f < at('2s8') ? 'Same 256 hours, one person fewer' : 'Peak 7. Handover 23 July.'}</Title>
        {f < at('2s8') - 4 ? <svg width={1920} height={960} style={{position: 'absolute'}} fontFamily={UI}>{[[130, 4, 8, '4 people x 8 days', at('2s7')], [980, 3, 10.67, '3 people x 10.7 days', fx - 20]].map(([x, h, w, t, o]) => <g key={t} opacity={p(o as number)}><rect x={x as number} y={720 - (h as number) * 90} width={(w as number) * 68} height={(h as number) * 90} fill={C.ok} />{Array.from({length: h as number}, (_, i) => <line key={i} x1={x as number} x2={(x as number) + (w as number) * 68} y1={720 - i * 90} y2={720 - i * 90} stroke={C.bg} strokeWidth={4} />)}<text x={x as number} y={780} fontSize={42} fontWeight={700} fill={C.text}>{t}</text><text x={x as number} y={828} fontSize={34} fill={C.dim}>256 hours</text></g>)}</svg>
          : <><June A={COST.hist} B={COST.hCrew3} q={m(at('2s8'), 40)} /><Panel x={1190} y={380} w={600} o={p(at('2s8', 'The boards'))} dark>Boards finish {day(R(J.crew3, 'A5010').ef - 1)}, 1 day of float left</Panel></>}
      </Show>}
      <Strip notes={[{t: at('2s1'), path: ['View', 'Show on Bottom', 'Resource Usage Profile']}, {t: at('2s3'), path: ['Tools', 'Level Resources']}, {t: at('2s4'), text: 'Leveled: handover 27-Jul-27'}, {t: at('2s5'), text: 'Within total float: not enough room'}, {t: at('2s6'), text: 'Re-plan before you delay'}, {t: at('2s7'), text: 'Duration type: Fixed Units'}]} />
    </>
  );
};
export const Try: React.FC = () => {
  const {f, at, p} = useT();
  const sh = [['S1040', 'Strip-Out & Make Safe', 2, 4], ['S1060', 'Electrical Rough-In', 3, 8], ['S1080', 'Fit-Off: Lights & Outlets', 3, 6], ['S1090', 'Install Distribution Board', 2, 3], ['S1100', 'Test, Inspect & Energize', 2, 3]] as const;
  const ans = f >= at('2t5');
  return (
    <>
      <Show from={0} to={at('2t2') - 4}><Title>Before you save the baseline</Title><List y={220} gap={180} size={66} items={[{t: at('2t1', 'Hours'), h: 'Hours match the estimate', s: '3,112 h'}, {t: at('2t1', 'The peak'), h: 'The peak is a crew you can get', s: '7 people'}, {t: at('2t1', 'And every'), h: 'Invoices land in the right month', s: 'Check each accrual type'}]} /></Show>
      <Quiz tq={at('2t2') - 2} ta={at('2t3')} think={at('2t2') + 200} to={at('2t4') - 4} q="384 hours, Fixed Units. You stretch it from 12 days to 16. What changes?" a={<>The crew: 4 people become 3.<br />384 hours / 16 days = 24 hours a day.</>} />
      <Show from={at('2t4') - 2} to={at('2t6') - 4}>
        <Title s={80}>{ans ? '496 hours, $42,160, peak of 5' : 'Load these crews at $85 an hour'}</Title>
        <div style={{position: 'absolute', left: 130, top: 210, width: 1080, borderRadius: 10, overflow: 'hidden', fontFamily: UI, color: C.ink}}><Tbl w={[520, 180, 160, 170]} fs={32} pad={19} rows={[['Activity', 'People', 'Days', 'Hours'], ...sh.map(([, n, c, d]) => [n, c, d, <b key={n} style={{opacity: ans ? p(at('2t5')) : 0}}>{c * d * 8}</b>])]} /></div>
        {[['Hours', '496', '496'], ['Cost', '$42,160', '$42,160'], ['Peak', '5 on 8 Mar', 'a peak']].map(([a, b, w], i) => <div key={a} style={{position: 'absolute', left: 1270, top: 210 + i * 170, width: 520, height: 150, background: C.panel, borderRadius: 10, padding: '18px 30px', boxSizing: 'border-box'}}><div style={{fontFamily: UI, fontSize: 28, color: C.dim}}>{a}</div><Big size={76}>{ans ? <span style={{opacity: p(at('2t5', w))}}>{b}</span> : '?'}</Big></div>)}
      </Show>
      <Show from={at('2t6') - 2}><EndCard n={2} t={at('2t6')} /></Show>
      <Strip notes={[{t: at('2t1'), text: 'Three checks'}, {t: at('2t2'), text: ' '}, {t: at('2t4'), text: 'Practice job: SHOP'}, {t: at('2t6'), text: ' '}]} />
    </>
  );
};
void Shop; void D; void S;
