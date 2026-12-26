import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Big, C, Camera, Cursor, HEAD, Quiz, S, Show, Strip, UI, clamp, lerp, useT} from '../lib';
import {Btn, Details, Dialog, Field, Grid, Label, P6Window, W} from '../p6';
import {Building} from '../building';

const body = 158;
const Card: React.FC<{x: number; y: number; w: number; h?: number; o?: number; children: React.ReactNode; bg?: string; fg?: string}> = ({x, y, w, h, o = 1, children, bg = C.panel, fg = C.text}) => (
  <div style={{position: 'absolute', left: x, top: y + (1 - o) * 22, width: w, height: h, opacity: o, background: bg, color: fg, borderRadius: 10, padding: '26px 32px', boxSizing: 'border-box', fontFamily: UI, fontSize: 36, lineHeight: 1.35}}>{children}</div>
);

export const Hook: React.FC = () => {
  const {f, at, p, m, end} = useT();
  const zoom = m(at('h2', 'one steel box') - 8, 40) * (1 - m(at('h3') - 14, 24));
  const words: [string, string][] = [['structure', 'Structure'], ['logic', 'Logic'], ['critical path', 'Critical path'], ['crews', 'Crews'], ['baseline', 'Baseline'], ['progress', 'Progress'], ['delay claim', 'Delay claim']];
  const wk = [['Drawings', 3], ['Fabricate', 10], ['Assemble, test, deliver', 6]] as const;
  const lead = at('h2', 'nineteen weeks');
  return (
    <>
      <Show to={at('h3') - 4} still>
        <div style={{position: 'absolute', left: 660, top: 130, width: 1130, transformOrigin: '26% 74%', transform: `scale(${1 + zoom * 0.62}) translate(${zoom * 110}px, ${-zoom * 170}px)`}}>
          <Building conduit={m(6, 50)} msb={m(20, 40)} submain={m(34, 40)} tray={m(44, 50)} rough={m(60, 60)} walls={1 - zoom * 0.35} room={zoom} />
        </div>
        <Show from={at('h1', 'July') - 6} to={at('h2') + 20}>
          <div style={{position: 'absolute', left: 110, top: 300, fontFamily: UI, fontSize: 38, color: C.dim, fontWeight: 500}}>Handover</div>
          <Big size={190} style={{position: 'absolute', left: 104, top: 345}}>23 July</Big>
        </Show>
        <Show from={at('h2', 'main switchboard') - 20} y={0}><div style={{position: 'absolute', left: 0, top: 0, width: 600, height: 960, background: C.bg}} /></Show>
        <Show from={at('h2', 'main switchboard')}>
          <Big size={104} style={{position: 'absolute', left: 90, top: 130, width: 620}}>Main switchboard</Big>
        </Show>
        <Show from={lead - 4}>
          <div style={{position: 'absolute', left: 90, top: 380, width: 560, fontFamily: UI, fontSize: 32}}>
            {wk.map(([n, w], i) => <div key={n} style={{marginBottom: 26, opacity: p(lead + i * 9)}}>
              <div style={{color: C.text, marginBottom: 8}}>{n}, {w} weeks</div>
              <div style={{height: 26, width: 50 * w * p(lead + i * 9, 26), background: C.crit}} />
            </div>)}
            <Big size={110} style={{marginTop: 26, opacity: p(lead + 34)}}>19 weeks</Big>
          </div>
        </Show>
      </Show>
      <Show from={at('h3') - 2} to={at('h4') - 6} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('h3') + 14, x: 960, y: 420, z: 1.08, d: 90}]}>
          <P6Window><Grid a={S.baseline} p={clamp((f - at('h3')) / 70)} unlinked rowMax={27} crit={clamp((f - at('h3', 'risk')) / 6)} /></P6Window>
        </Camera>
      </Show>
      <Show from={at('h4') - 4} to={at('h5') - 4}>
        <Big size={70} style={{position: 'absolute', left: 140, top: 110, color: C.dim}}>One job, seven stages</Big>
        {words.map(([w, l], i) => { const o = p(at('h4', w), 14); return <Big key={l} size={104} style={{position: 'absolute', left: i < 4 ? 140 : 980, top: 240 + (i % 4) * 150, opacity: o, transform: `translateX(${(1 - o) * -30}px)`}}>{l}</Big>; })}
      </Show>
      <Show from={at('h5') - 2} to={at('h6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('h5') + 6, x: 1500, y: 40, z: 2, d: 50}]}>
          <P6Window><Grid a={S.baseline} rowMax={27} /></P6Window>
        </Camera>
      </Show>
      <Show from={at('h6') - 2}>
        <div style={{position: 'absolute', left: 1060, top: 0, width: 860, height: 960, overflow: 'hidden'}}><div style={{position: 'absolute', left: 30, top: 230, width: 800}}><Building /></div></div>
        <Big size={150} style={{position: 'absolute', left: 110, top: 150, width: 950}}>Primavera P6 for electrical and construction</Big>
        <div style={{position: 'absolute', left: 114, top: 690, width: 850, lineHeight: 1.35, fontFamily: UI, fontSize: 42, color: C.text, opacity: p(at('h6') + 16)}}>One building, from an empty database to a delay claim</div>
      </Show>
      <Strip notes={[{t: at('h2', 'nineteen'), text: 'Longest lead item on the job'}, {t: at('h3'), text: ' '}, {t: at('h5'), text: 'Recreated screens, calculated dates'}, {t: at('h6'), text: 'Build it, then understand it'}]} />
    </>
  );
};

