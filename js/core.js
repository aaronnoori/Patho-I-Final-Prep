/* =====================================================================
   CORE: question bank container, lecture registry, figure helpers.
   Each lecture file (lec-*.js) pushes into QUESTIONS and adds to FIGS.
   Question shape:
   { id, lec, topic, lo, priority: must|should|nice, difficulty: hard|medium|easy,
     figure?: key in FIGS, caption?, stem, options: [5], answer: index,
     explanation, ref }
   ===================================================================== */
const LECTURES = [
  // code, chip class, short label, full title
  ["N1", "n1", "Endo 1", "Endo 1 · Hypothalamus & pituitary"],
  ["N2", "n2", "Endo 2", "Endo 2 · Thyroid & hormone receptors"],
  ["N3", "n3", "Endo 3", "Endo 3 · Adrenal cortex & medulla"],
  ["N4", "n4", "Endo 4", "Endo 4 · Calcium & pancreas"],
  ["R1", "r1", "Repro 1", "Repro 1 · Differentiation, HPG & puberty"],
  ["R2", "r2", "Repro 2", "Repro 2 · Male & female systems"],
  ["R3", "r3", "Repro 3", "Repro 3 · Disorders of sex development"]
];
const QUESTIONS = [];
const FIGS = {};

/* ---------- Figure helpers (inline SVG / tables, theme-aware) ---------- */
const FTABLE = (head, rows) => `<div class="tablewrap"><table class="sheet figtable"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;

/* Line chart. series: [{pts:[[x,y],...], color, label, dash, width}] */
function LINECHART(o) {
  const W = o.w || 560, H = o.h || 260, L = 58, R = 18, T = 22, B = 44;
  const sx = x => L + (x - o.xMin) / (o.xMax - o.xMin) * (W - L - R);
  const sy = y => H - B - (y - o.yMin) / (o.yMax - o.yMin) * (H - T - B);
  let s = `<svg viewBox="0 0 ${W} ${H}" font-family="inherit">`;
  s += `<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" style="stroke:var(--muted);stroke-width:1.5"/><line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" style="stroke:var(--muted);stroke-width:1.5"/>`;
  (o.xTicks || []).forEach(([x, lab]) => { s += `<line x1="${sx(x)}" y1="${H - B}" x2="${sx(x)}" y2="${H - B + 5}" style="stroke:var(--muted)"/><text x="${sx(x)}" y="${H - B + 18}" text-anchor="middle" font-size="11" style="fill:var(--muted)">${lab}</text>`; });
  (o.yTicks || []).forEach(([y, lab]) => { s += `<line x1="${L - 5}" y1="${sy(y)}" x2="${L}" y2="${sy(y)}" style="stroke:var(--muted)"/><text x="${L - 8}" y="${sy(y) + 4}" text-anchor="end" font-size="11" style="fill:var(--muted)">${lab}</text><line x1="${L}" y1="${sy(y)}" x2="${W - R}" y2="${sy(y)}" style="stroke:var(--line);stroke-width:.6"/>`; });
  (o.bands || []).forEach(b => { s += `<rect x="${sx(b.x1)}" y="${T}" width="${sx(b.x2) - sx(b.x1)}" height="${H - T - B}" style="fill:${b.color};opacity:.13"/><text x="${(sx(b.x1) + sx(b.x2)) / 2}" y="${H - B - 7}" text-anchor="middle" font-size="11" style="fill:var(--muted)">${b.label || ""}</text>`; });
  o.series.forEach(se => {
    const d = se.pts.map((p, i) => `${i ? "L" : "M"}${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join(" ");
    s += `<path d="${d}" style="fill:none;stroke:${se.color};stroke-width:${se.width || 2.6};stroke-linejoin:round${se.dash ? ";stroke-dasharray:" + se.dash : ""}"/>`;
  });
  (o.marks || []).forEach(m => { s += `<line x1="${sx(m.x)}" y1="${T}" x2="${sx(m.x)}" y2="${H - B}" style="stroke:var(--ink);stroke-width:1.3;stroke-dasharray:4 3"/><text x="${sx(m.x) + (m.dx || 6)}" y="${T + 12}" font-size="14" font-weight="800" style="fill:var(--ink)">${m.label}</text>`; });
  (o.points || []).forEach(p => { s += `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="6" style="fill:var(--warn);stroke:var(--panel2);stroke-width:2"/><text x="${sx(p.x) + (p.dx || 9)}" y="${sy(p.y) - (p.dy || 8)}" font-size="11" font-weight="700" style="fill:var(--warn)">${p.label}</text>`; });
  s += `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle" font-size="12" style="fill:var(--muted)">${o.xLabel || ""}</text>`;
  s += `<text x="16" y="${(T + H - B) / 2}" text-anchor="middle" font-size="12" style="fill:var(--muted)" transform="rotate(-90 16 ${(T + H - B) / 2})">${o.yLabel || ""}</text></svg>`;
  if (o.legend !== false) s += `<div class="legend">${o.series.filter(x => x.label).map(x => `<span><i style="background:${x.color}"></i>${x.label}</span>`).join("")}</div>`;
  return s;
}

