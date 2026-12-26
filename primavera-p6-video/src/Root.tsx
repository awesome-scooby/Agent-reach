import React from 'react';
import {AbsoluteFill, Composition, Sequence, Still} from 'remotion';
import {C, SceneProvider, TL, useFonts} from './lib';
import * as A from './scenes/a';
import * as B from './scenes/b';

const MAP: Record<string, React.FC> = {hook: A.Hook, idea: A.Idea, setup: A.Setup, acts: A.Acts, logic: A.Logic, cpm: B.Cpm, res: B.Res, base: B.Base, update: B.Update, delay: B.Delay, wrap: B.Wrap};

const Main: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      {TL.scenes.map((s) => { const X = MAP[s.id]; return <Sequence key={s.id} name={s.title} from={s.from} durationInFrames={s.frames}><SceneProvider value={s}><X /></SceneProvider></Sequence>; })}
    </AbsoluteFill>
  );
};
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} width={1920} height={1080} fps={TL.fps} durationInFrames={TL.frames} />
  </>
);