const MiniBars: React.FC<{linked: boolean; stretch: number; o?: number}> = ({linked, stretch, o = 1}) => {
  const L = [['Install switchboard', 0, 250], ['Terminate cables', 250, 190], ['Dead testing', 440, 150]] as const;
  const ex = 130 * stretch;
  return <svg width={760} height={330} style={{opacity: o, overflow: 'visible'}}>
    {L.map(([n, x, w], i) => {
      const X = linked && i ? x + ex : x, ww = i === 0 ? w + ex : w;
      const clash = !linked && i > 0 && stretch > 0.1 && x < 250 + ex;
      return <g key={n}><text x={0} y={i * 108 + 24} fontSize={28} fill={C.text} fontFamily={UI}>{n}</text>
        <rect x={X} y={i * 108 + 38} width={ww} height={40} fill={C.ok} />
        {clash && <rect x={x} y={i * 108 + 38} width={Math.min(w, 250 + ex - x)} height={40} fill="none" stroke={C.text} strokeWidth={5} strokeDasharray="9 7" />}
        {linked && i < 2 && <path d={`M${(i ? X + ww : ww)} ${i * 108 + 58} h16 V${i * 108 + 125} h-22 V${i * 108 + 166} h6`} fill="none" stroke={C.text} strokeWidth={4} />}
      </g>;
    })}
  </svg>;
};

