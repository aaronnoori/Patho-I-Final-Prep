/* =====================================================================
   Steroid blocks (Endo 3 LO1–2 · Repro 3 LO4a)
   Precursor particles flow from cholesterol through the adrenal pathway.
   One control: Normal / 21-OH / 11β-OH / 17α-OH deficiency.
   - Each enzyme edge has a throughput capacity; particles that cannot leave
     a node queue there (pile-up) and are eventually cleared (excreted).
   - Cortisol feeds back on ACTH; ACTH sets the cholesterol inflow rate.
   - Mineralocorticoid activity (aldosterone + DOC) sets BP and suppresses
     renin; renin (via angiotensin II) gates aldosterone synthase.
   ===================================================================== */
const SteroidFlow = (() => {
  const { el, text, pool, clamp, ease, arrow, arrowCls } = Anim;
  const X = [0, 120, 400, 680], BW = 170, BH = 34;
  const N = {
    chol: { c: 1, y: 30, t: "Cholesterol" },
    preg: { c: 1, y: 110, t: "Pregnenolone" },
    prog: { c: 1, y: 190, t: "Progesterone" },
    doc: { c: 1, y: 270, t: "DOC" },
    cortico: { c: 1, y: 350, t: "Corticosterone", stay: 1 },
    aldo: { c: 1, y: 430, t: "Aldosterone", term: 1, fin: "aldo" },
    ohpreg: { c: 2, y: 110, t: "17-OH-pregnenolone" },
    ohp: { c: 2, y: 190, t: "17-OHP" },
    dcort: { c: 2, y: 270, t: "11-Deoxycortisol" },
    cortisol: { c: 2, y: 350, t: "Cortisol", term: 1, fin: "cort" },
    dhea: { c: 3, y: 110, t: "DHEA" },
    andro: { c: 3, y: 190, t: "Androstenedione", term: 1, fin: "andro" }
  };
  const E = [
    { id: "desm", a: "chol", b: "preg", enz: "desmolase", cap: 99, w: 1 },
    { id: "a17p", a: "preg", b: "ohpreg", enz: "17α-OH", cap: 4, w: 1, blk: "17" },
    { id: "b3p", a: "preg", b: "prog", enz: "3β-HSD", cap: 5, w: 1 },
    { id: "ly1", a: "ohpreg", b: "dhea", enz: "17,20 lyase", cap: 3, w: 1 },
    { id: "b3o", a: "ohpreg", b: "ohp", enz: "3β-HSD", cap: 5, w: 1 },
    { id: "b3d", a: "dhea", b: "andro", enz: "3β-HSD", cap: 5, w: 1 },
    { id: "a17o", a: "prog", b: "ohp", enz: "17α-OH", cap: 4, w: 0.8, blk: "17" },
    { id: "ly2", a: "ohp", b: "andro", enz: "17,20 lyase", cap: 1.1, w: 0.4 },
    { id: "h21m", a: "prog", b: "doc", enz: "21-OH", cap: 5, w: 1.2, blk: "21" },
    { id: "h21g", a: "ohp", b: "dcort", enz: "21-OH", cap: 5, w: 1.6, blk: "21" },
    { id: "h11m", a: "doc", b: "cortico", enz: "11β-OH", cap: 5, w: 1, blk: "11" },
    { id: "h11g", a: "dcort", b: "cortisol", enz: "11β-OH", cap: 5, w: 1, blk: "11" },
    { id: "as", a: "cortico", b: "aldo", enz: "aldo synthase", cap: 1.2, w: "renin" }
  ];
  const OUT = {}; Object.keys(N).forEach(k => OUT[k] = E.filter(e => e.a === k));
  const pos = k => [X[N[k].c], N[k].y];
  E.forEach(e => {
    const [xa, ya] = pos(e.a), [xb, yb] = pos(e.b);
    if (xa === xb) { e.x0 = xa; e.y0 = ya + BH / 2; e.x1 = xb; e.y1 = yb - BH / 2; e.v = true; }
    else { e.x0 = xa + BW / 2; e.y0 = ya; e.x1 = xb - BW / 2; e.y1 = yb; e.v = false; }
    e.len = Math.hypot(e.x1 - e.x0, e.y1 - e.y0);
  });

  const MODES = [["normal", "Normal"], ["21", "21-OH deficiency"], ["11", "11β-OH deficiency"], ["17", "17α-OH deficiency"]];
  const CAP = {
    normal: [["Normal flux.", "ACTH drives cholesterol desmolase, and precursor flows down all three columns."],
             ["Feedback holds it steady.", "Cortisol inhibits ACTH, so inflow stays matched to need."]],
    "21": [["21-hydroxylase blocked.", "The step is lost in both the aldosterone and the cortisol columns."],
           ["Feedback is lost.", "No cortisol means ACTH climbs and pushes more cholesterol in — adrenal hyperplasia."],
           ["17-OHP piles up.", "It backs up behind the block (the diagnostic marker) and spills into androgens; with no aldosterone, salt wasting drops BP."]],
    "11": [["11β-hydroxylase blocked.", "Neither corticosterone nor cortisol can be made."],
           ["Feedback is lost.", "No cortisol means ACTH climbs and pushes more cholesterol in."],
           ["DOC and 11-deoxycortisol pile up.", "DOC's mineralocorticoid activity raises BP and suppresses renin; the excess also spills into androgens."]],
    "17": [["17α-hydroxylase blocked.", "Nothing can cross into the cortisol or androgen columns."],
           ["Feedback is lost.", "No cortisol means ACTH climbs and funnels everything down column 1."],
           ["DOC drives BP; aldosterone stays low.", "DOC's mineralocorticoid activity raises BP, which suppresses renin, so angiotensin II fades and aldosterone synthase idles. Sex steroids are low."]]
  };

  let st, base, svg, P, cap, nodeEls = {}, edgeEls = {}, acthPath, fbPath, angTxt, bpTag, ohpTag, ohpRing, dash = 0;

  function fresh() {
    const s = { mode: "normal", since: 0, acth: 1, renin: 1, emit: 0, parts: [], res: {}, cool: {}, lvl: {} };
    Object.keys(N).forEach(k => { s.res[k] = []; s.lvl[k] = 0; });
    E.forEach(e => s.cool[e.id] = 0);
    return s;
  }
  const blocked = (s, e) => e.blk && e.blk === s.mode;
  const weight = (s, e) => e.w === "renin" ? s.renin * s.renin : e.w;
  const capOf = (s, e) => e.w === "renin" ? Math.max(0.03, 1.2 * s.renin) : e.cap;

  function sim(s, dt) {
    s.since += dt;
    s.emit += dt * 1.6 * s.acth;
    while (s.emit >= 1) { s.emit -= 1; s.res.chol.push({ age: 0 }); }
    E.forEach(e => s.cool[e.id] = Math.max(0, s.cool[e.id] - dt));
    for (const k in N) {
      const n = N[k], arr = s.res[k];
      for (let i = arr.length - 1; i >= 0; i--) {
        const p = arr[i]; p.age += dt;
        if (n.term || p.term) { if (p.age > 2.5) arr.splice(i, 1); continue; }
        if (p.age < 0.45) continue;
        const open = OUT[k].filter(e => !blocked(s, e));
        const ws = open.map(e => weight(s, e));
        const stay = n.stay || 0;
        const tot = ws.reduce((a, b) => a + b, 0) + stay;
        if (tot <= 0) { if (p.age > 7) arr.splice(i, 1); continue; }   // dead end: waits, then is cleared
        let r = Math.random() * tot, pick = -1;
        for (let j = 0; j < open.length; j++) { r -= ws[j]; if (r <= 0) { pick = j; break; } }
        if (pick < 0) { p.term = 1; p.age = 0; continue; }               // corticosterone kept as product
        const e = open[pick];
        if (s.cool[e.id] > 0) { if (p.age > 7) arr.splice(i, 1); continue; } // enzyme busy: queue
        s.cool[e.id] = 1 / capOf(s, e);
        arr.splice(i, 1);
        s.parts.push({ e, u: 0 });
      }
    }
    for (let i = s.parts.length - 1; i >= 0; i--) {
      const p = s.parts[i]; p.u += 150 * dt / p.e.len;
      if (p.u >= 1) { s.res[p.e.b].push({ age: 0 }); s.parts.splice(i, 1); }
    }
    for (const k in N) s.lvl[k] = ease(s.lvl[k], s.res[k].length, dt, 1.2);
    if (base) {
      const cRel = s.lvl.cortisol / base.cortisol;
      s.acth = ease(s.acth, clamp(Math.pow(1 / Math.max(cRel, 0.05), 0.8), 0.6, 3), dt, 2.2);
      const mc = mcOf(s);
      s.renin = ease(s.renin, clamp(Math.pow(Math.max(mc, 0.05), -2.5), 0.05, 3), dt, 2);
    }
  }
  const rel = (s, k) => s.lvl[k] / base[k];
  const mcOf = s => clamp(0.5 * rel(s, "aldo") + 0.5 * rel(s, "doc"), 0, 4);
  const bpOf = s => clamp(0.25 + 0.55 * Math.min(mcOf(s), 3) + 0.2 * Math.min(rel(s, "cortisol"), 1.5), 0.2, 3);

  function baseline() {
    const s = fresh(); const acc = {}; Object.keys(N).forEach(k => acc[k] = 0);
    for (let i = 0; i < 2400; i++) { sim(s, 1 / 30); if (i >= 1200) for (const k in N) acc[k] += s.res[k].length / 1200; }
    const b = {}; for (const k in N) b[k] = Math.max(acc[k], 0.15);
    return { b, s };
  }

  /* ---------------- drawing ---------------- */
  function build(root) {
    root.innerHTML = `
      <div class="card an-card">
        <div class="an-ctrl"><span class="note">Enzyme</span>${Anim.seg("sfMode", MODES, "normal")}</div>
        <div class="an-svgwrap"><svg id="sfSvg" viewBox="0 0 900 470" role="img" aria-label="Adrenal steroid pathway with moving precursor"></svg></div>
        <div class="an-cap" id="sfCap"></div>
        <div class="an-bars" id="sfBars"></div>
      </div>`;
    svg = root.querySelector("#sfSvg");
    const defs = el("defs", {}, svg);
    const mk = el("marker", { id: "sfArr", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: "userSpaceOnUse", orient: "auto" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 z", fill: "var(--muted)" }, mk);
    const mk2 = el("marker", { id: "sfArrA", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: "userSpaceOnUse", orient: "auto" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 z", fill: "var(--accent)" }, mk2);

    // ACTH drive and cortisol feedback
    const g0 = el("g", {}, svg);
    el("rect", { x: 335, y: 13, width: 130, height: 34, rx: 9, fill: "var(--panel2)", stroke: "var(--accent)" }, g0);
    text(g0, 400, 35, "ACTH", { "text-anchor": "middle", "font-weight": 800, fill: "var(--accent)", "font-size": 14 });
    acthPath = el("path", { d: "M335 30 C 285 30, 245 66, 202 68", fill: "none", stroke: "var(--accent)", "stroke-width": 2.5, "stroke-dasharray": "7 6", "marker-end": "url(#sfArrA)" }, g0);
    fbPath = el("path", { d: "M485 350 L860 350 L860 30 L468 30", fill: "none", stroke: "var(--bad)", "stroke-width": 2, "stroke-dasharray": "6 7" }, g0);
    el("line", { x1: 468, y1: 21, x2: 468, y2: 39, stroke: "var(--bad)", "stroke-width": 3 }, g0);
    text(g0, 874, 190, "cortisol ⊣ ACTH", { "text-anchor": "middle", fill: "var(--bad)", "font-size": 12, "font-weight": 700, transform: "rotate(90 874 190)" });

    // edges
    const ge = el("g", {}, svg);
    E.forEach(e => {
      const line = el("line", { x1: e.x0, y1: e.y0, x2: e.x1, y2: e.y1, stroke: "var(--muted)", "stroke-width": 1.6, "marker-end": "url(#sfArr)" }, ge);
      const lx = e.v ? e.x0 + 13 : (e.x0 + e.x1) / 2, ly = e.v ? (e.y0 + e.y1) / 2 + 4 : e.y0 - 7;
      const lab = text(ge, lx, ly, e.enz, { "text-anchor": e.v ? "start" : "middle", "font-size": 11.5, "font-weight": 600, fill: "var(--accent2)" });
      // block bar (perpendicular): 62% down a vertical edge, 82% along a horizontal one (clear of the label)
      e.bu = e.v ? 0.62 : 0.82;
      const bx = e.x0 + (e.x1 - e.x0) * e.bu, by = e.y0 + (e.y1 - e.y0) * e.bu;
      const bar = e.v ? el("line", { x1: bx - 7, y1: by, x2: bx + 7, y2: by, stroke: "var(--bad)", "stroke-width": 4, "stroke-linecap": "round", class: "an-block" }, ge)
                      : el("line", { x1: bx, y1: by - 9, x2: bx, y2: by + 9, stroke: "var(--bad)", "stroke-width": 4, "stroke-linecap": "round", class: "an-block" }, ge);
      edgeEls[e.id] = { line, lab, bar, bx, by };
    });

    // annotations (placed in empty gutters so they never overlap)
    angTxt = text(svg, 108, 394, "Ang II ⊕", { "text-anchor": "end", "font-size": 11.5, "font-weight": 700, fill: "var(--ok)" });
    bpTag = text(svg, 108, 314, "BP ↑", { "text-anchor": "end", "font-size": 12, "font-weight": 800, fill: "var(--bad)", opacity: 0 });
    ohpTag = text(svg, 384, 234, "17-OHP ↑↑", { "text-anchor": "end", "font-size": 12, "font-weight": 800, fill: "var(--warn)", opacity: 0 });

    // nodes
    const gn = el("g", {}, svg);
    for (const k in N) {
      const [x, y] = pos(k), n = N[k];
      const g = el("g", {}, gn);
      const box = el("rect", { x: x - BW / 2, y: y - BH / 2, width: BW, height: BH, rx: 9, fill: "var(--panel2)", stroke: n.fin === "aldo" ? "var(--b)" : n.fin === "cort" ? "var(--warn)" : n.fin === "andro" ? "var(--muted)" : "var(--line)", "stroke-width": 1.5 }, g);
      const meter = el("rect", { x: x - BW / 2 + 2, y: y - BH / 2 + 2, width: 0, height: BH - 4, rx: 7, fill: "var(--accent)", opacity: 0.22 }, g);
      const label = text(g, x, y + 5, n.t, { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "var(--ink)" });
      nodeEls[k] = { box, meter, label, x, y };
    }
    ohpRing = el("rect", { x: X[2] - BW / 2 - 5, y: 190 - BH / 2 - 5, width: BW + 10, height: BH + 10, rx: 12, fill: "none", stroke: "var(--warn)", "stroke-width": 2.5, class: "an-ring", opacity: 0 }, svg);

    P = pool(el("g", {}, svg), 260, { fill: "var(--accent)" });
    cap = Anim.caption(root.querySelector("#sfCap"));

    root.querySelectorAll("#sfMode button").forEach(b => b.onclick = () => {
      root.querySelectorAll("#sfMode button").forEach(x => x.classList.toggle("on", x === b));
      st.mode = b.dataset.v; st.since = 0;
    });
  }

  function draw(dt) {
    const s = st;
    dash = (dash - dt * 18 * s.acth) % 1000;
    acthPath.setAttribute("stroke-dashoffset", dash.toFixed(1));
    acthPath.setAttribute("stroke-width", (1.5 + s.acth).toFixed(2));
    const cRel = rel(s, "cortisol");
    fbPath.setAttribute("stroke-dashoffset", (-dash * 0.6 * Math.min(1, cRel)).toFixed(1));
    fbPath.setAttribute("opacity", clamp(cRel, 0.12, 1).toFixed(2));

    for (const k in N) {
      const r = rel(s, k), ne = nodeEls[k];
      ne.meter.setAttribute("width", ((BW - 4) * clamp(r / 4, 0, 1)).toFixed(1));
      ne.label.setAttribute("opacity", r < 0.3 && k !== "chol" ? 0.4 : 1);
      ne.box.setAttribute("stroke-width", r > 2.2 ? 3 : 1.5);
    }
    E.forEach(e => {
      const b = blocked(s, e), ee = edgeEls[e.id];
      ee.bar.setAttribute("opacity", b ? 1 : 0);
      ee.lab.setAttribute("fill", b ? "var(--bad)" : "var(--accent2)");
      ee.line.setAttribute("stroke", b ? "var(--bad)" : "var(--muted)");
      ee.line.setAttribute("stroke-dasharray", b ? "3 4" : "none");
    });
    angTxt.setAttribute("opacity", clamp(s.renin / 1.2, 0.08, 1).toFixed(2));
    const docHigh = clamp((rel(s, "doc") - 1.6) / 2, 0, 1);
    bpTag.setAttribute("opacity", (docHigh * (bpOf(s) > 1.3 ? 1 : 0)).toFixed(2));
    const ohpHigh = s.mode === "21" ? clamp((rel(s, "ohp") - 1.5) / 2, 0, 1) : 0;
    ohpTag.setAttribute("opacity", ohpHigh.toFixed(2));
    ohpRing.setAttribute("opacity", ohpHigh.toFixed(2));

    P.begin();
    for (const p of s.parts) {
      const e = p.e;
      P.put(e.x0 + (e.x1 - e.x0) * p.u, e.y0 + (e.y1 - e.y0) * p.u, { fill: "var(--accent)" });
    }
    // particles queued behind a block, pressed against the bar
    const tnow = performance.now() / 1000;
    E.forEach(e => {
      if (!blocked(s, e)) return;
      const q = s.res[e.a].length, ee = edgeEls[e.id];
      const room = Math.floor((e.len * e.bu - 6) / 8);
      const n = Math.min(room, Math.ceil(q / 3));
      for (let i = 0; i < n; i++) {
        const back = 6 + i * 8 + Math.sin(tnow * 7 + i) * 1.2;
        const ux = (e.x1 - e.x0) / e.len, uy = (e.y1 - e.y0) / e.len;
        P.put(ee.bx - ux * back, ee.by - uy * back, { fill: "var(--warn)" });
      }
    });
    P.end();
    bars(s);
    caption(s);
  }

  function caption(s) {
    const list = CAP[s.mode];
    let i;
    if (s.mode === "normal") i = Math.floor(s.since / 6) % list.length;
    else i = s.since < 2.5 ? 0 : s.since < 6.5 ? 1 : 2;
    cap(list.length, i, list[i][0], list[i][1]);
  }

  let barBox, barEls;
  const BARS = [["Cortisol", s => rel(s, "cortisol")], ["ACTH", s => s.acth], ["17-OHP", s => rel(s, "ohp")], ["DOC", s => rel(s, "doc")],
                ["Aldosterone", s => rel(s, "aldo")], ["Renin", s => s.renin], ["Androgens", s => (s.lvl.andro + s.lvl.dhea) / (base.andro + base.dhea)], ["Blood pressure", s => bpOf(s)]];
  function bars(s) {
    if (!barEls) {
      barBox.innerHTML = BARS.map(([n]) => `<div class="an-bar"><div class="an-bl"><span>${n}</span><b></b></div><div class="an-track"><i></i><em></em></div></div>`).join("");
      barEls = [...barBox.querySelectorAll(".an-bar")].map(d => ({ b: d.querySelector("b"), i: d.querySelector("i") }));
    }
    BARS.forEach(([, f], j) => {
      const r = f(s), e = barEls[j], a = arrow(r), c = arrowCls(r);
      e.i.style.width = (clamp(r / 4, 0.01, 1) * 100).toFixed(1) + "%";
      if (e.b._t !== a) { e.b.textContent = a; e.b.className = c; e.i.className = c; e.b._t = a; }
    });
  }

  const L = Anim.loop(dt => { sim(st, dt); draw(dt); });
  return {
    init() {
      const root = document.getElementById("sfRoot");
      const r = baseline(); base = r.b; st = r.s; st.mode = "normal"; st.since = 0;
      build(root);
      barBox = root.querySelector("#sfBars");
      draw(0);
      Anim.register("steroid-flow", { start: L.start, stop: L.stop });
    },
    _st: () => st, _base: () => base
  };
})();
