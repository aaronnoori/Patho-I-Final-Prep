/* =====================================================================
   Shared helpers for the three motion tabs.
   Every tab runs its own requestAnimationFrame loop, started only while
   its view is visible (app.js calls Anim.activate on every route).
   ===================================================================== */
const Anim = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const mods = [];

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function text(parent, x, y, s, attrs) {
    const t = el("text", Object.assign({ x, y }, attrs || {}), parent);
    t.textContent = s;
    return t;
  }

  // A fixed pool of circles reused every frame (no DOM churn).
  function pool(parent, n, attrs) {
    const arr = [];
    for (let i = 0; i < n; i++) arr.push(el("circle", Object.assign({ r: 3.2, visibility: "hidden" }, attrs || {}), parent));
    let used = 0;
    return {
      begin() { used = 0; },
      put(x, y, o) {
        const c = arr[used++];
        if (!c) return null;
        c.setAttribute("cx", x.toFixed(1));
        c.setAttribute("cy", y.toFixed(1));
        if (c._vis !== 1) { c.setAttribute("visibility", "visible"); c._vis = 1; }
        if (o) for (const k in o) if (c["_" + k] !== o[k]) { c.setAttribute(k, o[k]); c["_" + k] = o[k]; }
        return c;
      },
      end() { for (let i = used; i < arr.length; i++) if (arr[i]._vis !== 0) { arr[i].setAttribute("visibility", "hidden"); arr[i]._vis = 0; } }
    };
  }

  // Polyline helper: point at fraction u (0..1) along a list of [x,y].
  function poly(pts) {
    const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const l = Math.hypot(x1 - x0, y1 - y0);
      seg.push([x0, y0, x1, y1, L, l]); L += l;
    }
    return {
      len: L,
      d: "M" + pts.map(p => p.join(" ")).join(" L"),
      at(u) {
        const s = Math.max(0, Math.min(1, u)) * L;
        for (const [x0, y0, x1, y1, a, l] of seg) if (s <= a + l) {
          const f = l ? (s - a) / l : 0;
          return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
        }
        return pts[pts.length - 1].slice();
      }
    };
  }

  function loop(step) {
    let raf = 0, last = 0;
    return {
      start() {
        if (raf) return;
        last = performance.now();
        const f = t => { const dt = Math.max(0, Math.min(0.05, (t - last) / 1000)); last = t; step(dt); raf = requestAnimationFrame(f); };
        raf = requestAnimationFrame(f);
      },
      stop() { if (raf) cancelAnimationFrame(raf); raf = 0; },
      running() { return !!raf; }
    };
  }

  function register(view, mod) { mods.push(Object.assign({ view }, mod)); }
  function activate(view) { mods.forEach(m => (m.view === view ? m.start() : m.stop())); }

  const seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${v === cur ? "on" : ""}">${l}</button>`).join("")}</div>`;

  // Caption with step dots; only rewrites the DOM when something changed.
  function caption(box) {
    let key = "";
    return (n, i, title, body) => {
      const k = n + "|" + i + "|" + title + "|" + body;
      if (k === key) return;
      key = k;
      box.innerHTML = `<div class="an-dots">${Array.from({ length: n }, (_, j) => `<span class="${j === i ? "on" : j < i ? "done" : ""}"></span>`).join("")}</div>
        <div class="an-captxt fade-in"><b>${title}</b> ${body}</div>`;
    };
  }

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (s, a, b) => { const u = clamp((s - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const ease = (cur, target, dt, tau) => cur + (target - cur) * (1 - Math.exp(-dt / tau));
  const arrow = r => r < 0.35 ? "↓↓" : r < 0.75 ? "↓" : r <= 1.4 ? "normal" : r <= 2.5 ? "↑" : "↑↑";
  const arrowCls = r => r < 0.75 ? "lo" : r <= 1.4 ? "ok" : "hi";

  return { el, text, pool, poly, loop, register, activate, seg, caption, clamp, smooth, ease, arrow, arrowCls };
})();
