/* =====================================================================
   Thyroid & Receptor Lab (Endo 2): ① Follicle ② TBG time course ③ Receptor lab
   Built from Dr. Park's Endo 2 slides (LO1–LO5).
   ===================================================================== */
const ThyroidLab = (() => {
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
  const arrow = d => d === "u" ? `<span style="color:var(--bad)">↑</span>` : d === "d" ? `<span style="color:var(--accent)">↓</span>` : `<span style="color:var(--muted)">↔</span>`;

  /* ================= ① FOLLICLE LAB ================= */
  function follicle() {
    const root = $("m-t-foll");
    const st = { iod: "normal", nis: true, pend: true, tpo: true, tg: true, tsi: false, atpo: false };
    root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(290px,1fr) 1.6fr">
      <div class="card"><h3>The follicle</h3>
        <div class="note" style="margin-bottom:4px">Dietary iodine</div>${seg("flSeg", [["low", "Deficient"], ["normal", "Adequate"]], st.iod)}
        <div class="note" style="margin:12px 0 4px">Machinery</div>
        <div class="toggles">
          ${toggle("nis", "Na⁺/I⁻ symporter (NIS)", "Basolateral: iodide from blood into the cell. Blocked by thiocyanate, perchlorate", st.nis)}
          ${toggle("pend", "Pendrin", "Apical: iodide from the cell into the colloid", st.pend)}
          ${toggle("tpo", "Thyroid peroxidase (TPO)", "Oxidation → organification → coupling. Blocked by propylthiouracil", st.tpo)}
          ${toggle("tg", "Thyroglobulin", "Made by follicular cells; stored as colloid, supplies the tyrosines", st.tg)}
        </div>
        <div class="note" style="margin:12px 0 4px">Autoantibodies</div>
        <div class="toggles">
          ${toggle("tsi", "Thyroid-stimulating immunoglobulin", "IgG that binds and activates the TSH receptor", st.tsi)}
          ${toggle("atpo", "Anti-TPO antibody", "Autoimmune attack on the peroxidase step", st.atpo)}
        </div>
      </div>
      <div class="card"><h3>Iodide through the follicle</h3><div class="stage" id="flStage"></div><div id="flBars" style="margin-top:12px"></div><div class="facts" id="flFacts"></div><div class="outcome" id="flOut"></div></div></div>`;
    wireSeg(root, "flSeg", st, "iod", draw);
    wireToggles(root, st, draw);
    function draw() {
      const tpoOk = st.tpo && !st.atpo;
      const supply = st.iod === "low" ? 0.3 : 1;
      const cap = (st.nis ? 1 : 0) * (st.pend ? 1 : 0) * (tpoOk ? 1 : 0) * (st.tg ? 1 : 0) * supply;
      // settle the feedback loop
      let drive = 1, hormone = 0, tsh = 1.8;
      for (let i = 0; i < 80; i++) {
        hormone = Math.min(2.6, cap * drive);
        tsh = st.tsi ? 0.02 : Math.max(0.02, Math.min(30, 1.8 * Math.pow(1 / Math.max(hormone, 0.04), 1.1)));
        drive = st.tsi ? 4 : Math.max(0.05, tsh / 1.8);
      }
      const goiter = Math.min(100, (st.tsi ? 85 : drive > 1.6 ? Math.min(90, 18 * drive) : 12));
      // where iodide sits
      let stuck = "colloid as hormone";
      if (!st.nis) stuck = "blood — it never enters the cell";
      else if (!st.pend) stuck = "inside the follicular cell";
      else if (!tpoOk) stuck = "colloid, still as free iodide";
      else if (!st.tg) stuck = "colloid, with no tyrosines to attach to";
      const ok = c => c ? "var(--ok)" : "var(--bad)";
      const X = (x, y) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="20" font-weight="900" style="fill:var(--bad)">✕</text>`;
      const flow = (c, lvl) => c ? (lvl ? "var(--n1)" : "var(--muted)") : "var(--bad)";
      const reach = { cell: st.nis, colloid: st.nis && st.pend, org: st.nis && st.pend && tpoOk && st.tg };
      $("flStage").innerHTML = `<svg viewBox="0 0 560 230" font-family="inherit">
        <defs><marker id="tfa" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" style="fill:var(--muted)"/></marker></defs>
        <rect x="8" y="40" width="96" height="150" rx="10" style="fill:color-mix(in srgb,var(--bad) 10%,var(--panel));stroke:var(--line)"/>
        <text x="56" y="62" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--ink)">Blood</text>
        <text x="56" y="80" text-anchor="middle" font-size="11" style="fill:var(--muted)">I⁻ ${st.iod === "low" ? "(low)" : "(adequate)"}</text>
        <rect x="150" y="40" width="150" height="150" rx="10" style="fill:var(--panel);stroke:var(--line)"/>
        <text x="225" y="62" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--ink)">Follicular cell</text>
        <text x="225" y="80" text-anchor="middle" font-size="11" style="fill:${reach.cell ? "var(--n1)" : "var(--muted)"}">${reach.cell ? (st.pend ? "I⁻ passing through" : "I⁻ building up") : "no I⁻"}</text>
        <text x="225" y="150" text-anchor="middle" font-size="11" style="fill:${st.tg ? "var(--muted)" : "var(--bad)"}">${st.tg ? "makes thyroglobulin →" : "no thyroglobulin"}</text>
        <rect x="346" y="40" width="206" height="150" rx="10" style="fill:color-mix(in srgb,var(--n3) 10%,var(--panel));stroke:var(--line)"/>
        <text x="449" y="62" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--ink)">Colloid (lumen)</text>
        <text x="449" y="80" text-anchor="middle" font-size="11" style="fill:${reach.colloid ? "var(--n1)" : "var(--muted)"}">${reach.colloid ? "free I⁻ present" : "no I⁻"}</text>
        <rect x="362" y="96" width="174" height="34" rx="8" style="fill:var(--panel2);stroke:${ok(tpoOk)};stroke-width:2"/>
        <text x="449" y="112" text-anchor="middle" font-size="11" font-weight="800" style="fill:${ok(tpoOk)}">TPO</text>
        <text x="449" y="125" text-anchor="middle" font-size="9" style="fill:var(--muted)">oxidize → organify → couple</text>
        <text x="449" y="152" text-anchor="middle" font-size="11" style="fill:${reach.org ? "var(--ok)" : "var(--muted)"}">${reach.org ? "MIT + DIT → T₄ / T₃" : "no hormone formed"}</text>
        <text x="449" y="172" text-anchor="middle" font-size="10" style="fill:var(--muted)">${st.tg ? "on thyroglobulin" : "thyroglobulin missing"}</text>
        <rect x="112" y="98" width="30" height="34" rx="7" style="fill:${ok(st.nis)};opacity:.9"/><text x="127" y="120" text-anchor="middle" font-size="9" font-weight="800" style="fill:var(--bg)">NIS</text>
        <rect x="308" y="98" width="30" height="34" rx="7" style="fill:${ok(st.pend)};opacity:.9"/><text x="323" y="115" text-anchor="middle" font-size="8" font-weight="800" style="fill:var(--bg)">PEN</text><text x="323" y="125" text-anchor="middle" font-size="8" font-weight="800" style="fill:var(--bg)">DRIN</text>
        <path d="M104 115 L110 115" style="stroke:${flow(st.nis)};stroke-width:3" marker-end="url(#tfa)"/>
        <path d="M144 115 L148 115" style="stroke:${flow(st.nis)};stroke-width:3" marker-end="url(#tfa)"/>
        <path d="M300 115 L306 115" style="stroke:${flow(reach.cell && st.pend)};stroke-width:3" marker-end="url(#tfa)"/>
        <path d="M340 115 L344 115" style="stroke:${flow(reach.colloid)};stroke-width:3" marker-end="url(#tfa)"/>
        <text x="56" y="210" text-anchor="middle" font-size="10" style="fill:var(--muted)">basolateral →</text>
        <text x="323" y="210" text-anchor="middle" font-size="10" style="fill:var(--muted)">apical →</text>
        ${st.nis ? "" : X(127, 92)}${st.pend ? "" : X(323, 92)}${tpoOk ? "" : X(449, 92)}
        ${st.tsi ? `<rect x="366" y="196" width="186" height="26" rx="8" style="fill:color-mix(in srgb,var(--bad) 18%,var(--panel));stroke:var(--bad)"/><text x="459" y="213" text-anchor="middle" font-size="10" font-weight="800" style="fill:var(--bad)">TSI driving the TSH receptor</text>` : ""}
      </svg>`;
      $("flBars").innerHTML = bars([
        ["T₄ / T₃ output", hormone / 2.6 * 100, hormone > 1.5 ? "var(--bad)" : hormone < 0.6 ? "var(--accent)" : "var(--ok)", hormone > 1.5 ? "high" : hormone < 0.15 ? "very low" : hormone < 0.6 ? "low" : "normal"],
        ["TSH", Math.min(100, tsh / 20 * 100), tsh > 4 ? "var(--bad)" : tsh < 0.4 ? "var(--accent)" : "var(--ok)", tsh < 0.1 ? "suppressed" : tsh.toFixed(1) + " mU/L"],
        ["Gland size (trophic drive)", goiter, goiter > 45 ? "var(--warn)" : "var(--ok)", goiter > 45 ? "goiter" : "normal"]
      ]);
      $("flFacts").innerHTML = fact("Iodide ends up in", stuck) + fact("Thyroid state", hormone > 1.5 ? "Hyperthyroid" : hormone < 0.6 ? "Hypothyroid" : "Euthyroid", hormone > 1.5 ? "no" : hormone < 0.6 ? "no" : "yes") + fact("Goiter", goiter > 45 ? "Yes" : "No", goiter > 45 ? "mid" : "yes");
      let v, note;
      if (st.tsi) { v = ["no", "Graves' pattern: hyperthyroid with a diffuse goiter"]; note = "Thyroid-stimulating immunoglobulin is an IgG that binds the TSH receptor and produces the same response as TSH: Gs → adenylyl cyclase → cAMP. It drives synthesis and release, so T₄/T₃ rise, and the high hormone suppresses TSH through negative feedback. The antibody ignores that feedback, so stimulation continues; the same trophic signal drives hypertrophy and hyperplasia of the whole gland — a diffuse goiter." + (cap < 1 ? " Note that the antibody can only drive machinery that works: with a step broken above, the drive is high but output stays low." : ""); }
      else if (!st.nis) { v = ["no", "Nothing to work with: iodide never enters the cell"]; note = "The Na⁺/I⁻ symporter on the basolateral membrane is the only way iodide gets from blood into the follicular cell, so blocking it (thiocyanate or perchlorate — the NIS inhibitors used to treat hyperthyroidism) stops hormone synthesis at step one. Every later step is intact but has no substrate. Low hormone releases the feedback brake, so TSH rises and keeps rising, and prolonged TSH stimulation enlarges the gland."; }
      else if (!st.pend) { v = ["no", "Iodide trapped inside the cell"]; note = "Pendrin carries iodide across the apical membrane into the colloid, which is where TPO works on thyroglobulin. With pendrin gone, NIS keeps pulling iodide into the cell, so intracellular iodide actually accumulates while the colloid has none. This is the pattern to recognize on a radioiodide experiment: uptake into the cell is normal or high, but nothing reaches the colloid or gets organified."; }
      else if (!tpoOk) { v = ["no", st.atpo ? "Hashimoto's pattern: autoimmune attack on TPO" : "TPO blocked (as by propylthiouracil)"]; note = "Thyroid peroxidase does three jobs: oxidizes iodide to iodine, organifies it onto tyrosine residues of thyroglobulin to make MIT and DIT, then couples them into T₃ and T₄. Block it and iodide still reaches the colloid — free iodide there actually rises — but none is incorporated. " + (st.atpo ? "Anti-TPO antibody is the diagnostic marker of Hashimoto's thyroiditis, the most common cause of hypothyroidism: low T₄, high TSH, and a non-tender goiter driven by that TSH." : "This is how propylthiouracil treats hyperthyroidism. Here it has driven the gland hypothyroid, so TSH climbs."); }
      else if (!st.tg) { v = ["no", "No thyroglobulin: no scaffold for the hormone"]; note = "Thyroglobulin, made by the cuboidal follicular cells and stored as colloid, supplies the tyrosine residues that iodine is attached to and is the form in which hormone is stored. Without it, TPO has iodine but nothing to iodinate, so no MIT or DIT and no T₃/T₄."; }
      else if (st.iod === "low") { v = ["mid", "Iodine deficiency: goiter with hormone held near normal"]; note = "Iodide is the raw material. With less of it, output falls, feedback weakens, and TRH and TSH rise. TSH does two things: it drives what machinery remains harder (which partly rescues hormone output, so patients are often only mildly hypothyroid) and it acts as a trophic hormone, increasing follicular cells in size and number. Prolonged stimulation is what produces the endemic goiter."; }
      else { v = ["yes", "Normal follicle"]; note = "Iodide enters through NIS, crosses into the colloid through pendrin, and TPO oxidizes, organifies and couples it on thyroglobulin to make T₄ and some T₃. The gland secretes mostly T₄; T₃ is mainly made from T₄ in peripheral tissues. Break one step at a time and watch where the iodide piles up — that is how each inhibitor is identified."; }
      $("flOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    draw();
  }

  /* ================= ② TBG TIME-LAPSE (animated) ================= */
  function tbgLab() {
    const root = $("m-t-tbg");
    const st = { scen: "preg", day: 60 };
    const SC = { preg: "Pregnancy (high estrogen)", hep: "Hepatic failure", none: "No change" };
    const run = scen => {
      const target = scen === "preg" ? 1.85 : scen === "hep" ? 0.5 : 1;
      const out = [];
      let S = 1.2; // secretion, sets free T4 when TBG is normal
      for (let d = 0; d <= 90; d += 0.5) {
        const ramp = d <= 0 ? 0 : 1 - Math.exp(-d / 6);
        const tbg = 1 + (target - 1) * ramp;
        const free = S / tbg;
        const tsh = Math.max(0.02, Math.min(25, 1.8 * Math.pow(1.2 / free, 2.5)));
        out.push({ d, tbg, free, tsh, total: free * 7.5 * tbg });
        S += (tsh / 1.8 - 1) * 0.055 * S * 0.5;
      }
      return out;
    };
    let tl = null;
    const render = () => {
      if (tl) tl.stop();
      tl = Timeline({
        id: "tb", min: 0, max: 90, step: 0.5, value: st.day, fps: 18, loop: false,
        label: v => `Day <b style="color:var(--n4)">${Math.round(v)}</b> of 90`,
        marks: [[0, "start"], [10, "transition"], [60, "new steady state"]],
        onFrame: v => { st.day = v; draw(); }
      });
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(260px,1fr) 1.8fr">
        <div class="card"><h3>Situation</h3>
          ${seg("tbSeg", Object.entries(SC), st.scen)}
          <div class="facts" id="tbFacts" style="margin-top:14px"></div>
        </div>
        <div class="card"><h3>Over three months</h3>${tl.html()}<div class="stage" id="tbChart"></div><div class="outcome" id="tbOut"></div></div></div>`;
      root.querySelectorAll("#tbSeg button").forEach(b => b.addEventListener("click", () => {
        st.scen = b.dataset.v; st.day = 0; render();
      }));
      tl.wire(root);
    };
    function draw() {
      const s = run(st.scen), at = s[Math.round(st.day * 2)];
      const pct = v => v * 100;
      $("tbChart").innerHTML = LINECHART({
        xMin: 0, xMax: 90, yMin: 0, yMax: 220, xLabel: "Days", yLabel: "% of starting value",
        xTicks: [0, 15, 30, 45, 60, 75, 90].map(d => [d, d]), yTicks: [[0, "0"], [50, "50"], [100, "100"], [150, "150"], [200, "200"]],
        series: [
          { pts: s.filter(p => p.d <= st.day).map(p => [p.d, pct(p.tbg)]), color: "var(--n4)", label: "TBG" },
          { pts: s.filter(p => p.d <= st.day).map(p => [p.d, pct(p.total / 9)]), color: "var(--n3)", label: "Total T₄" },
          { pts: s.filter(p => p.d <= st.day).map(p => [p.d, pct(p.free / 1.2)]), color: "var(--n1)", label: "Free T₄" },
          { pts: s.filter(p => p.d <= st.day).map(p => [p.d, Math.min(220, pct(p.tsh / 1.8))]), color: "var(--n2)", label: "TSH", dash: "6 4" }
        ],
        marks: [{ x: Math.max(0.3, st.day), label: "", dx: 0 }],
        points: [{ x: Math.max(0.3, st.day), y: pct(at.free / 1.2), label: "free T₄", dx: 10, dy: 8 }]
      });
      const band = (v, lo, hi) => v < lo ? "no" : v > hi ? "no" : "yes";
      $("tbFacts").innerHTML = fact("TBG", Math.round(at.tbg * 100) + "%") +
        fact("Total T₄", at.total.toFixed(1) + " µg/dL", band(at.total, 5, 12)) +
        fact("Free T₄", at.free.toFixed(2) + " ng/dL", band(at.free, 0.8, 1.8)) +
        fact("TSH", at.tsh.toFixed(2) + " mU/L", band(at.tsh, 0.4, 4)) +
        fact("Clinically", at.free >= 0.8 && at.free <= 1.8 ? "Euthyroid" : at.free < 0.8 ? "Hypothyroid" : "Thyrotoxic", at.free >= 0.8 && at.free <= 1.8 ? "yes" : "no");
      let v, note;
      if (st.scen === "none") { v = ["yes", "Steady state"]; note = "T₄ and T₃ circulate mostly bound to thyroxine-binding globulin, which is a large inactive reservoir. Only the small free fraction is active, and only the free fraction is sensed by negative feedback. Change TBG and watch which lines move."; }
      else if (st.scen === "preg") {
        const early = st.day < 12;
        v = [early ? "mid" : "yes", early ? "Transition: free T₄ dipping, TSH rising" : "New steady state: high total T₄, normal free T₄ — euthyroid"];
        note = "High estrogen inhibits hepatic breakdown of TBG, so TBG climbs. The extra binding sites take up free hormone, so free T₄ dips briefly and TSH rises. " + (early ? "You are watching that transition now: the feedback response is under way but secretion has not yet caught up." : "Secretion has now increased enough to restore free T₄ to normal, and TSH has returned to baseline. The lasting change is the high total T₄ and T₃ with a normal free level — which is why a pregnant woman with an alarming total T₄ is clinically euthyroid. Drag back to day 5 to see the transition.");
      } else {
        const early = st.day < 12;
        v = [early ? "mid" : "yes", early ? "Transition: free T₄ rising, TSH falling" : "New steady state: low total T₄, normal free T₄"];
        note = "In hepatic failure, decreased hepatic protein synthesis lowers TBG. Fewer binding sites means more free hormone at first, " + (early ? "which you can see now: free T₄ is up and TSH is being suppressed." : "and that transient rise inhibits thyroid hormone synthesis by negative feedback until free T₄ is back to normal. The lasting change is a low total T₄ with a normal free level. The mirror image of pregnancy: in both, total hormone follows TBG and free hormone is defended.");
      }
      $("tbOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    render();
  }

  /* ================= ③ RECEPTOR LAB ================= */
  const RECEPTORS = {
    tsh: { l: "TSH", cls: "gpcr", target: "Thyroid follicular cell", effect: "↑ iodide uptake, ↑ TPO synthesis, ↑ T₄/T₃ release, and a trophic effect on the gland",
      note: "TSH is a water-soluble glycoprotein, so its receptor is on the cell surface. It is coupled through a Gs protein to adenylyl cyclase, which makes the second messenger cAMP; cAMP relays the signal inside the cell. Water-soluble hormones work this way through cAMP, cGMP or IP₃, and because they act on proteins that already exist, the response is fast." },
    tsi: { l: "TSI (Graves')", cls: "gpcr", target: "Thyroid follicular cell", effect: "The same response as TSH: hormone synthesis and release, plus hypertrophy and hyperplasia (goiter)",
      note: "Thyroid-stimulating immunoglobulin is an IgG autoantibody, not a hormone, but it binds the TSH receptor and produces the same response as TSH — the same Gs, adenylyl cyclase and cAMP steps. That is the mechanism of Graves' disease, and because the antibody is not subject to negative feedback, stimulation continues while TSH itself is suppressed." },
    insulin: { l: "Insulin", cls: "tk", target: "Insulin-responsive cells", effect: "Phosphorylated receptor tyrosines relay the cellular effects of insulin",
      note: "The insulin receptor is a tyrosine kinase receptor: the kinase activity is intrinsic, built into the receptor molecule itself. Insulin binding produces dimerization of receptors and phosphorylation of tyrosine residues on the receptors, which carries the signal onward. IGF-1 receptors are similar, which is why IGF-1 is insulin-like." },
    gh: { l: "Growth hormone", cls: "jak", target: "Hepatocyte", effect: "STAT enters the nucleus and stimulates gene transcription, including IGF-1 in the liver",
      note: "The GH receptor is a tyrosine kinase-<i>associated</i> receptor: it has no intrinsic kinase activity of its own and instead links to Janus kinase 2. JAK2 phosphorylation activates STAT (signal transducer and activator of transcription), which translocates to the nucleus and stimulates transcription — including IGF-1 in the liver, through which most of GH's growth effects are delivered." },
    aldo: { l: "Aldosterone", cls: "nuc", target: "Collecting duct principal cell", effect: "Synthesis of epithelial Na⁺ channels (ENaC) → Na⁺ reabsorption",
      note: "Aldosterone is a steroid, so it is lipid soluble and its receptor sits in the cytoplasm or nucleus. The hormone–receptor complex initiates new DNA transcription and protein synthesis: here, ENaC in the principal cells. That makes it a slow process, taking hours, in contrast with the seconds-to-minutes of a second-messenger response." },
    t3: { l: "T₃ (thyroid hormone)", cls: "nuc", target: "Most tissues", effect: "New Na⁺-K⁺ ATPase (↑ BMR, heat), Ca²⁺ ATPase and β₁-adrenergic receptors (↑ cardiac output)",
      note: "Thyroid hormones are tyrosine derivatives but lipid soluble, so they bind a nuclear receptor; the complex binds the thyroid response element on DNA and stimulates transcription and translation of new proteins. Those proteins are the actions: more Na⁺-K⁺ ATPase raises basal metabolic rate, oxygen consumption and heat, while more Ca²⁺ ATPase and β₁ receptors raise heart rate, contractility and cardiac output." },
    vd: { l: "1,25-(OH)₂ vitamin D₃", cls: "nuc", target: "Intestinal epithelium", effect: "Synthesis of calbindin, a Ca²⁺-binding protein → Ca²⁺ absorption from the intestine",
      note: "1,25-dihydroxycholecalciferol joins steroid and thyroid hormones in the lipid-soluble group with intracellular receptors. It induces synthesis of the calcium-binding protein calbindin, which promotes Ca²⁺ absorption from the intestine — again by making a new protein, so again slow." }
  };
  const CHAIN = {
    gpcr: [["bind", "Hormone binds the cell-surface receptor", "Binding"], ["gs", "Gs protein activated", "Gs protein"], ["ac", "Adenylyl cyclase makes cAMP", "Adenylyl cyclase"], ["eff", "Second messenger relays the signal", "Second messenger"]],
    tk: [["bind", "Hormone binds the receptor", "Binding"], ["dim", "Receptors dimerize", "Dimerization"], ["kin", "Intrinsic tyrosine kinase phosphorylates receptor tyrosines", "Intrinsic kinase"], ["eff", "Phosphorylated receptor relays the signal", "Signal relay"]],
    jak: [["bind", "Hormone binds the receptor", "Binding"], ["jak2", "Associated JAK2 phosphorylates tyrosines", "JAK2"], ["stat", "STAT activated and moves to the nucleus", "STAT"], ["eff", "Gene transcription", "Transcription"]],
    nuc: [["bind", "Hormone crosses the membrane and binds a cytoplasmic or nuclear receptor", "Binding"], ["dna", "Hormone–receptor complex binds DNA", "DNA binding"], ["txn", "Transcription and translation of a new protein", "Transcription"], ["eff", "The new protein delivers the effect", "New protein"]]
  };
  const CLSL = { gpcr: "G protein-coupled receptor · cell surface", tk: "Tyrosine kinase receptor (intrinsic) · cell surface", jak: "Tyrosine kinase-associated receptor · cell surface", nuc: "Intracellular (cytoplasmic / nuclear) receptor" };
  const SPEED = { gpcr: "Seconds to minutes (second messenger)", tk: "Minutes (phosphorylates existing proteins)", jak: "Signaling in minutes, but the effect needs transcription", nuc: "Hours (a new protein has to be made)" };
  function receptor() {
    const root = $("m-t-rec");
    const st = { h: "gh", broken: null };
    const render = () => {
      const R = RECEPTORS[st.h], chain = CHAIN[R.cls];
      if (st.broken && !chain.some(c => c[0] === st.broken)) st.broken = null;
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(280px,1fr) 1.6fr">
        <div class="card"><h3>Hormone</h3>
          ${seg("rcSeg", Object.entries(RECEPTORS).map(([k, r]) => [k, r.l]), st.h)}
          <div class="note" style="margin:12px 0 4px">Break a step</div>
          ${seg("rbSeg", [["none", "Nothing broken"]].concat(chain.map(c => [c[0], c[2]])), st.broken || "none")}
          <div class="facts" style="margin-top:14px">${fact("Receptor class", CLSL[R.cls])}${fact("Acts on", R.target)}${fact("Response time", SPEED[R.cls])}</div>
        </div>
        <div class="card"><h3>Pathway</h3><div id="rcSteps"></div><div class="outcome" id="rcOut"></div></div></div>`;
      wireSeg(root, "rcSeg", st, "h", () => { st.broken = null; render(); });
      root.querySelectorAll("#rbSeg button").forEach(b => b.addEventListener("click", () => { st.broken = b.dataset.v === "none" ? null : b.dataset.v; render(); }));
      draw();
    };
    const draw = () => {
      const R = RECEPTORS[st.h], chain = CHAIN[R.cls];
      const bi = st.broken ? chain.findIndex(c => c[0] === st.broken) : -1;
      $("rcSteps").innerHTML = `<div class="steps">` + chain.map((c, i) => {
        const state = bi === -1 ? "ok" : i < bi ? "ok" : i === bi ? "broken" : "dead";
        return `<div class="step ${state}"><span class="n">${i + 1}</span><span>${c[1]}</span>${state === "broken" ? `<span class="x">✕ blocked</span>` : ""}</div>`;
      }).join("") + `<div class="step ${bi === -1 ? "ok" : "dead"}" style="font-weight:700">→ ${R.effect}</div></div>`;
      let v, note;
      if (bi === -1) { v = ["yes", R.l + " signals normally"]; note = R.note; }
      else {
        const after = chain.slice(bi + 1).map(c => c[2]).join(" → ");
        v = ["no", "Signal stops at step " + (bi + 1) + ": " + chain[bi][2]];
        note = (bi === 0
          ? `The receptor cannot bind the hormone, so the pathway never starts. `
          : `The hormone binds normally, but the pathway breaks at step ${bi + 1}: <b>${chain[bi][1]}</b>. Everything downstream fails${after ? " (" + after + ")" : ""}. `)
          + `So the effect — ${R.effect.replace(/^↑ /, "more ")} — does not happen, even though the hormone level in the blood may be normal or high. ` + R.note;
        if (st.h === "gh" && st.broken === "jak2") note += " This is the lab's version of the GH-insensitivity question: GH binds normally and GH levels are high, but with no JAK2 there is no phosphorylation, no STAT, no IGF-1, and the child does not grow.";
      }
      $("rcOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    };
    render();
  }

  return { init() { if (!$("m-t-foll")) return; follicle(); tbgLab(); receptor(); } };
})();
