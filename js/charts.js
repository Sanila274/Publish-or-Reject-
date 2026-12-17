/* Publish or Reject — tiny SVG chart renderer (no dependencies).
 * Chart specs live in the paper data files. Text fields may be plain strings
 * or {en, zh} objects; `L()` from i18n.js picks the right language.
 *
 * Supported types: bar, line, scatter, forest, table.
 * NOTE: some figures are *deliberately* misleading (truncated axes, dual axes,
 * cherry-picked windows). The renderer draws exactly what the spec asks for —
 * spotting the trick is the game.
 */
(function () {
  let W = 640, H = 360;
  const PAD = { t: 28, r: 24, b: 52, l: 62 };
  const NS = 'http://www.w3.org/2000/svg';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function niceNum(range, round) {
    const exp = Math.floor(Math.log10(range));
    const f = range / Math.pow(10, exp);
    let nf;
    if (round) nf = f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10;
    else nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
    return nf * Math.pow(10, exp);
  }

  function ticks(min, max, n) {
    if (min === max) { max = min + 1; }
    const range = niceNum(max - min, false);
    const step = niceNum(range / ((n || 5) - 1), true);
    const lo = Math.floor(min / step) * step;
    const hi = Math.ceil(max / step) * step;
    const out = [];
    for (let v = lo; v <= hi + step / 2; v += step) out.push(+v.toFixed(10));
    return { lo, hi, step, list: out };
  }

  function fmt(v) {
    if (v === null || v === undefined || isNaN(v)) return '';
    const a = Math.abs(v);
    if (a >= 10000) return v.toLocaleString('en-US', { maximumFractionDigits: 0 });
    if (a >= 100) return (+v.toFixed(1)).toString();
    if (a >= 1) return (+v.toFixed(2)).toString();
    if (a === 0) return '0';
    return (+v.toPrecision(3)).toString();
  }

  const SERIES = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)'];

  /* ---------- tooltip ---------- */
  let tip;
  function tooltip() {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'chart-tip';
      document.body.appendChild(tip);
    }
    return tip;
  }
  function bindTips(root) {
    root.querySelectorAll('[data-tip]').forEach(el => {
      el.addEventListener('mouseenter', e => {
        const t = tooltip();
        t.innerHTML = el.getAttribute('data-tip');
        t.style.display = 'block';
        move(e);
      });
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', () => { tooltip().style.display = 'none'; });
      el.addEventListener('click', e => { // touch devices
        const t = tooltip();
        t.innerHTML = el.getAttribute('data-tip');
        t.style.display = 'block';
        move(e);
      });
    });
    function move(e) {
      const t = tooltip();
      const x = Math.min(e.clientX + 14, window.innerWidth - t.offsetWidth - 8);
      const y = Math.max(8, e.clientY - t.offsetHeight - 12);
      t.style.left = x + 'px';
      t.style.top = y + 'px';
    }
  }

  /* ---------- shared pieces ---------- */
  function yAxis(sy, tk, x0, x1, label, side) {
    let s = '';
    tk.list.forEach(v => {
      const y = sy(v);
      if (side !== 'right') s += `<line class="grid" x1="${x0}" x2="${x1}" y1="${y}" y2="${y}"/>`;
      const tx = side === 'right' ? x1 + 6 : x0 - 8;
      s += `<text class="tick" x="${tx}" y="${y + 4}" text-anchor="${side === 'right' ? 'start' : 'end'}">${fmt(v)}</text>`;
    });
    if (label) {
      const lx = side === 'right' ? W - 6 : 14;
      s += `<text class="axis-label" transform="translate(${lx},${(PAD.t + H - PAD.b) / 2}) rotate(${side === 'right' ? 90 : -90})" text-anchor="middle">${esc(label)}</text>`;
    }
    return s;
  }

  function legend(items) {
    items = (items || []).filter(it => it.name && String(it.name).trim());
    if (items.length < 2) return '';
    return '<div class="legend">' + items.map(it =>
      `<span class="lg"><i style="background:${it.color};${it.dashed ? 'height:2px;border-top:2px dashed ' + it.color + ';background:none' : ''}"></i>${esc(it.name)}</span>`
    ).join('') + '</div>';
  }

  function svgOpen(cls) {
    return `<svg class="chart ${cls || ''}" viewBox="0 0 ${W} ${H}" role="img" xmlns="${NS}">`;
  }

  /* ---------- BAR ---------- */
  function bar(spec) {
    const labels = spec.labels.map(L);
    const series = spec.series;
    let all = [];
    series.forEach(s => s.values.forEach((v, i) => {
      all.push(v);
      if (s.err) all.push(v + s.err[i], v - s.err[i]);
    }));
    if (spec.stacked) labels.forEach((_, i) => all.push(series.reduce((a, s) => a + s.values[i], 0)));
    if (spec.overlay) all.push(...spec.overlay.values);
    const dataMin = Math.min(0, ...all), dataMax = Math.max(...all);
    const yMin = spec.yMin !== undefined ? spec.yMin : dataMin;
    const yMax = spec.yMax !== undefined ? spec.yMax : dataMax;
    const tk = ticks(yMin, yMax, 6);
    const lo = spec.yMin !== undefined ? spec.yMin : tk.lo;
    const hi = spec.yMax !== undefined ? spec.yMax : tk.hi;
    const x0 = PAD.l, x1 = W - PAD.r, y0 = H - PAD.b, y1 = PAD.t;
    const sy = v => y0 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (y0 - y1);
    const band = (x1 - x0) / labels.length;
    const bw = spec.stacked ? Math.min(band * 0.6, 120) : Math.min(band * 0.7 / series.length, 120);
    const gw = bw * series.length;
    const tkList = { list: tk.list.filter(v => v >= lo - 1e-9 && v <= hi + 1e-9) };
    let s = svgOpen('bar');
    s += yAxis(sy, tkList, x0, x1, L(spec.yLabel));
    const base = sy(Math.max(lo, 0));
    labels.forEach((lab, i) => {
      const cx = x0 + band * i + band / 2;
      let acc = 0;
      series.forEach((ser, j) => {
        const v = ser.values[i];
        const bx = spec.stacked ? cx - bw / 2 : cx - gw / 2 + j * bw + 1;
        const top = sy(spec.stacked ? acc + v : v);
        const bot = spec.stacked ? sy(acc) : base;
        if (spec.stacked) acc += v;
        const y = Math.min(top, bot), h = Math.max(1, Math.abs(bot - top) - (spec.stacked ? 1.5 : 0));
        const color = ser.color || SERIES[j];
        const nm = series.length > 1 ? esc(L(ser.name)) + '<br>' : '';
        const err = ser.err ? ` ± ${fmt(ser.err[i])}` : '';
        s += `<rect class="mark" x="${bx}" y="${y}" width="${Math.max(2, bw - 2)}" height="${h}" rx="3" style="fill:${color}" data-tip="${esc(nm + '<b>' + lab + '</b>: ' + fmt(v) + err)}"/>`;
        if (ser.err) {
          const ex = bx + (bw - 2) / 2;
          const ya = sy(v + ser.err[i]), yb = sy(v - ser.err[i]);
          s += `<line class="err" x1="${ex}" x2="${ex}" y1="${ya}" y2="${yb}"/><line class="err" x1="${ex - 5}" x2="${ex + 5}" y1="${ya}" y2="${ya}"/><line class="err" x1="${ex - 5}" x2="${ex + 5}" y1="${yb}" y2="${yb}"/>`;
        }
        if (spec.valueLabels) {
          s += `<text class="vlabel" x="${bx + (bw - 2) / 2}" y="${Math.min(top, base) - 6}" text-anchor="middle">${fmt(v)}${spec.unit || ''}</text>`;
        }
      });
      s += `<text class="tick xt" x="${cx}" y="${y0 + 18}" text-anchor="middle">${esc(lab)}</text>`;
    });
    if (spec.overlay) {
      let d = '';
      spec.overlay.values.forEach((v, i) => { d += (d ? 'L' : 'M') + (x0 + band * i + band / 2).toFixed(1) + ',' + sy(v).toFixed(1); });
      s += `<path class="ln dashed" d="${d}" style="stroke:var(--ink)"/>`;
      spec.overlay.values.forEach((v, i) => { s += `<circle class="dot" cx="${x0 + band * i + band / 2}" cy="${sy(v)}" r="3.5" style="fill:var(--ink)" data-tip="${esc(L(spec.overlay.name) + ': ' + fmt(v))}"/>`; });
    }
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
    if (spec.xLabel) s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${H - 8}" text-anchor="middle">${esc(L(spec.xLabel))}</text>`;
    s += '</svg>';
    const lg = series.map((ser, j) => ({ name: L(ser.name), color: ser.color || SERIES[j] }));
    if (spec.overlay) lg.push({ name: L(spec.overlay.name), color: 'var(--ink)', dashed: true });
    return s + legend(lg);
  }

  /* ---------- LINE ---------- */
  function line(spec) {
    const xs = spec.x;
    const numericX = typeof xs[0] === 'number';
    const left = spec.series.filter(s => s.axis !== 2);
    const right = spec.series.filter(s => s.axis === 2);
    function range(list) {
      let a = [];
      list.forEach(s => s.values.forEach((v, i) => {
        if (v === null) return;
        a.push(v);
        if (s.err) a.push(v + s.err[i], v - s.err[i]);
      }));
      return [Math.min(...a), Math.max(...a)];
    }
    const [lmn, lmx] = range(left);
    const tk = ticks(spec.yMin !== undefined ? spec.yMin : lmn, spec.yMax !== undefined ? spec.yMax : lmx, 6);
    const lo = spec.yMin !== undefined ? spec.yMin : tk.lo;
    const hi = spec.yMax !== undefined ? spec.yMax : tk.hi;
    const x0 = PAD.l, x1 = W - (right.length ? PAD.l : PAD.r), y0 = H - PAD.b, y1 = PAD.t;
    const xmin = numericX ? Math.min(...xs) : 0, xmax = numericX ? Math.max(...xs) : xs.length - 1;
    const sx = i => {
      const v = numericX ? xs[i] : i;
      return x0 + (v - xmin) / (xmax - xmin || 1) * (x1 - x0);
    };
    const syL = v => y0 - (v - lo) / (hi - lo) * (y0 - y1);
    let syR = null, tkR = null;
    if (right.length) {
      const [rmn, rmx] = range(right);
      const y2 = spec.y2 || {};
      tkR = ticks(y2.min !== undefined ? y2.min : rmn, y2.max !== undefined ? y2.max : rmx, 6);
      const rlo = y2.min !== undefined ? y2.min : tkR.lo, rhi = y2.max !== undefined ? y2.max : tkR.hi;
      syR = v => y0 - (v - rlo) / (rhi - rlo) * (y0 - y1);
      tkR = { list: tkR.list.filter(v => v >= rlo - 1e-9 && v <= rhi + 1e-9) };
    }
    let s = svgOpen('line');
    if (spec.highlight) {
      const ha = sx(spec.highlight.from), hb = sx(spec.highlight.to);
      s += `<rect class="hl" x="${ha}" y="${y1}" width="${hb - ha}" height="${y0 - y1}"/>`;
      if (spec.highlight.label) s += `<text class="hl-label" x="${(ha + hb) / 2}" y="${y1 + 14}" text-anchor="middle">${esc(L(spec.highlight.label))}</text>`;
    }
    s += yAxis(syL, { list: tk.list.filter(v => v >= lo - 1e-9 && v <= hi + 1e-9) }, x0, x1, L(spec.yLabel));
    if (right.length) s += yAxis(syR, tkR, x0, x1, L(spec.y2 && spec.y2.label), 'right');
    // x ticks
    const every = Math.ceil(xs.length / 10);
    xs.forEach((xv, i) => {
      if (i % every !== 0 && i !== xs.length - 1) return;
      s += `<text class="tick xt" x="${sx(i)}" y="${y0 + 18}" text-anchor="middle">${esc(L(xv))}</text>`;
    });
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
    if (spec.vline !== undefined) {
      const vx = sx(spec.vline.at);
      s += `<line class="ref" x1="${vx}" x2="${vx}" y1="${y1}" y2="${y0}"/>`;
      if (spec.vline.label) s += `<text class="hl-label" x="${vx + 4}" y="${y1 + 28}">${esc(L(spec.vline.label))}</text>`;
    }
    const leg = [];
    spec.series.forEach((ser, j) => {
      const sy = ser.axis === 2 ? syR : syL;
      const color = ser.color || SERIES[j];
      let d = '';
      ser.values.forEach((v, i) => {
        if (v === null) return;
        d += (d ? 'L' : 'M') + sx(i).toFixed(1) + ',' + sy(v).toFixed(1);
      });
      s += `<path class="ln${ser.dashed ? ' dashed' : ''}" d="${d}" style="stroke:${color}"/>`;
      ser.values.forEach((v, i) => {
        if (v === null) return;
        if (ser.err) {
          const ya = sy(v + ser.err[i]), yb = sy(v - ser.err[i]);
          s += `<line class="err" x1="${sx(i)}" x2="${sx(i)}" y1="${ya}" y2="${yb}" style="stroke:${color}"/>`;
        }
        const nm = esc(L(ser.name) || '');
        const err = ser.err ? ` ± ${fmt(ser.err[i])}` : '';
        if (!ser.noDots) s += `<circle class="dot" cx="${sx(i)}" cy="${sy(v)}" r="3.5" style="fill:${color}"/>`;
        s += `<circle class="hit" cx="${sx(i)}" cy="${sy(v)}" r="10" data-tip="${esc((nm ? nm + '<br>' : '') + '<b>' + L(xs[i]) + '</b>: ' + fmt(v) + err)}"/>`;
      });
      leg.push({ name: L(ser.name), color, dashed: ser.dashed });
    });
    if (spec.xLabel) s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${H - 8}" text-anchor="middle">${esc(L(spec.xLabel))}</text>`;
    s += '</svg>';
    return s + legend(leg);
  }

  /* ---------- SCATTER ---------- */
  function linfit(pts) {
    const n = pts.length;
    const mx = pts.reduce((a, p) => a + p[0], 0) / n;
    const my = pts.reduce((a, p) => a + p[1], 0) / n;
    let sxy = 0, sxx = 0, syy = 0;
    pts.forEach(p => { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) ** 2; syy += (p[1] - my) ** 2; });
    const b = sxy / sxx;
    return { b, a: my - b * mx, r: sxy / Math.sqrt(sxx * syy) };
  }

  function scatter(spec) {
    let all = [];
    spec.groups.forEach(g => all.push(...g.points));
    (spec.lines || []).forEach(l => all.push(...l.points));
    const xsA = all.map(p => p[0]), ysA = all.map(p => p[1]);
    const tx = ticks(spec.xMin !== undefined ? spec.xMin : Math.min(...xsA), spec.xMax !== undefined ? spec.xMax : Math.max(...xsA), 7);
    const ty = ticks(spec.yMin !== undefined ? spec.yMin : Math.min(...ysA), spec.yMax !== undefined ? spec.yMax : Math.max(...ysA), 6);
    const xlo = spec.xMin !== undefined ? spec.xMin : tx.lo, xhi = spec.xMax !== undefined ? spec.xMax : tx.hi;
    const ylo = spec.yMin !== undefined ? spec.yMin : ty.lo, yhi = spec.yMax !== undefined ? spec.yMax : ty.hi;
    const x0 = PAD.l, x1 = W - PAD.r, y0 = H - PAD.b, y1 = PAD.t;
    const XL = !!spec.xLog;
    const lx = v => XL ? Math.log10(v) : v;
    const sx = v => x0 + (lx(v) - lx(xlo)) / (lx(xhi) - lx(xlo)) * (x1 - x0);
    const sy = v => y0 - (v - ylo) / (yhi - ylo) * (y0 - y1);
    let s = svgOpen('scatter');
    s += yAxis(sy, { list: ty.list.filter(v => v >= ylo - 1e-9 && v <= yhi + 1e-9) }, x0, x1, L(spec.yLabel));
    const xtl = XL ? Array.from({ length: Math.round(Math.log10(xhi) - Math.log10(xlo)) + 1 }, (_, i) => Math.pow(10, Math.round(Math.log10(xlo)) + i)) : tx.list.filter(v => v >= xlo - 1e-9 && v <= xhi + 1e-9);
    xtl.forEach(v => {
      s += `<text class="tick xt" x="${sx(v)}" y="${y0 + 18}" text-anchor="middle">${fmt(v)}</text>`;
    });
    if (spec.hline !== undefined) s += `<line class="ref" x1="${x0}" x2="${x1}" y1="${sy(spec.hline)}" y2="${sy(spec.hline)}"/>`;
    if (spec.diag) s += `<line class="ref" x1="${sx(xlo)}" y1="${sy(ylo)}" x2="${sx(xhi)}" y2="${sy(yhi)}"/>`;
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
    s += `<clipPath id="clip"><rect x="${x0}" y="${y1}" width="${x1 - x0}" height="${y0 - y1}"/></clipPath>`;
    const leg = [];
    // fits
    const fitLine = (pts, color, dashed) => {
      const f = linfit(pts);
      const a = Math.min(...pts.map(p => p[0])), b = Math.max(...pts.map(p => p[0]));
      return `<line class="fit${dashed ? ' dashed' : ''}" clip-path="url(#clip)" x1="${sx(a)}" y1="${sy(f.a + f.b * a)}" x2="${sx(b)}" y2="${sy(f.a + f.b * b)}" style="stroke:${color}"/>`;
    };
    if (spec.fit === 'all' || spec.fit === 'both') {
      s += fitLine(all.filter((p, i) => i < spec.groups.reduce((a, g) => a + g.points.length, 0)), 'var(--ink-2)', true);
    }
    spec.groups.forEach((g, j) => {
      const color = g.color || SERIES[j];
      if (spec.fit === 'group' || spec.fit === 'both') s += fitLine(g.points, color, false);
    });
    (spec.lines || []).forEach((l, j) => {
      const color = l.color || 'var(--ink-2)';
      let d = '';
      l.points.forEach(p => { d += (d ? 'L' : 'M') + sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1); });
      s += `<path class="ln${l.dashed ? ' dashed' : ''}" clip-path="url(#clip)" d="${d}" style="stroke:${color}"/>`;
      if (l.name) leg.push({ name: L(l.name), color, dashed: l.dashed });
    });
    spec.groups.forEach((g, j) => {
      const color = g.color || SERIES[j];
      g.points.forEach(p => {
        const lab = p[2] ? '<b>' + esc(L(p[2])) + '</b><br>' : '';
        s += `<circle class="pt" cx="${sx(p[0])}" cy="${sy(p[1])}" r="5" style="fill:${color}" data-tip="${esc(lab + (g.name ? L(g.name) + '<br>' : '') + 'x = ' + fmt(p[0]) + ', y = ' + fmt(p[1]))}"/>`;
      });
      if (g.name) leg.unshift({ name: L(g.name), color });
    });
    if (spec.xLabel) s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${H - 8}" text-anchor="middle">${esc(L(spec.xLabel))}</text>`;
    s += '</svg>';
    return s + legend(leg);
  }

  /* ---------- FOREST PLOT ---------- */
  function forest(spec) {
    const rows = spec.rows;
    const rowH = 22;
    const h = PAD.t + rows.length * rowH + 44;
    const x0 = Math.round(W * 0.36), x1 = W - 100;
    const all = [];
    rows.forEach(r => all.push(r.lo, r.hi));
    const lo = spec.xMin !== undefined ? spec.xMin : Math.min(...all), hi = spec.xMax !== undefined ? spec.xMax : Math.max(...all);
    const log = spec.log;
    const tr = v => log ? Math.log(v) : v;
    const sx = v => x0 + (tr(Math.max(lo, Math.min(hi, v))) - tr(lo)) / (tr(hi) - tr(lo)) * (x1 - x0);
    let s = `<svg class="chart forest" viewBox="0 0 ${W} ${h}" role="img" xmlns="${NS}">`;
    const ref = spec.ref !== undefined ? spec.ref : (log ? 1 : 0);
    s += `<line class="ref" x1="${sx(ref)}" x2="${sx(ref)}" y1="${PAD.t - 10}" y2="${PAD.t + rows.length * rowH}"/>`;
    s += `<text class="tick" x="${x1 + 10}" y="${PAD.t - 12}">${esc(L(spec.estLabel || 'Est. [95% CI]'))}</text>`;
    rows.forEach((r, i) => {
      const y = PAD.t + i * rowH + rowH / 2;
      const sig = (r.lo > ref || r.hi < ref);
      const cls = r.overall ? 'overall' : '';
      s += `<text class="tick ${cls}" x="${x0 - 12}" y="${y + 4}" text-anchor="end">${esc(L(r.label))}</text>`;
      s += `<line class="ci" x1="${sx(r.lo)}" x2="${sx(r.hi)}" y1="${y}" y2="${y}" style="stroke:${sig ? 'var(--s2)' : 'var(--ink-2)'}"/>`;
      if (r.overall) {
        const c = sx(r.est), a = sx(r.lo), b = sx(r.hi);
        s += `<path d="M${a},${y} L${c},${y - 7} L${b},${y} L${c},${y + 7} Z" style="fill:var(--s1)" data-tip="${esc('<b>' + L(r.label) + '</b><br>' + fmt(r.est) + ' [' + fmt(r.lo) + ', ' + fmt(r.hi) + ']')}"/>`;
      } else {
        s += `<rect class="mark" x="${sx(r.est) - 5}" y="${y - 5}" width="10" height="10" style="fill:${sig ? 'var(--s2)' : 'var(--s1)'}" data-tip="${esc('<b>' + L(r.label) + '</b><br>' + fmt(r.est) + ' [' + fmt(r.lo) + ', ' + fmt(r.hi) + ']')}"/>`;
      }
      s += `<text class="tick ${cls}" x="${x1 + 10}" y="${y + 4}">${fmt(r.est)} [${fmt(r.lo)}, ${fmt(r.hi)}]</text>`;
    });
    const axisY = PAD.t + rows.length * rowH + 6;
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${axisY}" y2="${axisY}"/>`;
    (spec.ticks || ticks(lo, hi, 5).list.filter(v => v >= lo && v <= hi)).forEach(v => {
      s += `<text class="tick xt" x="${sx(v)}" y="${axisY + 16}" text-anchor="middle">${fmt(v)}</text>`;
    });
    if (spec.xLabel) s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${axisY + 34}" text-anchor="middle">${esc(L(spec.xLabel))}</text>`;
    s += '</svg>';
    return s;
  }

  /* ---------- TABLE ---------- */
  function table(spec) {
    let s = '<div class="tbl-wrap"><table class="data"><thead><tr>';
    spec.head.forEach(h => { s += `<th>${esc(L(h))}</th>`; });
    s += '</tr></thead><tbody>';
    spec.rows.forEach(r => {
      s += '<tr' + (r.bold ? ' class="bold"' : '') + '>';
      (r.cells || r).forEach(c => { s += `<td>${esc(L(c))}</td>`; });
      s += '</tr>';
    });
    s += '</tbody></table></div>';
    return s;
  }

  /* ================= extra chart types (hard papers) ================= */
  function rng(seed) {
    let a = (seed || 1) >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function gauss(r) { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const pow10 = k => '10' + String(k).split('').map(c => SUP[c] || c).join('');
  function mix(c1, c2, t) {
    const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
    const ch = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
    return '#' + ((1 << 24) + (ch(16) << 16) + (ch(8) << 8) + ch(0)).toString(16).slice(1);
  }
  function ramp(stops, t) {
    t = Math.max(0, Math.min(1, t));
    const i = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
    return mix(stops[i], stops[i + 1], t * (stops.length - 1) - i);
  }
  const PSEUDO = ['#26357f', '#2c78c8', '#2fae9c', '#e3c02a', '#e0532b'];
  const SEQ = ['#eef3fb', '#9cc0ea', '#3f82d4', '#1b4a9c', '#0d2550'];
  const DIV = ['#1b5fbf', '#8fb5e6', '#ececec', '#f0a07a', '#c8361e'];
  const lum = hex => { const v = parseInt(hex.slice(1), 16); return (0.299 * (v >> 16) + 0.587 * (v >> 8 & 255) + 0.114 * (v & 255)) / 255; };

  /* ---------- FLOW CYTOMETRY dot plot ---------- */
  function flowPoints(spec) {
    if (spec._pts) return spec._pts;
    const r = rng(spec.seed || 7);
    const lin = !!spec.linear;
    const [lo, hi] = spec.range || (lin ? [0, 250] : [0, 5]);
    const pts = [];
    spec.populations.forEach(p => {
      const rho = p.rho || 0;
      for (let i = 0; i < p.n; i++) {
        const z1 = gauss(r), z2 = gauss(r);
        let x = p.x + p.sx * z1, y = p.y + p.sy * (rho * z1 + Math.sqrt(1 - rho * rho) * z2);
        if (x < lo) x = lo + Math.abs(gauss(r)) * (hi - lo) * 0.01;
        if (y < lo) y = lo + Math.abs(gauss(r)) * (hi - lo) * 0.01;
        if (x > hi) x = hi - r() * (hi - lo) * 0.01;
        if (y > hi) y = hi - r() * (hi - lo) * 0.01;
        pts.push([x, y]);
      }
    });
    spec._pts = pts;
    return pts;
  }
  function flowGatePct(spec) {
    const pts = flowPoints(spec), n = pts.length, out = [];
    const pct = c => (100 * c / n).toFixed(1) + '%';
    if (spec.quadrant) {
      const q = spec.quadrant; let ul = 0, ur = 0, ll = 0, lr = 0;
      pts.forEach(([x, y]) => { if (y >= q.y) { x >= q.x ? ur++ : ul++; } else { x >= q.x ? lr++ : ll++; } });
      const names = q.names || ['Q1', 'Q2', 'Q3', 'Q4'];
      out.push([L(names[0]), pct(ul)], [L(names[1]), pct(ur)], [L(names[2]), pct(lr)], [L(names[3]), pct(ll)]);
    }
    (spec.gates || []).forEach(g => {
      let c = 0; pts.forEach(([x, y]) => { if (x >= g.x0 && x <= g.x1 && y >= g.y0 && y <= g.y1) c++; });
      out.push([L(g.label), pct(c)]);
    });
    return out;
  }
  function flow(spec) {
    const pts = flowPoints(spec);
    const lin = !!spec.linear;
    const [lo, hi] = spec.range || (lin ? [0, 250] : [0, 5]);
    const side = Math.min(W - PAD.l - PAD.r, H - PAD.t - PAD.b);
    const x0 = PAD.l + Math.max(0, (W - PAD.l - PAD.r - side) / 2), x1 = x0 + side, y0 = PAD.t + side, y1 = PAD.t;
    const sx = v => x0 + (v - lo) / (hi - lo) * side;
    const sy = v => y0 - (v - lo) / (hi - lo) * side;
    // density for pseudocolor
    const G = 48, grid = new Float32Array(G * G);
    const cell = v => Math.min(G - 1, Math.max(0, Math.floor((v - lo) / (hi - lo) * G)));
    pts.forEach(([x, y]) => { grid[cell(x) * G + cell(y)]++; });
    let mx = 1; grid.forEach(v => { if (v > mx) mx = v; });
    let s = svgOpen('flow');
    s += `<rect x="${x0}" y="${y1}" width="${side}" height="${side}" class="plotbg"/>`;
    let dots = '';
    pts.forEach(([x, y]) => {
      const d = grid[cell(x) * G + cell(y)];
      dots += `<rect x="${sx(x).toFixed(1)}" y="${sy(y).toFixed(1)}" width="1.7" height="1.7" fill="${ramp(PSEUDO, Math.log(1 + d) / Math.log(1 + mx))}"/>`;
    });
    s += dots;
    // axes ticks
    const tl = lin ? ticks(lo, hi, 6).list.filter(v => v >= lo && v <= hi) : Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    tl.forEach(v => {
      const lab = lin ? fmt(v) : pow10(v);
      s += `<text class="tick" x="${sx(v)}" y="${y0 + 16}" text-anchor="middle">${lab}</text>`;
      s += `<text class="tick" x="${x0 - 6}" y="${sy(v) + 4}" text-anchor="end">${lab}</text>`;
    });
    s += `<rect x="${x0}" y="${y1}" width="${side}" height="${side}" fill="none" class="frame"/>`;
    s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${H - 14}" text-anchor="middle">${esc(L(spec.xLabel))}</text>`;
    s += `<text class="axis-label" transform="translate(${x0 - 44},${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle">${esc(L(spec.yLabel))}</text>`;
    const pc = flowGatePct(spec);
    let k = 0;
    if (spec.quadrant) {
      const q = spec.quadrant;
      s += `<line class="gate" x1="${sx(q.x)}" x2="${sx(q.x)}" y1="${y1}" y2="${y0}"/><line class="gate" x1="${x0}" x2="${x1}" y1="${sy(q.y)}" y2="${sy(q.y)}"/>`;
      const pos = [[x0 + 6, y1 + 16, 'start'], [x1 - 6, y1 + 16, 'end'], [x1 - 6, y0 - 8, 'end'], [x0 + 6, y0 - 8, 'start']];
      pos.forEach((p, i) => { s += `<text class="gate-label" x="${p[0]}" y="${p[1]}" text-anchor="${p[2]}">${esc(pc[i][0])} ${pc[i][1]}</text>`; });
      k = 4;
    }
    (spec.gates || []).forEach((g, i) => {
      const a = sx(g.x0), b = sx(g.x1), c = sy(g.y1), d = sy(g.y0);
      s += `<rect class="gate" x="${a}" y="${c}" width="${b - a}" height="${d - c}" fill="none"/>`;
      s += `<text class="gate-label" x="${a + 4}" y="${c - 5}">${esc(pc[k + i][0])} ${pc[k + i][1]}</text>`;
    });
    // side note: total events
    s += `<text class="tick" x="${x1 + 8}" y="${y1 + 10}">${esc(L(spec.eventsLabel || 'events'))}</text><text class="vlabel" x="${x1 + 8}" y="${y1 + 26}">${pts.length.toLocaleString('en-US')}</text>`;
    s += '</svg>';
    return s;
  }

  /* ---------- HEATMAP ---------- */
  function heatmap(spec) {
    const rows = spec.rows.map(L), cols = spec.cols.map(L), V = spec.values;
    let mn = Infinity, mxv = -Infinity;
    V.forEach(r => r.forEach(v => { if (v !== null) { mn = Math.min(mn, v); mxv = Math.max(mxv, v); } }));
    if (spec.min !== undefined) mn = spec.min;
    if (spec.max !== undefined) mxv = spec.max;
    const labW = Math.min(190, 12 + Math.max(...rows.map(r => r.length)) * 6.4);
    const maxCol = Math.max(...cols.map(c => c.length));
    const rot = cols.length > 6 && maxCol > 4;
    const topH = (rot ? Math.min(110, 14 + maxCol * 5.6) : 22) + (spec.colGroups ? 18 : 0);
    const cw = Math.max(14, (W - labW - 20) / cols.length);
    const ch = Math.max(14, Math.min(34, cw * 0.8));
    const h = topH + rows.length * ch + 54;
    const x0 = labW, y0 = topH;
    const col = v => spec.diverging
      ? ramp(DIV, (v - mn) / (mxv - mn))
      : ramp(SEQ, (v - mn) / (mxv - mn));
    let s = `<svg class="chart heat" viewBox="0 0 ${W} ${h}" role="img" xmlns="${NS}">`;
    if (spec.colGroups) {
      spec.colGroups.forEach((g, j) => { s += `<rect x="${x0 + j * cw}" y="${topH - 14}" width="${cw - 1}" height="10" style="fill:${SERIES[g]}"/>`; });
    }
    cols.forEach((c, j) => {
      const cx = x0 + j * cw + cw / 2;
      const yb = topH - (spec.colGroups ? 20 : 6);
      s += rot ? `<text class="tick" transform="translate(${cx + 3},${yb}) rotate(-55)" text-anchor="start">${esc(c)}</text>`
        : `<text class="tick" x="${cx}" y="${yb}" text-anchor="middle">${esc(c)}</text>`;
    });
    rows.forEach((r, i) => {
      const y = y0 + i * ch;
      s += `<text class="tick" x="${x0 - 6}" y="${y + ch / 2 + 4}" text-anchor="end">${esc(r)}</text>`;
      V[i].forEach((v, j) => {
        const fill = v === null ? 'transparent' : col(v);
        const tip = `${esc(r)} · ${esc(cols[j])}: ${v === null ? '—' : fmt(v)}`;
        s += `<rect class="cell" x="${x0 + j * cw}" y="${y}" width="${cw - 1}" height="${ch - 1}" rx="2" style="fill:${fill}" data-tip="${esc(tip)}"/>`;
        if (spec.showValues && v !== null) s += `<text class="cellv" x="${x0 + j * cw + cw / 2}" y="${y + ch / 2 + 4}" text-anchor="middle" style="fill:${lum(fill) > 0.55 ? '#1c1b19' : '#ffffff'}">${fmt(+v.toFixed(spec.digits === undefined ? 2 : spec.digits))}</text>`;
      });
    });
    // gradient legend
    const ly = y0 + rows.length * ch + 18, lw = Math.min(260, W - x0 - 20);
    const gid = 'g' + Math.random().toString(36).slice(2, 8);
    const stops = spec.diverging ? DIV : SEQ;
    s += `<defs><linearGradient id="${gid}">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
    s += `<rect x="${x0}" y="${ly}" width="${lw}" height="9" rx="3" fill="url(#${gid})"/>`;
    s += `<text class="tick" x="${x0}" y="${ly + 24}">${fmt(mn)}</text><text class="tick" x="${x0 + lw}" y="${ly + 24}" text-anchor="end">${fmt(mxv)}</text>`;
    if (spec.scaleLabel) s += `<text class="tick" x="${x0 + lw + 10}" y="${ly + 9}">${esc(L(spec.scaleLabel))}</text>`;
    s += '</svg>';
    let leg = '';
    if (spec.groupNames) leg = legend(spec.groupNames.map((n, i) => ({ name: L(n), color: SERIES[i] })));
    return s + leg;
  }

  /* ---------- BOX / STRIP plot ---------- */
  function groupPoints(g, k) {
    if (g._pts) return g._pts;
    if (g.points) return (g._pts = g.points.slice());
    const r = rng(g.gen.seed || (k + 3) * 17);
    const out = [];
    for (let i = 0; i < g.gen.n; i++) {
      let v = g.gen.mean + g.gen.sd * gauss(r);
      if (g.gen.skew) v = g.gen.mean * Math.exp(g.gen.skew * gauss(r)) ;
      if (g.gen.min !== undefined) v = Math.max(g.gen.min, v);
      if (g.gen.round !== undefined) v = +v.toFixed(g.gen.round);
      out.push(v);
    }
    (g.gen.extra || []).forEach(v => out.push(v));
    return (g._pts = out);
  }
  function quant(a, q) { const b = a.slice().sort((x, y) => x - y); const p = (b.length - 1) * q, i = Math.floor(p); return b[i] + (b[Math.min(i + 1, b.length - 1)] - b[i]) * (p - i); }
  function boxStats(a) {
    const q1 = quant(a, 0.25), md = quant(a, 0.5), q3 = quant(a, 0.75), iqr = q3 - q1;
    const lo = Math.min(...a.filter(v => v >= q1 - 1.5 * iqr)), hi = Math.max(...a.filter(v => v <= q3 + 1.5 * iqr));
    const mean = a.reduce((x, y) => x + y, 0) / a.length;
    const sd = Math.sqrt(a.reduce((x, y) => x + (y - mean) ** 2, 0) / (a.length - 1));
    return { q1, md, q3, lo, hi, mean, sd, n: a.length };
  }
  function box(spec) {
    const gs = spec.groups;
    const all = [];
    gs.forEach((g, k) => all.push(...groupPoints(g, k)));
    const tk = ticks(spec.yMin !== undefined ? spec.yMin : Math.min(...all), spec.yMax !== undefined ? spec.yMax : Math.max(...all), 6);
    const lo = spec.yMin !== undefined ? spec.yMin : tk.lo, hi = spec.yMax !== undefined ? spec.yMax : tk.hi;
    const x0 = PAD.l, x1 = W - PAD.r, y0 = H - PAD.b, y1 = PAD.t;
    const sy = v => y0 - (v - lo) / (hi - lo) * (y0 - y1);
    const band = (x1 - x0) / gs.length;
    let s = svgOpen('box');
    s += yAxis(sy, { list: tk.list.filter(v => v >= lo - 1e-9 && v <= hi + 1e-9) }, x0, x1, L(spec.yLabel));
    if (spec.refLine !== undefined) s += `<line class="ref" x1="${x0}" x2="${x1}" y1="${sy(spec.refLine)}" y2="${sy(spec.refLine)}"/>`;
    gs.forEach((g, k) => {
      const pts = groupPoints(g, k), st = boxStats(pts);
      const cx = x0 + band * k + band / 2, bw = Math.min(70, band * 0.42);
      const color = g.color || SERIES[g.c !== undefined ? g.c : k];
      const r = rng(31 + k);
      const tip = `<b>${esc(L(g.name))}</b><br>n = ${st.n}<br>median ${fmt(st.md)} · IQR ${fmt(st.q1)}–${fmt(st.q3)}<br>mean ${fmt(st.mean)} ± SD ${fmt(st.sd)}`;
      if (spec.style !== 'strip') {
        s += `<line class="whisk" x1="${cx}" x2="${cx}" y1="${sy(st.hi)}" y2="${sy(st.q3)}"/><line class="whisk" x1="${cx}" x2="${cx}" y1="${sy(st.q1)}" y2="${sy(st.lo)}"/>`;
        s += `<line class="whisk" x1="${cx - bw / 4}" x2="${cx + bw / 4}" y1="${sy(st.hi)}" y2="${sy(st.hi)}"/><line class="whisk" x1="${cx - bw / 4}" x2="${cx + bw / 4}" y1="${sy(st.lo)}" y2="${sy(st.lo)}"/>`;
        s += `<rect class="mark" x="${cx - bw / 2}" y="${sy(st.q3)}" width="${bw}" height="${Math.max(1, sy(st.q1) - sy(st.q3))}" rx="4" style="fill:${color};fill-opacity:.22;stroke:${color};stroke-width:1.6" data-tip="${esc(tip)}"/>`;
        s += `<line x1="${cx - bw / 2}" x2="${cx + bw / 2}" y1="${sy(st.md)}" y2="${sy(st.md)}" style="stroke:${color};stroke-width:2.6"/>`;
      }
      if (spec.showPoints !== false) {
        pts.forEach(v => {
          const jx = cx + (r() - 0.5) * bw * (spec.style === 'strip' ? 0.9 : 0.75);
          s += `<circle class="bpt" cx="${jx.toFixed(1)}" cy="${sy(Math.max(lo, Math.min(hi, v))).toFixed(1)}" r="${pts.length > 120 ? 2 : 3}" style="fill:${color}" data-tip="${esc(L(g.name) + ': ' + fmt(v))}"/>`;
        });
      }
      if (spec.style === 'strip') {
        const err = spec.errBar === 'sem' ? st.sd / Math.sqrt(st.n) : st.sd;
        s += `<line class="meanbar" x1="${cx - bw / 2}" x2="${cx + bw / 2}" y1="${sy(st.mean)}" y2="${sy(st.mean)}"/>`;
        s += `<line class="err" x1="${cx}" x2="${cx}" y1="${sy(st.mean + err)}" y2="${sy(st.mean - err)}"/>`;
        s += `<rect class="hit" x="${cx - bw / 2}" y="${y1}" width="${bw}" height="${y0 - y1}" data-tip="${esc(tip)}"/>`;
      }
      s += `<text class="tick xt" x="${cx}" y="${y0 + 18}" text-anchor="middle">${esc(L(g.name))}</text>`;
    });
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
    if (spec.xLabel) s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${H - 8}" text-anchor="middle">${esc(L(spec.xLabel))}</text>`;
    s += '</svg>';
    return s;
  }

  /* ---------- KAPLAN–MEIER ---------- */
  function km(spec) {
    const ar = spec.atRisk;
    const extra = ar ? 26 + ar.counts.length * 18 : 0;
    const h = H + extra;
    const x0 = PAD.l + (ar ? 40 : 0), x1 = W - PAD.r, y0 = H - PAD.b, y1 = PAD.t;
    const tmax = spec.tMax || Math.max(...spec.series.map(s => Math.max(...s.t)));
    const lo = spec.yMin || 0, hi = 1;
    const sx = v => x0 + v / tmax * (x1 - x0);
    const sy = v => y0 - (v - lo) / (hi - lo) * (y0 - y1);
    let s = `<svg class="chart km" viewBox="0 0 ${W} ${h}" role="img" xmlns="${NS}">`;
    const yl = ticks(lo, 1, 6).list.filter(v => v >= lo && v <= 1);
    yl.forEach(v => { s += `<line class="grid" x1="${x0}" x2="${x1}" y1="${sy(v)}" y2="${sy(v)}"/><text class="tick" x="${x0 - 8}" y="${sy(v) + 4}" text-anchor="end">${Math.round(v * 100)}%</text>`; });
    const xt = spec.xTicks || ticks(0, tmax, 7).list.filter(v => v <= tmax);
    xt.forEach(v => { s += `<text class="tick xt" x="${sx(v)}" y="${y0 + 16}" text-anchor="middle">${v}</text>`; });
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
    s += `<text class="axis-label" transform="translate(${x0 - 46},${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle">${esc(L(spec.yLabel || 'Surviving'))}</text>`;
    s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${y0 + 34}" text-anchor="middle">${esc(L(spec.xLabel || 'Months'))}</text>`;
    const leg = [];
    spec.series.forEach((ser, j) => {
      const color = SERIES[j];
      let d = `M${sx(0)},${sy(1)}`, prev = 1;
      ser.t.forEach((t, i) => { d += `L${sx(t).toFixed(1)},${sy(prev).toFixed(1)}L${sx(t).toFixed(1)},${sy(ser.s[i]).toFixed(1)}`; prev = ser.s[i]; });
      d += `L${sx(ser.end || tmax)},${sy(prev)}`;
      s += `<path class="ln" d="${d}" style="stroke:${color};stroke-width:2"/>`;
      (ser.censor || []).forEach(c => {
        let sv = 1; ser.t.forEach((t, i) => { if (t <= c) sv = ser.s[i]; });
        s += `<line x1="${sx(c)}" x2="${sx(c)}" y1="${sy(sv) - 4}" y2="${sy(sv) + 4}" style="stroke:${color};stroke-width:1.5"/>`;
      });
      ser.t.forEach((t, i) => { s += `<circle class="hit" cx="${sx(t)}" cy="${sy(ser.s[i])}" r="7" data-tip="${esc(L(ser.name) + '<br>' + t + ': ' + Math.round(ser.s[i] * 1000) / 10 + '%')}"/>`; });
      leg.push({ name: L(ser.name), color });
    });
    if (ar) {
      const base = y0 + 52;
      s += `<text class="tick" x="${PAD.l - 50}" y="${base - 2}" style="font-weight:600">${esc(L(ar.label || 'Number at risk'))}</text>`;
      ar.counts.forEach((row, j) => {
        const y = base + 16 + j * 18;
        s += `<rect x="${PAD.l - 50}" y="${y - 9}" width="10" height="10" rx="2" style="fill:${SERIES[j]}"/>`;
        row.forEach((c, i) => { s += `<text class="tick" x="${sx(ar.at[i])}" y="${y}" text-anchor="middle">${c}</text>`; });
      });
    }
    s += '</svg>';
    return s + legend(leg);
  }

  /* ---------- VOLCANO ---------- */
  function volcanoPts(spec) {
    if (spec._pts) return spec._pts;
    const r = rng(spec.seed || 11), out = [];
    for (let i = 0; i < spec.n; i++) {
      const fc = gauss(r) * (spec.sdFc || 0.35);
      const p = Math.max(1e-6, r());
      out.push([fc, -Math.log10(p)]);
    }
    return (spec._pts = out);
  }
  function volcano(spec) {
    const pts = volcanoPts(spec), hits = spec.hits || [];
    const xm = spec.xMax || 4, ym = spec.yMax || 8;
    const x0 = PAD.l, x1 = W - PAD.r, y0 = H - PAD.b, y1 = PAD.t;
    const sx = v => x0 + (v + xm) / (2 * xm) * (x1 - x0);
    const sy = v => y0 - Math.min(v, ym) / ym * (y0 - y1);
    let s = svgOpen('volcano');
    const yt = ticks(0, ym, 5).list.filter(v => v <= ym);
    yt.forEach(v => { s += `<line class="grid" x1="${x0}" x2="${x1}" y1="${sy(v)}" y2="${sy(v)}"/><text class="tick" x="${x0 - 8}" y="${sy(v) + 4}" text-anchor="end">${v}</text>`; });
    ticks(-xm, xm, 7).list.filter(v => Math.abs(v) <= xm).forEach(v => { s += `<text class="tick xt" x="${sx(v)}" y="${y0 + 16}" text-anchor="middle">${v}</text>`; });
    const fl = spec.fcLine || 1, pl = spec.pLine || 1.3;
    let d = '';
    pts.forEach(([x, y]) => {
      const sig = Math.abs(x) >= fl && y >= pl;
      d += `<circle cx="${sx(Math.max(-xm, Math.min(xm, x))).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="1.6" style="fill:${sig ? (x > 0 ? 'var(--s2)' : 'var(--s1)') : 'var(--ink-3)'};fill-opacity:${sig ? .85 : .35}"/>`;
    });
    s += d;
    s += `<line class="ref" x1="${x0}" x2="${x1}" y1="${sy(pl)}" y2="${sy(pl)}"/><line class="ref" x1="${sx(fl)}" x2="${sx(fl)}" y1="${y1}" y2="${y0}"/><line class="ref" x1="${sx(-fl)}" x2="${sx(-fl)}" y1="${y1}" y2="${y0}"/>`;
    if (spec.pLineLabel) s += `<text class="hl-label" x="${x1 - 4}" y="${sy(pl) - 5}" text-anchor="end">${esc(L(spec.pLineLabel))}</text>`;
    hits.forEach(([x, y, lab]) => {
      s += `<circle class="pt" cx="${sx(x)}" cy="${sy(y)}" r="5" style="fill:${x > 0 ? 'var(--s2)' : 'var(--s1)'}" data-tip="${esc('<b>' + L(lab) + '</b><br>log₂FC ' + fmt(x) + ', −log₁₀p ' + fmt(y))}"/>`;
      s += `<text class="vlabel" x="${sx(x) + 7}" y="${sy(y) - 6}">${esc(L(lab))}</text>`;
    });
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
    s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${H - 8}" text-anchor="middle">${esc(L(spec.xLabel || 'log₂ fold change'))}</text>`;
    s += `<text class="axis-label" transform="translate(14,${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle">${esc(L(spec.yLabel || '−log₁₀ p-value'))}</text>`;
    s += '</svg>';
    return s;
  }

  /* ---------- WESTERN BLOT ---------- */
  function blot(spec) {
    const lanes = spec.lanes.map(L), rows = spec.rows;
    const labL = 110, labR = 70, top = 46, rowH = 40;
    const h = top + rows.length * rowH + 16;
    const lw = (W - labL - labR) / lanes.length;
    let s = `<svg class="chart blot" viewBox="0 0 ${W} ${h}" role="img" xmlns="${NS}">`;
    lanes.forEach((l, i) => { s += `<text class="tick" transform="translate(${labL + lw * i + lw / 2},${top - 10}) rotate(-30)" text-anchor="start">${esc(l)}</text>`; });
    rows.forEach((row, j) => {
      const y = top + j * rowH;
      s += `<rect x="${labL}" y="${y + 3}" width="${W - labL - labR}" height="${rowH - 8}" rx="3" fill="#dcd8d0"/>`;
      // faint membrane texture
      const tr = rng(900 + j * 13);
      for (let k = 0; k < 60; k++) s += `<circle cx="${(labL + tr() * (W - labL - labR)).toFixed(1)}" cy="${(y + 5 + tr() * (rowH - 12)).toFixed(1)}" r="${(0.4 + tr() * 1.1).toFixed(1)}" fill="#b9b4aa" opacity=".5"/>`;
      row.v.forEach((v, i) => {
        const seed = row.seed ? row.seed[i] : 1000 + j * 50 + i;
        const r = rng(seed);
        const cx = labL + lw * i + lw / 2, cy = y + rowH / 2 - 1 + (r() - 0.5) * 2;
        const bw = lw * 0.68, slices = 16;
        for (let k = 0; k < slices; k++) {
          const t = (k + 0.5) / slices;
          const edge = Math.sin(Math.PI * t) ** 0.6;
          const hgt = (5 + 7 * v) * (0.75 + 0.5 * r()) * edge;
          const op = Math.min(0.95, v * (0.7 + 0.45 * r()) * (0.6 + 0.4 * edge));
          s += `<ellipse cx="${(cx - bw / 2 + t * bw).toFixed(1)}" cy="${(cy + (r() - 0.5) * 1.6).toFixed(1)}" rx="${(bw / slices * 0.95).toFixed(1)}" ry="${Math.max(0.6, hgt / 2).toFixed(1)}" fill="#141414" opacity="${op.toFixed(2)}"/>`;
        }
        s += `<rect class="hit" x="${cx - lw / 2}" y="${y}" width="${lw}" height="${rowH}" data-tip="${esc(L(row.name) + ' · ' + lanes[i] + ': ' + fmt(v))}"/>`;
      });
      s += `<text class="tick" x="${labL - 8}" y="${y + rowH / 2 + 3}" text-anchor="end" style="font-weight:600">${esc(L(row.name))}</text>`;
      if (row.kDa) s += `<text class="tick" x="${W - labR + 8}" y="${y + rowH / 2 + 3}">${row.kDa} kDa</text>`;
    });
    s += '</svg>';
    return s;
  }

  function extraDataView(spec) {
    if (spec.type === 'flow') return table({ head: [L({ en: 'Gate', zh: '门' }), '%'], rows: flowGatePct(spec) });
    if (spec.type === 'heatmap') return table({ head: [''].concat(spec.cols.map(L)), rows: spec.rows.map((r, i) => [L(r)].concat(spec.values[i].map(v => v === null ? '—' : fmt(v)))) });
    if (spec.type === 'box') return table({ head: ['', 'n', 'Median', 'IQR', 'Mean ± SD'], rows: spec.groups.map((g, k) => { const st = boxStats(groupPoints(g, k)); return [L(g.name), st.n, fmt(st.md), fmt(st.q1) + '–' + fmt(st.q3), fmt(st.mean) + ' ± ' + fmt(st.sd)]; }) });
    if (spec.type === 'km') return table({ head: [L(spec.xLabel || 'Time')].concat(spec.series.map(s => L(s.name))), rows: (spec.atRisk ? spec.atRisk.at : []).map((t, i) => [t].concat(spec.atRisk.counts.map(c => c[i]))) });
    if (spec.type === 'volcano') return table({ head: ['', 'log₂FC', '−log₁₀p'], rows: (spec.hits || []).map(h => [L(h[2]), fmt(h[0]), fmt(h[1])]) });
    if (spec.type === 'blot') return table({ head: [''].concat(spec.lanes.map(L)), rows: spec.rows.map(r => [L(r.name)].concat(r.v.map(fmt))) });
    return '';
  }

  /* ---------- table view of a chart (accessibility) ---------- */
  function dataView(spec) {
    if (spec.type === 'bar') {
      return table({ head: [''].concat(spec.series.map(s => L(s.name) || L(spec.yLabel) || 'value')),
        rows: spec.labels.map((l, i) => [L(l)].concat(spec.series.map(s => fmt(s.values[i]) + (s.err ? ' ± ' + fmt(s.err[i]) : '')))) });
    }
    if (spec.type === 'line') {
      return table({ head: [L(spec.xLabel) || 'x'].concat(spec.series.map(s => L(s.name) || L(spec.yLabel) || 'value')),
        rows: spec.x.map((x, i) => [L(x)].concat(spec.series.map(s => s.values[i] === null ? '—' : fmt(s.values[i]) + (s.err ? ' ± ' + fmt(s.err[i]) : '')))) });
    }
    if (spec.type === 'scatter') {
      const rows = [];
      spec.groups.forEach(g => g.points.forEach(p => rows.push([L(g.name) || (p[2] ? L(p[2]) : ''), fmt(p[0]), fmt(p[1])])));
      return table({ head: ['', L(spec.xLabel) || 'x', L(spec.yLabel) || 'y'], rows });
    }
    if (spec.type === 'forest') {
      return table({ head: ['', L(spec.estLabel || 'Est.'), '95% CI'], rows: spec.rows.map(r => [L(r.label), fmt(r.est), fmt(r.lo) + ' – ' + fmt(r.hi)]) });
    }
    return extraDataView(spec);
  }

  function render(spec) {
    // narrower drawing canvas on phones so text stays readable
    const narrow = typeof window !== 'undefined' && window.innerWidth < 600;
    W = narrow ? 440 : 640; H = narrow ? 330 : 360;
    switch (spec.type) {
      case 'bar': return bar(spec);
      case 'line': return line(spec);
      case 'scatter': return scatter(spec);
      case 'forest': return forest(spec);
      case 'table': return table(spec);
      case 'flow': return flow(spec);
      case 'heatmap': return heatmap(spec);
      case 'box': return box(spec);
      case 'km': return km(spec);
      case 'volcano': return volcano(spec);
      case 'blot': return blot(spec);
    }
    return '';
  }

  window.Charts = { render, dataView, bindTips, linfit, flowGatePct, boxStats, groupPoints };
})();