export const Idea: React.FC = () => {
  const {f, at, p, m} = useT();
  const st = m(at('i4', 'Change one') + 6, 44);
  const ins = [['activities', 'Activities'], ['durations', 'Durations'], ['logic', 'Logic']] as const;
  const g = at('i5') - 6;
  const lab = (a: number, b: number) => Math.min(p(a, 12), clamp((b - f) / 8));
  return (
    <>
      <Show from={at('i1') - 6} to={at('i3') - 6}>
        {ins.map(([w, l], i) => { const o = p(at('i2', w)); return <Card key={l} x={130} y={200 + i * 180} w={430} h={130} o={o}><Big size={70}>{l}</Big></Card>; })}
        <svg width={1920} height={960} style={{position: 'absolute'}}>
          {ins.map(([w], i) => <path key={w} d={`M570 ${265 + i * 180} C660 ${265 + i * 180} 660 445 760 445`} fill="none" stroke={C.dim} strokeWidth={6} strokeDasharray={330} strokeDashoffset={330 * (1 - p(at('i2', w) + 8, 26))} />)}
          <path d="M1140 445 H1290" stroke={C.dim} strokeWidth={6} strokeDasharray={150} strokeDashoffset={150 * (1 - p(at('i2', 'dates'), 16))} />
        </svg>
        <div style={{position: 'absolute', left: 765, top: 290, width: 370, height: 310, background: C.paper, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${lerp(0.9, 1, p(at('i1')))})`}}>
          <Big size={210} style={{color: C.ink}}>P6</Big>
        </div>
        <Card x={1300} y={350} w={480} h={190} o={p(at('i2', 'dates'))} bg={C.paper} fg={C.ink}><Big size={84} style={{color: C.ink}}>Dates</Big><div style={{fontSize: 32}}>Start, finish, float</div></Card>
      </Show>
      <Show from={at('i3') - 4} to={g}>
        <div style={{position: 'absolute', left: 130, top: 130}}><Big size={86}>Typed dates</Big><div style={{fontFamily: UI, fontSize: 36, color: C.dim, margin: '12px 0 60px'}}>A picture: nothing reacts</div><MiniBars linked={false} stretch={st} /></div>
        <div style={{position: 'absolute', left: 1010, top: 130, opacity: p(at('i3', 'not a schedule'))}}><Big size={86}>Linked logic</Big><div style={{fontFamily: UI, fontSize: 36, color: C.dim, margin: '12px 0 60px'}}>A schedule: everything after it moves</div><MiniBars linked stretch={st} /></div>
        <div style={{position: 'absolute', left: 130, top: 810, fontFamily: UI, fontSize: 38, opacity: p(at('i4') + 30), color: C.text}}>The switchboard install runs long. Only one side notices.</div>
      </Show>
      <Show from={g} still>
        <P6Window>
          <Grid a={S.baseline} rowMax={30} h={W.h - 132 - 270} ids={['A1000', 'A9000', 'A1010', 'A1020', 'A1025', 'A1030', 'A4000', 'A4020', 'A6000']} />
          <Details tab="General" act="A1020   Switchboard: Fabricate" h={270}>
            <Field l="Activity Type" v="Task Dependent" w={260} /><Field l="Duration Type" v="Fixed Duration & Units" w={320} /><Field l="% Complete Type" v="Duration" w={200} /><Field l="Calendar" v="HSO 5 day x 8 h" w={260} />
          </Details>
        </P6Window>
        <Label x={36} y={body} w={886} h={506} t="Activity table" o={lab(at('i5', 'On the left'), at('i6'))} />
        <Label x={918} y={body} w={966} h={506} t="Gantt chart" o={lab(at('i5', 'On the right'), at('i6'))} />
        <Label x={36} y={668} w={1848} h={278} t="Activity details" br o={lab(at('i6'), at('i7'))} />
        <Show from={at('i7')}><div style={{position: 'absolute', left: 790, top: 330, width: 340, height: 260, background: C.paper, borderRadius: 26, boxShadow: `0 ${18 - 12 * p(at('i7', 'F9') + 6, 8)}px 0 #8FA2A9, 0 40px 90px #000a`, transform: `translateY(${12 * p(at('i7', 'F9') + 6, 8)}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 30}}><Big size={170} style={{color: C.ink}}>F9</Big></div></Show>
      </Show>
      <Strip notes={[{t: at('i2'), text: 'Activities + durations + logic = dates'}, {t: at('i3'), text: "Don't type start dates"}, {t: at('i5'), path: ['Project', 'Activities']}, {t: at('i7'), keys: 'F9', text: 'Calculate the schedule'}]} />
    </>
  );
};

const Tree: React.FC<{items: [number, string, string?][]; o: (i: number) => number; hi?: number; hp?: number; fs?: number; rh?: number}> = ({items, o, hi, hp = 0, fs = 25, rh = 52}) => (
  <div style={{fontFamily: UI, fontSize: fs, color: C.ink}}>
    {items.map(([lv, t, c], i) => (
      <div key={t} style={{height: rh, display: 'flex', alignItems: 'center', paddingLeft: 20 + lv * 44, opacity: o(i), background: hi === i ? `rgba(255,233,154,${hp})` : lv === 0 ? '#DCE8EC' : undefined, borderBottom: '1px solid #DDE4E6', fontWeight: lv === 0 ? 700 : 500}}>
        <span style={{width: 18, height: 18, marginRight: 14, background: lv === 0 ? '#51676F' : '#fff', border: '3px solid #51676F'}} />{c && <span style={{width: 110, fontVariantNumeric: 'tabular-nums', color: C.ink2}}>{c}</span>}{t}
      </div>))}
  </div>
);

export const Setup: React.FC = () => {
  const {f, at, p, cue, m} = useT();
  const steps = ['EPS', 'Project', 'Calendar', 'WBS'];
  const wk = ['M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const run = m(at('s5', 'seven day'), 60), run2 = m(at('s5', 'Your crew'), 50);
  const cell = 108;
  const typed = (s: string, t: number) => s.slice(0, Math.max(0, Math.floor((f - t) / 1.6)));
  return (
    <>
      <Show from={at('s1') - 8} to={at('s2') - 4}>
        {steps.map((s, i) => { const o = p(at('s1') + 14 + i * 9); return <div key={s} style={{position: 'absolute', left: 130 + i * 430, top: 300 + (1 - o) * 30, opacity: o}}><Big size={200} style={{color: C.dim}}>{i + 1}</Big><Big size={92}>{s}</Big></div>; })}
      </Show>
      <Show from={at('s2') - 2} to={at('s4') - 6} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('s2') + 30, x: 800, y: 440, z: 1.24}, {t: at('s3'), x: 870, y: 470, z: 1.14}]}>
          <P6Window tab="Projects" menu={f < at('s3') ? 'Enterprise' : f < cue('new') + 30 ? 'File' : undefined}>
            <Tree o={(i) => p(at('s2') + 14 + i * 9)} hi={3} hp={p(at('s3', 'Ours is'))} items={[[0, 'Company'], [1, 'Commercial Buildings'], [2, 'City Offices'], ...(f > at('s3', 'Ours is') ? [[3, 'HSO  Harbour Street Office'] as [number, string]] : []), [2, 'Retail Fitouts'], [1, 'Industrial Plants']]} />
          </P6Window>
          <Dialog title="Create a New Project" x={840} y={250} w={820} h={470} from={cue('new') + 10}>
            <div style={{padding: '30px 34px', display: 'grid', gap: 22}}>
              {([['EPS', 'City Offices', 'sits in'], ['Project ID', 'HSO', 'an ID'], ['Project Name', 'Harbour Street Office', 'a name'], ['Planned Start', '01-Feb-27', 'planned start']] as const).map(([l, v, w]) => (
                <div key={l} style={{display: 'flex', alignItems: 'center'}}><span style={{width: 220, fontSize: 24}}>{l}</span><div style={{flex: 1, height: 52, background: '#fff', border: '1px solid #93A5AC', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 25, fontWeight: 600}}>{typed(v, at('s3', w))}</div></div>))}
              <div style={{textAlign: 'right'}}><Btn on>Finish</Btn></div>
            </div>
          </Dialog>
        </Camera>
      </Show>
      <Show from={at('s4') - 2} to={at('s5') - 4}>
        <div style={{position: 'absolute', left: 120, top: 80}}><Big size={92}>HSO calendar</Big>
          <div style={{fontFamily: UI, fontSize: 40, lineHeight: 1.6, marginTop: 40}}>
            <div style={{opacity: p(at('s4', 'five days'))}}>Monday to Friday</div><div style={{opacity: p(at('s4', 'eight hours'))}}>8 hours a day</div><div style={{opacity: p(at('s4', 'Easter'))}}>Nonwork: 26 and 29 March</div>
          </div></div>
        <div style={{position: 'absolute', left: 800, top: 70, width: 1000, background: C.paper, borderRadius: 10, padding: 30, boxSizing: 'border-box', color: C.ink, fontFamily: UI}}>
          <div style={{fontSize: 38, fontWeight: 700, marginBottom: 18}}>March 2027</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8}}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <div key={d} style={{fontSize: 26, color: C.ink2, textAlign: 'center'}}>{d}</div>)}
            {Array.from({length: 31}, (_, i) => { const we = i % 7 > 4, hol = i === 25 || i === 28, h = hol ? p(at('s4', 'Easter')) : 0;
              return <div key={i} style={{height: 112, background: we ? '#C9D3D6' : h > 0.5 ? '#C9D3D6' : '#fff', border: `${hol && h > 0.5 ? 5 : 1}px solid ${hol && h > 0.5 ? C.ink : '#B4C2C7'}`, boxSizing: 'border-box', padding: '8px 12px', fontSize: 32, fontWeight: 600}}>{i + 1}<div style={{fontSize: 23, fontWeight: 400, color: C.ink2}}>{we ? 'Nonwork' : hol && h > 0.5 ? 'Easter' : '8 h'}</div></div>; })}
          </div>
        </div>
      </Show>
      <Show from={at('s5') - 2} to={at('s6') - 6}>
        <Big size={84} style={{position: 'absolute', left: 190, top: 60}}>A 10 day task, starting Monday</Big>
        <div style={{position: 'absolute', left: 190, top: 215, display: 'flex'}}>{wk.map((d, i) => <div key={i} style={{width: cell, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: i % 7 > 4 ? C.line : C.text}}>{d}</div>)}</div>
        {[{t: '7 day calendar', n: 10, r: run, y: 320, e: 'Finishes Wednesday', skip: false, a: at('s5', 'seven day')}, {t: '5 day calendar', n: 12, r: run2, y: 590, e: 'Finishes Friday', skip: true, a: at('s5', 'Your crew') - 14}].map((k) => (
          <div key={k.t} style={{position: 'absolute', left: 190, top: k.y, opacity: p(k.a)}}>
            <div style={{fontFamily: UI, fontSize: 38, fontWeight: 600, marginBottom: 14, color: C.text}}>{k.t}<span style={{marginLeft: 30, opacity: k.r > 0.97 ? 1 : 0}}>{k.e}</span></div>
            <div style={{position: 'relative', height: 110, width: 14 * cell, background: C.panel}}>
              {wk.map((_, i) => { const on = k.r * k.n > i && i < k.n && !(k.skip && i % 7 > 4); return <div key={i} style={{position: 'absolute', left: i * cell + 3, top: 6, width: cell - 6, height: 98, background: on ? C.ok : 'transparent', color: '#fff', fontFamily: UI, fontWeight: 600, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on ? (k.skip && i > 4 ? i - 1 : i + 1) : ''}</div>; })}
            </div>
          </div>))}
      </Show>
      <Show from={at('s6') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('s6', 'break the job'), x: 655, y: 420, z: 1.5}, {t: at('s8'), x: 575, y: 380, z: 1.75}]}>
          <P6Window tab="WBS" menu={f < cue('wbs') + 50 && f > cue('wbs') ? 'Project' : undefined}>
            <Tree rh={62} fs={29} hi={2} hp={p(at('s8', 'procurement'))}
              o={(i) => (i === 0 ? 1 : i === 1 ? p(at('s6', 'parts')) : p(at('s7', ['', '', 'procurement', "builder's", 'rough-in', 'main', 'fit-off', 'testing'][i])))}
              items={[[0, 'Harbour Street Office', 'HSO'], ...S.WBS.map((w: any) => [1, w.name, w.code] as [number, string, string])]} />
          </P6Window>
        </Camera>
      </Show>
      <Strip notes={[{t: at('s1'), text: 'Four steps before any activity'}, {t: at('s2'), path: ['Enterprise', 'Enterprise Project Structure']}, {t: at('s3'), path: ['File', 'New']}, {t: at('s4'), path: ['Enterprise', 'Calendars', 'Project']}, {t: at('s5'), text: 'Wrong calendar, wrong dates'}, {t: at('s6'), path: ['Project', 'WBS']}, {t: at('s8'), text: 'Give procurement its own branch'}]} />
    </>
  );
};

