// BESS engineer in Melbourne: a tall learning video for a phone.
// Every picture is placed from s.safe, so words stay above the captions.
import { backdrop, echo, fact, hookFrame, payoff, punch, unit } from './format.js';

// Shorthand for a spot in the content area, as fractions of its size.
const at = (s, fx, fy) => ({ x: s.safe.left + s.safe.w * fx, y: s.safe.top + s.safe.h * fy });

export default {
  hook(s) {
    s.camera(punch(s, '#job', { zoom: 1.12 }));
    hookFrame(s, 'BESS engineer in *Melbourne*', { icon: 'battery-charging', kicker: 'Career explainer', color: 'green' });
    fact(s, '*6.3 GW* by 2035', { at: '#target', out: '#who' });
    fact(s, 'Who builds it?', { at: '#who', out: '#job' });
    fact(s, '*3* job types', { at: '#job' });
  },

  what(s) {
    backdrop(s, { glow: '#12a150' });
    s.short.progress();
    echo(s, 'battery-charging', { color: 'green', at: 0.1 });
    const u = unit(s);
    s.text('BESS', { ...at(s, 0.5, 0.04), size: u * 10, bold: true, color: 'green', at: 0.1 });
    s.text('Battery Energy Storage System', { ...at(s, 0.5, 0.13), size: u * 6, bold: true, color: '#ffffff', maxWidth: s.safe.w, at: '#bess' });
    s.icon('sun', { id: 'sun', ...at(s, 0.5, 0.32), size: u * 15, color: 'yellow', label: 'Cheap midday solar', labelSize: u * 5.5, labelColor: '#ffffff', at: '#solar' });
    s.icon('battery-charging', { id: 'bat', ...at(s, 0.5, 0.58), size: u * 18, color: 'green', label: 'Charges', labelSize: u * 5.5, labelColor: '#ffffff', at: '#charge' });
    s.arrow('sun', 'bat', { color: 'yellow', width: 6, at: '#solar' });
    s.icon('building-2', { id: 'city', ...at(s, 0.5, 0.86), size: u * 15, color: 'orange', label: 'Evening peak', labelSize: u * 5.5, labelColor: '#ffffff', at: '#discharge' });
    s.arrow('bat', 'city', { color: 'orange', width: 6, label: 'sends back', labelColor: '#ffffff', labelSide: 'right', at: '#discharge' });
  },

  numbers(s) {
    backdrop(s, { glow: '#4dabf7' });
    s.short.progress();
    echo(s, 'gauge', { color: 'blue', at: 0.1 });
    const u = unit(s);
    // The two numbers side by side, then the Victorian Big Battery as the example.
    const a = at(s, 0.27, 0.2);
    const b = at(s, 0.73, 0.2);
    const mw = s.box('MW', { ...a, w: s.safe.w * 0.42, size: u * 9, icon: 'gauge', color: 'blue', at: '#mw', out: '#vbb' });
    s.text('how *fast*', { x: a.x, y: mw.bottom + u * 3, valign: 'top', size: u * 6, color: '#ffffff', at: '#mw', out: '#vbb' });
    const mwh = s.box('MWh', { ...b, w: s.safe.w * 0.42, size: u * 9, icon: 'battery-full', color: 'green', at: '#mwh', out: '#vbb' });
    s.text('how *much*', { x: b.x, y: mwh.bottom + u * 3, valign: 'top', size: u * 6, color: '#ffffff', at: '#mwh', out: '#vbb' });

    s.text('Victorian Big Battery', { ...at(s, 0.5, 0.12), size: u * 7.5, bold: true, color: '#ffffff', at: '#vbb' });
    s.text('near Geelong, opened 2021', { ...at(s, 0.5, 0.2), size: u * 5.4, color: '#c9d1e0', at: '#vbb' });
    s.number(300, { ...at(s, 0.5, 0.36), suffix: ' MW', size: u * 14, color: 'blue', at: '#vbb300' });
    s.number(450, { ...at(s, 0.5, 0.54), suffix: ' MWh', size: u * 14, color: 'green', at: '#vbb450' });
    s.math(String.raw`\frac{450\ \mathrm{MWh}}{300\ \mathrm{MW}} = 1.5\ \mathrm{h}`, { ...at(s, 0.5, 0.78), size: u * 8, color: '#ffffff', at: '#hours' });
  },

  parts(s) {
    backdrop(s, { glow: '#7950f2' });
    s.short.progress();
    echo(s, 'container', { color: 'purple', at: 0.1 });
    const u = unit(s);
    const rows = [
      { id: 'p0', text: 'Cells', icon: 'battery', color: 'green', at: '#cells' },
      { id: 'p1', text: 'Racks + containers', icon: 'container', color: 'teal', at: '#racks' },
      { id: 'p2', text: 'BMS: watches cells', icon: 'activity', color: 'blue', at: '#bms' },
      { id: 'p3', text: 'Inverter: DC to AC', icon: 'zap', color: 'yellow', at: '#pcs' },
      { id: 'p4', text: 'EMS: when to charge', icon: 'cpu', color: 'purple', at: '#ems' },
      { id: 'p5', text: 'Transformer to grid', icon: 'utility-pole', color: 'orange', at: '#tx' },
    ];
    const ys = rows.map((_, i) => s.safe.top + s.safe.h * (0.07 + i * 0.172));
    const x = s.safe.left + s.safe.w * 0.37;
    rows.forEach((r, i) => {
      s.box(r.text, { id: r.id, x, y: ys[i], w: s.safe.w * 0.74, size: u * 5.4, icon: r.icon, color: r.color, at: r.at });
      if (i) s.arrow(rows[i - 1].id, r.id, { width: 4, at: r.at });
    });
    s.short.sticker('*LFP*', { x: s.safe.left + s.safe.w * 0.88, y: ys[0], size: u * 7, at: '#lfp' });
    s.text('lithium iron\nphosphate', { x: s.safe.left + s.safe.w * 0.88, y: ys[0] + u * 9, valign: 'top', size: u * 5, color: '#c9d1e0', at: 'phosphate' });
  },

  roles(s) {
    backdrop(s, { glow: '#f59f00' });
    s.short.progress();
    echo(s, 'hard-hat', { color: 'orange', at: 0.1 });
    const u = unit(s);
    s.text('One title, *3* kinds of work', { ...at(s, 0.5, 0.06), size: u * 6.5, bold: true, color: '#ffffff', maxWidth: s.safe.w, at: 0.2 });
    const roles = [
      { t: 'Design', icon: 'pencil-ruler', note: 'Sizes the system, draws the single line diagram', color: 'blue', at: '#design' },
      { t: 'Grid connection', icon: 'cable', note: 'Models the plant, proves it is safe for the grid', color: 'yellow', at: '#grid' },
      { t: 'Operations', icon: 'activity', note: 'Keeps a fleet healthy and earning', color: 'green', at: '#ops' },
    ];
    roles.forEach((r, i) => {
      const y = s.safe.top + s.safe.h * (0.2 + i * 0.3);
      const card = s.box(r.t, { x: s.cx, y, w: s.safe.w * 0.86, size: u * 7, icon: r.icon, color: r.color, at: r.at });
      s.text(r.note, { x: s.cx, y: card.bottom + u * 2.5, valign: 'top', size: u * 5.2, color: '#c9d1e0', maxWidth: s.safe.w * 0.9, at: r.at });
    });
  },

  melbourne(s) {
    backdrop(s, { glow: '#4dabf7', pattern: 'grid' });
    s.short.progress();
    echo(s, 'map-pin', { color: 'blue', at: 0.1 });
    const u = unit(s);
    s.short.kicker('Melbourne job ads', { ...at(s, 0.5, 0.05), icon: 'map-pin', at: 0.2 });
    s.text('Grid connection', { id: 'gc', ...at(s, 0.5, 0.15), size: u * 9, bold: true, color: '#ffffff', at: 0.4 });
    s.annotate('gc', { type: 'underline', color: 'yellow', at: 'grid' });
    s.list([
      { text: 'NEM connection with AEMO', icon: 'circle-check', at: '#nem' },
      { text: 'Generator performance standards (GPS)', icon: 'circle-check', at: '#gps' },
      { text: 'PSS/E, PSCAD or PowerFactory', icon: 'circle-check', at: '#tools' },
    ], { x: s.safe.left + s.safe.w * 0.02, y: s.safe.top + s.safe.h * 0.28, size: u * 6.6, width: s.safe.w * 0.96, gap: u * 5 });
    s.short.sticker('AEMO = market operator', { ...at(s, 0.5, 0.72), size: u * 5, at: 'operator', out: '#gps' });
    s.text('GPS = the rules your plant must meet', { ...at(s, 0.5, 0.88), size: u * 5.2, color: 'yellow', maxWidth: s.safe.w, at: '#gpsmean' });
  },

  safety(s) {
    backdrop(s, { glow: '#e03131' });
    s.short.progress();
    echo(s, 'flame', { color: 'red', at: 0.1 });
    const u = unit(s);
    // A row of cells: the first one heats, then it spreads to its neighbours.
    const xs = s.row(4, { width: s.safe.w * 0.8 });
    const y = s.safe.top + s.safe.h * 0.16;
    const cw = s.safe.w * 0.17;
    const ch = s.safe.h * 0.17;
    xs.forEach((x, i) => {
      const hot = i === 0 ? '#runaway' : s.time('#tr') + (i - 1) * 0.45;
      s.box('Cell', { id: `c${i}`, x, y, w: cw, h: ch, size: u * 5.2, color: 'gray', at: 0.2 + i * 0.15, out: hot, exit: 'none' });
      s.box('Hot', { x, y, w: cw, h: ch, size: u * 5.2, color: 'red', fill: '#e03131', textColor: '#ffffff', at: hot, enter: 'fade', overlap: true });
    });
    s.icon('flame', { x: xs[0], y: y - ch * 0.75, size: u * 10, color: 'orange', at: '#runaway' });
    s.text('*Thermal runaway*', { ...at(s, 0.5, 0.38), size: u * 8, bold: true, color: '#ffffff', mark: '#ff8787', at: '#tr' });
    s.box('Fire tests: UL 9540A', { ...at(s, 0.5, 0.56), w: s.safe.w * 0.8, size: u * 5.6, icon: 'flask-conical', color: 'orange', at: '#tests' });
    // Two containers with the gap between them.
    const cy = s.safe.top + s.safe.h * 0.8;
    s.box('Container', { id: 'k1', x: s.safe.left + s.safe.w * 0.2, y: cy, w: s.safe.w * 0.32, size: u * 5.2, icon: 'container', color: 'teal', at: '#spacing' });
    s.box('Container', { id: 'k2', x: s.safe.left + s.safe.w * 0.8, y: cy, w: s.safe.w * 0.32, size: u * 5.2, icon: 'container', color: 'teal', at: '#spacing' });
    s.arrow('k1', 'k2', { head: 'both', label: 'spacing', labelColor: '#ffffff', at: '#spacing' });
  },

  pipeline(s) {
    backdrop(s, { glow: '#12a150' });
    s.short.progress();
    echo(s, 'battery-charging', { color: 'green', at: 0.1 });
    const u = unit(s);
    const stats = [
      { n: 23, label: 'running', sub: '1.9+ GW', color: 'green', at: '#built', fx: 0.25 },
      { n: 12, label: 'being built', sub: '1.9+ GW more', color: 'yellow', at: '#building', fx: 0.75 },
    ];
    stats.forEach((st) => {
      const p = at(s, st.fx, 0.14);
      const n = s.number(st.n, { ...p, size: u * 18, color: st.color, at: st.at });
      const l = s.text(st.label, { x: p.x, y: n.bottom + u * 2, valign: 'top', size: u * 5.4, color: '#ffffff', at: st.at });
      s.text(st.sub, { x: p.x, y: l.bottom + u * 1.5, valign: 'top', size: u * 5.2, color: '#c9d1e0', at: st.at });
    });
    s.text('big batteries in Victoria', { ...at(s, 0.5, 0.4), size: u * 5, color: '#c9d1e0', at: '#built' });
    const mreh = s.box('Melbourne Renewable Energy Hub', { ...at(s, 0.5, 0.58), w: s.safe.w * 0.9, size: u * 5.2, icon: 'battery-charging', color: 'blue', at: '#mreh' });
    s.text('600 MW', { x: s.cx, y: mreh.bottom + u * 2, valign: 'top', size: u * 6, bold: true, color: 'blue', at: '#mreh' });
    const w = s.box('Wooreen battery', { ...at(s, 0.5, 0.82), w: s.safe.w * 0.9, size: u * 5.2, icon: 'battery-charging', color: 'orange', at: '#wooreen' });
    s.text('350 MW, due 2027', { id: 'due', x: s.cx, y: w.bottom + u * 2, valign: 'top', size: u * 6, bold: true, color: 'orange', at: '#wooreen' });
    s.annotate('due', { type: 'box', color: 'orange', at: '2027' });
  },

  perth(s) {
    backdrop(s, { glow: '#7950f2' });
    s.short.progress();
    echo(s, 'badge-check', { color: 'purple', at: 0.1 });
    const u = unit(s);
    s.icon('map-pin', { id: 'per', ...at(s, 0.18, 0.07), size: u * 10, color: 'orange', label: 'Perth', labelSize: u * 5.6, labelColor: '#ffffff', at: 0.1 });
    s.icon('map-pin', { id: 'mel', ...at(s, 0.82, 0.07), size: u * 10, color: 'blue', label: 'Melbourne', labelSize: u * 5.6, labelColor: '#ffffff', at: 0.5 });
    s.arrow('per', 'mel', { bend: -0.25, dashed: true, width: 5, at: 0.5 });
    s.icon('badge-check', { ...at(s, 0.5, 0.36), size: u * 18, color: 'green', label: 'Must be registered', labelSize: u * 6.5, labelColor: '#ffffff', at: '#reg' });
    s.text('electrical engineering is a *prescribed* area', { ...at(s, 0.5, 0.535), size: u * 5.2, color: '#c9d1e0', maxWidth: s.safe.w, at: '#pro' });
    s.box('Exception: direct supervision by a registered engineer', { ...at(s, 0.5, 0.71), w: s.safe.w * 0.92, size: u * 5.4, icon: 'user-check', color: 'yellow', at: '#super' });
    s.box('Apply: Business Licensing Authority', { ...at(s, 0.5, 0.92), w: s.safe.w * 0.92, size: u * 5.4, icon: 'file-check', color: 'blue', at: '#bla' });
  },

  pay(s) {
    backdrop(s, { glow: '#f59f00' });
    s.short.progress();
    echo(s, 'dollar-sign', { color: 'yellow', at: 0.1 });
    const u = unit(s);
    s.box('Electrical engineering degree', { ...at(s, 0.5, 0.1), w: s.safe.w * 0.92, size: u * 5.2, icon: 'graduation-cap', color: 'blue', at: '#degree' });
    s.box('2 to 5 years in power systems', { ...at(s, 0.5, 0.28), w: s.safe.w * 0.92, size: u * 5.2, icon: 'briefcase', color: 'purple', at: '#years' });
    s.text('$140k to $210k', { ...at(s, 0.5, 0.52), size: u * 12, bold: true, color: 'green', at: '#salary' });
    s.text('+ super', { ...at(s, 0.5, 0.65), size: u * 7, bold: true, color: '#ffffff', at: '#plus' });
    s.text('a few recent Melbourne ads, experienced roles', { ...at(s, 0.5, 0.76), size: u * 5, color: '#c9d1e0', maxWidth: s.safe.w, at: '#plus' });
  },

  sum(s) {
    payoff(s, 'BESS engineer', [
      { text: 'Design, connect or run big batteries', at: '#sum' },
      { text: 'Learn grid connection', at: '#learn' },
      { text: 'Get Victorian registration', at: '#register' },
    ], { icon: 'battery-charging', at: 0.1 });
  },
};
