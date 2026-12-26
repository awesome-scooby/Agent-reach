import React, {createContext, useContext, useState} from 'react';
import {AbsoluteFill, Easing, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import timeline from './data/timeline.json';
import raw from './data/schedule.json';

// Bar colours carry P6's meaning; nothing else in the film may use them decoratively.
export const C = {
  bg: '#0D2932', bg2: '#15394400', panel: '#153944', line: '#2D5560', text: '#F1F4EE', dim: '#A3BAC0',
  paper: '#F6F7F3', ink: '#14262D', ink2: '#4A5F67', rule: '#CDD6D9',
  crit: '#E23B2E', ok: '#2F9E62', act: '#2B6CD4', base: '#F2BE1A',
};
export const HEAD = "'Barlow Condensed'";
export const UI = "'Inter'";

export const S = raw as any;
export type Row = any;
export const TL = timeline;
export type Scene = (typeof timeline.scenes)[number];
export type Film = {tl: typeof timeline; cues: Record<string, string[]>};

let fontsReady: Promise<unknown> | null = null;
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useState(() => {
    fontsReady ??= Promise.all(
      [['Inter', 'inter', [400, 500, 600, 700]], ['Barlow Condensed', 'barlow', [500, 600, 700]]].flatMap(([fam, f, ws]) =>
        (ws as number[]).map(async (w) => {
          const face = new FontFace(fam as string, `url(${staticFile(`fonts/${f}-${w}.woff2`)})`, {weight: String(w)});
          await face.load();
          document.fonts.add(face);
        })));
    fontsReady.then(() => continueRender(h));
  });
};

const Ctx = createContext<Film & {sc: Scene}>({tl: timeline, cues: {}, sc: timeline.scenes[0]});
export const SceneProvider = Ctx.Provider;

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const out = Easing.bezier(0.16, 1, 0.3, 1);
const io = Easing.bezier(0.65, 0, 0.35, 1);

export const useT = () => {
  const f = useCurrentFrame();
  const {sc, tl, cues} = useContext(Ctx);
  const L = (id: string) => {
    const l = sc.lines.find((x) => x.id === id);
    if (!l) throw new Error(`no line ${id} in ${sc.id}`);
    return l;
  };
  /** Frame at which a line (or a phrase inside it) is spoken. */
  const at = (id: string, word?: string) => {
    const l = L(id);
    if (!word) return l.at;
    const i = l.text.toLowerCase().indexOf(word.toLowerCase());
    if (i < 0) throw new Error(`"${word}" not in ${id}`);
    return Math.round(l.at + (l.dur * i) / l.text.length) - 4;
  };
  const end = (id: string) => L(id).at + L(id).dur;
  const cue = (n: string) => at(cues[n][0], cues[n][1]);
  const p = (t: number, d = 20) => out(clamp((f - t) / d));
  const m = (t: number, d = 30) => io(clamp((f - t) / d));
  return {f, sc, tl, at, end, cue, p, m, last: sc.frames};
};

/** Mounted only between two frames, with a quick settle in and a faster fade out. */
export const Show: React.FC<{from?: number; to?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties; still?: boolean}> = ({from = 0, to = 1e9, y = 18, children, style, still}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const i = still ? 1 : out(clamp((f - from) / 16));
  const o = still ? 1 : clamp((to - f) / 8);
  return <AbsoluteFill style={{opacity: Math.min(i, o), transform: `translateY(${(1 - i) * y}px)`, ...style}}>{children}</AbsoluteFill>;
};

export type Key = {t: number; x: number; y: number; z: number; d?: number};
export const Camera: React.FC<{keys: Key[]; children: React.ReactNode}> = ({keys, children}) => {
  const f = useCurrentFrame();
  let {x, y, z} = keys[0];
  for (const k of keys.slice(1)) {
    const q = io(clamp((f - k.t) / (k.d ?? 34)));
    x = lerp(x, k.x, q); y = lerp(y, k.y, q); z = lerp(z, k.z, q);
  }
  // keep the frame filled: the stage is 1920x960
  const hx = 960 / z, hy = 480 / z;
  x = clamp(x, hx, 1920 - hx); y = clamp(y, hy, 960 - hy);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 960, overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: 1920, height: 960, transformOrigin: '0 0', transform: `scale(${z}) translate(${hx - x}px, ${hy - y}px)`}}>{children}</div>
    </div>
  );
};