export const Acts: React.FC = () => {
  const {f, at, p, m, cue} = useT();
  const rev = clamp((f - at('a1')) / (at('a2') - at('a1') + 40)) * 24;
  const trade = [
    {name: 'Trade: Supplier', ids: ['A1020', 'A1025', 'A1030']}, {name: 'Trade: Builder', ids: ['A2010', 'A2020', 'A2030', 'A9000']},
    {name: 'Trade: Electrical', ids: ['A1000', 'A1010', 'A2000', 'A3000', 'A3010', 'A3020', 'A3030', 'A4000', 'A4010', 'A4020', 'A5000', 'A5010', 'A6000', 'A6010', 'A6020', 'A6030']}];
  const level = [{name: 'Level: Site wide', ids: ['A2000', 'A4000', 'A4010', 'A4020', 'A5000', 'A5010', 'A6000', 'A6010', 'A6020']}, {name: 'Level 1', ids: ['A3000', 'A3020']}, {name: 'Level 2', ids: ['A3010', 'A3030']}];
  const g = at('a5') - 6;
  const site = [['Rough-In: Level 1', 12], ['Fit-Off: Lights & Power', 15], ['Rough-In: whole building', 60]] as const;
  return (
    <>
      <Show from={0} to={at('a3') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('a1') + 10, x: 600, y: 400, z: 1.55, d: 50}, {t: at('a2'), x: 510, y: 420, z: 1.95}]}>
          <P6Window><Grid a={S.plain} unlinked p={0} rowMax={25} reveal={Math.min(rev, 899)} links={0} crit={0} blank mark={{id: f > at('a2')}} /></P6Window>
        </Camera>
      </Show>
      <Show from={at('a3') - 2} to={at('a4') - 4}>
        <div style={{position: 'absolute', left: 140, top: 190}}><div style={{fontFamily: UI, fontSize: 36, color: C.dim}}>Too vague</div>
          <div style={{position: 'relative', display: 'inline-block'}}><Big size={130} style={{opacity: 1 - 0.5 * p(at('a3', 'beats') + 10)}}>Electrical Works</Big><div style={{position: 'absolute', left: -10, top: 76, height: 10, width: `${p(at('a3', 'beats') + 16, 22) * 102}%`, background: C.text}} /></div></div>
        <div style={{position: 'absolute', left: 140, top: 480, opacity: p(at('a3', 'Cable Tray'))}}><div style={{fontFamily: UI, fontSize: 36, color: C.dim}}>Clear: the work, then the place</div><Big size={130}>Cable Tray: Level 1</Big></div>
      </Show>
      <Show from={at('a4') - 2} to={g}>
        <Big size={84} style={{position: 'absolute', left: 140, top: 90}}>Keep site work under 20 working days</Big>
        {site.map(([n, d], i) => { const o = p(at('a4') + 20 + i * 18); return <div key={n} style={{position: 'absolute', left: 140, top: 270 + i * 185, opacity: o}}>
          <div style={{fontFamily: UI, fontSize: 32, marginBottom: 16, color: C.text}}>{n}, {d} days</div>
          <div style={{height: 60, width: 28 * d * o, background: i === 2 ? C.line : C.ok}} /></div>; })}
        <div style={{position: 'absolute', left: 140 + 560, top: 250, height: 560, borderLeft: `6px dashed ${C.text}`}}><div style={{position: 'absolute', left: 18, top: 5, fontFamily: UI, fontSize: 36, whiteSpace: 'nowrap', color: C.text}}>20 days</div></div>
      </Show>
      <Show from={g} to={at('a8') - 6} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: g + 16, x: 616, y: 740, z: 1.6}, {t: at('a6'), x: 675, y: 400, z: 1.45}, {t: at('a7'), x: 960, y: 480, z: 1}]}>
          <P6Window>
            <Grid a={S.plain} unlinked p={0} rowMax={34} blank links={0} crit={0} h={W.h - 132 - 300} groups={false} ids={['A1000', 'A9000', 'A3000', 'A3010', 'A3020', 'A3030', 'A4000', 'A4020']}
              hi={f > at('a6') && f < at('a7') ? (f > at('a6', 'Practical') ? ['A9000'] : ['A1000']) : f < at('a6') ? ['A3000'] : []} />
            <Details tab="General" act={f < at('a6') ? 'A3000   Cable Tray: Level 1' : f < at('a6', 'Practical') ? 'A1000   Contract Award' : f < at('a7') ? 'A9000   Practical Completion' : 'A7000   Site Supervision'}>
              <Field l="Activity Type" hi={p(cue('type') + 6)} w={330} v={<b>{f < at('a6') ? 'Task Dependent' : f < at('a6', 'Practical') ? 'Start Milestone' : f < at('a7') ? 'Finish Milestone' : 'Level of Effort'}</b>} />
              <Field l="Original Duration" w={210} v={f < at('a6') ? '10d' : f < at('a7') ? '0d' : 'Follows its links'} />
              <Field l="Calendar" w={260} v="HSO 5 day x 8 h" />
            </Details>
          </P6Window>
          {f > at('a7') && <Card x={980} y={330} w={840} h={290} o={p(at('a7') + 6)} bg={C.paper} fg={C.ink}>
            <div style={{fontSize: 27}}>Cable tray and rough-in</div><div style={{height: 30, width: 520, background: C.ok, margin: '8px 0 18px 60px'}} />
            <div style={{fontSize: 27}}>Site supervision (Level of Effort)</div><div style={{height: 30, width: 520 * m(at('a7', 'stretches'), 40), background: '#51676F', margin: '8px 0 0 60px'}} />
          </Card>}
        </Camera>
      </Show>
      <Show from={at('a8') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('a8', 'By trade') - 14, x: 730, y: 380, z: 1.36}]}><P6Window layout={f < at('a8', 'By trade') ? 'Classic Schedule Layout' : f < at('a8', 'or by level') ? 'Grouped by Trade' : 'Grouped by Level'}>
          <Grid key={f < at('a8', 'By trade') ? 'w' : f < at('a8', 'or by level') ? 't' : 'l'} a={S.plain} unlinked blank p={0} links={0} crit={0} rowMax={33}
            groupBy={f < at('a8', 'By trade') ? undefined : f < at('a8', 'or by level') ? trade : level} ids={f >= at('a8', 'or by level') ? level.flatMap((l) => l.ids) : undefined} />
        </P6Window></Camera>
        <Show from={at('a8', 'one for trade')} to={at('a8', 'By trade')}>
          <Card x={990} y={330} w={800} o={1} bg={C.ink}><Big size={64}>Trade</Big><div style={{fontSize: 34, marginBottom: 24}}>Electrical, Builder, Supplier</div><Big size={64}>Level</Big><div style={{fontSize: 34}}>Site wide, Level 1, Level 2</div></Card>
        </Show>
      </Show>
      <Strip notes={[{t: at('a1'), path: ['Edit', 'Add']}, {t: at('a2'), text: 'A1000, A1010, A1020: leave gaps'}, {t: at('a3'), text: 'Name = work + place'}, {t: at('a4'), text: 'Rule of thumb for your own site work'}, {t: at('a5'), path: ['General', 'Activity Type']}, {t: at('a8'), path: ['Enterprise', 'Activity Codes']}]} />
    </>
  );
};

