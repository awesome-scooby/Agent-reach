import React from 'react';
import {AbsoluteFill, Composition, Sequence} from 'remotion';
import {C, Film, SceneProvider, TL, useFonts} from './lib';
import * as A from './scenes/a';
import * as B from './scenes/b';
import * as E1 from './scenes/e1';
import * as E2 from './scenes/e2';
import * as E3 from './scenes/e3';
import * as E4 from './scenes/e4';
import * as E5 from './scenes/e5';
import cues from './data/cues.json';
import t1 from './data/timeline-ep1.json';
import c1 from './data/cues-ep1.json';
import t2 from './data/timeline-ep2.json';
import c2 from './data/cues-ep2.json';
import t3 from './data/timeline-ep3.json';
import c3 from './data/cues-ep3.json';
import t4 from './data/timeline-ep4.json';
import c4 from './data/cues-ep4.json';
import t5 from './data/timeline-ep5.json';
import c5 from './data/cues-ep5.json';

const FILMS: Record<string, Film & {map: Record<string, React.FC>}> = {
  Main: {tl: TL, cues, map: {hook: A.Hook, idea: A.Idea, setup: A.Setup, acts: A.Acts, logic: A.Logic, cpm: B.Cpm, res: B.Res, base: B.Base, update: B.Update, delay: B.Delay, wrap: B.Wrap}},
  ep1: {tl: t1, cues: c1, map: {'1hook': E1.Hook, '1drive': E1.Drive, '1ladder': E1.Ladder, '1float': E1.Float, '1false': E1.False, '1rank': E1.Rank, '1check': E1.Check, '1try': E1.Try}},
  ep2: {tl: t2, cues: c2, map: {'2hook': E2.Hook, '2res': E2.Res, '2load': E2.Load, '2type': E2.Type, '2exp': E2.Exp, '2curve': E2.Curve, '2short': E2.Short, '2try': E2.Try}},
  ep3: {tl: t3, cues: c3, map: {'3hook': E3.Hook, '3before': E3.Before, '3remain': E3.Remain, '3steps': E3.Steps, '3order': E3.Order, '3log': E3.Log, '3second': E3.Second, '3report': E3.Report, '3try': E3.Try}},
  ep4: {tl: t4, cues: c4, map: {'4hook': E4.Hook, '4need': E4.Need, '4method': E4.Method, '4win': E4.Win, '4conc': E4.Conc, '4but': E4.But, '4write': E4.Write, '4sink': E4.Sink, '4try': E4.Try}},
  ep5: {tl: t5, cues: c5, map: {'5hook': E5.Hook, '5job': E5.JobS, '5cx': E5.Cx, '5gear': E5.Gear, '5halls': E5.Halls, '5late': E5.Late, '5check': E5.Check, '5try': E5.Try}},
};
const Play: React.FC<{id: string}> = ({id}) => {
  useFonts();
  const {tl, cues, map} = FILMS[id];
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      {tl.scenes.map((s) => { const X = map[s.id]; return <Sequence key={s.id} name={s.title} from={s.from} durationInFrames={s.frames}><SceneProvider value={{tl, cues, sc: s}}><X /></SceneProvider></Sequence>; })}
    </AbsoluteFill>
  );
};
export const Root: React.FC = () => (
  <>{Object.entries(FILMS).map(([id, x]) => <Composition key={id} id={id} component={Play} defaultProps={{id}} width={1920} height={1080} fps={x.tl.fps} durationInFrames={x.tl.frames} />)}</>
);
