// BESS grid connection in Victoria: part 2 of the BESS career series, for a phone.
// Every picture is placed from s.safe, so words stay above the captions.
import { backdrop, echo, fact, hookFrame, payoff, punch, unit } from './format.js';

// A spot in the content area, as fractions of its size.
const at = (s, fx, fy) => ({ x: s.safe.left + s.safe.w * fx, y: s.safe.top + s.safe.h * fy });
const SOFT = '#c9d1e0';

// Cards stacked down the frame, each with a note under it.
function cards(s, items, { top = 0.2, step = 0.27, size = 6.4, note = 5.2 } = {}) {
  const u = unit(s);
  items.forEach((it, i) => {
    const y = s.safe.top + s.safe.h * (top + i * step);
    const card = s.box(it.t, { id: it.id, x: s.cx, y, w: s.safe.w * 0.9, size: u * size, icon: it.icon, color: it.color, at: it.at });
    if (it.note) s.text(it.note, { x: s.cx, y: card.bottom + u * 2.2, valign: 'top', size: u * note, color: SOFT, maxWidth: s.safe.w * 0.94, at: it.noteAt ?? it.at });
  });
}

export default {
  hook(s) {
    s.camera(punch(s, '#learn', { zoom: 1.12 }));
    hookFrame(s, 'Getting a battery *on the grid*', { icon: 'plug-zap', kicker: 'BESS career, part 2', color: 'yellow' });
    fact(s, 'Built, but *waiting*', { at: '#wait', out: '#why' });
    fact(s, '*Grid connection*', { at: '#why', out: '#learn' });
    fact(s, 'in *Victoria*', { at: '#learn' });
  },

  who(s) {
    backdrop(s, { glow: '#4dabf7' });
    s.short.progress();
    echo(s, 'utility-pole', { color: 'blue', at: 0.1 });
    const u = unit(s);
    s.text('Three groups', { ...at(s, 0.5, 0.05), size: u * 7, bold: true, color: '#ffffff', at: 0.2 });
    cards(s, [
      { id: 'vg', t: 'VicGrid', icon: 'route', note: 'Runs the Victorian transmission connection process', color: 'green', at: '#vicgrid' },
      { id: 'an', t: 'AusNet', icon: 'utility-pole', note: 'Owns most lines, builds the physical connection', color: 'orange', at: '#ausnet' },
      { id: 'ae', t: 'AEMO', icon: 'gauge', note: 'Reviews the standards, registers the plant', color: 'blue', at: '#aemo' },
    ], { top: 0.19, step: 0.29 });
    s.short.sticker('since *Nov 2025*', { ...at(s, 0.78, 0.13), size: u * 4.6, at: 'November', overlap: true });
  },

  steps(s) {
    backdrop(s, { glow: '#7950f2' });
    s.short.progress();
    echo(s, 'route', { color: 'purple', at: 0.1 });
    const u = unit(s);
    const rows = [
      { t: '1  Enquiry', icon: 'messages-square', color: 'blue', at: '#s1' },
      { t: '2  Application', icon: 'file-text', color: 'teal', at: '#s2' },
      { t: '3  Contract', icon: 'handshake', color: 'green', at: '#s3' },
      { t: '4  Construction', icon: 'hard-hat', color: 'yellow', at: '#s4' },
      { t: '5  Registration', icon: 'badge-check', color: 'orange', at: '#s5' },
      { t: '6  Commissioning', icon: 'plug-zap', color: 'red', at: '#s6' },
    ];
    const ys = rows.map((_, i) => s.safe.top + s.safe.h * (0.07 + i * 0.172));
    const x = s.safe.left + s.safe.w * 0.37;
    rows.forEach((r, i) => {
      s.box(r.t, { id: `st${i}`, x, y: ys[i], w: s.safe.w * 0.74, size: u * 5.6, icon: r.icon, color: r.color, at: r.at });
      if (i) s.arrow(`st${i - 1}`, `st${i}`, { width: 4, at: r.at });
    });
    const side = s.safe.left + s.safe.w * 0.88;
    s.text('design\n+ models', { x: side, y: ys[1], size: u * 4.8, color: SOFT, at: 'design' });
    s.text('with\nAEMO', { x: side, y: ys[4], size: u * 4.8, color: SOFT, at: '#s5' });
    s.text('hold\npoints', { x: side, y: ys[5], size: u * 4.8, color: 'yellow', at: 'hold' });
  },

  gps(s) {
    backdrop(s, { glow: '#f59f00' });
    s.short.progress();
    echo(s, 'scroll-text', { color: 'yellow', at: 0.1 });
    const u = unit(s);
    s.text('GPS', { ...at(s, 0.5, 0.07), size: u * 16, bold: true, color: 'yellow', at: '#gps' });
    s.text('Generator Performance Standards', { ...at(s, 0.5, 0.19), size: u * 5.6, bold: true, color: '#ffffff', maxWidth: s.safe.w, at: '#gps' });
    s.icon('handshake', { ...at(s, 0.5, 0.38), size: u * 14, color: 'green', label: 'A promise about grid behaviour', labelSize: u * 5.4, labelColor: '#ffffff', at: '#promise' });
    s.box('National Electricity Rules S5.2.5', { ...at(s, 0.5, 0.64), w: s.safe.w * 0.92, size: u * 5.4, icon: 'scroll-text', color: 'blue', at: '#rules' });
    s.number(16, { ...at(s, 0.5, 0.84), suffix: ' clauses', size: u * 11, color: 'yellow', at: '#sixteen' });
  },

  clauses(s) {
    backdrop(s, { glow: '#12a150' });
    s.short.progress();
    echo(s, 'shield', { color: 'green', at: 0.1 });
    const u = unit(s);
    s.text('Three clauses to know', { ...at(s, 0.5, 0.05), size: u * 6.6, bold: true, color: '#ffffff', at: 0.2 });
    cards(s, [
      { t: 'Reactive power', icon: 'activity', note: 'S5.2.5.1: helps hold the voltage steady', color: 'blue', at: '#q' },
      { t: 'Ride through', icon: 'shield', note: 'S5.2.5.5: stays online through a fault', color: 'orange', at: '#frt' },
      { t: 'Active power control', icon: 'sliders-horizontal', note: 'S5.2.5.14: follows its output target', color: 'green', at: '#p' },
    ]);
  },

  levels(s) {
    backdrop(s, { glow: '#e03131' });
    s.short.progress();
    echo(s, 'chart-line', { color: 'red', at: 0.1 });
    const u = unit(s);
    // A ladder: the automatic standard at the top, the minimum at the bottom.
    const x = s.safe.left + s.safe.w * 0.56;
    const w = s.safe.w * 0.78;
    const auto = s.box('Automatic', { id: 'au', x, y: s.safe.top + s.safe.h * 0.08, w, size: u * 6.4, color: 'green', at: '#auto' });
    s.text('cannot be refused on that point', { x, y: auto.bottom + u * 2, valign: 'top', size: u * 5, color: SOFT, maxWidth: w, at: '#auto' });
    const neg = s.box('Negotiated', { id: 'ng', x, y: s.safe.top + s.safe.h * 0.46, w, size: u * 6.4, color: 'yellow', at: '#neg' });
    s.text('agreed in between', { x, y: neg.bottom + u * 2, valign: 'top', size: u * 5, color: SOFT, at: '#neg' });
    const min = s.box('Minimum', { id: 'mn', x, y: s.safe.top + s.safe.h * 0.8, w, size: u * 6.4, color: 'red', at: '#min' });
    s.text('lowest level allowed', { x, y: min.bottom + u * 2, valign: 'top', size: u * 5, color: SOFT, at: '#min' });
    const lx = s.safe.left + s.safe.w * 0.06;
    s.arrow([lx, s.safe.top + s.safe.h * 0.84], [lx, s.safe.top + s.safe.h * 0.06], { width: 6, color: '#ffffff', at: '#auto' });
    s.text('higher', { x: lx, y: s.safe.top + s.safe.h * 0.9, size: u * 4.6, color: '#ffffff', at: '#auto' });
    s.short.sticker('AEMO advises', { x: s.safe.left + s.safe.w * 0.7, y: s.safe.top + s.safe.h * 0.34, size: u * 5, at: '#advice', overlap: true });
  },

  models(s) {
    backdrop(s, { glow: '#4dabf7', pattern: 'grid' });
    s.short.progress();
    echo(s, 'audio-waveform', { color: 'blue', at: 0.1 });
    const u = unit(s);
    s.text('Computer models', { ...at(s, 0.5, 0.05), size: u * 7, bold: true, color: '#ffffff', at: 0.2 });
    cards(s, [
      { t: 'RMS model, PSS/E', icon: 'chart-line', note: 'slower system behaviour', color: 'blue', at: '#rms' },
      { t: 'EMT model, PSCAD', icon: 'audio-waveform', note: 'fast events in fine detail', color: 'purple', at: '#emt' },
      { t: 'Must match real kit', icon: 'badge-check', color: 'green', at: '#match' },
    ], { top: 0.22, step: 0.28 });
  },

  r1r2(s) {
    backdrop(s, { glow: '#7950f2' });
    s.short.progress();
    echo(s, 'calendar-clock', { color: 'purple', at: 0.1 });
    const u = unit(s);
    const rows = [
      { id: 'r1', t: 'R1 model data', icon: 'file-text', note: '3+ months before commissioning', color: 'blue', at: '#r1' },
      { id: 'rt', t: 'Tests on the real grid', icon: 'flask-conical', note: 'commissioning', color: 'yellow', at: '#test' },
      { id: 'r2', t: 'R2 validated models', icon: 'badge-check', note: 'within 3 months of final tests', color: 'green', at: '#r2' },
    ];
    rows.forEach((r, i) => {
      const y = s.safe.top + s.safe.h * (0.1 + i * 0.36);
      const card = s.box(r.t, { id: r.id, x: s.cx, y, w: s.safe.w * 0.9, size: u * 6, icon: r.icon, color: r.color, at: r.at });
      s.text(r.note, { x: s.cx, y: card.bottom + u * 2, valign: 'top', size: u * 5, color: SOFT, maxWidth: s.safe.w, at: r.at });
    });
    s.arrow([s.cx, s.safe.top + s.safe.h * 0.27], [s.cx, s.safe.top + s.safe.h * 0.37], { width: 5, at: '#test' });
    s.arrow([s.cx, s.safe.top + s.safe.h * 0.63], [s.cx, s.safe.top + s.safe.h * 0.73], { width: 5, at: '#r2' });
  },

  work(s) {
    backdrop(s, { glow: '#f59f00' });
    s.short.progress();
    echo(s, 'hard-hat', { color: 'orange', at: 0.1 });
    const u = unit(s);
    s.text('The work', { ...at(s, 0.5, 0.04), size: u * 7, bold: true, color: '#ffffff', at: 0.2 });
    const rows = [
      { t: 'Run studies, fix fails', icon: 'calculator', color: 'blue', at: '#study' },
      { t: 'Compliance report', icon: 'file-text', color: 'teal', at: '#report' },
      { t: 'VicGrid, AusNet, AEMO', icon: 'messages-square', color: 'purple', at: '#talk' },
      { t: 'Witness commissioning', icon: 'hard-hat', color: 'orange', at: '#site' },
    ];
    rows.forEach((r, i) => {
      s.box(r.t, { x: s.cx, y: s.safe.top + s.safe.h * (0.2 + i * 0.22), w: s.safe.w * 0.9, size: u * 6, icon: r.icon, color: r.color, at: r.at });
    });
    s.short.sticker('clause by clause', { ...at(s, 0.7, 0.53), size: u * 4.4, at: 'clause#1', overlap: true });
  },

  trend(s) {
    backdrop(s, { glow: '#12a150' });
    s.short.progress();
    echo(s, 'radio-tower', { color: 'green', at: 0.1 });
    const u = unit(s);
    s.text('Grid forming inverters', { ...at(s, 0.5, 0.05), size: u * 6.6, bold: true, color: 'green', at: 0.2 });
    s.icon('radio-tower', { ...at(s, 0.5, 0.27), size: u * 14, color: 'green', label: 'Sets voltage + frequency', labelSize: u * 5.6, labelColor: '#ffffff', at: '#gfm' });
    s.text('instead of following the grid', { ...at(s, 0.5, 0.46), size: u * 5, color: SOFT, at: 'following' });
    const t = s.box('Terang', { ...at(s, 0.27, 0.68), w: s.safe.w * 0.44, size: u * 6, icon: 'battery-charging', color: 'blue', at: 'Terang' });
    s.text('100 MW', { x: t.x, y: t.bottom + u * 2, valign: 'top', size: u * 5.6, bold: true, color: 'blue', at: 'Terang' });
    const k = s.box('Koorangie', { ...at(s, 0.73, 0.68), w: s.safe.w * 0.44, size: u * 6, icon: 'battery-charging', color: 'yellow', at: 'batteries' });
    s.text('125 MW', { x: k.x, y: k.bottom + u * 2, valign: 'top', size: u * 5.6, bold: true, color: 'yellow', at: 'batteries' });
  },

  sum(s) {
    payoff(s, 'Grid connection', [
      { text: 'Turns a built battery into a running one', at: '#sum' },
      { text: 'Six stages + GPS clauses', at: '#learn2' },
      { text: 'RMS and EMT models', at: 'model' },
    ], { icon: 'plug-zap', at: 0.1 });
  },
};