/* Grouped bar chart. groups: ["A","B"], series: [{label,color,values:[...]}] */
function GROUPBARS(o) {
  const W = o.w || 560, H = o.h || 260, L = 58, R = 14, T = 18, B = 40;
  const sy = y => H - B - y / o.yMax * (H - T - B);
  const gw = (W - L - R) / o.groups.length, n = o.series.length, bw = Math.min(34, gw * 0.7 / n);
  let s = `<svg viewBox="0 0 ${W} ${H}" font-family="inherit">`;
  (o.yTicks || []).forEach(y => { s += `<line x1="${L}" y1="${sy(y)}" x2="${W - R}" y2="${sy(y)}" style="stroke:var(--line);stroke-width:.6"/><text x="${L - 8}" y="${sy(y) + 4}" text-anchor="end" font-size="11" style="fill:var(--muted)">${y}</text>`; });
  s += `<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" style="stroke:var(--muted);stroke-width:1.5"/><line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" style="stroke:var(--muted);stroke-width:1.5"/>`;
  o.groups.forEach((g, gi) => {
    const cx = L + gw * gi + gw / 2, x0 = cx - n * bw / 2;
    o.series.forEach((se, si) => { const v = se.values[gi]; s += `<rect x="${x0 + si * bw + 2}" y="${sy(v)}" width="${bw - 4}" height="${H - B - sy(v)}" rx="3" style="fill:${se.color}"/><text x="${x0 + si * bw + bw / 2}" y="${sy(v) - 4}" text-anchor="middle" font-size="10" style="fill:var(--muted)">${v}</text>`; });
    s += `<text x="${cx}" y="${H - B + 18}" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--ink)">${g}</text>`;
  });
  s += `<text x="16" y="${(T + H - B) / 2}" text-anchor="middle" font-size="12" style="fill:var(--muted)" transform="rotate(-90 16 ${(T + H - B) / 2})">${o.yLabel || ""}</text></svg>`;
  s += `<div class="legend">${o.series.map(x => `<span><i style="background:${x.color}"></i>${x.label}</span>`).join("")}</div>`;
  return s;
}

/* =====================================================================
   TIMELINE — shared play / pause / scrub control for animated models.
   Timeline({ id, min, max, step, value, fps, loop, label, marks, onFrame })
   .html()  → the control row markup
   .wire(root) → attach listeners and start at `value`
   .stop()  → halt the timer (call before re-rendering a model)
   Timeline.stopAll() → halt every live timeline (view switches)
   ===================================================================== */
const TIMELINES = new Set();
function Timeline(o) {
  const id = o.id, step = o.step || 1, fps = o.fps || 14;
  let v = o.value !== undefined ? o.value : o.min, timer = null, speed = 1;
  const api = {
    get value() { return v; },
    html() {
      return `<div class="tlbar">
        <button class="btn primary tlplay" id="${id}Play">▶ Play</button>
        <input type="range" class="slider tlrange" id="${id}Rng" min="${o.min}" max="${o.max}" step="${step}" value="${v}">
        <div class="tllabel" id="${id}Lab"></div>
        <div class="seg tlspeed" id="${id}Spd"><button data-v="1" class="on">1×</button><button data-v="2">2×</button><button data-v="4">4×</button></div>
      </div>${o.marks ? `<div class="tlmarks">${o.marks.map(m => `<span style="left:${(m[0] - o.min) / (o.max - o.min) * 100}%">${m[1]}</span>`).join("")}</div>` : ""}`;
    },
    set(nv, quiet) {
      v = Math.max(o.min, Math.min(o.max, nv));
      const r = document.getElementById(id + "Rng"); if (r) r.value = v;
      const l = document.getElementById(id + "Lab"); if (l) l.innerHTML = o.label ? o.label(v) : v;
      if (!quiet && o.onFrame) o.onFrame(v);
    },
    play() {
      if (timer) return;
      if (v >= o.max) v = o.min;
      const btn = document.getElementById(id + "Play"); if (btn) { btn.textContent = "❚❚ Pause"; btn.classList.add("playing"); }
      timer = setInterval(() => {
        let nv = v + step * speed;
        if (nv > o.max) { if (o.loop) nv = o.min; else { api.set(o.max); api.stop(); return; } }
        api.set(nv);
      }, 1000 / fps);
    },
    stop() {
      if (timer) { clearInterval(timer); timer = null; }
      const btn = document.getElementById(id + "Play"); if (btn) { btn.textContent = "▶ Play"; btn.classList.remove("playing"); }
    },
    toggle() { timer ? api.stop() : api.play(); },
    wire(root) {
      TIMELINES.add(api);
      const p = (root || document).querySelector("#" + id + "Play");
      if (p) p.addEventListener("click", () => api.toggle());
      const r = (root || document).querySelector("#" + id + "Rng");
      if (r) r.addEventListener("input", e => { api.stop(); api.set(+e.target.value); });
      (root || document).querySelectorAll("#" + id + "Spd button").forEach(b => b.addEventListener("click", () => {
        speed = +b.dataset.v;
        (root || document).querySelectorAll("#" + id + "Spd button").forEach(x => x.classList.toggle("on", x === b));
      }));
      api.set(v);
      return api;
    }
  };
  return api;
}
Timeline.stopAll = () => TIMELINES.forEach(t => t.stop());