export const Cursor: React.FC<{moves: {t: number; x: number; y: number; click?: boolean}[]; until?: number}> = ({moves, until = 1e9}) => {
  const f = useCurrentFrame();
  if (f < moves[0].t - 24 || f > until) return null;
  let {x, y} = moves[0];
  for (const k of moves.slice(1)) { const q = io(clamp((f - (k.t - 24)) / 22)); x = lerp(x, k.x, q); y = lerp(y, k.y, q); }
  const c = moves.filter((k) => k.click && f >= k.t && f < k.t + 16).pop();
  const r = c ? (f - c.t) / 16 : 0;
  const o = Math.min(clamp((f - moves[0].t + 24) / 8), clamp((until - f) / 8));
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, zIndex: 50}}>
      {c && <div style={{position: 'absolute', left: -34 * r, top: -34 * r, width: 68 * r, height: 68 * r, borderRadius: 99, border: `4px solid ${C.ink}`, opacity: 1 - r}} />}
      <svg width="34" height="44" viewBox="0 0 17 22" style={{transform: `scale(${c && r < 0.4 ? 0.86 : 1})`, transformOrigin: '0 0'}}>
        <path d="M1 1 L1 17 L5 13.4 L7.8 20 L10.8 18.7 L8 12.3 L13.4 12 Z" fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** Bottom strip: chapter on the left, the current menu path or takeaway on the right. */
export type Note = {t: number; path?: string[]; keys?: string; text?: string};
export const Strip: React.FC<{notes: Note[]}> = ({notes}) => {
  const {f, sc, tl} = useT();
  const n = tl.scenes.findIndex((s) => s.id === sc.id);
  const cur = notes.filter((k) => f >= k.t).pop();
  const nx = notes.find((k) => k.t > f);
  const o = cur ? Math.min(clamp((f - cur.t) / 10), nx ? clamp((nx.t - f) / 6) : 1) : 0;
  const g = sc.from + f;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: '#081E25', fontFamily: UI, color: C.text}}>
      <div style={{position: 'absolute', left: 48, top: 0, bottom: 10, display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 60, lineHeight: 1, color: C.dim, fontVariantNumeric: 'tabular-nums'}}>{n + 1}</div>
        <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 40, lineHeight: 1}}>{sc.title}</div>
      </div>
      {cur && (
        <div style={{position: 'absolute', right: 48, top: 0, bottom: 10, display: 'flex', alignItems: 'center', gap: 14, opacity: o, fontSize: 33, fontWeight: 500}}>
          {cur.path?.map((x, i) => (
            <React.Fragment key={x}>
              {i > 0 && <svg width="14" height="24"><path d="M2 3 L11 12 L2 21" fill="none" stroke={C.dim} strokeWidth="3" /></svg>}
              <span style={{background: C.panel, padding: '9px 18px', borderRadius: 6}}>{x}</span>
            </React.Fragment>
          ))}
          {cur.keys && <span style={{background: C.paper, color: C.ink, padding: '8px 18px', borderRadius: 7, fontWeight: 700, boxShadow: '0 5px 0 #9FB0B5'}}>{cur.keys}</span>}
          {cur.text && <span>{cur.text}</span>}
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, display: 'flex', gap: 3}}>
        {tl.scenes.map((s) => (
          <div key={s.id} style={{flex: s.frames, background: C.panel}}>
            <div style={{height: '100%', width: `${clamp((g - s.from) / s.frames) * 100}%`, background: C.dim}} />
          </div>
        ))}
      </div>
    </div>
  );
};

export const Big: React.FC<{children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({children, size = 92, style}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.04, color: C.text, ...style}}>{children}</div>
);

export const Quiz: React.FC<{q: React.ReactNode; a: React.ReactNode; tq: number; ta: number; to: number; think: number}> = ({q, a, tq, ta, to, think}) => {
  const {f, p} = useT();
  const left = clamp((ta - f) / (ta - think));
  return (
    <Show from={tq} to={to}>
      <AbsoluteFill style={{background: C.bg}} />
      <div style={{position: 'absolute', left: 140, right: 140, top: 210}}>
        <div style={{fontFamily: UI, fontSize: 38, fontWeight: 600, color: C.dim, marginBottom: 24}}>Quick check</div>
        <Big size={88}>{q}</Big>
        <div style={{height: 10, width: 700, background: C.panel, marginTop: 54, opacity: f >= ta ? 0 : 1}}>
          <div style={{height: '100%', width: `${left * 100}%`, background: C.text}} />
        </div>
        {f >= ta && <div style={{marginTop: -10, opacity: p(ta, 14), transform: `translateY(${(1 - p(ta, 14)) * 24}px)`, fontFamily: UI, fontSize: 52, fontWeight: 500, lineHeight: 1.35, color: C.text}}>{a}</div>}
      </div>
    </Show>
  );
};