type Rel = 'FS' | 'SS' | 'FF' | 'SF';
const RelPic: React.FC<{k: Rel; a: string; b: string; n: string; lag?: string; t: number; note?: string}> = ({k, a, b, n, lag, t, note}) => {
  const {p} = useT();
  const w = 620, ax = k === 'SF' ? 860 : 300;
  const bx = {FS: ax + w + 90, SS: ax + 230, FF: ax + w - 420, SF: ax - 480}[k];
  const bw = k === 'FS' ? 480 : k === 'SS' ? 760 : k === 'FF' ? 420 : 480;
  const x1 = k === 'FS' || k === 'FF' ? ax + w : ax, x2 = k === 'FS' || k === 'SS' ? bx : bx + bw;
  const path = {FS: `M${x1} 405 H${x1 + 45} V645 H${x2 - 8}`, SS: `M${x1} 405 H${x1 - 60} V645 H${x2 - 8}`, FF: `M${x1} 405 H${x1 + 70} V645 H${x2 + 8}`, SF: `M${x1} 405 H${x1 - 60} V525 H${x1 + 60} V645 H${x2 + 8}`}[k];
  const back = k === 'FF' || k === 'SF';
  return <>
    <Big size={100} style={{position: 'absolute', left: 140, top: 80}}>{n}</Big>
    <svg width={1920} height={940} style={{position: 'absolute', overflow: 'visible'}}>
      <text x={ax} y={335} fontSize={42} fontWeight={600} fill={C.text} fontFamily={UI}>{a}</text><rect x={ax} y={360} width={w * p(t + 6)} height={90} fill={C.ok} />
      <text x={bx} y={745} fontSize={42} fontWeight={600} fill={C.text} fontFamily={UI}>{b}</text><rect x={bx} y={600} width={bw * p(t + 26)} height={90} fill={C.ok} />
      <path d={path} fill="none" stroke={C.text} strokeWidth={8} strokeDasharray={1400} strokeDashoffset={1400 * (1 - p(t + 16, 50))} />
      <path d={back ? `M${x2 + 30} 628 L${x2 + 2} 645 L${x2 + 30} 662 Z` : `M${x2 - 30} 628 L${x2 - 2} 645 L${x2 - 30} 662 Z`} fill={C.text} opacity={p(t + 40)} />
      {lag && <g opacity={p(t + 50)}><path d={`M${ax} 520 H${bx}`} stroke={C.text} strokeWidth={5} /><path d={`M${ax} 502 v36 M${bx} 502 v36`} stroke={C.text} strokeWidth={5} /><text x={bx + 24} y={536} fontSize={44} fontWeight={700} fill={C.text} fontFamily={UI}>{lag}</text></g>}
    </svg>
    {note && <div style={{position: 'absolute', left: 140, top: 830, fontFamily: UI, fontSize: 38, color: C.dim, opacity: p(t + 40)}}>{note}</div>}
  </>;
};

