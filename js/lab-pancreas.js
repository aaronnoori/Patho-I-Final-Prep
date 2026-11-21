/* =====================================================================
   Calcium & Pancreas Lab (Endo 4): ① Calcium lab ② β-cell lab ③ Fed vs fasted
   Built from Dr. Park's Endo 4 slides (LO1a–LO2d).
   ===================================================================== */
const PancreasLab = (() => {
  const $ = id => document.getElementById(id);
  const toggle = (key, label, sub, on) => `<div class="tg ${on ? "on" : ""}" data-k="${key}"><div>${label}${sub ? `<small>${sub}</small>` : ""}</div><span class="sw"></span></div>`;
  const wireToggles = (root, st, cb) => root.querySelectorAll(".tg").forEach(t => t.addEventListener("click", () => { st[t.dataset.k] = !st[t.dataset.k]; t.classList.toggle("on", st[t.dataset.k]); cb(); }));
  const seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${v === cur ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const wireSeg = (root, id, st, key, cb) => root.querySelectorAll(`#${id} button`).forEach(b => b.addEventListener("click", () => {
    st[key] = b.dataset.v; root.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle("on", x === b)); cb();
  }));
  const bars = cols => `<div class="bars">${cols.map(([l, v, c, val]) => `<div class="col">${val !== undefined ? `<div class="note" style="margin:0 0 2px;font-weight:700">${val}</div>` : ""}<div class="bar" style="height:${Math.max(2, Math.min(100, v))}%;background:${c}"></div><div class="lbl" style="text-align:center">${l}</div></div>`).join("")}</div>`;
  const verdict = (cls, txt) => `<div class="verdict ${cls === "mid" ? "" : cls}" style="${cls === "mid" ? "color:var(--warn)" : ""}">${txt}</div>`;
  const fact = (k, v, c) => `<div class="fact"><span class="note">${k}</span><b class="${c || ""}">${v}</b></div>`;
  const tbl = (head, rows) => `<div class="tablewrap"><table class="sheet"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<td><b>${c}</b></td>`).join("")}</tr>`).join("")}</table></div>`;

  /* ================= ① CALCIUM LAB ================= */
  function calcium() {
    const root = $("m-c-ca");
    const st = { vitd: "ok", gland: "normal", age: "adult", alpha: true, calcitonin: true };
    const render = () => {
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(290px,1fr) 1.6fr">
        <div class="card"><h3>Set the system</h3>
          <div class="note" style="margin-bottom:4px">Vitamin D (sun + diet)</div>${seg("caVit", [["low", "Deficient"], ["ok", "Adequate"]], st.vitd)}
          <div class="note" style="margin:12px 0 4px">Parathyroid glands</div>${seg("caGl", [["normal", "Normal"], ["removed", "Removed (surgery)"], ["adenoma", "Adenoma"]], st.gland)}
          <div class="note" style="margin:12px 0 4px">Patient</div>${seg("caAge", [["child", "Child"], ["adult", "Adult"]], st.age)}
          <div class="toggles" style="margin-top:12px">
            ${toggle("alpha", "1α-hydroxylase (kidney)", "Makes calcitriol; stimulated by PTH. Off = congenital absence or chronic renal failure", st.alpha)}
            ${toggle("calcitonin", "Calcitonin (thyroid C cells)", "Released when calcium is high; inhibits osteoclasts", st.calcitonin)}
          </div>
        </div>
        <div class="card"><h3>Calcium &amp; phosphate</h3><div id="caBars"></div><div class="facts" id="caFacts"></div><div id="caFlow" style="margin-top:10px"></div><div class="outcome" id="caOut"></div></div></div>`;
      wireSeg(root, "caVit", st, "vitd", draw); wireSeg(root, "caGl", st, "gland", draw); wireSeg(root, "caAge", st, "age", draw);
      wireToggles(root, st, draw);
      draw();
    };
    const draw = () => {
      const sub = st.vitd === "ok" ? 1 : 0.22;
      let pth = 1, ca = 9.6, calcitriol = 1, phos = 3.8;
      for (let i = 0; i < 120; i++) {
        pth = st.gland === "adenoma" ? 3.2 : st.gland === "removed" ? 0.02 : Math.max(0.05, Math.min(6, Math.pow(9.6 / Math.max(ca, 5), 3)));
        calcitriol = sub * (st.alpha ? 1 : 0.04) * (0.5 + 0.5 * Math.min(pth, 3));
        const ctEffect = st.calcitonin && ca > 10.4 ? 0.45 * (ca - 10.4) : 0;
        ca = 9.6 + 1.25 * (pth - 1) + 1.3 * (calcitriol - 1) - ctEffect;
        phos = 3.8 + 1.5 * (calcitriol - 1) + 0.45 * (pth - 1) - 1.75 * (pth - 1);
      }
      ca = Math.max(4.5, Math.min(15, ca)); phos = Math.max(0.8, Math.min(8.5, phos));
      const uPhos = Math.max(10, 100 * (0.35 + 0.65 * pth));
      const uCa = Math.max(10, 100 * (0.4 + Math.max(0, (ca - 9.6)) * 0.9 + 0.2 * calcitriol - 0.25 * (pth - 1)));
      const lowCa = ca < 8.6, highCa = ca > 10.5;
      $("caBars").innerHTML = bars([
        ["Serum calcium", (ca - 4) / 11 * 100, highCa || lowCa ? "var(--bad)" : "var(--ok)", ca.toFixed(1) + " mg/dL"],
        ["Serum phosphate", phos / 8.5 * 100, phos > 4.6 || phos < 2.5 ? "var(--bad)" : "var(--ok)", phos.toFixed(1) + " mg/dL"],
        ["PTH", Math.min(100, pth / 6 * 100), pth > 1.8 ? "var(--bad)" : pth < 0.4 ? "var(--accent)" : "var(--ok)", pth > 1.8 ? "high" : pth < 0.4 ? "low" : "normal"],
        ["Calcitriol", Math.min(100, calcitriol / 2.2 * 100), calcitriol < 0.5 ? "var(--accent)" : "var(--ok)", calcitriol < 0.25 ? "very low" : calcitriol < 0.5 ? "low" : "normal"],
        ["Urine phosphate", Math.min(100, uPhos / 450 * 100), uPhos > 150 ? "var(--warn)" : "var(--ok)", uPhos > 150 ? "high" : uPhos < 60 ? "low" : "normal"]
      ]);
      const bone = calcitriol < 0.5 ? (st.age === "child" ? "Rickets: growth failure, bowed legs" : "Osteomalacia: soft bone, normal total mass")
        : pth > 2.2 ? "Resorption → osteoporosis" : "Normal";
      $("caFacts").innerHTML = fact("Calcium", lowCa ? "Low" : highCa ? "High" : "Normal", lowCa || highCa ? "no" : "yes")
        + fact("Phosphate", phos > 4.6 ? "High" : phos < 2.5 ? "Low" : "Normal", phos > 4.6 || phos < 2.5 ? "no" : "yes")
        + fact("Bone", bone, bone === "Normal" ? "yes" : "no")
        + fact("Urine calcium", uCa > 150 ? "High — stone risk" : "Normal", uCa > 150 ? "no" : "yes")
        + fact("Symptoms", lowCa ? "Perioral numbness, carpal spasm" : highCa ? "Stones, constipation, bone pain" : "None", lowCa || highCa ? "no" : "yes");
      $("caFlow").innerHTML = tbl(["Route", "What it is doing now"], [
        ["Gut", calcitriol < 0.5 ? "Little calcium or phosphate absorbed — calcitriol is low" : "Calcitriol drives calbindin D and absorbs calcium and phosphate"],
        ["Kidney", pth < 0.4 ? "No PTH: calcium is lost in urine, phosphate is reabsorbed avidly" : pth > 1.8 ? "PTH holds on to calcium and dumps phosphate (phosphaturia)" : "Balanced"],
        ["Bone", pth > 1.8 ? "PTH → RANKL → osteoclast resorption releases calcium and phosphate" : pth < 0.4 ? "Little resorption" : "Normal remodeling"]
      ]);
      let v, note;
      if (st.gland === "adenoma") { v = ["no", "Primary hyperparathyroidism"]; note = "An autonomous adenoma secretes PTH regardless of the calcium it produces. PTH raises calcium from three directions — resorption through RANKL, renal reabsorption, and calcitriol-driven absorption from the gut — while simultaneously inhibiting the Na⁺-phosphate cotransporter, so phosphate is dumped in the urine. The result is the classic pair: <b>hypercalcemia with hypophosphatemia</b>. Patients present with kidney stones from the hypercalciuria, osteoporosis from the unrelenting resorption, and pain from the stones, constipation or bone disease."; }
      else if (st.gland === "removed") { v = ["no", "Hypoparathyroidism"]; note = "With the glands gone — the usual cause is thyroid surgery for cancer or Graves' disease, or parathyroid surgery itself — every PTH action is lost. Renal calcium reabsorption falls, 1α-hydroxylase is no longer stimulated so less calcitriol is made and the gut absorbs less, and the Na⁺-phosphate cotransporter is no longer inhibited so phosphate is retained. <b>Low calcium with high phosphate</b> is the mirror image of primary hyperparathyroidism, and the low ionized calcium is what produces perioral numbness and carpal spasm."; }
      else if (!st.alpha) { v = ["no", "Vitamin D resistance"]; note = "The substrate is there but the kidney cannot make the active hormone: this is the pattern of congenital absence of 1α-hydroxylase, or — more commonly — chronic renal failure. 25-hydroxycholecalciferol would measure normal while calcitriol is almost absent. Without calcitriol the intestine cannot absorb calcium or phosphate, calcium falls, and the normal glands respond with more PTH: <b>secondary</b> hyperparathyroidism. " + (st.age === "child" ? "In a child the growth plates are open, so bone being laid down cannot be mineralized: rickets, with growth failure and bowed legs." : "In an adult only newly formed bone is affected: osteomalacia, with soft weight-bearing bones and bone pain but a normal total bone mass."); }
      else if (st.vitd === "low") { v = ["no", "Vitamin D deficiency → secondary hyperparathyroidism"]; note = "Too little cholecalciferol from sun or diet means too little substrate for the liver's 25-hydroxylation and the kidney's 1α-hydroxylation, so calcitriol falls and intestinal absorption of calcium and phosphate falls with it. The glands are normal and they respond correctly — PTH climbs, which partly defends the serum calcium by pulling it from bone and the kidney. That is secondary hyperparathyroidism: <b>high PTH with a low or low-normal calcium</b>, unlike the primary form where both are high. " + (st.age === "child" ? "The growing skeleton cannot be mineralized: rickets." : "Newly formed bone cannot be mineralized: osteomalacia."); }
      else if (!st.calcitonin) { v = ["mid", "No calcitonin — little change at rest"]; note = "Calcitonin comes from the parafollicular C cells of the thyroid, and the major stimulus for its release is a <b>high</b> serum calcium. It lowers calcium by inhibiting osteoclast activity and increasing renal excretion of calcium and phosphate. Because it only acts when calcium is high, removing it changes very little in a person whose calcium is normal — combine it with a parathyroid adenoma to see the difference it makes."; }
      else { v = ["yes", "Normal calcium homeostasis"]; note = "PTH responds to the <b>ionized</b> calcium within minutes: it holds calcium back in the kidney, dumps phosphate there, drives 1α-hydroxylase to make calcitriol for intestinal absorption, and signals osteoclasts through RANKL while directly stimulating osteoblasts. Calcitonin opposes it when calcium rises. Break one component at a time and watch which of the two ions moves, and in which direction."; }
      $("caOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    };
    render();
  }

  /* ================= PATIENT DEFINITIONS (β-cell lab) ================= */
  const DM = {
    normal: { l: "No diabetes", cap: 1, exo: 0, auto: 0, resist: 1 },
    type1: { l: "Type 1", cap: 0.03, exo: 0, auto: 0, resist: 1 },
    type2: { l: "Type 2, early", cap: 1.75, exo: 0, auto: 0, resist: 0.35 },
    type2late: { l: "Type 2, late", cap: 0.45, exo: 0, auto: 0, resist: 0.4 },
    exo: { l: "On injected insulin", cap: 0.12, exo: 1.1, auto: 0, resist: 1 },
    insulinoma: { l: "Insulinoma", cap: 1.2, exo: 0, auto: 1.3, resist: 1 }
  };
  const shared = { dm: "type1" };
  let syncBeta = () => {};

  /* ================= ② β-CELL LAB ================= */

  /* animated cross-section of a beta cell; p = 0..5 through the secretion sequence */
  function cellSVG(p, reach, closed, st, P) {
    const W = 600, H = 232, mem = 150;                       // membrane y
    const on = k => p >= k, prog = k => Math.max(0, Math.min(1, p - k));
    const blocked = k => reach <= k && p >= k + 0.4;
    const glucoseIn = prog(0), atp = prog(1), kprog = prog(2), depol = prog(3), ca = prog(4);
    const mv = -70 + (on(3) ? 30 * Math.min(1, depol) : 0);
    const dots = (n, x0, y0, dx, dy, r, fill, t) => Array.from({ length: n }, (_, i) =>
      `<circle cx="${x0 + dx * (i - (n - 1) / 2) + (t ? Math.sin((i + p) * 2.1) * 2 : 0)}" cy="${y0 + dy * (i % 2)}" r="${r}" style="fill:${fill}"/>`).join("");
    return `<svg viewBox="0 0 ${W} ${H}" font-family="inherit">
      <rect x="0" y="0" width="${W}" height="${mem - 14}" style="fill:var(--n3);opacity:.06"/>
      <text x="8" y="14" font-size="9" style="fill:var(--muted)">OUTSIDE (plasma)</text>
      <rect x="0" y="${mem - 14}" width="${W}" height="14" rx="3" style="fill:var(--muted);opacity:.3"/>
      <text x="8" y="${mem + 14}" font-size="9" style="fill:var(--muted)">INSIDE the β cell</text>

      <!-- GLUT-2 -->
      <rect x="54" y="${mem - 16}" width="26" height="18" rx="4" style="fill:var(--panel);stroke:var(--n3);stroke-width:2"/>
      <text x="67" y="${mem - 22}" text-anchor="middle" font-size="9" style="fill:var(--n3)">GLUT-2</text>
      <g class="fade-in">${dots(3, 67, 28 + 60 * Math.min(1, glucoseIn), 13, 0, 4.5, "var(--n3)", 1)}
        <path d="M67 ${34 + 60 * Math.min(1, glucoseIn)} L67 ${mem - 20}" class="flow" style="fill:none;stroke:var(--n3);stroke-width:2"/>
        ${on(0.9) ? dots(2, 67, mem + 26, 14, 0, 4.5, "var(--n3)", 1) : ""}</g>
      <text x="67" y="${mem + 52}" text-anchor="middle" font-size="9" style="fill:${on(0.9) ? "var(--ink)" : "var(--muted)"};opacity:${on(0.9) ? 1 : .35}">glucose</text>

      <!-- ATP -->
      <g opacity="${on(1) ? 1 : .25}">
        <ellipse cx="172" cy="${mem + 40}" rx="40" ry="22" style="fill:var(--panel);stroke:var(--n2);stroke-width:2"/>
        <text x="172" y="${mem + 36}" text-anchor="middle" font-size="9" style="fill:var(--muted)">metabolism</text>
        <text x="172" y="${mem + 50}" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--n2)">ATP ↑</text>
        ${on(1) ? `<circle cx="172" cy="${mem + 40}" r="${44 + 6 * Math.sin(p * 3)}" style="fill:none;stroke:var(--n2);stroke-width:1.5;opacity:${0.5 * Math.min(1, atp)}"/>` : ""}
        ${on(1.6) ? `<path d="M212 ${mem + 34} L268 ${mem + 6}" class="flow" style="fill:none;stroke:var(--n2);stroke-width:2"/>` : ""}
      </g>
      ${blocked(1) ? `<text x="236" y="${mem + 44}" font-size="11" font-weight="700" style="fill:var(--bad)">✕ ATP too low</text>` : ""}

      <!-- K+ channel -->
      <g opacity="${on(2) ? 1 : .3}">
        <rect x="268" y="${mem - 18}" width="${closed && on(2) ? 20 : 30}" height="22" rx="4" style="fill:var(--panel);stroke:${closed && on(2) ? "var(--bad)" : "var(--accent)"};stroke-width:2.4;transition:all .3s"/>
        <text x="283" y="${mem - 24}" text-anchor="middle" font-size="9" style="fill:${closed && on(2) ? "var(--bad)" : "var(--accent)"}">K⁺ ${closed && on(2) ? "CLOSED" : "open"}</text>
        ${on(2) && !closed ? `${dots(3, 283, mem - 44 - 10 * Math.min(1, kprog), 12, 0, 3.6, "var(--accent)", 1)}
          <path d="M283 ${mem - 20} L283 ${mem - 48}" class="flow" style="fill:none;stroke:var(--accent);stroke-width:2"/>
          <text x="310" y="${mem - 44}" font-size="9" style="fill:var(--accent)">K⁺ leaves</text>` : ""}
        ${on(2) && closed ? `${dots(4, 283, mem + 24, 11, 6, 3.6, "var(--warn)", 1)}<text x="283" y="${mem + 48}" text-anchor="middle" font-size="9" style="fill:var(--warn)">K⁺ builds up inside</text>` : ""}
      </g>
      ${st.diaz && on(2) ? `<text x="268" y="${mem - 38}" font-size="10" font-weight="700" style="fill:var(--bad)">diazoxide holds it open</text>` : ""}
      ${st.sulf && on(2) ? `<text x="268" y="${mem - 38}" font-size="10" font-weight="700" style="fill:var(--n4)">sulfonylurea closes it</text>` : ""}
      ${blocked(2) ? `<text x="320" y="${mem + 70}" font-size="11" font-weight="700" style="fill:var(--bad)">✕ no depolarization</text>` : ""}

      <!-- membrane potential -->
      <g opacity="${on(3) ? 1 : .3}">
        <rect x="352" y="${mem + 20}" width="110" height="12" rx="6" style="fill:var(--muted);opacity:.25"/>
        <rect x="352" y="${mem + 20}" width="${110 * (mv + 70) / 30}" height="12" rx="6" style="fill:var(--warn);transition:width .25s"/>
        <text x="352" y="${mem + 16}" font-size="9" style="fill:var(--muted)">membrane potential</text>
        <text x="466" y="${mem + 30}" font-size="11" font-weight="700" style="fill:${mv > -50 ? "var(--warn)" : "var(--ink)"}">${mv.toFixed(0)} mV</text>
      </g>

      <!-- Ca2+ channel -->
      <g opacity="${on(4) ? 1 : .3}">
        <rect x="430" y="${mem - 18}" width="${on(4) ? 26 : 16}" height="22" rx="4" style="fill:var(--panel);stroke:${on(4) ? "var(--ok)" : "var(--muted)"};stroke-width:2.4;transition:all .3s"/>
        <text x="443" y="${mem - 24}" text-anchor="middle" font-size="9" style="fill:${on(4) ? "var(--ok)" : "var(--muted)"}">Ca²⁺ ${on(4) ? "OPEN" : "shut"}</text>
        ${on(4) ? `${dots(3, 443, 44 + 70 * Math.min(1, ca), 12, 0, 4.2, "var(--ok)", 1)}
          <path d="M443 ${50 + 70 * Math.min(1, ca)} L443 ${mem - 22}" class="flow" style="fill:none;stroke:var(--ok);stroke-width:2"/>` : ""}
      </g>

      <!-- granules -->
      <g>
        ${[0, 1, 2].map(i => {
          const gx = 508 + i * 26, rest = mem + 70 - i * 6;
          const fuse = on(4.4) && P.cap >= 0.2 ? Math.min(1, prog(4.4) + i * 0.08) : 0;
          const gy = rest - (rest - (mem + 6)) * fuse;
          return `<circle cx="${gx}" cy="${gy}" r="9" style="fill:var(--n3);opacity:${0.35 + 0.65 * (1 - fuse * 0.3)};transition:none"/>
            ${fuse > 0.92 ? `<circle cx="${gx}" cy="${mem - 34}" r="5" style="fill:var(--n3)" class="pulse"/><path d="M${gx} ${mem - 24} L${gx} ${mem - 4}" class="flow" style="fill:none;stroke:var(--n3);stroke-width:2"/>` : ""}`;
        }).join("")}
        <text x="534" y="${mem + 90}" text-anchor="middle" font-size="9" style="fill:var(--muted)">insulin granules</text>
        ${on(4.4) && P.cap < 0.2 ? `<text x="534" y="${mem - 48}" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--bad)">few β cells left</text>` : ""}
        ${on(4.9) && P.cap >= 0.2 ? `<text x="534" y="${mem - 48}" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--n3)" class="fade-in">insulin secreted</text>` : ""}
      </g>
    </svg>`;
  }

  function betaCell() {
    const root = $("m-c-beta");
    const st = { glu: 90, sulf: false, diaz: false, stage: 5 };
    let tl = null;
    const render = () => {
      if (tl) tl.stop();
      tl = Timeline({
        id: "bc", min: 0, max: 5, step: 0.04, value: st.stage, fps: 22, loop: false,
        label: v => `Step <b style="color:var(--n3)">${Math.min(5, Math.floor(v) + (v >= 5 ? 0 : 1))}</b> of 5`,
        marks: [[0, "glucose"], [1, "ATP"], [2, "K⁺"], [3, "depolarize"], [4, "Ca²⁺"]],
        onFrame: v => { st.stage = v; draw(); }
      });
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(290px,1fr) 1.6fr">
        <div class="card"><h3>Conditions</h3>
          <div class="note" style="margin-bottom:4px">Patient</div>${seg("bcPat", Object.entries(DM).map(([k, d]) => [k, d.l]), shared.dm)}
          <div class="note" style="margin:14px 0 4px">Plasma glucose <b id="bcGluLab">${st.glu}</b> mg/dL</div>
          <input type="range" class="slider" id="bcGlu" min="40" max="400" step="5" value="${st.glu}">
          <div class="toggles" style="margin-top:12px">
            ${toggle("sulf", "Sulfonylurea", "Binds the sulfonylurea receptor and closes the K⁺ channel, as ATP does", st.sulf)}
            ${toggle("diaz", "Diazoxide", "Holds the K⁺ channel open — used for an insulinoma", st.diaz)}
          </div>
          <div class="facts" id="bcFacts" style="margin-top:14px"></div>
        </div>
        <div class="card"><h3>Inside the β cell</h3>${tl.html()}<div class="stage" id="bcCell"></div><div id="bcSteps" style="margin-top:6px"></div><div id="bcBars" style="margin-top:12px"></div><div class="outcome" id="bcOut"></div></div></div>`;
      root.querySelectorAll("#bcPat button").forEach(b => b.addEventListener("click", () => { shared.dm = b.dataset.v; st.stage = 5; render(); }));
      $("bcGlu").addEventListener("input", e => { st.glu = +e.target.value; $("bcGluLab").textContent = st.glu; draw(); });
      wireToggles(root, st, draw);
      tl.wire(root);
    };
    const draw = () => {
      const P = DM[shared.dm];
      const atp = 1 / (1 + Math.exp(-(st.glu - 105) / 22));          // glucose → ATP
      const atpCloses = atp > 0.45;
      const closed = (atpCloses || st.sulf) && !st.diaz;
      const drive = closed ? Math.max(atp, st.sulf ? 0.75 : 0) : 0;
      const endo = Math.max(0, P.cap * drive) + P.auto * (st.diaz ? 0.15 : 1) * P.cap * 0.6;
      const cpep = endo;                                              // equimolar with endogenous insulin
      const insulin = endo + P.exo;
      const steps = [
        ["Glucose enters through GLUT-2", atp > 0.12 || st.glu > 60],
        ["Glucose metabolized to ATP", atpCloses],
        [st.diaz ? "K⁺ channel held OPEN by diazoxide" : st.sulf && !atpCloses ? "K⁺ channel closed by sulfonylurea" : "ATP closes the K⁺ channel", closed],
        ["Membrane depolarizes", closed],
        [P.cap < 0.2 ? "Ca²⁺ channels open — but few β cells are left to secrete" : "Voltage-gated Ca²⁺ channels open → insulin released", closed && P.cap >= 0.2]
      ];
      let brokeAt = steps.findIndex(s => !s[1]);
      const reach = brokeAt === -1 ? 5 : brokeAt;            // how many steps actually run
      const p = Math.min(st.stage, reach + 0.6);             // the animation halts where the chain breaks
      $("bcSteps").innerHTML = `<div class="steps">` + steps.map(([t, ok], i) => {
        const state = (brokeAt === -1 || i < brokeAt) ? "ok" : i === brokeAt ? "broken" : "dead";
        const seen = p >= i + 0.6;
        return `<div class="step ${seen ? state : ""}" style="${seen ? "" : "opacity:.35"}"><span class="n">${seen && state === "ok" ? "✓" : i + 1}</span><span>${t}</span>${seen && state === "broken" ? `<span class="x">✕ stops here</span>` : ""}</div>`;
      }).join("") + `</div>`;
      $("bcCell").innerHTML = cellSVG(p, reach, closed, st, P);
      $("bcBars").innerHTML = bars([
        ["Plasma glucose", (st.glu - 40) / 360 * 100, st.glu > 125 ? "var(--bad)" : st.glu < 70 ? "var(--accent)" : "var(--ok)", st.glu + " mg/dL"],
        ["Insulin (total)", Math.min(100, insulin * 42), insulin > 1.6 ? "var(--bad)" : insulin < 0.2 ? "var(--accent)" : "var(--ok)", insulin > 1.6 ? "high" : insulin < 0.12 ? "very low" : insulin < 0.45 ? "low" : "normal"],
        ["C peptide", Math.min(100, cpep * 42), cpep < 0.12 ? "var(--accent)" : cpep > 1.6 ? "var(--bad)" : "var(--ok)", cpep < 0.12 ? "very low" : cpep > 1.6 ? "high" : cpep < 0.45 ? "low" : "normal"]
      ]);
      $("bcFacts").innerHTML = fact("K⁺ channel", closed ? "Closed" : "Open", closed ? "yes" : "no")
        + fact("Membrane", closed ? "Depolarized" : "Resting", closed ? "yes" : "mid")
        + fact("Ca²⁺ influx", closed && P.cap > 0.1 ? "Yes" : "No", closed && P.cap > 0.1 ? "yes" : "no")
        + fact("Insulin : C peptide", P.exo ? "Mismatched — insulin exceeds C peptide" : "Equimolar", P.exo ? "no" : "yes");
      let v, note;
      if (shared.dm === "exo") { v = ["mid", "Injected insulin: the giveaway is C peptide"]; note = "Insulin here is mostly coming from the syringe, and pharmaceutical insulin contains no C peptide. The patient's own β cells are suppressed, so their C peptide is low while total insulin is high — the mismatch that identifies an exogenous source and the reason C peptide is used to test residual β-cell function in someone already receiving insulin. Move the glucose slider: the endogenous contribution barely responds, because the injected insulin is not under glucose control at all."; }
      else if (shared.dm === "insulinoma") { v = ["no", "Insulinoma: insulin released regardless of glucose"]; note = "A tumor of β cells secretes autonomously, so insulin and C peptide stay high even when you drag the glucose down into the hypoglycaemic range — both are elevated, because the source is endogenous. That is exactly what separates it from injected insulin. Switch on diazoxide: by holding the K⁺ channel open it prevents depolarization and calcium entry, which is why it is the drug used for this tumour."; }
      else if (st.diaz) { v = ["mid", "Diazoxide: the chain stops at the channel"]; note = "Diazoxide keeps the ATP-sensitive K⁺ channel open, so K⁺ keeps leaving the cell, the membrane never depolarizes, voltage-gated calcium channels stay shut and the granules are not released — whatever the glucose is doing upstream."; }
      else if (st.sulf && !atpCloses) { v = ["mid", "Sulfonylurea: insulin released without the glucose signal"]; note = "Sulfonylurea binds the sulfonylurea receptor on the K⁺ channel and closes it the same way ATP does. Depolarization, calcium influx and insulin release follow even at a glucose that would not normally trigger secretion — effective in type 2 diabetes, where β cells are still present, and the reason the drug can push glucose too low."; }
      else if (shared.dm === "type1") { v = ["no", "Type 1: the machinery is intact but the cells are gone"]; note = "Autoimmune destruction leaves almost no β cells, so the signalling chain can run perfectly and still produce almost no insulin — and C peptide, made with it, is equally low. Raising the glucose does not help, and sulfonylurea has nothing to act on, which is why type 1 diabetes is insulin-dependent."; }
      else if (shared.dm === "type2") { v = ["mid", "Type 2, early: more insulin, not less"]; note = "Secretion is intact — in fact resistance in the peripheral tissues demands more of it, so insulin and C peptide run high for any given glucose. That elevated C peptide is what distinguishes early type 2 from type 1, and the surviving β cells are why sulfonylurea works here."; }
      else if (shared.dm === "type2late") { v = ["no", "Type 2, late: β cells failing"]; note = "Years of excess demand damage the β cells, so the compensatory hyperinsulinaemia of early type 2 gives way to falling insulin and C peptide. Glucose climbs, and insulin may now be needed even though the disease began as a problem of sensitivity rather than production."; }
      else { v = ["yes", st.glu > 125 ? "Normal β cell responding to a high glucose" : st.glu < 70 ? "Normal β cell, secretion switched off" : "Normal β cell at rest"]; note = "Glucose enters through GLUT-2 and is metabolized to ATP; ATP closes the K⁺ channel, preventing K⁺ efflux and leaving more K⁺ inside; the membrane depolarizes, voltage-gated calcium channels open, and calcium influx triggers release. Drag the glucose below about 70 and the chain switches off at step 2 — ATP never rises enough to close the channel. Insulin and C peptide move together throughout, because the cell cleaves them from one proinsulin molecule."; }
      $("bcOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    };
    syncBeta = () => { if ($("m-c-beta")) { st.stage = 5; render(); } };
    render();
  }

  /* ================= ③ FED VS FASTED ================= */
  const STATES = {
    carb: {
      l: "Carbohydrate meal", ins: [[0, 100], [20, 250], [40, 300], [70, 220], [120, 150]], glu: [[0, 100], [20, 78], [45, 64], [80, 74], [120, 88]],
      lead: "Insulin up, glucagon down", tone: "yes",
      note: "Glucose stimulates insulin and inhibits glucagon, so the two move in opposite directions. Insulin is the hormone of abundance: it stores the arriving fuel.",
      rows: [["Liver", "Glycogen formed; glycogenolysis inhibited; gluconeogenesis inhibited (↑ phosphofructokinase)"], ["Muscle", "GLUT4 inserted → glucose taken up; protein synthesis"], ["Adipose", "GLUT4 inserted; triglyceride synthesis and storage"], ["Blood", "Glucose ↓, amino acids ↓, fatty acids ↓, ketoacids ↓, K⁺ ↓ (Na⁺/K⁺-ATPase)"]]
    },
    protein: {
      l: "Protein meal", ins: [[0, 100], [20, 134], [45, 152], [80, 128], [120, 112]], glu: [[0, 100], [20, 178], [45, 207], [80, 168], [120, 132]],
      lead: "Both hormones rise", tone: "mid",
      note: "Amino acids stimulate insulin <i>and</i> glucagon — their effect on glucagon is opposite to glucose's, while on insulin it is complementary. The glucagon rise is protective: insulin has gone up with almost no carbohydrate arriving, and without glucagon the blood glucose would fall. CCK released with protein or fat adds to the glucagon signal.",
      rows: [["Liver", "Glucagon drives glycogenolysis and gluconeogenesis, holding glucose steady"], ["Muscle", "Insulin promotes protein synthesis from the absorbed amino acids"], ["Adipose", "Little net change"], ["Blood", "Amino acids ↓ (taken into cells); glucose steady"]]
    },
    fast: {
      l: "Overnight fast", ins: [[0, 100], [30, 72], [60, 56], [90, 48], [120, 45]], glu: [[0, 100], [30, 132], [60, 158], [90, 172], [120, 180]],
      lead: "Glucagon up, insulin down", tone: "mid",
      note: "Fasting is a major stimulus to glucagon and hypoglycaemia is its strongest one, while insulin falls. Glucagon is the hormone of starvation, the mirror image of insulin: it mobilizes fuel instead of storing it, and its major site of action is the liver.",
      rows: [["Liver", "Glycogenolysis and gluconeogenesis — glucose released"], ["Muscle", "Little glucose uptake; protein broken down to supply substrate"], ["Adipose", "Lipolysis → fatty acids; liver makes ketoacids from them"], ["Blood", "Glucose defended; fatty acids ↑, ketoacids ↑"]]
    },
    exercise: {
      l: "Intense exercise", ins: [[0, 100], [30, 76], [60, 62], [90, 58], [120, 62]], glu: [[0, 100], [30, 145], [60, 178], [90, 192], [120, 180]],
      lead: "Glucagon up to meet demand", tone: "mid",
      note: "Intense exercise stimulates glucagon secretion. Muscle is consuming glucose rapidly, and hepatic glycogenolysis and gluconeogenesis keep the blood level from falling. α-agonists also stimulate glucagon while antagonizing the transport of insulin into cells, which reinforces the same direction.",
      rows: [["Liver", "Glycogenolysis and gluconeogenesis supply working muscle"], ["Muscle", "Glucose uptake continues; fatty acids also used"], ["Adipose", "Lipolysis supplies fatty acids"], ["Blood", "Glucose maintained; fatty acids ↑"]]
    }
  };
  function fedFasted() {
    const root = $("m-c-meal");
    const st = { s: "carb", t: 120 };
    let tl = null;
    const render = () => {
      if (tl) tl.stop();
      tl = Timeline({
        id: "fm", min: 0, max: 120, step: 1, value: st.t, fps: 20, loop: false,
        label: v => `<b style="color:var(--n1)">${Math.round(v)}</b> min`,
        marks: [[0, "meal"], [45, "peak"], [120, "2 h"]],
        onFrame: v => { st.t = v; draw(); }
      });
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(270px,1fr) 1.7fr">
        <div class="card"><h3>Situation</h3>${seg("fmSeg", Object.entries(STATES).map(([k, s]) => [k, s.l]), st.s)}
          <div class="facts" id="fmFacts" style="margin-top:14px"></div></div>
        <div class="card"><h3>Insulin &amp; glucagon</h3>${tl.html()}<div class="stage" id="fmChart"></div><div id="fmRows" style="margin-top:10px"></div><div class="outcome" id="fmOut"></div></div></div>`;
      root.querySelectorAll("#fmSeg button").forEach(b => b.addEventListener("click", () => { st.s = b.dataset.v; st.t = 0; render(); }));
      tl.wire(root);
    };
    const smooth = knots => { const out = []; for (let x = knots[0][0]; x <= knots[knots.length - 1][0] + 1e-9; x += 1) { let i = 0; while (i < knots.length - 2 && x > knots[i + 1][0]) i++; const [x0, y0] = knots[i], [x1, y1] = knots[i + 1]; const u = (x - x0) / (x1 - x0), w = (1 - Math.cos(Math.PI * u)) / 2; out.push([x, y0 + (y1 - y0) * w]); } return out; };
    function draw() {
      const S = STATES[st.s], T = Math.max(0.5, st.t);
      const upTo = pts => pts.filter(p => p[0] <= T);
      const valAt = pts => { const a = smooth(pts); const i = Math.min(a.length - 1, Math.round(T)); return a[i][1]; };
      const iv = valAt(S.ins), gv = valAt(S.glu);
      $("fmChart").innerHTML = LINECHART({
        xMin: 0, xMax: 120, yMin: 0, yMax: 330, xLabel: st.s === "carb" || st.s === "protein" ? "Minutes after the meal" : "Minutes", yLabel: "% of baseline",
        xTicks: [[0, "0"], [30, "30"], [60, "60"], [90, "90"], [120, "120"]], yTicks: [[0, "0"], [100, "100"], [200, "200"], [300, "300"]],
        series: [{ pts: upTo(smooth(S.ins)), color: "var(--n1)", label: "Insulin" }, { pts: upTo(smooth(S.glu)), color: "var(--n3)", label: "Glucagon" }],
        marks: [{ x: T, label: "", dx: 0 }],
        points: [{ x: T, y: iv, label: "insulin", dx: 9, dy: 9 }, { x: T, y: gv, label: "glucagon", dx: 9, dy: -14 }]
      });
      $("fmFacts").innerHTML = fact("Insulin now", Math.round(iv) + "% of baseline", iv > 115 ? "mid" : iv < 85 ? "no" : "yes")
        + fact("Glucagon now", Math.round(gv) + "% of baseline", gv > 115 ? "mid" : gv < 85 ? "no" : "yes")
        + fact("Dominant hormone", iv > gv ? "Insulin — storage" : "Glucagon — mobilization");
      $("fmRows").innerHTML = tbl(["Tissue", "What is happening"], S.rows);
      $("fmOut").innerHTML = verdict(S.tone, S.lead) + `<div class="callout" style="margin-top:8px">${S.note}</div>`;
    }
    render();
  }

  return { init() { if (!$("m-c-ca")) return; calcium(); betaCell(); fedFasted(); } };
})();
