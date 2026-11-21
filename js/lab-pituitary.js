/* =====================================================================
   Pituitary & GH Lab (Endo 1): ① Axis lab ② Posterior pituitary ③ GH growth & timing ④ GH pulses & IGF-1
   Built from Dr. Park's Endo 1 slides (LO1–LO5).
   ===================================================================== */
const PituitaryLab = (() => {
  const $ = id => document.getElementById(id);
  const toggle = (key, label, sub, on) => `<div class="tg ${on ? "on" : ""}" data-k="${key}"><div>${label}${sub ? `<small>${sub}</small>` : ""}</div><span class="sw"></span></div>`;
  const wireToggles = (root, st, cb) => root.querySelectorAll(".tg").forEach(t => t.addEventListener("click", () => { st[t.dataset.k] = !st[t.dataset.k]; t.classList.toggle("on", st[t.dataset.k]); cb(); }));
  const seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l, dis]) => `<button data-v="${v}" class="${v === cur ? "on" : ""}" ${dis ? "disabled style=\"opacity:.35;cursor:not-allowed\"" : ""}>${l}</button>`).join("")}</div>`;
  const wireSeg = (root, id, st, key, cb) => root.querySelectorAll(`#${id} button:not([disabled])`).forEach(b => b.addEventListener("click", () => {
    st[key] = b.dataset.v; root.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle("on", x === b)); cb();
  }));
  const bars = cols => `<div class="bars">${cols.map(([l, v, c, val]) => `<div class="col">${val !== undefined ? `<div class="note" style="margin:0 0 2px;font-weight:700">${val}</div>` : ""}<div class="bar" style="height:${Math.max(2, Math.min(100, v))}%;background:${c}"></div><div class="lbl" style="text-align:center">${l}</div></div>`).join("")}</div>`;
  const verdict = (cls, txt) => `<div class="verdict ${cls === "mid" ? "" : cls}" style="${cls === "mid" ? "color:var(--warn)" : ""}">${txt}</div>`;
  const ARW = { u: "↑", d: "↓", n: "↔" };
  const ACOL = { u: "var(--bad)", d: "var(--accent)", n: "var(--muted)" };

  /* ================= ① AXIS LAB ================= */
  const AXES = {
    HPT: { name: "Thyroid (H-P-T)", h: ["TRH", "TSH", "T₄/T₃"], p: ["Hypothalamus", "Anterior pituitary · thyrotrophs", "Thyroid gland"] },
    HPA: { name: "Adrenal (H-P-A)", h: ["CRH", "ACTH", "Cortisol"], p: ["Hypothalamus", "Anterior pituitary · corticotrophs", "Adrenal cortex"] },
    GH: { name: "Growth hormone", h: ["GHRH", "GH", "IGF-1"], p: ["Hypothalamus", "Anterior pituitary · somatotrophs", "Liver"] }
  };
  // lesion: label, axes allowed, levels [dir, sublabel]
  const LES = {
    none: { l: "No lesion", ax: ["HPT", "HPA", "GH"], v: () => [["n"], ["n"], ["n"]] },
    hyp: { l: "Hypothalamic failure (tertiary)", ax: ["HPT", "HPA", "GH"], v: () => [["d"], ["d"], ["d"]], at: 0 },
    pit: { l: "Pituitary failure (secondary)", ax: ["HPT", "HPA", "GH"], v: () => [["u"], ["d"], ["d"]], at: 1 },
    tgt: { l: "Target-gland failure (primary)", ax: ["HPT", "HPA", "GH"], v: () => [["u"], ["u"], ["d"]], at: 2 },
    pitT: { l: "Pituitary tumor making the hormone", ax: ["HPT", "HPA", "GH"], v: () => [["d"], ["u"], ["u"]], at: 1 },
    tgtT: { l: "Autonomous target-gland overproduction", ax: ["HPT", "HPA"], v: () => [["d"], ["d"], ["u"]], at: 2 },
    ect: { l: "Ectopic releasing-hormone tumor", ax: ["GH"], v: () => [["u", "plasma, from tumor"], ["u"], ["u"]], at: "ect" },
    exo: { l: "Taking the hormone as a medicine", ax: ["HPT", "HPA", "GH"], v: ax => ax === "GH" ? [["d"], ["u", "plasma ↑; own secretion ↓"], ["u"]] : [["d"], ["d"], ["d", "own output ↓ (plasma level set by the dose)"]], at: "exo" }
  };
  const NOTES = {
    none: () => "Every level sits in its normal range. The final hormone feeds back on the anterior pituitary and the hypothalamus to restrain its own secretion — negative feedback, self-limiting. Pick a lesion and predict which way each level moves before you look.",
    hyp: ax => ({ HPT: "Tertiary hypothyroidism: without TRH reaching the thyrotrophs through the portal veins, TSH falls, and without TSH the thyroid makes less hormone. Everything is low because the lesion sits at the top of the cascade.", HPA: "Without CRH, corticotrophs make less ACTH, and the adrenal cortex, deprived of its trophic hormone, makes less cortisol. All three levels fall together.", GH: "Loss of GHRH means somatotrophs are no longer driven, so GH and hepatic IGF-1 fall. In a child this produces dwarfism; in an adult, loss of muscle and bone strength." }[ax]),
    pit: ax => ({ HPT: "Secondary hypothyroidism: thyrotrophs cannot respond, so TSH and thyroid hormone are low. The hypothalamus senses the low thyroid hormone, loses its negative feedback, and increases TRH — the one level that moves the opposite way.", HPA: "Secondary adrenal insufficiency (for example, corticotroph destruction): ACTH and cortisol are low, CRH is high. Because ACTH is low, there is no excess POMC and <b>no hyperpigmentation</b> — the bedside clue that separates this from Addison disease.", GH: "Somatotroph failure: GH and IGF-1 are low and GHRH rises because IGF-1 and GH no longer feed back on the hypothalamus. Dwarfism in childhood, weakness of muscle and bone in adults; treated with GH replacement." }[ax]),
    tgt: ax => ({ HPT: "Primary hypothyroidism (for example, autoimmune destruction of the gland): thyroid hormone falls, so both the hypothalamus and the pituitary are released from negative feedback. TRH ↑ → TSH ↑ → T₄/T₃ ↓.", HPA: "<b>Addison disease</b>, primary adrenal insufficiency: cortisol falls, CRH and ACTH rise. Corticotrophs make more POMC, and because POMC and ACTH carry MSH activity, the skin darkens in creases, over the knuckles, in scars and on the gums.", GH: "If the liver cannot make IGF-1, GH and GHRH climb because IGF-1 feedback is lost, yet growth still fails — most of GH's growth effects are carried by IGF-1 (somatomedin), not by GH itself." }[ax]),
    pitT: ax => ({ HPT: "A TSH-secreting pituitary tumor drives the thyroid regardless of feedback. TSH and thyroid hormone are both high; the hypothalamus is suppressed by the high thyroid hormone, but the tumor ignores the feedback.", HPA: "An ACTH-secreting pituitary tumor: ACTH and cortisol are both high while CRH is suppressed. The tumor responds poorly to feedback, so cortisol never shuts it off.", GH: "A GH-secreting pituitary adenoma — over 95% of acromegaly. GH and IGF-1 are high and GHRH is appropriately suppressed. Before epiphyseal closure the result is gigantism, after it acromegaly, and a large tumor can compress the optic chiasm (bitemporal hemianopia)." }[ax]),
    tgtT: ax => ({ HPT: "Autonomous overproduction by the thyroid (a hormone-making nodule, or an antibody that stimulates the TSH receptor) raises thyroid hormone, which suppresses TRH and TSH. High final hormone with a suppressed TSH places the problem in the gland.", HPA: "A cortisol-secreting adrenal tumor: cortisol is high, and negative feedback suppresses CRH and ACTH. High cortisol with low ACTH points to the adrenal itself." }[ax]),
    ect: () => "A tumor outside the pituitary (for example, in the pancreas) secretes GHRH. Plasma GHRH is high from the tumor even though the hypothalamus itself is suppressed, somatotrophs are driven to diffuse hyperplasia rather than forming an adenoma, and GH and IGF-1 rise → acromegaly. All three up is the signature: no level is restrained by feedback.",
    exo: ax => ({ HPT: "Taking thyroid hormone raises the circulating level, so TRH and TSH are suppressed by negative feedback and the patient's own gland, deprived of TSH, makes less.", HPA: "Long-term glucocorticoid therapy suppresses CRH and ACTH. Without its trophic hormone the adrenal cortex makes less cortisol of its own (and atrophies), which is why stopping the drug abruptly is dangerous.", GH: "GH replacement raises plasma GH and therefore IGF-1. IGF-1 and GH feed back to suppress GHRH and the patient's own somatotrophs. This is the treatment for GH deficiency." }[ax])
  };

  function axis() {
    const root = $("m-n-axis");
    const st = { ax: "HPA", les: "tgt", mode: "predict", pred: [null, null, null], checked: false };
    const render = () => {
      const avail = Object.entries(LES).map(([k, o]) => [k, o.l, !o.ax.includes(st.ax)]);
      if (!LES[st.les].ax.includes(st.ax)) st.les = "none";
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(280px,1fr) 1.5fr">
        <div class="card"><h3>Set up the axis</h3>
          <div class="note" style="margin-bottom:4px">Axis</div>${seg("axSeg", Object.entries(AXES).map(([k, a]) => [k, a.name]), st.ax)}
          <div class="note" style="margin:12px 0 4px">Lesion</div>${seg("lesSeg", avail, st.les)}
          <div class="note" style="margin:12px 0 4px">Mode</div>${seg("modeSeg", [["predict", "Predict first"], ["show", "Just show me"]], st.mode)}
          <div id="predBox" style="margin-top:14px"></div>
        </div>
        <div class="card"><h3>What happens</h3><div class="stage" id="axStage"></div><div class="outcome" id="axOut"></div></div></div>`;
      const reset = () => { st.pred = [null, null, null]; st.checked = false; };
      wireSeg(root, "axSeg", st, "ax", () => { reset(); render(); });
      wireSeg(root, "lesSeg", st, "les", () => { reset(); draw(); });
      wireSeg(root, "modeSeg", st, "mode", () => { reset(); draw(); });
      draw();
    };
    const draw = () => {
      const A = AXES[st.ax], L = LES[st.les], vals = L.v(st.ax);
      const reveal = st.mode === "show" || st.checked || st.les === "none";
      // prediction panel
      const pb = $("predBox");
      if (st.mode === "predict" && st.les !== "none") {
        pb.innerHTML = `<div class="note" style="margin-bottom:6px"><b>Your prediction</b></div>` + A.h.map((h, i) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px"><span style="font-weight:700">${h}</span>${seg("pr" + i, [["u", "↑"], ["n", "↔"], ["d", "↓"]], st.pred[i])}</div>`).join("") +
          `<button class="btn primary" id="prCheck" ${st.pred.includes(null) ? "disabled" : ""}>Check prediction</button>`;
        A.h.forEach((_, i) => pb.querySelectorAll(`#pr${i} button`).forEach(b => b.addEventListener("click", () => { st.pred[i] = b.dataset.v; st.checked = false; draw(); })));
        $("prCheck").onclick = () => { st.checked = true; draw(); };
      } else pb.innerHTML = "";
      // diagram
      const W = 560, bx = 110, bw = 250, bh = 62, ys = [16, 136, 256];
      let s = `<svg viewBox="0 0 ${W} 340" font-family="inherit"><defs><marker id="axArr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" style="fill:var(--muted)"/></marker></defs>`;
      ys.forEach((y, i) => {
        const [d, sub] = vals[i], les = L.at === i;
        const col = reveal ? ACOL[d] : "var(--muted)";
        s += `<rect x="${bx}" y="${y}" width="${bw}" height="${bh}" rx="12" style="fill:var(--panel);stroke:${les ? "var(--bad)" : "var(--line)"};stroke-width:${les ? 3 : 1.5}${les ? ";stroke-dasharray:7 4" : ""}"/>`;
        s += `<text x="${bx + 14}" y="${y + 22}" font-size="12" style="fill:var(--muted)">${A.p[i]}</text>`;
        s += `<text x="${bx + 14}" y="${y + 47}" font-size="19" font-weight="800" style="fill:var(--ink)">${A.h[i]}</text>`;
        s += `<text x="${bx + bw - 18}" y="${y + 44}" text-anchor="end" font-size="30" font-weight="800" style="fill:${col}">${reveal ? ARW[d] : "?"}</text>`;
        if (reveal && sub) s += `<text x="${bx + bw - 18}" y="${y + 58}" text-anchor="end" font-size="10" style="fill:var(--muted)">${sub}</text>`;
        if (les) s += `<text x="${bx - 10}" y="${y + 38}" text-anchor="end" font-size="13" font-weight="800" style="fill:var(--bad)">lesion ✕</text>`;
        if (i < 2) s += `<line x1="${bx + 70}" y1="${y + bh + 2}" x2="${bx + 70}" y2="${ys[i + 1] - 4}" style="stroke:var(--muted);stroke-width:2.5" marker-end="url(#axArr)"/><text x="${bx + 80}" y="${y + bh + 32}" font-size="11" style="fill:var(--ok)">+ ${i === 0 ? (st.ax === "GH" ? "portal veins" : "portal veins") : "blood"}</text>`;
      });
      // feedback loop
      const fx = bx + bw + 36;
      s += `<path d="M${bx + bw} ${ys[2] + 31} L${fx + 30} ${ys[2] + 31} L${fx + 30} ${ys[0] + 31} L${bx + bw + 6} ${ys[0] + 31}" style="fill:none;stroke:var(--warn);stroke-width:1.8;stroke-dasharray:6 4"/>`;
      s += `<path d="M${fx + 30} ${ys[1] + 31} L${bx + bw + 6} ${ys[1] + 31}" style="fill:none;stroke:var(--warn);stroke-width:1.8;stroke-dasharray:6 4"/>`;
      [ys[0], ys[1]].forEach(y => { s += `<line x1="${bx + bw + 6}" y1="${y + 22}" x2="${bx + bw + 6}" y2="${y + 40}" style="stroke:var(--warn);stroke-width:3"/>`; });
      s += `<text x="${fx + 38}" y="${ys[1] + 20}" font-size="11" style="fill:var(--warn)">negative</text><text x="${fx + 38}" y="${ys[1] + 34}" font-size="11" style="fill:var(--warn)">feedback</text>`;
      // ectopic / exogenous inputs
      if (L.at === "ect") s += `<rect x="6" y="${ys[0] + 58}" width="92" height="44" rx="10" style="fill:color-mix(in srgb,var(--bad) 14%,var(--panel));stroke:var(--bad);stroke-width:2"/><text x="52" y="${ys[0] + 78}" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bad)">Tumor</text><text x="52" y="${ys[0] + 93}" text-anchor="middle" font-size="10" style="fill:var(--bad)">secretes GHRH</text><path d="M60 ${ys[0] + 102} L${bx - 4} ${ys[1] + 18}" style="stroke:var(--bad);stroke-width:2.5" marker-end="url(#axArr)"/>`;
      if (L.at === "exo") { const ty = st.ax === "GH" ? ys[1] : ys[2]; s += `<rect x="6" y="${ty + 9}" width="92" height="44" rx="22" style="fill:color-mix(in srgb,var(--accent2) 18%,var(--panel));stroke:var(--accent2);stroke-width:2"/><text x="52" y="${ty + 36}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--accent2)">dose</text><path d="M98 ${ty + 31} L${bx - 4} ${ty + 31}" style="stroke:var(--accent2);stroke-width:2.5" marker-end="url(#axArr)"/>`; }
      s += `</svg>`;
      $("axStage").innerHTML = s;
      // outcome
      let head = "";
      if (st.mode === "predict" && st.les !== "none") {
        if (!st.checked) { $("axOut").innerHTML = `<div class="callout">Choose ↑, ↔ or ↓ for each level on the left, then check. Work top-down from the lesion, then apply feedback to every level above it.</div>`; return; }
        const right = vals.map((v, i) => v[0] === st.pred[i]);
        const n = right.filter(Boolean).length;
        head = verdict(n === 3 ? "yes" : n === 2 ? "mid" : "no", `${n}/3 correct` + (n < 3 ? ` — check ${A.h.filter((_, i) => !right[i]).join(" and ")}` : ""));
      } else head = verdict(st.les === "none" ? "yes" : "mid", A.h.map((h, i) => `${h} ${ARW[vals[i][0]]}`).join("  →  "));
      $("axOut").innerHTML = head + `<div class="callout" style="margin-top:8px">${NOTES[st.les](st.ax)}</div>`;
    };
    render();
  }

  /* ================= ② POSTERIOR PITUITARY LAB ================= */
  function posterior() {
    const root = $("m-n-post");
    const st = { scen: "restrict", gene: true, stalk: true, v2: true, aqp: true, v1: true, np1: true };
    const SC = { normal: "Normal hydration", restrict: "8 h water restriction", inject: "Water restriction + ADH injection", bleed: "Hemorrhage (~1.5 L)" };
    root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(280px,1fr) 1.6fr">
      <div class="card"><h3>Test &amp; components</h3>
        <div class="note" style="margin-bottom:4px">Situation</div>${seg("ppSeg", Object.entries(SC), st.scen)}
        <div class="note" style="margin:12px 0 4px">Hypothalamus → posterior pituitary</div>
        <div class="toggles">
          ${toggle("gene", "ADH gene &amp; neurophysin II normal", "Hormone made and packaged with its carrier", st.gene)}
          ${toggle("np1", "Neurophysin I normal", "Carrier for oxytocin", st.np1)}
          ${toggle("stalk", "Axons in the stalk intact", "Transport to posterior pituitary terminals", st.stalk)}
        </div>
        <div class="note" style="margin:12px 0 4px">Targets</div>
        <div class="toggles">
          ${toggle("v2", "V2 receptor", "Principal cells, late distal tubule & collecting duct", st.v2)}
          ${toggle("aqp", "Aquaporin 2 reaches the luminal membrane", "Water channel inserted on V2 signaling", st.aqp)}
          ${toggle("v1", "V1 receptor", "Arteriolar smooth muscle", st.v1)}
        </div>
      </div>
      <div class="card"><h3>Pathway &amp; results</h3><div class="stage" id="ppStage"></div><div id="ppBars" style="margin-top:12px"></div><div class="facts" id="ppFacts"></div><div class="outcome" id="ppOut"></div></div></div>`;
    wireSeg(root, "ppSeg", st, "scen", draw);
    wireToggles(root, st, draw);
    function draw() {
      const supply = st.gene && st.stalk;
      const drive = { normal: 1, restrict: 3, inject: 3, bleed: 4 }[st.scen];
      const endo = supply ? drive : 0.1;
      const inj = st.scen === "inject" ? 4 : 0;
      const plasma = endo + inj;
      const renal = st.v2 && st.aqp;
      const eff = renal ? plasma : 0;
      const osm = Math.round(100 + 850 * (1 - Math.exp(-eff * 0.9)));
      const vol = +(900 / osm).toFixed(1);
      const press = st.v1 ? Math.min(100, plasma * 22) : 0;
      const oxy = st.np1 && st.stalk;
      // diagram
      const ok = c => c ? "var(--ok)" : "var(--bad)";
      const X = (x, y) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="900" style="fill:var(--bad)">✕</text>`;
      let s = `<svg viewBox="0 0 560 210" font-family="inherit"><defs><marker id="ppA" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" style="fill:var(--muted)"/></marker></defs>
        <circle cx="60" cy="50" r="30" style="fill:color-mix(in srgb,var(--n1) 22%,var(--panel));stroke:${ok(st.gene)};stroke-width:2.5"/>
        <text x="60" y="47" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--ink)">ADH</text><text x="60" y="61" text-anchor="middle" font-size="10" style="fill:var(--muted)">+ NPII</text>
        <text x="60" y="98" text-anchor="middle" font-size="10" style="fill:var(--muted)">hypothalamic</text><text x="60" y="110" text-anchor="middle" font-size="10" style="fill:var(--muted)">neuron</text>
        <path d="M90 50 L190 50 L190 150" style="fill:none;stroke:${ok(st.stalk)};stroke-width:4;${st.stalk ? "" : "stroke-dasharray:6 6"}"/>
        <text x="140" y="42" text-anchor="middle" font-size="10" style="fill:var(--muted)">axon (stalk)</text>
        <rect x="160" y="150" width="62" height="40" rx="10" style="fill:var(--panel);stroke:var(--line);stroke-width:1.5"/><text x="191" y="168" text-anchor="middle" font-size="10" style="fill:var(--ink)">posterior</text><text x="191" y="181" text-anchor="middle" font-size="10" style="fill:var(--ink)">pituitary</text>
        <path d="M222 170 L290 170" style="stroke:var(--muted);stroke-width:2.5" marker-end="url(#ppA)"/>
        <rect x="292" y="150" width="70" height="40" rx="20" style="fill:color-mix(in srgb,var(--bad) 10%,var(--panel));stroke:var(--line)"/><text x="327" y="168" text-anchor="middle" font-size="10" style="fill:var(--ink)">blood ADH</text><text x="327" y="182" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--ink)">${plasma >= 3 ? "high" : plasma >= 0.9 ? "normal" : "very low"}</text>
        ${inj ? `<text x="327" y="140" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--accent2)">+ injected ADH</text>` : ""}
        <path d="M362 160 L410 80" style="stroke:var(--muted);stroke-width:2" marker-end="url(#ppA)"/><path d="M362 180 L410 185" style="stroke:var(--muted);stroke-width:2" marker-end="url(#ppA)"/>
        <rect x="412" y="20" width="140" height="96" rx="10" style="fill:var(--panel);stroke:var(--line)"/>
        <text x="482" y="38" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--ink)">Principal cell</text>
        <rect x="424" y="50" width="34" height="22" rx="5" style="fill:${ok(st.v2)};opacity:.85"/><text x="441" y="65" text-anchor="middle" font-size="10" font-weight="800" style="fill:var(--bg)">V2</text>
        <path d="M460 61 L488 61" style="stroke:var(--muted);stroke-width:2" marker-end="url(#ppA)"/>
        <rect x="492" y="48" width="48" height="26" rx="5" style="fill:${ok(st.aqp)};opacity:.85"/><text x="516" y="65" text-anchor="middle" font-size="10" font-weight="800" style="fill:var(--bg)">AQP2</text>
        <text x="482" y="92" text-anchor="middle" font-size="10" style="fill:var(--muted)">luminal membrane →</text><text x="482" y="106" text-anchor="middle" font-size="10" style="fill:var(--muted)">water reabsorbed</text>
        <rect x="412" y="160" width="140" height="44" rx="10" style="fill:var(--panel);stroke:var(--line)"/>
        <rect x="424" y="170" width="34" height="22" rx="5" style="fill:${ok(st.v1)};opacity:.85"/><text x="441" y="185" text-anchor="middle" font-size="10" font-weight="800" style="fill:var(--bg)">V1</text>
        <text x="505" y="180" text-anchor="middle" font-size="10" style="fill:var(--ink)">arteriole</text><text x="505" y="193" text-anchor="middle" font-size="10" style="fill:var(--muted)">constricts, ↑TPR</text>
        ${st.gene ? "" : X(60, 30)}${st.stalk ? "" : X(190, 105)}${st.v2 ? "" : X(441, 46)}${st.aqp ? "" : X(516, 44)}${st.v1 ? "" : X(441, 166)}
      </svg>`;
      $("ppStage").innerHTML = s;
      $("ppBars").innerHTML = bars([
        ["Plasma ADH", plasma / 7 * 100, "var(--n1)", plasma >= 3 ? "high" : plasma >= 0.9 ? "normal" : "low"],
        ["Urine osmolality", osm / 1000 * 100, "var(--n3)", osm + " mOsm/kg"],
        ["Urine volume", vol / 9 * 100, "var(--accent2)", vol + " L/day"],
        ["ADH pressor effect", press, "var(--bad)", press > 60 ? "strong" : press > 15 ? "modest" : "none"]
      ]);
      $("ppFacts").innerHTML = `<div class="fact"><span class="note">Urine</span><b>${osm >= 700 ? "Concentrated" : osm >= 400 ? "Moderately concentrated" : "Dilute"}</b></div>
        <div class="fact"><span class="note">Responds to injected ADH?</span><b class="${renal ? "yes" : "no"}">${renal ? "Yes" : "No"}</b></div>
        <div class="fact"><span class="note">Oxytocin delivered</span><b class="${oxy ? "yes" : "no"}">${oxy ? "Yes" : "No"}</b></div>`;
      let v, note;
      const broken = !st.gene || !st.stalk, kidney = !st.v2 || !st.aqp;
      if (broken && kidney) { v = ["no", "Two lesions: no ADH reaches the blood, and the kidney could not respond anyway"]; note = "With both the supply and the renal response broken, injected ADH cannot rescue concentration. In practice a single defect is the usual exam scenario — turn one back on to see each pattern alone."; }
      else if (broken) {
        v = [st.scen === "inject" ? "mid" : "no", st.scen === "inject" ? "Central diabetes insipidus — corrected by injected ADH" : "Central diabetes insipidus: dilute polyuria"];
        note = (!st.gene ? "A point mutation in ADH or neurophysin II stops the hormone from being packaged with its carrier and delivered down the axon, so it never reaches the posterior pituitary terminals. " : "With the stalk severed, ADH made in the hypothalamus can no longer travel down the axons to be stored and released from the posterior pituitary. ") +
          (st.scen === "inject" ? "The kidney itself is normal: injected ADH binds V2 receptors, aquaporin 2 inserts into the luminal membrane, and the urine concentrates. That rise after injection is what places the defect in ADH supply." : st.scen === "bleed" ? "Even in hemorrhage, ADH cannot be released, so both water conservation (V2) and the vasopressor response (V1) are lost." : "Water restriction cannot raise ADH that cannot be delivered, so the urine stays dilute and large in volume. Try the injection.") +
          (st.stalk ? (st.np1 ? " Oxytocin, carried by neurophysin I, is unaffected." : "") : " Oxytocin is lost too, since it travels the same axons.");
      } else if (kidney) {
        v = ["no", "The kidney cannot respond to ADH"];
        note = `Plasma ADH is normal or high — the hypothalamus is working, and ${st.scen === "restrict" || st.scen === "bleed" ? "the stimulus is raising it further" : "ADH is reaching the blood"}. But without ${!st.v2 ? "the V2 receptor on principal cells" : "aquaporin 2 insertion into the luminal membrane"}, water cannot be reabsorbed in the late distal tubule and collecting duct, so the urine stays dilute. ${st.scen === "inject" ? "Injected ADH changes nothing — the opposite of central DI, and the step that tells them apart." : "Run the ADH injection: it will not concentrate the urine."}${st.v1 ? " The vascular V1 response is separate and still works." : ""}`;
      } else if (!st.v1 && st.scen === "bleed") {
        v = ["mid", "Water conserved, but the pressor response is lost"]; note = "Urine is appropriately concentrated because V2 signaling is intact. What is missing is ADH's vascular action: V1 receptors on arteriolar smooth muscle normally mediate constriction that raises total peripheral resistance and blood pressure — hence the name vasopressin. Blood pressure recovers more slowly.";
      } else {
        v = ["yes", "Normal response"];
        note = { normal: "At normal hydration ADH is moderate, some aquaporin 2 sits in the luminal membrane, and urine is moderately concentrated.", restrict: "Water restriction raises plasma osmolality, ADH release rises, V2 activation inserts more aquaporin 2 into the luminal membrane of principal cells, and the urine becomes concentrated and small in volume.", inject: "ADH is already high from the restriction, so injected ADH adds very little: the kidney is near its maximum.", bleed: "Hemorrhage drives ADH very high. Through V2 it conserves water; through V1 on arteriolar smooth muscle it constricts arterioles, raises TPR and supports blood pressure." }[st.scen] + (st.v1 ? "" : " (V1 is off, but its effect only matters when ADH is driving blood pressure — try hemorrhage.)");
      }
      $("ppOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    draw();
  }

  /* ================= ③ GH: GROWTH & TIMING ================= */
  const H = [[0, 50], [1, 75], [2, 87], [4, 103], [6, 116], [8, 128], [10, 139], [12, 150], [14, 163], [16, 172], [18, 176], [40, 176]];
  const hNorm = a => { for (let i = 0; i < H.length - 1; i++) if (a <= H[i + 1][0]) { const [x0, y0] = H[i], [x1, y1] = H[i + 1]; return y0 + (y1 - y0) * (a - x0) / (x1 - x0); } return 176; };
  function growth() {
    const root = $("m-n-gh");
    const st = { gh: "excess", age: "adult", cause: "adenoma" };
    const render = () => {
      if (st.gh === "excess" && !["adenoma", "ectopic"].includes(st.cause)) st.cause = "adenoma";
      if (st.gh === "def" && !["pit", "hyp"].includes(st.cause)) st.cause = "pit";
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(280px,1fr) 1.6fr">
        <div class="card"><h3>Patient</h3>
          <div class="note" style="margin-bottom:4px">Growth hormone</div>${seg("ghSeg", [["def", "Deficiency"], ["normal", "Normal"], ["excess", "Excess"]], st.gh)}
          <div class="note" style="margin:12px 0 4px">Onset</div>${seg("agSeg", [["child", "Childhood · epiphyses open"], ["adult", "Adulthood · epiphyses closed"]], st.age)}
          ${st.gh === "normal" ? "" : `<div class="note" style="margin:12px 0 4px">Cause</div>${seg("csSeg", st.gh === "excess" ? [["adenoma", "Pituitary adenoma"], ["ectopic", "Ectopic GHRH"]] : [["pit", "Pituitary (somatotroph) failure"], ["hyp", "Hypothalamic (no GHRH)"]], st.cause)}`}
          <div class="facts" id="ghLabs" style="margin-top:14px"></div>
        </div>
        <div class="card"><h3>Height over time</h3><div class="stage" id="ghChart"></div><div class="facts" id="ghFacts"></div><div class="outcome" id="ghOut"></div></div></div>`;
      wireSeg(root, "ghSeg", st, "gh", render); wireSeg(root, "agSeg", st, "age", render);
      if (st.gh !== "normal") wireSeg(root, "csSeg", st, "cause", render);
      draw();
    };
    const draw = () => {
      const onset = st.gh === "def" ? (st.age === "child" ? 2 : 30) : (st.age === "child" ? 7 : 30);
      const pts = [], base = [];
      for (let a = 0; a <= 40; a += 0.5) {
        const n = hNorm(a); base.push([a, n]);
        let h = n;
        if (a > onset && st.age === "child") {
          if (st.gh === "excess") { const ext = a <= 20 ? hNorm(Math.min(a, 18)) + (a > 18 ? (a - 18) * 3.5 : 0) : hNorm(18) + 7; h = hNorm(onset) + (ext - hNorm(onset)) * 1.45; }
          if (st.gh === "def") h = hNorm(onset) + (n - hNorm(onset)) * 0.55;
        }
        pts.push([a, +h.toFixed(1)]);
      }
      const final = pts[pts.length - 1][1];
      $("ghChart").innerHTML = LINECHART({ xMin: 0, xMax: 40, yMin: 40, yMax: 220, xLabel: "Age (years)", yLabel: "Height (cm)",
        xTicks: [0, 5, 10, 15, 20, 30, 40].map(a => [a, a]), yTicks: [[50, "50"], [100, "100"], [150, "150"], [200, "200"]],
        bands: [{ x1: 0, x2: 17, color: "var(--n2)", label: "epiphyses open" }],
        series: [{ pts: base, color: "var(--muted)", label: "Typical height", dash: "6 4", width: 2 }, ...(st.gh === "normal" ? [] : [{ pts, color: st.gh === "excess" ? "var(--bad)" : "var(--accent)", label: "This patient" }])],
        marks: st.gh === "normal" ? [] : [{ x: onset, label: "onset" }] });
      const ex = st.gh === "excess", df = st.gh === "def", child = st.age === "child";
      const lab = ex ? (st.cause === "adenoma" ? ["↓", "↑", "↑"] : ["↑", "↑", "↑"]) : df ? (st.cause === "pit" ? ["↑", "↓", "↓"] : ["↓", "↓", "↓"]) : ["↔", "↔", "↔"];
      $("ghLabs").innerHTML = ["GHRH" + (ex && st.cause === "ectopic" ? " (plasma)" : ""), "GH", "IGF-1"].map((h, i) => `<div class="fact"><span class="note">${h}</span><b style="color:${lab[i] === "↑" ? "var(--bad)" : lab[i] === "↓" ? "var(--accent)" : "var(--muted)"};font-size:1.3rem">${lab[i]}</b></div>`).join("");
      const F = (k, v, c) => `<div class="fact"><span class="note">${k}</span><b class="${c || ""}">${v}</b></div>`;
      $("ghFacts").innerHTML = [
        F("Final height", Math.round(final) + " cm", Math.abs(final - 176) > 5 ? "no" : "yes"),
        F("Hands, feet, jaw", ex && !child ? "Enlarged (periosteal growth)" : ex ? "Large, proportionate" : "Normal"),
        F("Glucose", ex ? "Insulin resistance, intolerance" : "Normal", ex ? "no" : ""),
        F("Muscle & bone strength", df && !child ? "Reduced" : "Normal", df && !child ? "no" : ""),
        F("Visual fields", ex && st.cause === "adenoma" ? "Bitemporal hemianopia if the tumor compresses the chiasm" : "Normal", ex && st.cause === "adenoma" ? "mid" : "")
      ].join("");
      let v, note;
      if (st.gh === "normal") { v = ["yes", "Normal growth"]; note = "GH is secreted throughout life: it rises from birth into early childhood, is stable in childhood, surges at puberty under estrogen and testosterone (the growth spurt), then declines, lowest in old age. Linear growth stops when the epiphyses close. Choose excess or deficiency and an onset to compare."; }
      else if (ex && child) { v = ["no", "Gigantism"]; note = "Excess GH before epiphyseal closure drives linear growth: IGF-1 stimulates cartilage and bone growth at open growth plates, so the child grows far above the curve. " + (st.cause === "adenoma" ? "Here the source is a pituitary adenoma, so GHRH is suppressed by feedback." : "Here a tumor secretes GHRH, so plasma GHRH is high and the pituitary shows diffuse hyperplasia."); }
      else if (ex) { v = ["no", "Acromegaly"]; note = "After epiphyseal closure the long bones cannot lengthen, so the height curve does not move at all. Instead, periosteal bone growth thickens bones and enlarges the hands, feet and jaw; the tongue and organs enlarge, teeth spread apart, and facial features coarsen. GH's direct metabolic actions cause insulin resistance and glucose intolerance. Onset is subtle and usually found in middle age. " + (st.cause === "adenoma" ? "Over 95% of cases are a benign pituitary adenoma (or hyperplasia), which can compress the optic chiasm." : "Ectopic GHRH is the less common cause: all three of GHRH, GH and IGF-1 are high.") + " Because GH is pulsatile, IGF-1 is the diagnostic marker."; }
      else if (child) { v = ["no", "Dwarfism (GH deficiency in childhood)"]; note = "Without GH there is little IGF-1 to drive cartilage and bone growth, so linear growth falls steadily away from the curve while the growth plates are open. " + (st.cause === "pit" ? "With somatotroph failure, GHRH rises because feedback from GH and IGF-1 is lost." : "With hypothalamic GHRH failure, every level of the axis is low.") + " Treatment is GH replacement therapy."; }
      else { v = ["mid", "Adult GH deficiency"]; note = "Height is already fixed, so the curve is unchanged. Adults lose muscle and bone strength, and GH deficiency in adulthood may also bring cognitive changes."; }
      $("ghOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    };
    render();
  }

  /* ================= ④ GH: PULSES & IGF-1 ================= */
  const clock = t => { const m = Math.round(((8 + t) % 24) * 60); return String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
  function pulses() {
    const root = $("m-n-pulse");
    const st = { stage: "adult", sleep: true, sst: false, aden: false, samples: [], now: 0 };
    const BASE = [[2.1, 2.2], [4.3, 1.6], [6.4, 2.8], [8.6, 1.9], [10.8, 2.4], [13.0, 1.5], [16.0, 17], [17.9, 9], [19.9, 5.2], [21.9, 3.4]];
    const series = o => {
      const mult = { child: 1.2, puberty: 2.2, adult: 1, older: 0.4 }[o.stage] * (o.sst ? 0.4 : 1);
      const extra = o.aden ? [[1.1, 3.5], [3.3, 5], [5.5, 4], [7.6, 5.5], [9.7, 4.5], [12.1, 5], [14.2, 4], [23.1, 4.5]] : [];
      const out = [];
      for (let t = 0; t <= 24.001; t += 1 / 12) {
        let v = o.aden ? 1.6 : 0.45 * (o.sst ? 0.6 : 1);
        BASE.forEach(([c, a], i) => { const sleepPulse = i >= 6; const amp = a * mult * (sleepPulse && !o.sleep ? 0.2 : 1) * (o.aden ? 1.3 : 1); v += amp * Math.exp(-Math.pow((t - c) / 0.32, 2)); });
        extra.forEach(([c, a]) => v += a * Math.exp(-Math.pow((t - c) / 0.4, 2)));
        out.push([+t.toFixed(3), +v.toFixed(2)]);
      }
      return out;
    };
    const auc = s => s.reduce((a, p) => a + p[1], 0);
    const REF = auc(series({ stage: "adult", sleep: true, sst: false, aden: false }));
    let tl = null, cur = [];
    const render = () => {
      if (tl) tl.stop();
      tl = Timeline({
        id: "pl", min: 0, max: 24, step: 0.12, value: st.now, fps: 20, loop: true,
        label: v => `<b style="color:var(--n1)">${clock(v)}</b>`,
        marks: [[0, "08:00"], [8, "16:00"], [15, "sleep"], [22.5, "wake"]],
        onFrame: v => { st.now = v; draw(); }
      });
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(260px,1fr) 2fr">
        <div class="card"><h3>Conditions</h3>
          <div class="note" style="margin-bottom:4px">Life stage</div>${seg("plSeg", [["child", "Childhood"], ["puberty", "Puberty"], ["adult", "Adult"], ["older", "Older adult"]], st.stage)}
          <div class="toggles" style="margin-top:12px">
            ${toggle("sleep", "Deep sleep", "The largest burst comes in the first 2 h of deep sleep", st.sleep)}
            ${toggle("sst", "Somatostatin raised", "Inhibits GH release from somatotrophs", st.sst)}
            ${toggle("aden", "GH-secreting adenoma", "Autonomous secretion on top of the pulses", st.aden)}
          </div>
          <div style="display:flex;gap:8px;margin-top:14px"><button class="btn primary" id="plDraw">🩸 Sample at this moment</button><button class="btn" id="plClear">Clear</button></div>
          <div id="plSamples" style="margin-top:10px"></div>
        </div>
        <div class="card"><h3>A day in the life of growth hormone</h3>${tl.html()}<div class="stage" id="plChart"></div><div id="plBars" style="margin-top:12px"></div><div class="outcome" id="plOut"></div></div></div>`;
      wireSeg(root, "plSeg", st, "stage", () => { st.samples = []; st.now = 0; render(); });
      wireToggles(root, st, () => { st.samples = []; draw(); });
      $("plDraw").onclick = () => { const i = Math.max(0, Math.min(cur.length - 1, Math.round(st.now * 12))); st.samples.push(cur[i]); if (st.samples.length > 6) st.samples.shift(); draw(); };
      $("plClear").onclick = () => { st.samples = []; draw(); };
      tl.wire(root);
    };
    function draw() {
      cur = series(st);
      const igf = Math.round(auc(cur) / REF * 100);
      const peak = Math.max(...cur.map(p => p[1]));
      const yMax = Math.max(20, Math.ceil(peak / 8) * 8);
      $("plChart").innerHTML = LINECHART({ xMin: 0, xMax: 24, yMin: 0, yMax, xLabel: "Clock time", yLabel: "GH (ng/mL)",
        xTicks: [0, 4, 8, 12, 16, 20, 24].map(h => [h, clock(h)]), yTicks: [0, 1, 2, 3, 4].map(k => [yMax * k / 4, Math.round(yMax * k / 4)]),
        bands: [{ x1: 15, x2: 22.5, color: "var(--accent2)", label: st.sleep ? "sleep" : "awake (no deep sleep)" }],
        series: [{ pts: cur.filter(p => p[0] <= st.now), color: "var(--n1)", label: "Growth hormone", width: 2 }, { pts: [[0, Math.min(yMax * 0.95, 7.5 * igf / 100)], [24, Math.min(yMax * 0.95, 7.5 * igf / 100)]], color: "var(--n2)", label: "IGF-1 (relative, steady)", dash: "7 5" }],
        marks: [{ x: Math.max(0.1, st.now), label: "", dx: 0 }],
        points: st.samples.map((p, i) => ({ x: p[0], y: p[1], label: "#" + (i + 1), dy: 10 })).concat([{ x: Math.max(0.1, st.now), y: cur[Math.max(0, Math.min(cur.length - 1, Math.round(st.now * 12)))][1], label: cur[Math.max(0, Math.min(cur.length - 1, Math.round(st.now * 12)))][1].toFixed(1) + " ng/mL", dx: 8, dy: 14 }]) });
      $("plBars").innerHTML = bars([["Peak GH", peak / yMax * 100, "var(--n1)", peak.toFixed(1) + " ng/mL"], ["Lowest GH", Math.min(...cur.map(p => p[1])) / yMax * 100, "var(--n1)", Math.min(...cur.map(p => p[1])).toFixed(1) + " ng/mL"], ["IGF-1 vs adult reference", Math.min(100, igf / 2.5), igf > 130 ? "var(--bad)" : igf < 70 ? "var(--accent)" : "var(--ok)", igf + "%"]]);
      const S = st.samples;
      $("plSamples").innerHTML = S.length ? `<div class="tablewrap"><table class="sheet"><tr><th>#</th><th>Time</th><th>GH (ng/mL)</th></tr>${S.map((p, i) => `<tr><td>${i + 1}</td><td>${clock(p[0])}</td><td>${p[1].toFixed(1)}</td></tr>`).join("")}</table></div>` + (S.length > 1 ? `<p class="note">Spread: ${Math.min(...S.map(p => p[1])).toFixed(1)}–${Math.max(...S.map(p => p[1])).toFixed(1)} ng/mL. IGF-1 stayed at ${igf}% the whole time.</p>` : "") : `<p class="note">Press play, then sample at different moments and compare how much GH varies with how steady IGF-1 is.</p>`;
      let v, note;
      if (st.aden) { v = ["no", "Acromegaly pattern: IGF-1 " + igf + "% of reference"]; note = "The adenoma secretes GH autonomously on top of the normal pulses, so the 24-hour output, and therefore hepatic IGF-1, is markedly raised. Draw a few samples: some still look unremarkable on their own. This is why the lecture makes <b>increased IGF-1 the diagnostic marker for acromegaly</b> — it integrates GH secretion over the day instead of catching one moment of it."; }
      else if (st.sst) { v = ["mid", "Somatostatin suppression"]; note = "Somatostatin from the hypothalamus inhibits GH release, so every pulse is smaller and IGF-1 falls. GHRH and somatostatin are the opposing hypothalamic controls of the somatotroph."; }
      else if (!st.sleep) { v = ["mid", "No deep sleep: the biggest burst disappears"]; note = "GH comes in pulsatile bursts roughly every 2 hours, but the largest by far is in the first two hours of deep sleep. Remove deep sleep and a large share of the day's GH output — and of IGF-1 — is lost."; }
      else { v = ["yes", { child: "Childhood: steady, regular pulses", puberty: "Puberty: the GH surge behind the growth spurt", adult: "Adult: pulses every ~2 h, largest in deep sleep", older: "Older adult: lowest secretion of life" }[st.stage]]; note = { child: "Secretion rises steadily from birth into early childhood and then stays stable through childhood.", puberty: "Estrogen in girls and testosterone in boys drive a huge GH surge at puberty — pulse amplitude rises and IGF-1 with it, producing the growth spurt.", adult: "Between bursts GH is barely detectable, so a single random GH can be near zero in a healthy person or unremarkable in someone with excess. IGF-1 barely moves across the day.", older: "GH secretion declines after puberty and is lowest in senescence; IGF-1 falls in parallel." }[st.stage]; }
      $("plOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    render();
  }

  return { init() { if (!$("m-n-axis")) return; axis(); posterior(); growth(); pulses(); } };
})();