export const Logic: React.FC = () => {
  const {f, at, p, m, cue} = useT();
  const g = at('l7') - 6;
  const linked = m(cue('pick') + 26, 50);
  return (
    <>
      <Show from={0} to={at('l2') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: at('l1') + 6, x: 1100, y: 420, z: 1.2, d: 70}]}><P6Window><Grid a={S.plain} unlinked p={0} rowMax={27} links={0} crit={0} /></P6Window></Camera>
      </Show>
      <Show from={at('l2') - 2} to={at('l3') - 4}>
        {['Finish to start', 'Start to start', 'Finish to finish', 'Start to finish'].map((n, i) => { const o = p(at('l2') + 12 + i * 10); return <div key={n} style={{position: 'absolute', left: 140 + (i % 2) * 860, top: 210 + Math.floor(i / 2) * 300, opacity: o, transform: `translateY(${(1 - o) * 26}px)`}}><Big size={130}>{['FS', 'SS', 'FF', 'SF'][i]}</Big><div style={{fontFamily: UI, fontSize: 44, color: C.dim}}>{n}</div></div>; })}
      </Show>
      <Show from={at('l3') - 2} to={at('l4') - 4}><RelPic k="FS" n="Finish to start (FS)" a="Install switchboard" b="Terminate cables" t={at('l3')} note="The default, and most of your schedule" /></Show>
      <Show from={at('l4') - 2} to={at('l5') - 4}><RelPic k="SS" n="Start to start (SS)" a="Cable tray" b="Rough-in" lag="Lag: 5 days" t={at('l4')} note="One crew follows the other along the floor" /></Show>
      <Show from={at('l5') - 2} to={at('l6') - 4}><RelPic k="FF" n="Finish to finish (FF)" a="Testing" b="Test records" t={at('l5')} note="They end together" /></Show>
      <Show from={at('l6') - 2} to={g}><RelPic k="SF" n="Start to finish (SF)" a="New supply starts" b="Temporary power ends" t={at('l6')} note="Rare. Check your logic first." /></Show>
      <Show from={g} to={at('l8') - 4} still>
        <Camera keys={[{t: 0, x: 960, y: 480, z: 1}, {t: cue('predtab') - 20, x: 700, y: 660, z: 1.42}, {t: cue('pick') + 24, x: 960, y: 480, z: 1}]}>
          <P6Window>
            <Grid a={S.plain} rowMax={38} h={W.h - 132 - 300} groups={false} ids={['A4000', 'A4020', 'A6000', 'A6010']} hi={['A4020']} crit={0} links={linked} p={linked} unlinked stagger={0} range={[-2, 60]}
              b={{rows: S.plain.rows.map((r: any) => (r.id === 'A4000' ? {...r, rs: 0, es: 0, ef: 5} : r.id === 'A4020' ? {...r, rs: 5, es: 5, ef: 11} : r.id === 'A6000' ? {...r, es: 11, rs: 11, ef: 16} : r.id === 'A6010' ? {...r, es: 16, rs: 16, ef: 18} : r)).map((r: any) => ({...r, start: S.workdays[r.es], finish: S.workdays[Math.max(0, r.ef - 1)]}))}} />
            <Details tab={f < cue('predtab') + 4 ? 'General' : 'Predecessors'} act="A4020   Terminate Submains">
              <div style={{display: 'grid', gridTemplateColumns: '150px 420px 220px 110px', rowGap: 12, fontSize: 24}}>
                {['Activity ID', 'Activity Name', 'Relationship Type', 'Lag'].map((x) => <b key={x} style={{fontSize: 20}}>{x}</b>)}
                {f > cue('pick') && ['A4000', 'Install Main Switchboard', 'FS', '0d'].map((x) => <span key={x}>{x}</span>)}
              </div>
              <div style={{position: 'absolute', left: 26, bottom: 24}}><Btn on={f > cue('assign') && f < cue('assign') + 14}>Assign</Btn></div>
            </Details>
          </P6Window>
          <Dialog title="Assign Predecessors" x={700} y={330} w={620} h={350} from={cue('assign') + 6} to={cue('pick') + 20}>
            {[['A4000', 'Install Main Switchboard'], ['A4010', 'Pull Submain Cables'], ['A6000', 'Dead Testing']].map(([i, n], k) => <div key={i} style={{padding: '14px 22px', display: 'flex', gap: 26, fontSize: 24, background: k === 0 && f > cue('pick') - 2 ? '#FFE99A' : '#fff', borderBottom: '1px solid #DDE4E6'}}><span>{i}</span><span>{n}</span></div>)}
          </Dialog>
          <Cursor moves={[{t: at('l7', 'select') + 10, x: 300, y: 265, click: true}, {t: cue('predtab') + 4, x: 480, y: 672, click: true}, {t: cue('assign') + 4, x: 130, y: 895, click: true}, {t: cue('pick'), x: 960, y: 402, click: true}]} until={cue('pick') + 60} />
        </Camera>
      </Show>
      <Show from={at('l8') - 2} to={at('l9') - 4}>
        <svg width={1920} height={940} style={{position: 'absolute'}} fontFamily={UI}>
          {[['Award', 130, 300, 190], ['Drawings', 440, 300, 260], ['Fabricate', 820, 300, 280], ['Install', 1220, 300, 220], ['Finish', 1570, 300, 200]].map(([n, x, y, w]: any) => <g key={n}><rect x={x} y={y} width={w} height={110} fill={C.panel} stroke={C.dim} strokeWidth={4} /><text x={x + w / 2} y={y + 69} textAnchor="middle" fill={C.text} fontSize={40} fontWeight={600}>{n}</text></g>)}
          {[[320, 440], [700, 820], [1100, 1220], [1440, 1570]].map(([a, b]) => <path key={a} d={`M${a} 355 H${b - 6} m-20 -14 l20 14 l-20 14`} stroke={C.text} strokeWidth={6} fill="none" />)}
          <g opacity={p(at('l8', 'except') - 40)}><rect x={820} y={580} width={420} height={110} fill="none" stroke={C.text} strokeWidth={5} strokeDasharray="14 10" /><text x={1030} y={649} textAnchor="middle" fill={C.text} fontSize={40} fontWeight={600}>As-builts</text></g>
          <text x={820} y={760} fill={C.dim} fontSize={36} opacity={p(at('l8', 'except') - 40)}>No links: P6 can't see it slipping</text>
        </svg>
        <Big size={92} style={{position: 'absolute', left: 130, top: 100}}>One way in, one way out</Big>
      </Show>
      <Show from={at('l9') - 2} to={at('l10') - 4}>
        <Big size={92} style={{position: 'absolute', left: 130, top: 80}}>Avoid negative lag</Big>
        <svg width={1920} height={940} style={{position: 'absolute'}} fontFamily={UI} fill={C.text} fontSize={38}>
          <text x={130} y={290}>FS - 5d: what is happening in the overlap?</text><rect x={130} y={320} width={800} height={70} fill={C.ok} /><rect x={680} y={405} width={760} height={70} fill={C.ok} /><rect x={680} y={312} width={250} height={172} fill="none" stroke={C.text} strokeWidth={6} strokeDasharray="14 10" />
          <g opacity={p(at('l9', 'should be'))}><text x={130} y={620}>Better: split it into real activities</text><rect x={130} y={650} width={545} height={70} fill={C.ok} /><rect x={680} y={650} width={250} height={70} fill="#51676F" /><rect x={680} y={735} width={760} height={70} fill={C.ok} /><text x={150} y={698} fontSize={32} fill="#fff">Area 1</text><text x={700} y={698} fontSize={32} fill="#fff">Area 2</text><text x={700} y={783} fontSize={32} fill="#fff">Next trade starts when Area 1 is done</text></g>
        </svg>
      </Show>
      <Show from={at('l10') - 2} to={at('l11') - 4}>
        <div style={{position: 'absolute', left: 740, top: 130, width: 1090, transformOrigin: '26% 78%', transform: `scale(${1 + 0.3 * m(at('l10', 'switchboard'), 60)})`}}><Building tray={0} rough={0} submain={0} conduit={1} msb={p(at('l10', 'locked') + 14, 30)} room={p(at('l10', 'switchroom is'))} /></div>
        <div style={{position: 'absolute', left: 0, top: 0, width: 650, height: 960, background: C.bg}} />
        <Big size={88} style={{position: 'absolute', left: 110, top: 130, width: 580}}>Switchroom ready before the switchboard</Big>
        <div style={{position: 'absolute', left: 114, top: 560, fontFamily: UI, fontSize: 48, lineHeight: 1.6, color: C.text}}>{(['built', 'painted', 'locked'] as const).map((w) => <div key={w} style={{opacity: p(at('l10', w))}}>{w[0].toUpperCase() + w.slice(1)}</div>)}</div>
      </Show>
      <Quiz tq={at('l11') - 2} ta={at('l12')} think={at('l11') + 150} to={1e6} q="The walls can't close until rough-in is finished. Which link is that?" a="Finish to start" />
      <Strip notes={[{t: at('l1'), text: 'No logic: every bar starts on day one'}, {t: at('l2'), text: 'Four relationship types'}, {t: at('l7'), path: ['Activity Details', 'Predecessors', 'Assign']}, {t: at('l8'), text: 'No open ends'}, {t: at('l9'), text: 'Lag hides work'}, {t: at('l10'), text: "Link to the builder's work"}, {t: at('l11'), text: ' '}]} />
    </>
  );
};
