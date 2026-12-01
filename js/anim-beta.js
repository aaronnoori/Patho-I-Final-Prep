/* =====================================================================
   Insulin release (Endo 4 LO2a–b)
   Controls: ① the step timeline (play/pause + jump to a step)
             ② Normal / Sulfonylurea / Diazoxide
             ③ scrub bar (drag to any moment) + speed (0.25×–2×).
   Every visual quantity is a smooth function of timeline position s, so
   jumping to a step never desynchronises; particles just keep flowing.
   Cycle: 5 steps × 3 s, then a 1.5 s relaxation back to rest.
   ===================================================================== */
const BetaCell = (() => {
  const { el, text, pool, poly, clamp, smooth } = Anim;
  const STEP = 3, T = 16.5;
  const DRUGS = [["normal", "Normal"], ["su", "Sulfonylurea"], ["dz", "Diazoxide"]];
  const STEPS = ["Glucose in", "ATP rises", "K⁺ channel", "Depolarize", "Exocytosis"];
  const CAP = {
    normal: [
      "Blood glucose is high after a meal, and glucose moves into the β cell through GLUT2.",
      "Glucose is metabolized in the mitochondria and ATP rises.",
      "ATP closes the K⁺(ATP) channel, so K⁺ stops leaking out of the cell.",
      "With K⁺ held inside, the membrane depolarizes and voltage-gated Ca²⁺ channels open.",
      "Ca²⁺ influx makes the insulin granules fuse with the membrane and release insulin into the blood."],
    su: [
      "Glucose is low, so only a trickle enters through GLUT2.",
      "Little glucose means little ATP: not enough on its own to close the K⁺ channel.",
      "Sulfonylurea binds the sulfonylurea receptor and closes the K⁺(ATP) channel, the same way ATP does.",
      "The membrane depolarizes anyway, and the Ca²⁺ channels open.",
      "Insulin is released even though glucose is low, which is how sulfonylureas treat type 2 diabetes."],
    dz: [
      "Glucose is high and enters through GLUT2 as normal.",
      "ATP rises just as it does in the normal cell.",
      "Diazoxide holds the K⁺(ATP) channel open despite the ATP, so K⁺ keeps leaking out.",
      "The membrane stays polarized, so the Ca²⁺ channels stay shut.",
      "No Ca²⁺, no exocytosis: insulin stays in its granules, which is why diazoxide is used for insulinoma."]
  };

  const st = { s: 0, play: true, scrub: false, speed: 1, drug: "normal", parts: [], acc: { g: 0, k: 0, ca: 0, atp: 0 }, prevS: 0 };

  /* ---------- state as a function of s ---------- */
  function state(s, drug) {
    const relax = 1 - smooth(s, 15, T);
    const G = drug === "su" ? 0.25 : 1;
    const atp = (drug === "su" ? 0.25 : 1) * smooth(s, 3, 6) * relax;
    let close = 0;
    if (drug === "normal") close = smooth(s, 6, 8.2) * relax;
    if (drug === "su") close = smooth(s, 6.6, 8.6) * relax;               // drug binds, then closes
    const drugBind = drug === "normal" ? 0 : smooth(s, 6, 6.9) * relax;
    let vm = -70 + 15 * close + 37 * close * smooth(s, 9, 10.5);
    if (drug === "dz") vm = -70 - 4 * smooth(s, 6.5, 8) * relax;
    const caOpen = clamp((vm + 52) / 16, 0, 1);
    return { G, atp, close, drugBind, vm, caOpen, relax };
  }

  /* ---------- geometry ---------- */
  const CELL = { x: 170, y: 70, w: 560, h: 360 };
  const GLUT = [170, 205], MITO = [330, 238], KCH = [450, 70], CACH = [730, 255];
  const GRAN = [[300, 360], [360, 385], [420, 355], [480, 388], [540, 358], [600, 384], [650, 352]];
  let svg, P, cap, E = {}, vmPath, vmDot, vmTxt, stepBtns, playBtn, hl, rng, lab;
  const SPEEDS = [0.25, 0.5, 1, 2];

  function build(root) {
    root.innerHTML = `
      <div class="card an-card">
        <div class="an-ctrl">
          <div class="an-steps" id="bcSteps">${STEPS.map((l, i) => `<button data-i="${i}"><i></i>${i + 1} · ${l}</button>`).join("")}</div>
          <span class="an-sep"></span>
          ${Anim.seg("bcDrug", DRUGS, "normal")}
        </div>
        <div class="tlbar">
          <button class="btn tlplay an-play playing" id="bcPlay">❚❚ Pause</button>
          <input type="range" class="slider tlrange" id="bcRng" min="0" max="${T}" step="0.05" value="0" aria-label="Scrub through the cycle">
          <div class="tllabel" id="bcLab"></div>
          <div class="seg tlspeed" id="bcSpd">${SPEEDS.map(v => `<button data-v="${v}" class="${v === 1 ? "on" : ""}">${v}×</button>`).join("")}</div>
        </div>
        <div class="an-svgwrap"><svg id="bcSvg" viewBox="0 0 900 520" role="img" aria-label="Pancreatic beta cell secreting insulin"></svg></div>
        <div class="an-legend"><span><i style="background:var(--a)"></i>Glucose</span><span><i style="background:var(--ok);border-radius:2px"></i>ATP</span><span><i style="background:var(--e)"></i>K⁺</span><span><i style="background:var(--apc)"></i>Ca²⁺</span><span><i style="background:var(--accent)"></i>Insulin</span></div>
        <div class="an-cap" id="bcCap"></div>
      </div>`;
    svg = root.querySelector("#bcSvg");
    // capillary
    el("rect", { x: 0, y: 460, width: 900, height: 42, rx: 10, fill: "color-mix(in srgb, var(--bad) 10%, var(--panel2))", stroke: "var(--line)" }, svg);
    text(svg, 16, 486, "Capillary", { "font-size": 12, "font-weight": 700, fill: "var(--muted)" });
    // cell
    E.mem = el("rect", { x: CELL.x, y: CELL.y, width: CELL.w, height: CELL.h, rx: 46, fill: "color-mix(in srgb, var(--accent) 4%, var(--panel))", stroke: "var(--accent)", "stroke-width": 6 }, svg);
    text(svg, 215, 108, "β cell", { "text-anchor": "start", "font-size": 12, "font-weight": 700, fill: "var(--muted)" });
    // GLUT2
    el("rect", { x: 162, y: 188, width: 16, height: 34, rx: 4, fill: "var(--a)", opacity: 0.85 }, svg);
    el("rect", { x: 167, y: 196, width: 6, height: 18, fill: "var(--panel)" }, svg);
    text(svg, 150, 244, "GLUT2", { "text-anchor": "end", "font-size": 12, "font-weight": 700, fill: "var(--a)" });
    text(svg, 70, 140, "Blood glucose", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "var(--muted)" });
    // mitochondrion + ATP meter
    el("ellipse", { cx: MITO[0], cy: MITO[1], rx: 58, ry: 30, fill: "color-mix(in srgb, var(--ok) 12%, var(--panel2))", stroke: "var(--ok)", "stroke-width": 1.5 }, svg);
    el("path", { d: "M282 238 q12 -16 24 0 t24 0 t24 0 t24 0", fill: "none", stroke: "var(--ok)", "stroke-width": 1.3, opacity: 0.7 }, svg);
    text(svg, MITO[0], 284, "Mitochondrion", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 600, fill: "var(--muted)" });
    el("rect", { x: 400, y: 200, width: 16, height: 70, rx: 4, fill: "var(--panel2)", stroke: "var(--line)" }, svg);
    E.atp = el("rect", { x: 402, y: 268, width: 12, height: 0, rx: 3, fill: "var(--ok)" }, svg);
    text(svg, 408, 290, "ATP", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "var(--ok)" });
    // K-ATP channel on the top membrane
    E.kL = el("rect", { x: 431, y: 56, width: 12, height: 28, rx: 3, fill: "var(--e)" }, svg);
    E.kR = el("rect", { x: 457, y: 56, width: 12, height: 28, rx: 3, fill: "var(--e)" }, svg);
    el("rect", { x: 471, y: 60, width: 22, height: 20, rx: 6, fill: "var(--panel2)", stroke: "var(--e)", "stroke-width": 1.5 }, svg);
    text(svg, 482, 102, "SUR", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "var(--e)" });
    text(svg, 420, 50, "K⁺(ATP) channel", { "text-anchor": "end", "font-size": 12, "font-weight": 700, fill: "var(--e)" });
    E.drug = el("rect", { x: 0, y: 0, width: 26, height: 12, rx: 6, fill: "var(--warn)", opacity: 0 }, svg);
    E.drugTxt = text(svg, 0, 0, "", { "text-anchor": "start", "font-size": 11.5, "font-weight": 800, fill: "var(--warn)", opacity: 0 });
    // Ca channel on the right membrane
    E.cT = el("rect", { x: 716, y: 236, width: 28, height: 12, rx: 3, fill: "var(--apc)" }, svg);
    E.cB = el("rect", { x: 716, y: 262, width: 28, height: 12, rx: 3, fill: "var(--apc)" }, svg);
    text(svg, 812, 300, "Ca²⁺ channel", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "var(--apc)" });
    text(svg, 812, 316, "(voltage-gated)", { "text-anchor": "middle", "font-size": 10.5, fill: "var(--muted)" });
    // granules
    E.gran = GRAN.map(([x, y]) => {
      const g = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 13, fill: "color-mix(in srgb, var(--accent) 22%, var(--panel2))", stroke: "var(--accent)", "stroke-width": 1.5 }, g);
      el("circle", { cx: -3, cy: -2, r: 3, fill: "var(--accent)" }, g); el("circle", { cx: 4, cy: 3, r: 3, fill: "var(--accent)" }, g);
      return g;
    });
    text(svg, 450, 330, "Insulin granules", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 600, fill: "var(--muted)" });
    // Vm inset
    el("rect", { x: 748, y: 16, width: 142, height: 128, rx: 8, fill: "var(--panel2)", stroke: "var(--line)" }, svg);
    text(svg, 756, 32, "Membrane voltage", { "font-size": 10.5, "font-weight": 700, fill: "var(--muted)" });
    const vy = v => 132 - (v + 80) / 80 * 90;
    el("line", { x1: 756, y1: vy(-50), x2: 882, y2: vy(-50), stroke: "var(--apc)", "stroke-dasharray": "3 3", opacity: 0.7 }, svg);
    text(svg, 758, vy(-50) - 4, "Ca²⁺ opens", { "text-anchor": "start", "font-size": 9.5, fill: "var(--apc)" });
    vmPath = el("path", { d: "", fill: "none", stroke: "var(--accent)", "stroke-width": 2 }, svg);
    vmDot = el("circle", { r: 3.5, fill: "var(--accent)" }, svg);
    vmTxt = text(svg, 882, 140, "", { "text-anchor": "end", "font-size": 11, "font-weight": 800, fill: "var(--ink)" });
    E.vy = vy;
    // step highlight ring
    hl = el("circle", { r: 34, fill: "none", stroke: "var(--accent)", "stroke-width": 2.5, class: "an-ring" }, svg);

    P = pool(el("g", {}, svg), 220);
    cap = Anim.caption(root.querySelector("#bcCap"));

    playBtn = root.querySelector("#bcPlay");
    playBtn.onclick = () => { st.play = !st.play; playBtn.textContent = st.play ? "❚❚ Pause" : "▶ Play"; playBtn.classList.toggle("playing", st.play); };
    // scrub: dragging holds the timeline at the thumb; releasing carries on (playing or paused as before)
    rng = root.querySelector("#bcRng"); lab = root.querySelector("#bcLab");
    const seek = v => { st.s = clamp(v, 0, T - 0.001); st.prevS = st.s; st.parts.length = 0; };
    rng.oninput = () => { st.scrub = true; seek(+rng.value); };
    rng.onchange = () => { st.scrub = false; };
    rng.onpointerup = rng.onblur = () => { st.scrub = false; };
    root.querySelectorAll("#bcSpd button").forEach(b => b.onclick = () => {
      root.querySelectorAll("#bcSpd button").forEach(x => x.classList.toggle("on", x === b));
      st.speed = +b.dataset.v;
    });
    stepBtns = [...root.querySelectorAll("#bcSteps button")];
    stepBtns.forEach(b => b.onclick = () => { st.s = +b.dataset.i * STEP + 0.01; st.prevS = st.s; });
    root.querySelectorAll("#bcDrug button").forEach(b => b.onclick = () => {
      root.querySelectorAll("#bcDrug button").forEach(x => x.classList.toggle("on", x === b));
      st.drug = b.dataset.v; st.s = 0; st.prevS = 0;
    });
  }

  /* ---------- particles ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  function spawn(kind) {
    if (kind === "g") { const y = rnd(150, 262); st.parts.push({ k: "g", path: poly([[rnd(8, 60), y], [120, (y + 205) / 2], [GLUT[0], GLUT[1]], [235, rnd(215, 245)], [MITO[0] - 30, MITO[1] + rnd(-10, 10)]]), u: 0, sp: 150 }); }
    if (kind === "atp") st.parts.push({ k: "atp", path: poly([[MITO[0] + 40, MITO[1] - 18], [430, 160], [KCH[0], KCH[1] + 22]]), u: 0, sp: 110 });
    if (kind === "k") { const x = rnd(380, 520); st.parts.push({ k: "k", path: poly([[x, rnd(140, 220)], [KCH[0] + rnd(-2, 2), 100], [KCH[0] + rnd(-2, 2), 52], [KCH[0] + rnd(-40, 40), 6]]), u: 0, sp: 120 }); }
    if (kind === "ca") { const y = rnd(200, 310); st.parts.push({ k: "ca", path: poly([[rnd(840, 895), y], [770, CACH[1] + rnd(-3, 3)], [700, CACH[1] + rnd(-3, 3)], [rnd(560, 660), rnd(300, 380)]]), u: 0, sp: 140 }); }
    if (kind === "ins") { /* spawned by granule fusion */ }
  }
  const COLOR = { g: "var(--a)", atp: "var(--ok)", k: "var(--e)", ca: "var(--apc)", ins: "var(--accent)" };

  function step(dt) {
    dt *= st.speed;
    if (st.play && !st.scrub) st.s += dt;
    if (st.s >= T) { st.s -= T; st.prevS = st.s; }
    const s = st.s, S = state(s, st.drug);
    // emission rates follow the state
    const rate = {
      g: S.G * (s < 9 ? 7 : 2.5),
      atp: st.drug === "dz" ? 0 : (s > 5.4 && s < 8.6 ? 6 * (st.drug === "su" ? 0.3 : 1) : 0),
      k: 8 * (1 - S.close),
      ca: 12 * S.caOpen
    };
    if (st.drug === "dz" && s > 5.4 && s < 8.6) rate.atp = 6;          // ATP still made; channel ignores it
    for (const k in rate) { st.acc[k] = (st.acc[k] || 0) + rate[k] * dt; while (st.acc[k] >= 1) { st.acc[k] -= 1; spawn(k); } }
    // granule fusion events (only when playing forward through step 5)
    GRAN.forEach((g, i) => {
      const tf = 12.4 + i * 0.32 + 0.9;
      if (st.play && st.prevS < tf && s >= tf && S.caOpen > 0.4) for (let j = 0; j < 5; j++)
        st.parts.push({ k: "ins", path: poly([[g[0] + rnd(-6, 6), CELL.y + CELL.h - 2], [g[0] + rnd(-20, 20), 472 + rnd(0, 18)], [g[0] + rnd(120, 260), 470 + rnd(0, 22)]]), u: 0, sp: 70 });
    });
    st.prevS = s;
    for (let i = st.parts.length - 1; i >= 0; i--) { const p = st.parts[i]; p.u += p.sp * dt / p.path.len; if (p.u >= 1) st.parts.splice(i, 1); }
    draw(S);
  }

  function draw(S) {
    const s = st.s, i = Math.min(4, Math.floor(s / STEP));
    // membrane colour tracks voltage
    const dep = clamp((S.vm + 70) / 50, 0, 1);
    E.mem.setAttribute("stroke", dep > 0.05 ? `color-mix(in srgb, var(--warn) ${Math.round(dep * 100)}%, var(--accent))` : "var(--accent)");
    E.atp.setAttribute("height", (66 * S.atp).toFixed(1)); E.atp.setAttribute("y", (268 - 66 * S.atp).toFixed(1));
    const kc = (st.drug === "dz" ? 0 : S.close) * 7;
    E.kL.setAttribute("x", (431 + kc).toFixed(1)); E.kR.setAttribute("x", (457 - kc).toFixed(1));
    const co = S.caOpen * 7;
    E.cT.setAttribute("y", (236 - co).toFixed(1)); E.cB.setAttribute("y", (262 + co).toFixed(1));
    // drug pill: travels in from the top-left during step 3 and docks on SUR
    if (st.drug === "normal") { E.drug.setAttribute("opacity", 0); E.drugTxt.setAttribute("opacity", 0); }
    else {
      const u = S.drugBind, x = 300 + (470 - 300) * u, y = 14 + (44 - 14) * u;
      const col = st.drug === "su" ? "var(--warn)" : "var(--t)";
      E.drug.setAttribute("x", x.toFixed(1)); E.drug.setAttribute("y", y.toFixed(1)); E.drug.setAttribute("fill", col);
      const op = s > 5.6 ? Math.min(1, (s - 5.6) * 2) * S.relax : 0;
      E.drug.setAttribute("opacity", op.toFixed(2));
      E.drugTxt.textContent = st.drug === "su" ? "Sulfonylurea" : "Diazoxide";
      E.drugTxt.setAttribute("x", (x + 32).toFixed(1)); E.drugTxt.setAttribute("y", (y + 10).toFixed(1)); E.drugTxt.setAttribute("fill", col);
      E.drugTxt.setAttribute("opacity", op.toFixed(2));
    }
    // granules: move to the membrane and fuse in step 5 when Ca²⁺ is in
    GRAN.forEach(([x, y], k) => {
      const t0 = 12.4 + k * 0.32, go = S.caOpen > 0.4 ? smooth(s, t0, t0 + 0.9) : 0;
      const back = smooth(s, 15.3, T);                                    // re-formed during relaxation
      const gy = y + (CELL.y + CELL.h - 14 - y) * go * (1 - back);
      const jig = st.drug === "dz" && s > 12 ? Math.sin(s * 9 + k) * 1.5 : 0;
      const op = Math.max(back, 1 - clamp((go - 0.75) / 0.25, 0, 1));
      E.gran[k].setAttribute("transform", `translate(${(x + jig).toFixed(1)} ${gy.toFixed(1)})`);
      E.gran[k].setAttribute("opacity", op.toFixed(2));
    });
    // Vm trace drawn progressively up to s
    let d = "";
    for (let t = 0; t <= s; t += 0.15) { const v = state(t, st.drug).vm; d += (d ? " L" : "M") + (756 + t / T * 126).toFixed(1) + " " + E.vy(v).toFixed(1); }
    vmPath.setAttribute("d", d);
    vmDot.setAttribute("cx", (756 + s / T * 126).toFixed(1)); vmDot.setAttribute("cy", E.vy(S.vm).toFixed(1));
    vmTxt.textContent = Math.round(S.vm) + " mV";
    // highlight the component for the current step
    const H = [GLUT, MITO, KCH, CACH, [475, 395]][i];
    hl.setAttribute("cx", H[0]); hl.setAttribute("cy", H[1]); hl.setAttribute("r", i === 4 ? 46 : i === 1 ? 70 : 34);
    // particles
    P.begin();
    for (const p of st.parts) { const [x, y] = p.path.at(p.u); P.put(x, y, { fill: COLOR[p.k], r: p.k === "atp" ? 3.6 : 3.2 }); }
    P.end();
    // controls + caption
    stepBtns.forEach((b, k) => {
      b.classList.toggle("on", k === i);
      const f = k < i ? 1 : k === i ? clamp((s - k * STEP) / STEP, 0, 1) : 0;
      b.firstChild.style.width = (f * 100).toFixed(1) + "%";
    });
    cap(5, i, `Step ${i + 1}.`, CAP[st.drug][i]);
    if (!st.scrub) rng.value = s.toFixed(2);
    const lt = s.toFixed(1) + " / " + T + " s";
    if (lab._t !== lt) { lab.textContent = lt; lab._t = lt; }
  }

  const L = Anim.loop(step);
  return {
    init() {
      build(document.getElementById("bcRoot"));
      step(0);
      Anim.register("beta-cell", { start: L.start, stop: L.stop });
    },
    _st: () => st, _state: state
  };
})();
