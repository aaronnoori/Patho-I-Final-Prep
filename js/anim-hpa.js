/* =====================================================================
   Cortisol feedback (Endo 3 LO3–5)
   Controls: ① patient  ② the test button (its label follows the patient:
   High-dose DXM for the Cushing states, ACTH/cosyntropin for the two
   insufficiencies; on Normal a small DXM/ACTH toggle picks which).
   CRH, ACTH and cortisol are continuous variables (first-order lags);
   pulses travel each path at a rate set by that hormone's level, and a
   rolling 30-second trace draws itself.
   Scrub + speed: the model state is snapshotted every 0.1 s onto a 90-s
   tape. The scrub bar rewinds through the last 60 s (the whole picture is
   restored from the tape); playing again from a past point truncates the
   tape there and re-runs the model, which is deterministic. Speed (0.5–4×)
   scales model time in ≤0.05-s substeps.
   Steady states (cortisol, ACTH; normal = 1, 1):
     Cushing disease ≈ 2.2, 2.9 · adrenal adenoma ≈ 2.6, 0.3 · ectopic ≈ 2.3, 3.1
     Addison's ≈ 0.25, 2.8 · secondary ≈ 0.15, 0.35
   ===================================================================== */
const HpaLoop = (() => {
  const { el, text, pool, poly, clamp, ease } = Anim;
  const PAT = [["normal", "Normal"], ["pitad", "Cushing disease"], ["adrad", "Adrenal adenoma"], ["ectopic", "Ectopic ACTH"], ["addison", "Addison's"], ["secondary", "Secondary insufficiency"]];
  const R = a => 6 * a / (a + 5);                       // adrenal response to ACTH (normal: R(1) = 1)
  const IDLE = {
    normal: "CRH drives ACTH, ACTH drives cortisol, and cortisol feeds back on both the pituitary and the hypothalamus.",
    pitad: "A pituitary adenoma secretes ACTH at a raised set point, so ACTH and cortisol are both high.",
    adrad: "The adrenal tumour makes cortisol on its own. The high cortisol shuts down CRH and ACTH.",
    ectopic: "A tumour (for example small cell lung carcinoma) pours out ACTH that ignores feedback. The pituitary itself is suppressed.",
    addison: "The adrenal cortex is destroyed, so cortisol is low. With no feedback, CRH and ACTH climb, and ACTH's MSH activity darkens the skin.",
    secondary: "The pituitary fails to make ACTH, so cortisol is low with a low ACTH. There's no hyperpigmentation, and aldosterone is preserved."
  };
  const TITLE = { normal: "Normal axis.", pitad: "Cushing disease.", adrad: "Adrenal adenoma.", ectopic: "Ectopic ACTH.", addison: "Addison's (primary).", secondary: "Secondary insufficiency." };
  const GIVE = {
    dxm: "High-dose dexamethasone, a cortisol analogue, adds a strong feedback signal at the pituitary and hypothalamus.",
    acth: "Cosyntropin (synthetic ACTH) goes straight into the circulation to see whether the adrenal can respond."
  };
  const RESULT = {
    dxm: {
      normal: ["Suppressed.", "ACTH and cortisol both fall."],
      pitad: ["Suppressed: Cushing disease.", "The adenoma still answers a strong enough feedback signal, so ACTH and cortisol fall."],
      adrad: ["Not suppressed.", "Cortisol doesn't fall because the tumour doesn't need ACTH, and ACTH was already suppressed."],
      ectopic: ["Not suppressed.", "Neither falls: the tumour's ACTH ignores feedback, so cortisol stays high."]
    },
    acth: {
      normal: ["Big rise.", "A healthy adrenal answers extra ACTH with a sharp rise in cortisol."],
      addison: ["No rise: primary insufficiency.", "The cortex itself is destroyed, so extra ACTH has nothing to act on."],
      secondary: ["Blunted rise: secondary insufficiency.", "The gland works but has atrophied without ACTH, so cortisol rises much less than normal."]
    }
  };
  const isCush = p => p === "pitad" || p === "adrad" || p === "ectopic";
  const testFor = p => p === "normal" ? st.normTest : isCush(p) ? "dxm" : "acth";

  const st = { pat: "normal", normTest: "dxm", crh: 1, pit: 1, tum: 0, cort: 1, dxm: 0, ex: 0, test: null, tTest: 0, t: 0, tape: [], live: true, play: true, scrub: false, speed: 1, acc: {}, parts: [], mark: null, markLab: "", sinceSwitch: 0 };
  const KEYS = ["t", "crh", "pit", "tum", "cort", "dxm", "ex", "test", "tTest", "mark", "markLab", "pat", "normTest", "sinceSwitch"];
  const SPEEDS = [0.5, 1, 2, 4];

  function targets() {
    const p = st.pat, F = st.cort + st.dxm;
    const crh = 2 / (1 + F);
    let pit;
    if (p === "pitad") pit = 3 / (1 + Math.pow(F / 6, 3));
    else if (p === "secondary") pit = 0.15 * st.crh * 2 / (1 + F);
    else pit = st.crh * 2 / (1 + F);
    const tum = p === "ectopic" ? 3 : 0;
    const A = st.pit + st.tum + st.ex;
    let cort;
    if (p === "adrad") cort = 2.5 + 0.3 * R(A);
    else if (p === "addison") cort = Math.min(0.25, 0.12 * R(A));
    else if (p === "secondary") cort = 0.35 * R(A);
    else cort = R(A);
    return { crh, pit, tum, cort };
  }
  const acthTotal = () => st.pit + st.tum + st.ex;

  /* ---------------- geometry ---------------- */
  const CX = 250;
  const PATH = {
    crh: poly([[CX, 67], [CX, 143]]),
    acth: poly([[CX, 187], [CX, 263]]),
    out: poly([[CX, 307], [CX, 372]]),
    tum: poly([[112, 285], [168, 285]]),
    inj: poly([[318, 248], [CX + 2, 248]]),
    fbP: poly([[332, 285], [400, 285], [400, 165], [336, 165]]),
    fbH: poly([[400, 165], [400, 45], [336, 45]]),
    dxm: poly([[470, 105], [402, 105], [400, 165], [336, 165]])
  };
  let svg, P, cap, box = {}, lines = {}, chart = {}, btn, tog, readout, rootEl, playBtn, rng, lab;

  function build(root) {
    root.innerHTML = `
      <div class="card an-card">
        <div class="an-ctrl"><span class="note">Patient</span>${Anim.seg("hpPat", PAT, "normal")}</div>
        <div class="an-ctrl">
          <button class="btn primary" id="hpGive"></button>
          <span id="hpTogWrap">${Anim.seg("hpTog", [["dxm", "DXM"], ["acth", "ACTH"]], "dxm")}</span>
        </div>
        <div class="tlbar">
          <button class="btn tlplay playing" id="hpPlay">❚❚ Pause</button>
          <input type="range" class="slider tlrange" id="hpRng" min="-60" max="0" step="0.1" value="0" aria-label="Scrub back through the last 60 seconds">
          <div class="tllabel" id="hpLab">Live</div>
          <div class="seg tlspeed" id="hpSpd">${SPEEDS.map(v => `<button data-v="${v}" class="${v === 1 ? "on" : ""}">${v}×</button>`).join("")}</div>
        </div>
        <div class="an-svgwrap"><svg id="hpSvg" viewBox="0 0 900 390" role="img" aria-label="Hypothalamic-pituitary-adrenal feedback loop"></svg></div>
        <div class="an-read" id="hpRead"></div>
        <div class="an-cap" id="hpCap"></div>
      </div>`;
    svg = root.querySelector("#hpSvg"); rootEl = root;
    const defs = el("defs", {}, svg);
    const mk = el("marker", { id: "hpArr", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: "userSpaceOnUse", orient: "auto" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 z", fill: "var(--muted)" }, mk);

    // stimulatory paths (redrawn on every patient switch)
    [["crh", "CRH", 110], ["acth", "ACTH", 210], ["out", "cortisol → tissues", 345]].forEach(([k, lab, y]) => {
      lines[k] = el("path", { d: PATH[k].d, fill: "none", stroke: "var(--muted)", "stroke-width": 2, "marker-end": "url(#hpArr)", class: "an-draw" }, svg);
      text(svg, CX + 12, y, lab, { "font-size": 12, "font-weight": 700, fill: "var(--muted)" });
    });
    lines.tum = el("path", { d: PATH.tum.d, fill: "none", stroke: "var(--accent)", "stroke-width": 2, "marker-end": "url(#hpArr)", opacity: 0 }, svg);
    lines.inj = el("path", { d: PATH.inj.d, fill: "none", stroke: "var(--accent2)", "stroke-width": 2, "stroke-dasharray": "4 4", opacity: 0 }, svg);
    lines.injTxt = text(svg, 390, 252, "Cosyntropin", { "text-anchor": "end", "font-size": 11.5, "font-weight": 800, fill: "var(--accent2)", opacity: 0 });
    // feedback arcs
    lines.fbP = el("path", { d: PATH.fbP.d, fill: "none", stroke: "var(--bad)", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    lines.fbH = el("path", { d: PATH.fbH.d, fill: "none", stroke: "var(--bad)", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    el("line", { x1: 334, y1: 155, x2: 334, y2: 175, stroke: "var(--bad)", "stroke-width": 3 }, svg);
    el("line", { x1: 334, y1: 35, x2: 334, y2: 55, stroke: "var(--bad)", "stroke-width": 3 }, svg);
    text(svg, 416, 225, "cortisol (−)", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "var(--bad)", transform: "rotate(90 416 225)" });
    lines.dxm = el("path", { d: "M470 105 L402 105", fill: "none", stroke: "var(--bad)", "stroke-width": 2, "stroke-dasharray": "4 4", opacity: 0 }, svg);
    lines.dxmTxt = text(svg, 476, 109, "DXM", { "font-size": 12, "font-weight": 800, fill: "var(--bad)", opacity: 0 });

    // boxes
    const mkBox = (k, y, label) => {
      const g = el("g", {}, svg);
      const r = el("rect", { x: CX - 80, y: y - 20, width: 160, height: 40, rx: 10, fill: "var(--panel2)", stroke: "var(--line)", "stroke-width": 1.5 }, g);
      const t = text(g, CX, y + 5, label, { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "var(--ink)" });
      box[k] = { g, r, t };
    };
    mkBox("hyp", 45, "Hypothalamus"); mkBox("pit", 165, "Pituitary"); mkBox("adr", 285, "Adrenal cortex");
    const tg = el("g", { opacity: 0 }, svg);
    el("rect", { x: 10, y: 265, width: 102, height: 40, rx: 10, fill: "var(--panel2)", stroke: "var(--accent)", "stroke-width": 1.5 }, tg);
    text(tg, 61, 290, "Lung tumour", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "var(--ink)" });
    box.tum = { g: tg };

    // rolling chart
    const cx0 = 520, cx1 = 880, cy0 = 30, cy1 = 330;
    el("rect", { x: cx0, y: cy0, width: cx1 - cx0, height: cy1 - cy0, rx: 8, fill: "var(--panel2)", stroke: "var(--line)" }, svg);
    const vy = v => cy1 - clamp(v, 0, 6) / 6 * (cy1 - cy0 - 10);
    [[6, "6×"], [3, "3×"], [1, "normal"], [0, "0"]].forEach(([v, l]) => {
      text(svg, cx0 - 6, vy(v) + 4, l, { "text-anchor": "end", "font-size": 10.5, fill: "var(--muted)" });
      if (v === 1) el("line", { x1: cx0, y1: vy(1), x2: cx1, y2: vy(1), stroke: "var(--muted)", "stroke-dasharray": "4 4", opacity: 0.6 }, svg);
    });
    text(svg, cx0 + 8, cy1 + 18, "last 30 s", { "font-size": 10.5, fill: "var(--muted)" });
    chart.mark = el("line", { x1: 0, y1: cy0, x2: 0, y2: cy1, stroke: "var(--accent2)", "stroke-width": 1.5, "stroke-dasharray": "3 3", opacity: 0 }, svg);
    chart.markTxt = text(svg, 0, cy0 - 7, "", { "font-size": 10.5, "font-weight": 800, fill: "var(--accent2)", opacity: 0 });
    chart.acth = el("path", { d: "", fill: "none", stroke: "var(--accent)", "stroke-width": 2.2 }, svg);
    chart.cort = el("path", { d: "", fill: "none", stroke: "var(--warn)", "stroke-width": 2.6 }, svg);
    chart.legA = text(svg, cx1 - 8, cy1 + 18, "", { "text-anchor": "end", "font-size": 10.5, "font-weight": 700 }, svg);
    chart.legA.innerHTML = `<tspan fill="var(--warn)">━ Cortisol</tspan><tspan dx="10" fill="var(--accent)">━ ACTH</tspan>`;
    Object.assign(chart, { cx0, cx1, vy });

    P = pool(el("g", {}, svg), 160);
    cap = Anim.caption(root.querySelector("#hpCap"));
    readout = root.querySelector("#hpRead");
    btn = root.querySelector("#hpGive"); tog = root.querySelector("#hpTogWrap");
    btn.onclick = give;
    root.querySelectorAll("#hpPat button").forEach(b => b.onclick = () => {
      commit(); setPlay(true);
      st.pat = b.dataset.v; st.test = null; st.mark = null; st.sinceSwitch = 0;
      segOn("#hpPat", st.pat); redraw(); syncButton();
    });
    root.querySelectorAll("#hpTog button").forEach(b => b.onclick = () => {
      st.normTest = b.dataset.v; segOn("#hpTog", st.normTest); syncButton();
    });
    playBtn = root.querySelector("#hpPlay"); rng = root.querySelector("#hpRng"); lab = root.querySelector("#hpLab");
    playBtn.onclick = () => setPlay(!st.play);
    rng.oninput = () => { st.scrub = true; seek(+rng.value); };
    rng.onchange = () => { st.scrub = false; };
    rng.onpointerup = rng.onblur = () => { st.scrub = false; };
    root.querySelectorAll("#hpSpd button").forEach(b => b.onclick = () => {
      segOn("#hpSpd", b.dataset.v); st.speed = +b.dataset.v;
    });
    syncButton(); redraw();
  }

  function syncButton() {
    const t = testFor(st.pat);
    btn.textContent = t === "dxm" ? "Give High-Dose DXM" : "Give ACTH / Cosyntropin";
    tog.style.display = st.pat === "normal" ? "" : "none";
  }
  const segOn = (id, v) => rootEl.querySelectorAll(id + " button").forEach(x => x.classList.toggle("on", x.dataset.v === String(v)));
  function setPlay(on) {
    st.play = on; playBtn.textContent = on ? "❚❚ Pause" : "▶ Play"; playBtn.classList.toggle("playing", on);
  }
  /* ---------- tape: record, seek, commit ---------- */
  function record() {
    const L = st.tape[st.tape.length - 1];
    if (L && st.t - L.t < 0.1) return;
    const o = { acth: acthTotal() }; KEYS.forEach(k => o[k] = st[k]); st.tape.push(o);
    while (st.tape.length && st.tape[0].t < st.t - 90) st.tape.shift();
  }
  function seek(rel) {                                   // rel = seconds before the newest recorded moment (≤ 0)
    const tp = st.tape; if (!tp.length) return;
    const end = tp[tp.length - 1].t, want = end + rel;
    let i = tp.length - 1; while (i > 0 && tp[i - 1].t >= want) i--;
    const o = tp[i], prevPat = st.pat, prevNT = st.normTest;
    KEYS.forEach(k => st[k] = o[k]);
    st.live = i === tp.length - 1; st.parts.length = 0;
    if (st.pat !== prevPat) { segOn("#hpPat", st.pat); boxes(); syncButton(); }
    if (st.normTest !== prevNT) { segOn("#hpTog", st.normTest); syncButton(); }
  }
  function commit() {                                    // continuing from a rewound point drops the old future
    if (st.live) return;
    while (st.tape.length && st.tape[st.tape.length - 1].t > st.t + 1e-6) st.tape.pop();
    st.live = true;
  }
  // the loop draws itself: stroke-dashoffset from full length to 0
  function redraw() {
    ["crh", "acth", "out"].forEach(k => {
      const L = PATH[k].len, e = lines[k];
      e.style.transition = "none"; e.style.strokeDasharray = L; e.style.strokeDashoffset = L;
      e.getBoundingClientRect();
      e.style.transition = "stroke-dashoffset .9s ease"; e.style.strokeDashoffset = 0;
    });
    boxes();
  }
  function boxes() {
    const p = st.pat;
    box.pit.t.textContent = p === "pitad" ? "Pituitary adenoma" : p === "secondary" ? "Pituitary (failing)" : "Pituitary";
    box.adr.t.textContent = p === "adrad" ? "Adrenal adenoma" : p === "addison" ? "Adrenal (destroyed)" : p === "secondary" ? "Adrenal (atrophied)" : "Adrenal cortex";
    box.pit.r.setAttribute("stroke", p === "pitad" ? "var(--bad)" : p === "secondary" ? "var(--muted)" : "var(--line)");
    box.adr.r.setAttribute("stroke", p === "adrad" ? "var(--bad)" : p === "addison" || p === "secondary" ? "var(--muted)" : "var(--line)");
    box.pit.g.setAttribute("opacity", p === "secondary" ? 0.55 : 1);
    box.adr.g.setAttribute("opacity", p === "addison" ? 0.45 : 1);
    box.tum.g.setAttribute("opacity", p === "ectopic" ? 1 : 0);
    lines.tum.setAttribute("opacity", p === "ectopic" ? 1 : 0);
  }

  function give() {
    commit(); setPlay(true);
    st.test = testFor(st.pat); st.tTest = 0; st.mark = st.t; st.markLab = st.test === "dxm" ? "DXM given" : "ACTH given";
  }

  function step(dt) {
    dt *= st.speed;
    if (st.play && !st.scrub) {
      commit();
      for (let r = dt; r > 1e-9; r -= 0.05) advance(Math.min(0.05, r));
    }
    pulses(dt);
    draw(dt);
  }

  function advance(dt) {
    st.t += dt; st.sinceSwitch += dt;
    if (st.test) st.tTest += dt;
    // drug levels: held 14 s, then wash out
    const on = st.test && st.tTest < 14;
    const wash = st.test ? 3 : 0.6;                      // a patient switch clears the drug quickly
    st.dxm = ease(st.dxm, on && st.test === "dxm" ? 8 : 0, dt, on ? 0.8 : wash);
    st.ex = ease(st.ex, on && st.test === "acth" ? 5 : 0, dt, on ? 0.6 : wash * 0.8);
    if (st.test && st.tTest > 24) st.test = null;
    const T = targets();
    st.crh = ease(st.crh, T.crh, dt, 1.2); st.pit = ease(st.pit, T.pit, dt, 1.2);
    st.tum = ease(st.tum, T.tum, dt, 0.8); st.cort = ease(st.cort, T.cort, dt, 2);
    record();                                            // tape feeds both the chart and the scrub bar
  }

  function pulses(dt) {
    const rates = { crh: 2.2 * st.crh, acth: 2.2 * st.pit, tum: 2.2 * st.tum, inj: 2.2 * st.ex, out: 2.2 * st.cort, fbP: 1.6 * st.cort, fbH: 1.6 * st.cort, dxm: 0.9 * st.dxm };
    for (const k in rates) {
      st.acc[k] = (st.acc[k] || 0) + Math.min(rates[k], 12) * dt;
      while (st.acc[k] >= 1) { st.acc[k] -= 1; st.parts.push({ k, u: 0 }); }
    }
    for (let i = st.parts.length - 1; i >= 0; i--) { const p = st.parts[i]; p.u += 95 * dt / PATH[p.k].len; if (p.u >= 1) st.parts.splice(i, 1); }
  }

  const COL = { crh: "var(--a)", acth: "var(--accent)", tum: "var(--accent)", inj: "var(--accent2)", out: "var(--warn)", fbP: "var(--bad)", fbH: "var(--bad)", dxm: "var(--bad)" };
  let dashOff = 0;
  function draw(dt) {
    // feedback arcs march at a speed set by the feedback signal
    const fb = st.cort + st.dxm;
    dashOff -= dt * 14 * Math.min(fb, 4);
    lines.fbP.setAttribute("stroke-dashoffset", dashOff.toFixed(1)); lines.fbH.setAttribute("stroke-dashoffset", dashOff.toFixed(1));
    const fop = clamp(0.2 + fb / 2, 0.2, 1).toFixed(2);
    lines.fbP.setAttribute("opacity", fop); lines.fbH.setAttribute("opacity", fop);
    lines.fbP.setAttribute("stroke-width", (1.5 + Math.min(fb, 6) * 0.5).toFixed(2));
    lines.fbH.setAttribute("stroke-width", (1.5 + Math.min(fb, 6) * 0.5).toFixed(2));
    const dOp = clamp(st.dxm / 4, 0, 1).toFixed(2), iOp = clamp(st.ex / 3, 0, 1).toFixed(2);
    lines.dxm.setAttribute("opacity", dOp); lines.dxmTxt.setAttribute("opacity", dOp);
    lines.inj.setAttribute("opacity", iOp); lines.injTxt.setAttribute("opacity", iOp);
    // box glow follows each gland's output
    box.hyp.r.setAttribute("stroke-width", (1 + st.crh * 1.2).toFixed(2));
    box.pit.r.setAttribute("stroke-width", (1 + st.pit * 1.0).toFixed(2));
    box.adr.r.setAttribute("stroke-width", (1 + st.cort * 1.0).toFixed(2));
    P.begin();
    for (const p of st.parts) { const [x, y] = PATH[p.k].at(p.u); P.put(x, y, { fill: COL[p.k], r: p.k === "dxm" ? 4 : 3.4 }); }
    P.end();
    // chart
    const X = t => chart.cx0 + (t - (st.t - 30)) / 30 * (chart.cx1 - chart.cx0);
    let dc = "", da = "";
    for (const o of st.tape) {
      if (o.t < st.t - 30.05 || o.t > st.t + 1e-6) continue;
      const t = o.t, c = o.cort, a = o.acth, x = Math.max(chart.cx0, X(t)).toFixed(1); dc += (dc ? " L" : "M") + x + " " + chart.vy(c).toFixed(1); da += (da ? " L" : "M") + x + " " + chart.vy(a).toFixed(1); }
    chart.cort.setAttribute("d", dc); chart.acth.setAttribute("d", da);
    if (st.mark != null && st.mark > st.t - 30) {
      const x = X(st.mark);
      chart.mark.setAttribute("x1", x); chart.mark.setAttribute("x2", x); chart.mark.setAttribute("opacity", 1);
      const flip = x > chart.cx1 - 70;
      chart.markTxt.setAttribute("x", flip ? x - 5 : x + 5); chart.markTxt.setAttribute("text-anchor", flip ? "end" : "start");
      chart.markTxt.textContent = st.markLab;
      chart.markTxt.setAttribute("opacity", 1);
    } else { chart.mark.setAttribute("opacity", 0); chart.markTxt.setAttribute("opacity", 0); }
    readouts(); caption(); scrubbar();
  }

  function scrubbar() {
    const end = st.tape.length ? st.tape[st.tape.length - 1].t : st.t, back = Math.max(0, end - st.t);
    if (!st.scrub) rng.value = (-back).toFixed(1);
    const s = back < 0.05 ? (st.play ? "Live" : "Paused") : back.toFixed(1) + " s ago";
    if (lab._t !== s) { lab.textContent = s; lab._t = s; }
  }

  function readouts() {
    const A = acthTotal();
    const cell = (n, v) => `<div>${n}<b class="${Anim.arrowCls(v)}">${Anim.arrow(v)}</b></div>`;
    const skin = st.pat === "addison" ? "Darkened (MSH)" : "Normal";
    const html = cell("CRH", st.crh) + cell("ACTH", A) + cell("Cortisol", st.cort) + `<div>Skin<b class="${st.pat === "addison" ? "hi" : "ok"}">${skin}</b></div>`;
    if (readout._h !== html) { readout.innerHTML = html; readout._h = html; }
  }

  function caption() {
    if (!st.test) { cap(3, 0, TITLE[st.pat], IDLE[st.pat] + " Press the test button to test the axis."); return; }
    if (st.tTest < 3) { cap(3, 1, st.test === "dxm" ? "High-dose DXM given." : "Cosyntropin given.", GIVE[st.test]); return; }
    const r = RESULT[st.test][st.pat];
    cap(3, 2, r[0], r[1]);
  }

  const L = Anim.loop(step);
  return {
    init() {
      build(document.getElementById("hpRoot"));
      for (let i = 0; i < 60; i++) step(0.05);     // settle and pre-fill a few seconds of trace
      Anim.register("cortisol-loop", { start: L.start, stop: L.stop });
    },
    _st: () => st
  };
})();
