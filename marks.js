// Marks: crit-style annotations measured from the rendered snippet.
// Every number shown (gaps, contrast, characters per line, edges) is read from the live DOM,
// then divided by the frame's scale so it reports the snippet's own pixels.

export function drawMarks(frame, specs) {
  const overlay = frame.querySelector('.marks');
  overlay.innerHTML = '';
  const root = frame._root;
  if (!root || !specs.length) return;
  const scale = parseFloat(frame.dataset.scale || '1');
  const fr = frame.getBoundingClientRect();
  const sx = frame.scrollLeft;
  const rel = (r) => ({ l: r.left - fr.left + sx, t: r.top - fr.top, r: r.right - fr.left + sx, b: r.bottom - fr.top, w: r.width, h: r.height });
  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => [...root.querySelectorAll(sel)];
  const px = (v) => Math.round(v / scale);
  const union = (els) => {
    const rs = els.map((e) => rel(e.getBoundingClientRect()));
    const l = Math.min(...rs.map((r) => r.l)), t = Math.min(...rs.map((r) => r.t));
    const r = Math.max(...rs.map((x) => x.r)), b = Math.max(...rs.map((x) => x.b));
    return { l, t, r, b, w: r - l, h: b - t };
  };

  const el = (cls, style) => {
    const d = document.createElement('div');
    d.className = cls;
    Object.assign(d.style, style);
    overlay.appendChild(d);
    return d;
  };

  const badge = (text, rect, pos = 'top', kind = '') => {
    const b = el('m-badge' + (kind ? ' ' + kind : ''), {});
    b.textContent = text;
    const bw = b.offsetWidth, bh = b.offsetHeight, gap = 6;
    let x, y;
    switch (pos) {
      case 'right': x = rect.r + gap; y = rect.t + rect.h / 2 - bh / 2; break;
      case 'left': x = rect.l - gap - bw; y = rect.t + rect.h / 2 - bh / 2; break;
      case 'bottom': x = rect.l; y = rect.b + gap; break;
      case 'top-right': x = rect.r - bw; y = rect.t - gap - bh; break;
      case 'center': x = rect.l + rect.w / 2 - bw / 2; y = rect.t + rect.h / 2 - bh / 2; break;
      default: x = rect.l; y = rect.t - gap - bh;
    }
    const maxX = fr.width - bw - 4, maxY = fr.height - bh - 4;
    b.style.left = Math.max(4, Math.min(x, maxX)) + 'px';
    b.style.top = Math.max(4, Math.min(y, maxY)) + 'px';
    return b;
  };

  for (const m of specs) {
    try {
      if (m.type === 'gap') {
        const a = rel(q(m.from).getBoundingClientRect()), c = rel(q(m.to).getBoundingClientRect());
        if (m.axis === 'x') {
          const x1 = Math.min(a.r, c.r), x2 = Math.max(a.l, c.l);
          const left = Math.min(x1, x2), w = Math.abs(x2 - x1);
          const y = Math.max(a.t, c.t) + (m.dy ?? 8);
          el('m-line h', { left: left + 'px', top: y + 'px', width: w + 'px' });
          badge(String(px(w)), { l: left, t: y, r: left + w, b: y, w, h: 0 }, 'top');
        } else {
          const top = Math.min(a.b, c.b), bottom = Math.max(a.t, c.t);
          const y1 = Math.min(top, bottom), h = Math.abs(bottom - top);
          const x = Math.max(a.l, c.l) + (m.dx ?? 16);
          el('m-line v', { left: x + 'px', top: y1 + 'px', height: h + 'px' });
          badge(String(px(h)), { l: x, t: y1, r: x, b: y1 + h, w: 0, h }, 'right');
        }
      } else if (m.type === 'inset') {
        const o = rel(q(m.outer).getBoundingClientRect()), i = rel(q(m.inner).getBoundingClientRect());
        const y = i.t + (m.dy ?? 8);
        const w = i.l - o.l;
        el('m-line h', { left: o.l + 'px', top: y + 'px', width: w + 'px' });
        badge(String(px(w)), { l: o.l, t: y, r: o.l + w, b: y, w, h: 0 }, 'bottom');
      } else if (m.type === 'box') {
        const els = qa(m.sel);
        const u = union(els);
        const pad = 3;
        el('m-box', { left: u.l - pad + 'px', top: u.t - pad + 'px', width: u.w + pad * 2 + 'px', height: u.h + pad * 2 + 'px' });
        const at = m.at ? rel(q(m.at).getBoundingClientRect()) : { l: u.l - pad, t: u.t - pad, r: u.r + pad, b: u.b + pad, w: u.w, h: u.h };
        if (m.label) badge(m.label, at, m.pos, m.kind);
      } else if (m.type === 'contrast') {
        const e = q(m.sel);
        const fg = parseColor(getComputedStyle(e).color);
        const bg = backgroundOf(e);
        const ratio = contrast(fg, bg);
        const r = rel(e.getBoundingClientRect());
        el('m-box', { left: r.l - 2 + 'px', top: r.t - 2 + 'px', width: r.w + 4 + 'px', height: r.h + 4 + 'px' });
        badge(`${ratio.toFixed(1)}:1`, r, m.pos, ratio >= (m.min ?? 4.5) ? 'pass' : 'fail');
      } else if (m.type === 'lh') {
        const e = q(m.sel);
        const cs = getComputedStyle(e);
        const fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight);
        const ratio = lh / fs;
        const r = rel(e.getBoundingClientRect());
        // mark the first two baselines' spacing with a vertical bracket on the left
        const step = lh * scale;
        el('m-line v', { left: r.l - 8 + 'px', top: r.t + 'px', height: step + 'px' });
        const [lo, hi] = m.range || [1.4, 1.6];
        badge(`line height ${Math.round(lh)}px · ${ratio.toFixed(2)}×`, r, m.pos, ratio >= lo && ratio <= hi ? 'pass' : 'fail');
      } else if (m.type === 'chars') {
        const e = q(m.sel);
        const range = document.createRange();
        range.selectNodeContents(e);
        // average character width from the text runs, then how many fit across the column
        const runs = [...range.getClientRects()];
        const textW = runs.reduce((s, x) => s + x.width, 0);
        const r = rel(e.getBoundingClientRect());
        const n = Math.round(r.w / (textW / e.textContent.trim().length));
        el('m-line h', { left: r.l + 'px', top: r.b + 4 + 'px', width: r.w + 'px' });
        const [lo, hi] = m.range || [45, 75];
        badge(`≈ ${n} characters per line`, { ...r, b: r.b + 4 }, 'bottom', n >= lo && n <= hi ? 'pass' : 'fail');
      } else if (m.type === 'size') {
        // a measured size: font-size, height or width, judged against min/max
        const e = q(m.sel);
        const r = rel(e.getBoundingClientRect());
        let v;
        if (m.prop === 'height') { v = px(r.h); el('m-line v', { left: r.r + 4 + 'px', top: r.t + 'px', height: r.h + 'px' }); }
        else if (m.prop === 'width') { v = px(r.w); el('m-line h', { left: r.l + 'px', top: r.b + 4 + 'px', width: r.w + 'px' }); }
        else { v = Math.round(parseFloat(getComputedStyle(e).fontSize)); el('m-box', { left: r.l - 2 + 'px', top: r.t - 2 + 'px', width: r.w + 4 + 'px', height: r.h + 4 + 'px' }); }
        const ok = (m.min == null || v >= m.min) && (m.max == null || v <= m.max);
        const kind = m.min == null && m.max == null ? '' : ok ? 'pass' : 'fail';
        badge(`${m.prop === 'font-size' ? 'text ' : ''}${v}px`, { ...r, r: r.r + (m.prop === 'height' ? 4 : 0) }, m.pos || 'right', kind);
      } else if (m.type === 'ratio') {
        // size step between two text styles, e.g. heading over body
        const ea = q(m.a), eb = q(m.b);
        const fa = parseFloat(getComputedStyle(ea).fontSize), fb = parseFloat(getComputedStyle(eb).fontSize);
        const ratio = fa / fb;
        const r = rel(ea.getBoundingClientRect());
        el('m-box', { left: r.l - 2 + 'px', top: r.t - 2 + 'px', width: r.w + 4 + 'px', height: r.h + 4 + 'px' });
        badge(`${Math.round(fa)} over ${Math.round(fb)}px · ${ratio.toFixed(2)}×`, r, m.pos || 'top', ratio >= (m.min ?? 1.25) ? 'pass' : 'fail');
      } else if (m.type === 'count') {
        // how many of something: options, filled buttons
        const els = qa(m.sel);
        els.forEach((e) => {
          const r = rel(e.getBoundingClientRect());
          el('m-box', { left: r.l - 2 + 'px', top: r.t - 2 + 'px', width: r.w + 4 + 'px', height: r.h + 4 + 'px' });
        });
        const n = els.length;
        const anchor = m.anchor ? rel(q(m.anchor).getBoundingClientRect()) : union(els);
        const ok = m.max == null || n <= m.max;
        badge(`${n} ${m.noun}${n === 1 ? '' : 's'}`, anchor, m.pos || 'bottom', ok ? 'pass' : 'fail');
      } else if (m.type === 'lines') {
        // where each line of a paragraph starts
        const e = q(m.sel);
        const range = document.createRange();
        range.selectNodeContents(e);
        const byLine = new Map();
        for (const x of range.getClientRects()) {
          if (x.width < 1) continue;
          const k = Math.round(x.top);
          byLine.set(k, Math.min(byLine.get(k) ?? Infinity, x.left - fr.left));
        }
        const starts = [];
        [...byLine.entries()].sort((a, b) => a[0] - b[0]).forEach(([top, x]) => {
          el('m-line v', { left: x - 3 + 'px', top: top - fr.top + 'px', height: 12 * scale + 'px' });
          if (!starts.some((v) => Math.abs(v - x) < 2 * scale)) starts.push(x);
        });
        const n = starts.length;
        badge(`${n} line start${n === 1 ? '' : 's'}`, rel(e.getBoundingClientRect()), m.pos || 'bottom', n === 1 ? 'pass' : 'fail');
      } else if (m.type === 'edges') {
        const els = m.sels.flatMap((s) => qa(s));
        const rs = els.map((e) => rel(e.getBoundingClientRect()));
        const side = m.side || 'left';
        const xs = [];
        for (const r of rs) {
          const x = side === 'left' ? r.l : r.r;
          if (!xs.some((v) => Math.abs(v - x) < 1.5 * scale)) xs.push(x);
        }
        const top = Math.min(...rs.map((r) => r.t)) - 10, bottom = Math.max(...rs.map((r) => r.b)) + 10;
        xs.forEach((x) => el('m-dash', { left: x + 'px', top: top + 'px', height: bottom - top + 'px' }));
        const n = xs.length;
        const anchorX = side === 'left' ? Math.min(...xs) : Math.max(...xs);
        badge(`${n} ${side} edge${n > 1 ? 's' : ''}`, { l: anchorX, t: bottom, r: anchorX, b: bottom, w: 0, h: 0 }, 'bottom', n === 1 ? 'pass' : 'fail');
      }
    } catch (err) {
      console.warn('mark failed', m, err);
    }
  }
}

function parseColor(s) {
  const n = s.match(/[\d.]+/g).map(Number);
  return { r: n[0], g: n[1], b: n[2], a: n[3] ?? 1 };
}

function backgroundOf(e) {
  let node = e;
  while (node && node.nodeType === 1) {
    const c = parseColor(getComputedStyle(node).backgroundColor);
    if (c.a > 0.5) return c;
    node = node.parentElement;
  }
  return { r: 255, g: 255, b: 255, a: 1 };
}

function lum({ r, g, b }) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
