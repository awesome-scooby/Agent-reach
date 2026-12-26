import React from 'react';
import {C, clamp, lerp} from './lib';

/** Cross-section of the example office. Every value is 0..1. */
export const Building: React.FC<{conduit?: number; msb?: number; submain?: number; tray?: number; rough?: number; on?: number; ev?: number; walls?: number; room?: number; style?: React.CSSProperties}> =
({conduit = 1, msb = 1, submain = 1, tray = 1, rough = 1, on = 0, ev = 0, walls = 1, room = 0, style}) => {
  const L = '#7FA0A9', hot = '#FFE7A8', wire = on > 0 ? hot : '#C9D8DB';
  const dash = (p: number, len: number) => ({strokeDasharray: len, strokeDashoffset: len * (1 - p)});
  const floors = [{y: 470, n: 'Level 1'}, {y: 230, n: 'Level 2'}];
  const lamps = [470, 640, 810, 980];
  return (
    <svg viewBox="0 0 1200 760" style={{overflow: 'visible', ...style}}>
      <rect x={-900} y={650} width={3000} height={400} fill="#0A2027" />
      <line x1={-900} x2={2100} y1={650} y2={650} stroke={L} strokeWidth={4} />
      <g opacity={walls}>
        {floors.map((f, i) => {
          const k = clamp(on * 3 - (1 - i) * 0.8 - 0.4);
          return <rect key={f.n} x={200} y={f.y - 60} width={860} height={222} fill={k > 0 ? hot : '#15394400'} opacity={k * 0.2} />;
        })}
        <path d="M190 650 V150 H1070 V650" fill="none" stroke={C.text} strokeWidth={9} />
        <rect x={176} y={138} width={908} height={18} fill={C.text} />
        <rect x={190} y={394} width={880} height={18} fill={C.text} />
        <rect x={176} y={636} width={908} height={20} fill={C.text} />
        <line x1={400} x2={400} y1={412} y2={636} stroke={C.text} strokeWidth={7} />
      </g>
      {room > 0 && <rect x={196} y={414} width={202} height={222} fill={C.text} opacity={room * 0.16} />}
      {/* supply */}
      <g opacity={conduit > 0 ? 1 : 0.25}>
        <rect x={20} y={566} width={84} height={84} fill={C.bg} stroke={L} strokeWidth={5} />
        <path d="M66 580 L48 612 H62 L56 638 L80 602 H65 Z" fill={L} />
      </g>
      <path d="M62 650 V704 H290 V636" fill="none" stroke={wire} strokeWidth={9} {...dash(conduit, 390)} />
      {/* main switchboard */}
      <g opacity={msb}>
        <rect x={226} y={lerp(470, 502, msb)} width={138} height={134} fill={C.paper} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${226 + i * 46} ${lerp(470, 502, msb)})`}><rect width={46} height={134} fill="none" stroke={C.ink} strokeWidth={4} /><circle cx={23} cy={30} r={8} fill={on > 0.05 ? C.ok : C.ink2} /><rect x={13} y={58} width={20} height={34} fill={C.ink2} /></g>)}
      </g>
      {/* riser, trays */}
      <path d="M296 500 V430 M296 430 V176" fill="none" stroke={wire} strokeWidth={8} {...dash(submain, 330)} />
      {floors.map((f, i) => {
        const p = clamp(tray * 2 - i), r = clamp(rough * 2 - i), k = clamp(on * 3 - (1 - i) * 0.8 - 0.4), ty = i ? 176 : 432;
        return (
          <g key={f.n}>
            <line x1={296} x2={1040} y1={ty} y2={ty} stroke={k > 0 ? hot : L} strokeWidth={10} {...dash(p, 744)} />
            {lamps.map((x, j) => {
              const q = clamp(r * 4 - j);
              return <g key={x} opacity={q}>
                <line x1={x} x2={x} y1={ty} y2={ty + 40 * q} stroke={wire} strokeWidth={4} />
                <rect x={x - 46} y={ty + 40} width={92} height={12} fill={k > j / 5 ? '#FFF6D8' : C.dim} />
                {k > j / 5 && <path d={`M${x - 46} ${ty + 52} L${x - 96} ${ty + 210} H${x + 96} L${x + 46} ${ty + 52} Z`} fill={hot} opacity={0.3 * clamp((k - j / 5) * 5)} />}
              </g>;
            })}
          </g>
        );
      })}
      {ev > 0 && <g opacity={ev}>
        <rect x={364} y={502} width={34} height={134} fill={C.base} stroke={C.ink} strokeWidth={4} />
        <path d="M381 636 V704 H1200 V650" fill="none" stroke={C.base} strokeWidth={8} {...dash(ev, 1000)} />
        {[1140, 1230].map((x) => <g key={x}><rect x={x} y={570} width={44} height={80} rx={6} fill={C.base} /><path d={`M${x + 24} 584 l-12 24 h10 l-4 20 l16 -26 h-11 z`} fill={C.ink} /></g>)}
      </g>}
    </svg>
  );
};
