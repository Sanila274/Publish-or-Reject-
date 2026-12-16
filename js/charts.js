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
    if (!items || items.length < 2) return '';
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
    const dataMin = Math.min(0, ...all), dataMax = Math.max(...all);
    const yMin = spec.yMin !== undefined ? spec.yMin : dataMin;
    const yMax = spec.yMax !== undefined ? spec.yMax : dataMax;
    const tk = ticks(yMin, yMax, 6);
    const lo = spec.yMin !== undefined ? spec.yMin : tk.lo;
    const hi = spec.yMax !== undefined ? spec.yMax : tk.hi;
    const x0 = PAD.l, x1 = W - PAD.r, y0 = H - PAD.b, y1 = PAD.t;
    const sy = v => y0 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (y0 - y1);
    const band = (x1 - x0) / labels.length;
    const bw = Math.min(band * 0.7 / series.length, 120);
    const gw = bw * series.length;
    const tkList = { list: tk.list.filter(v => v >= lo - 1e-9 && v <= hi + 1e-9) };
    let s = svgOpen('bar');
    s += yAxis(sy, tkList, x0, x1, L(spec.yLabel));
    const base = sy(Math.max(lo, 0));
    labels.forEach((lab, i) => {
      const cx = x0 + band * i + band / 2;
      series.forEach((ser, j) => {
        const v = ser.values[i];
        const bx = cx - gw / 2 + j * bw + 1;
        const top = sy(v);
        const y = Math.min(top, base), h = Math.max(1, Math.abs(base - top));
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
    s += `<line class="axis" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
    if (spec.xLabel) s += `<text class="axis-label" x="${(x0 + x1) / 2}" y="${H - 8}" text-anchor="middle">${esc(L(spec.xLabel))}</text>`;
    s += '</svg>';
    return s + legend(series.map((ser, j) => ({ name: L(ser.name), color: ser.color || SERIES[j] })));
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
    const sx = v => x0 + (v - xlo) / (xhi - xlo) * (x1 - x0);
    const sy = v => y0 - (v - ylo) / (yhi - ylo) * (y0 - y1);
    let s = svgOpen('scatter');
    s += yAxis(sy, { list: ty.list.filter(v => v >= ylo - 1e-9 && v <= yhi + 1e-9) }, x0, x1, L(spec.yLabel));
    tx.list.filter(v => v >= xlo - 1e-9 && v <= xhi + 1e-9).forEach(v => {
      s += `<text class="tick xt" x="${sx(v)}" y="${y0 + 18}" text-anchor="middle">${fmt(v)}</text>`;
    });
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
    return '';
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
    }
    return '';
  }

  window.Charts = { render, dataView, bindTips, linfit };
})();
