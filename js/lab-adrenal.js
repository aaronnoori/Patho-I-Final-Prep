/* =====================================================================
   Adrenal & Steroid Lab (Endo 3): ① Steroid pathway ② Test simulator
   ③ Medulla & catecholamines
   Built from Dr. Park's Endo 3 slides (LO1–LO6).
   The old "Adrenal clinic" lookup was cut as redundant with the summary sheets;
   its patient picker now lives inside the test simulator.
   ===================================================================== */
const AdrenalLab = (() => {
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
  const arrow = d => d === "u" ? `<span style="color:var(--bad)">↑</span>` : d === "uu" ? `<span style="color:var(--bad)">↑↑</span>` : d === "d" ? `<span style="color:var(--accent)">↓</span>` : `<span style="color:var(--muted)">↔</span>`;

  /* ================= ① STEROID PATHWAY LAB ================= */
  function pathway() {
    const root = $("m-a-path");
    const st = { kar: "xx", desm: true, hsd: true, h21: true, h11: true, h17: true, lyase: true, aldo: true };
    root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(290px,1fr) 1.7fr">
      <div class="card"><h3>Enzymes</h3>
        <div class="note" style="margin-bottom:4px">Karyotype of the patient</div>${seg("paSeg", [["xx", "46,XX"], ["xy", "46,XY"]], st.kar)}
        <div class="note" style="margin:12px 0 4px">First step</div>
        <div class="toggles">${toggle("desm", "Cholesterol desmolase", "CYP11A1, stimulated by ACTH — entry to the whole pathway", st.desm)}</div>
        <div class="note" style="margin:12px 0 4px">Vertical steps</div>
        <div class="toggles">
          ${toggle("hsd", "3β-HSD", "", st.hsd)}
          ${toggle("h21", "21-hydroxylase", "Most common congenital block", st.h21)}
          ${toggle("h11", "11β-hydroxylase", "", st.h11)}
          ${toggle("aldo", "Aldosterone synthase", "Glomerulosa only; activated by angiotensin II", st.aldo)}
        </div>
        <div class="note" style="margin:12px 0 4px">Horizontal steps</div>
        <div class="toggles">
          ${toggle("h17", "17α-hydroxylase", "", st.h17)}
          ${toggle("lyase", "17,20-lyase", "", st.lyase)}
        </div>
      </div>
      <div class="card"><h3>Where the steroids go</h3><div class="stage" id="paStage"></div><div id="paBars" style="margin-top:12px"></div><div class="facts" id="paFacts"></div><div class="outcome" id="paOut"></div></div></div>`;
    wireSeg(root, "paSeg", st, "kar", draw);
    wireToggles(root, st, draw);

    function model() {
      let drive = 1, out = {};
      for (let i = 0; i < 80; i++) {
        const flux = st.desm ? drive : 0;
        const right = st.h17 ? flux * 0.6 : 0;          // 17α-hydroxylase sends flux toward cortisol + androgens
        const mc = flux - right;                         // the rest stays in the mineralocorticoid limb
        const toAndro = st.lyase ? right * 0.45 : 0;
        const toCort = right - toAndro;
        const doc = mc * (st.hsd ? 1 : 0) * (st.h21 ? 1 : 0);
        const cortico = doc * (st.h11 ? 1 : 0);
        const aldosterone = cortico * (st.aldo ? 1 : 0);
        const docAccum = doc - cortico;                  // 11β block → DOC piles up
        const corticoAccum = st.aldo ? 0 : cortico;      // corticosterone itself has some cortisol-like activity
        const cortisol = toCort * (st.hsd ? 1 : 0) * (st.h21 ? 1 : 0) * (st.h11 ? 1 : 0);
        // precursors above a vertical block are shunted sideways into androgens
        const shunt21 = st.h21 ? 0 : toCort * (st.hsd ? 1 : 0) * 0.75;
        const shunt11 = st.h11 ? 0 : toCort * (st.hsd ? 1 : 0) * (st.h21 ? 1 : 0) * 0.45;
        const androgens = toAndro + shunt21 + shunt11;
        out = { cortisol, aldosterone, doc, docAccum, cortico, corticoAccum, androgens, drive, flux, mc, right };
        drive = Math.max(0.2, Math.min(6, 1 / Math.pow(Math.max(cortisol + corticoAccum * 0.35, 0.03), 0.8)));
      }
      out.mcActivity = out.aldosterone + out.docAccum * 0.85 + out.corticoAccum * 0.25;
      return out;
    }

    function draw() {
      const m = model();
      const on = c => c ? "var(--ok)" : "var(--bad)";
      const C1 = 10, C2 = 180, C3 = 352, W = 124, H = 22;
      const Y = [6, 46, 86, 126, 166, 206];
      // where substrate piles up
      const acc = {};
      if (st.desm) {
        if (!st.hsd) { acc.preg = 1; acc.ohpreg = st.h17 ? 1 : 0; }
        else if (!st.h17) acc.preg = 1;
        if (st.h17 && st.hsd && !st.h21) acc.ohprog = 1;
        if (st.h17 && st.hsd && st.h21 && !st.h11) { acc.doc = 1; acc.deoxy = 1; }
        if (st.hsd && st.h21 && st.h11 && !st.aldo) acc.cortico = 1;
        if (!st.h17) acc.prog = 1;
      }
      const box = (x, y, t, key, tone) => {
        const hot = acc[key];
        return `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="6" style="fill:${tone || "var(--panel)"};stroke:${hot ? "var(--warn)" : "var(--line)"};stroke-width:${hot ? 2.4 : 1.1}"/><text x="${x + W / 2}" y="${y + 15}" text-anchor="middle" font-size="10" style="fill:var(--ink)">${t}</text>${hot ? `<text x="${x + W - 7}" y="${y + 16}" text-anchor="end" font-size="11" font-weight="900" style="fill:var(--warn)">▲</text>` : ""}`;
      };
      const vA = (x, y1, y2, ok, lab) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 5}" style="stroke:${on(ok)};stroke-width:${ok ? 2 : 2.6};${ok ? "" : "stroke-dasharray:3 3;"}" marker-end="url(#ada)"/>${ok ? "" : `<text x="${x}" y="${(y1 + y2) / 2 + 5}" text-anchor="middle" font-size="13" font-weight="900" style="fill:var(--bad)">✕</text>`}<text x="${x + 6}" y="${(y1 + y2) / 2 + 4}" font-size="8.5" style="fill:var(--muted)">${lab}</text>`;
      const hA = (x1, x2, y, ok, lab) => `<line x1="${x1}" y1="${y}" x2="${x2 - 5}" y2="${y}" style="stroke:${on(ok)};stroke-width:${ok ? 2 : 2.6};${ok ? "" : "stroke-dasharray:3 3;"}" marker-end="url(#ada)"/>${ok ? "" : `<text x="${(x1 + x2) / 2}" y="${y + 4}" text-anchor="middle" font-size="13" font-weight="900" style="fill:var(--bad)">✕</text>`}<text x="${(x1 + x2) / 2}" y="${y - 6}" text-anchor="middle" font-size="8.5" style="fill:var(--muted)">${lab}</text>`;
      $("paStage").innerHTML = `<svg viewBox="0 0 490 244" font-family="inherit">
        <defs><marker id="ada" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7z" style="fill:var(--muted)"/></marker></defs>
        ${box(C1, Y[0], "Cholesterol", "chol", "color-mix(in srgb,var(--n3) 16%,var(--panel))")}
        ${vA(C1 + 46, Y[0] + H, Y[1], st.desm, "desmolase")}
        ${box(C1, Y[1], "Pregnenolone", "preg")}${box(C2, Y[1], "17-OH-pregnenolone", "ohpreg")}${box(C3, Y[1], "DHEA", "dhea", "color-mix(in srgb,var(--r1) 14%,var(--panel))")}
        ${box(C1, Y[2], "Progesterone", "prog")}${box(C2, Y[2], "17-OH-progesterone", "ohprog")}${box(C3, Y[2], "Androstenedione", "andro", "color-mix(in srgb,var(--r1) 14%,var(--panel))")}
        ${box(C1, Y[3], "DOC", "doc")}${box(C2, Y[3], "11-deoxycortisol", "deoxy")}
        ${box(C1, Y[4], "Corticosterone", "cortico")}${box(C2, Y[4], "Cortisol", "cort", "color-mix(in srgb,var(--n2) 16%,var(--panel))")}
        ${box(C1, Y[5], "Aldosterone", "ald", "color-mix(in srgb,var(--n1) 16%,var(--panel))")}
        ${[C1, C2, C3].map(c => vA(c + 46, Y[1] + H, Y[2], st.hsd, "3β-HSD")).join("")}
        ${[C1, C2].map(c => vA(c + 46, Y[2] + H, Y[3], st.h21, "21-OH")).join("")}
        ${[C1, C2].map(c => vA(c + 46, Y[3] + H, Y[4], st.h11, "11β-OH")).join("")}
        ${vA(C1 + 46, Y[4] + H, Y[5], st.aldo, "aldo synthase")}
        ${hA(C1 + W, C2, Y[1] + 11, st.h17, "17α-OH")}${hA(C1 + W, C2, Y[2] + 11, st.h17, "17α-OH")}
        ${hA(C2 + W, C3, Y[1] + 11, st.lyase, "17,20-lyase")}${hA(C2 + W, C3, Y[2] + 11, st.lyase, "17,20-lyase")}
        <text x="486" y="240" text-anchor="end" font-size="9" style="fill:var(--warn)">▲ orange outline = substrate building up above a block</text>
      </svg>`;
      const sc = v => Math.min(100, v * 70);
      $("paBars").innerHTML = bars([
        ["Cortisol", sc(m.cortisol), m.cortisol < 0.25 ? "var(--accent)" : "var(--ok)", m.cortisol < 0.08 ? "absent" : m.cortisol < 0.25 ? "low" : "normal"],
        ["Mineralocorticoid activity", sc(m.mcActivity), m.mcActivity > 0.9 ? "var(--bad)" : m.mcActivity < 0.25 ? "var(--accent)" : "var(--ok)", m.mcActivity > 0.9 ? "high" : m.mcActivity < 0.08 ? "absent" : m.mcActivity < 0.25 ? "low" : "normal"],
        ["Adrenal androgens", sc(m.androgens), m.androgens > 0.5 ? "var(--bad)" : m.androgens < 0.12 ? "var(--accent)" : "var(--ok)", m.androgens > 0.5 ? "high" : m.androgens < 0.04 ? "absent" : m.androgens < 0.12 ? "low" : "normal"],
        ["ACTH", Math.min(100, m.drive / 6 * 100), m.drive > 1.8 ? "var(--bad)" : "var(--ok)", m.drive > 1.8 ? "high" : "normal"]
      ]);
      const hyper = m.drive > 1.8;
      const mcHigh = m.mcActivity > 0.9, mcLow = m.mcActivity < 0.25;
      const anHigh = m.androgens > 0.5, anLow = m.androgens < 0.12;
      const gen = anHigh ? (st.kar === "xx" ? "Virilized: penis-like clitoris, scrotum-like labia" : "Normal male; later, early virilization")
        : anLow ? (st.kar === "xy" ? "Undervirilized: female-like or ambiguous" : "Normal at birth; delayed puberty, primary amenorrhea")
          : "Normal";
      $("paFacts").innerHTML = fact("Blood pressure", mcHigh ? "High" : mcLow ? "Low (salt wasting)" : "Normal", mcHigh || mcLow ? "no" : "yes")
        + fact("Serum K⁺", mcHigh ? "Low" : mcLow ? "High" : "Normal", mcHigh || mcLow ? "no" : "yes")
        + fact("Acid–base", mcHigh ? "Metabolic alkalosis" : mcLow ? "Metabolic acidosis" : "Normal", mcHigh || mcLow ? "no" : "yes")
        + fact("External genitalia", gen, gen === "Normal" ? "yes" : "no")
        + fact("Adrenal glands", hyper ? "Bilateral hyperplasia" : "Normal size", hyper ? "mid" : "yes");
      let v, note;
      const allOn = st.desm && st.hsd && st.h21 && st.h11 && st.h17 && st.lyase && st.aldo;
      if (allOn) { v = ["yes", "Intact pathway"]; note = "Cholesterol enters through desmolase, the step ACTH stimulates. The vertical enzymes — 3β-HSD, 21-hydroxylase and 11β-hydroxylase — carry the mineralocorticoid and glucocorticoid limbs down, while the horizontal enzymes, 17α-hydroxylase and 17,20-lyase, move flux rightward toward cortisol and then the androgens. Aldosterone synthase finishes the job in the glomerulosa alone. Switch off one enzyme and watch three things: which products disappear, which precursor builds up, and what the ACTH feedback does to the size of the gland."; }
      else if (!st.desm) { v = ["no", "No steroid synthesis at all"]; note = "Cholesterol desmolase (CYP11A1, a mitochondrial enzyme) catalyzes the first step of steroidogenesis, so blocking it empties every limb at once — no cortisol, no aldosterone, no androgens. ACTH rises as high as feedback allows, because there is no cortisol anywhere to restrain it."; }
      else if (!st.h21 && st.h11 && st.h17) { v = ["no", "21-hydroxylase deficiency — classic congenital adrenal hyperplasia"]; note = "The most common CAH. Progesterone cannot become DOC and 17α-hydroxyprogesterone cannot become 11-deoxycortisol, so both cortisol and aldosterone fall and 17α-hydroxyprogesterone — the diagnostic marker — builds up. Low cortisol lifts feedback, ACTH climbs, and that raised ACTH both stimulates desmolase and acts as a trophic signal, giving bilateral adrenal cortical hyperplasia. The backed-up precursors are shunted sideways into DHEA and androstenedione, so androgens rise: a 46,XX fetus is virilized, and untreated children show accelerated linear growth, early pubic and axillary hair and raised urinary 17-ketosteroids. Aldosterone loss means salt wasting with hyperkalemia and acidosis."; }
      else if (!st.h11 && st.h21 && st.h17) { v = ["no", "11β-hydroxylase deficiency"]; note = "Cortisol and corticosterone cannot be made, so ACTH rises, but the block sits below 21-hydroxylase: DOC accumulates, and DOC has mineralocorticoid activity. The result is the opposite electrolyte picture from 21-hydroxylase deficiency — hypertension, hypokalemia and metabolic alkalosis rather than salt wasting — while the precursor backlog still raises androgens and virilizes."; }
      else if (!st.h17 && st.h21 && st.h11) { v = ["no", "17α-hydroxylase deficiency"]; note = "A horizontal block removes everything to the right in one stroke: no cortisol and no sex steroids. ACTH rises and drives the only limb still open, so DOC and corticosterone accumulate and act as mineralocorticoids — hypertension, hypokalemia and metabolic alkalosis. The sex-steroid arm is what makes this one distinctive: a 46,XY patient is undervirilized with female-like or ambiguous genitalia, and a 46,XX patient has normal genitalia at birth but then delayed secondary sexual development and primary amenorrhea."; }
      else if (!st.aldo && st.h21 && st.h11 && st.h17) { v = ["mid", "Aldosterone synthase blocked"]; note = "Aldosterone synthase (CYP11B2) catalyzes the terminal steps and is expressed only in the zona glomerulosa, so blocking it removes aldosterone while leaving cortisol and the androgens untouched. Corticosterone accumulates just above the block. Because cortisol is normal, ACTH stays normal and the gland does not enlarge — the mineralocorticoid loss here is isolated."; }
      else if (!st.lyase && st.h17) { v = ["no", "17,20-lyase blocked"]; note = "The second horizontal step is what turns 17α-hydroxylated precursors into DHEA and androstenedione, so blocking it alone removes the adrenal androgens while leaving the cortisol limb open. Sexual development depends on the karyotype: a 46,XY patient is undervirilized, a 46,XX patient has normal genitalia and later presents with delayed puberty."; }
      else if (!st.hsd) { v = ["no", "3β-HSD blocked"]; note = "3β-HSD acts on all three columns, so blocking it stops progesterone, 17α-hydroxyprogesterone and androstenedione from being formed at once: cortisol and aldosterone collapse and ACTH rises. Pregnenolone and its 17α-hydroxylated product pile up above the block — and because DHEA is made from 17α-hydroxypregnenolone without needing 3β-HSD, that is the one androgen route that stays open."; }
      else { v = ["no", "Combined block"]; note = "More than one enzyme is off, so read the bars one at a time: which limb has lost its product, which precursor is marked as building up, and whether ACTH has risen enough to enlarge the gland. For the named congenital defects, switch off 21-hydroxylase, 11β-hydroxylase or 17α-hydroxylase by itself."; }
      $("paOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    draw();
  }

  /* ================= PATIENTS (used by the test simulator) ================= */
  const PATIENTS = {
    normal: { l: "No disease", crh: "n", acth: "n", cort: "n", aldo: "n", andro: "n", renin: "n",
      k: "Normal", hco3: "Normal", bp: "Normal", glu: "Normal", pig: "Normal", gland: "Normal",
      level: "—", tx: "—", state: 0,
      note: "CRH drives ACTH, ACTH drives the cortex, and cortisol feeds back on both. Pick a disorder and read the three levels: the one that is inappropriate for the others locates the lesion." },
    addison: { l: "Addison disease", crh: "u", acth: "uu", cort: "d", aldo: "d", andro: "d", renin: "u",
      k: "High", hco3: "Low (metabolic acidosis)", bp: "Low", glu: "Low", pig: "Hyperpigmented", gland: "Destroyed (≥90%)",
      level: "Adrenal cortex (primary)", tx: "Glucocorticoid and mineralocorticoid replacement", state: -1,
      note: "Autoimmune destruction of all zones of the cortex in 80% of cases, the rest from infection such as TB or HIV, fungal infection, tumors or blood-thinning drugs; it only becomes apparent once about 90% of the gland is gone. Losing the glomerulosa costs aldosterone, giving hyperkalemia, metabolic acidosis and volume contraction with hypotension. Losing cortisol lifts the feedback brake, so ACTH and lipotropin rise — and their α- and β-MSH activity darkens the skin at the elbows, knees, nail beds, nipples, areolae and recent scars." },
    secondary: { l: "Secondary (pituitary)", crh: "u", acth: "d", cort: "d", aldo: "n", andro: "d", renin: "n",
      k: "Normal", hco3: "Normal", bp: "Low", glu: "Low", pig: "Normal", gland: "Atrophic but responsive",
      level: "Anterior pituitary", tx: "Glucocorticoid replacement", state: -1,
      note: "The anterior pituitary fails to produce ACTH, so cortisol falls and the glucocorticoid symptoms match Addison disease. Two things differ, and both are exam points. There is no hyperpigmentation, because ACTH is low. And aldosterone is normal — with no hyperkalemia, no metabolic acidosis and no volume contraction — because the zona glomerulosa is driven mainly by angiotensin II and potassium and needs only a tonic, low level of ACTH." },
    tertiary: { l: "Tertiary (hypothalamic)", crh: "d", acth: "d", cort: "d", aldo: "n", andro: "d", renin: "n",
      k: "Normal", hco3: "Normal", bp: "Low", glu: "Low", pig: "Normal", gland: "Atrophic but responsive",
      level: "Hypothalamus", tx: "Glucocorticoid replacement", state: -1,
      note: "Rare. The hypothalamus does not make enough CRH, so the pituitary does not make enough ACTH and the cortex does not make enough cortisol: all three levels are low. Aldosterone is again preserved, and the ACTH stimulation test is how it is diagnosed." },
    cushDis: { l: "Cushing disease", crh: "d", acth: "u", cort: "u", aldo: "n", andro: "u", renin: "n",
      k: "Low", hco3: "High", bp: "High", glu: "High", pig: "May darken", gland: "Bilateral hyperplasia",
      level: "Anterior pituitary adenoma", tx: "Treat the pituitary tumor", state: 1,
      note: "An anterior pituitary tumor releasing excess ACTH, which drives excess cortisol — a type of Cushing syndrome, and the one the name 'disease' is reserved for. The tumor retains some feedback sensitivity, which is exactly what the high-dose dexamethasone test exploits. CRH is suppressed by the high cortisol." },
    cushAdr: { l: "Adrenal adenoma", crh: "d", acth: "d", cort: "u", aldo: "n", andro: "u", renin: "n",
      k: "Low", hco3: "High", bp: "High", glu: "High", pig: "Normal", gland: "Adenoma; other side atrophic",
      level: "Adrenal cortex (autonomous)", tx: "Remove the tumor", state: 1,
      note: "A cortisol-secreting adrenal adenoma makes cortisol without ACTH. The high cortisol feeds back on a perfectly normal pituitary, so ACTH is suppressed — which is why there is no hyperpigmentation here, and why the opposite adrenal gland atrophies from lack of trophic support." },
    cushEct: { l: "Ectopic ACTH", crh: "d", acth: "uu", cort: "u", aldo: "n", andro: "u", renin: "n",
      k: "Low", hco3: "High", bp: "High", glu: "High", pig: "Hyperpigmented", gland: "Bilateral hyperplasia",
      level: "Non-pituitary tumor", tx: "Treat the underlying tumor", state: 1,
      note: "ACTH made outside the pituitary, classically by a small-cell lung carcinoma. Being outside the axis, it answers to no feedback at all — which is why even a high dose of dexamethasone suppresses neither the ACTH nor the cortisol. ACTH levels are often the highest of any cause, so pigmentation can be marked." },
    cushExo: { l: "Glucocorticoid therapy", crh: "d", acth: "d", cort: "d", aldo: "n", andro: "d", renin: "n",
      k: "Low", hco3: "High", bp: "High", glu: "High", pig: "Normal", gland: "Atrophic",
      level: "Exogenous (no adrenal or pituitary disease)", tx: "Taper, never stop abruptly", state: 1,
      note: "Cushing syndrome is hypercortisolism of any origin, and therapy is the commonest one. The patient looks hypercortisolemic while the measured endogenous cortisol is low: the drug is doing the work, and it suppresses CRH and ACTH, so the cortex loses trophic support and atrophies. That is why stopping abruptly is dangerous — the atrophic gland cannot respond for weeks." },
    conn: { l: "Conn syndrome", crh: "n", acth: "n", cort: "n", aldo: "uu", andro: "n", renin: "d",
      k: "Low", hco3: "High (metabolic alkalosis)", bp: "High", glu: "Normal", pig: "Normal", gland: "Solitary adenoma",
      level: "Adrenal cortex (glomerulosa, autonomous)", tx: "Spironolactone, then surgical removal", state: 2,
      note: "An aldosterone-producing adenoma secreting independently of the renin–angiotensin–aldosterone system. In the principal cells, ENaC stimulation retains sodium and water — hypernatremia, volume expansion, hypertension — and wastes potassium. In the α-intercalated cells, H⁺ excretion and bicarbonate reabsorption give the metabolic alkalosis. Renin is suppressed because the volume expansion raises renal perfusion pressure. Cortisol is untouched, so the dexamethasone tests have nothing to say here." }
  };
  const SX = {
    1: [["Hyperglycemia", "Cortisol is catabolic and diabetogenic: ↑ gluconeogenesis, ↓ glucose utilization, ↓ insulin sensitivity"],
      ["Hypertension", "Mineralocorticoid activity of cortisol plus up-regulated α₁ receptors on arterioles"],
      ["Muscle wasting, thin extremities", "↑ proteolysis and ↓ new protein synthesis"],
      ["Central obesity, moon face, buffalo hump", "↑ lipolysis with redistribution of fat"],
      ["Osteoporosis", "↓ type I collagen, ↓ osteoblasts, ↑ osteoclasts, ↓ intestinal Ca²⁺ absorption"],
      ["Poor wound healing, striae, infections", "Anti-inflammatory and immunosuppressive effects; ↓ protein synthesis"],
      ["Virilization, menstrual disorders in women", "Excess adrenal androgens"]],
    "-1": [["Hypoglycemia, anorexia, weight loss, vomiting, weakness", "Loss of the gluconeogenic actions of cortisol"],
      ["Hypotension", "Loss of cortisol's maintenance of the vascular response to catecholamines"],
      ["↓ pubic and axillary hair, ↓ libido in women", "Loss of adrenal androgens"]],
    2: [["Hypertension", "ENaC-driven Na⁺ and water retention expands the extracellular fluid"],
      ["Muscle cramps, weakness, polyuria", "Hypokalemia from increased K⁺ excretion"],
      ["Metabolic alkalosis", "H⁺ excretion and HCO₃⁻ reabsorption in the α-intercalated cells"]]
  };
  const shared = { patient: "addison" };

  /* ================= ② ADRENAL CLINIC ================= */
  /* ================= ② TEST SIMULATOR ================= */
  // base cortisol (µg/dL) and ACTH (pg/mL) per patient, then the response to each test
  const TESTS = {
    low: { l: "Low-dose DXM (1 mg)", purpose: "Separates a normal axis from hypercortisolism" },
    high: { l: "High-dose DXM (8 mg)", purpose: "Locates the source of a confirmed hypercortisolism" },
    acth: { l: "ACTH stimulation", purpose: "Separates adrenal from pituitary or hypothalamic hypocortisolism" }
  };
  const RESULT = {
    normal: { cort: 14, acth: 30, low: [1.2, 5, "Suppressed — a normal axis", "yes"], high: [1.0, 4, "Suppressed", "yes"], acthT: [26, 30, "Large rise", "yes"] },
    addison: { cort: 2.5, acth: 210, low: [1.8, 190, "Little to interpret", "mid"], high: [1.5, 180, "Little to interpret", "mid"], acthT: [3, 210, "No rise at all", "no"] },
    secondary: { cort: 3, acth: 6, low: [2.2, 5, "Little to interpret", "mid"], high: [2.0, 5, "Little to interpret", "mid"], acthT: [12, 6, "Rises, but below normal", "mid"] },
    tertiary: { cort: 3, acth: 7, low: [2.3, 6, "Little to interpret", "mid"], high: [2.1, 6, "Little to interpret", "mid"], acthT: [13, 7, "Rises, but below normal", "mid"] },
    cushDis: { cort: 24, acth: 85, low: [22, 80, "NOT suppressed — hypercortisolism confirmed", "no"], high: [6, 20, "Suppressed — both fall", "yes"], acthT: [30, 85, "Not the right test here", "mid"] },
    cushAdr: { cort: 26, acth: 4, low: [25, 4, "NOT suppressed — hypercortisolism confirmed", "no"], high: [25, 3, "Cortisol NOT suppressed; ACTH already suppressed", "no"], acthT: [27, 4, "Not the right test here", "mid"] },
    cushEct: { cort: 32, acth: 180, low: [31, 175, "NOT suppressed — hypercortisolism confirmed", "no"], high: [30, 170, "Neither suppressed", "no"], acthT: [34, 180, "Not the right test here", "mid"] },
    cushExo: { cort: 2, acth: 5, low: [1.8, 5, "Endogenous cortisol already low", "mid"], high: [1.7, 4, "Endogenous cortisol already low", "mid"], acthT: [5, 5, "Blunted — the cortex has atrophied", "mid"] },
    conn: { cort: 13, acth: 28, low: [1.3, 5, "Suppressed — cortisol axis is normal", "yes"], high: [1.1, 4, "Suppressed", "yes"], acthT: [25, 28, "Normal rise", "yes"] }
  };
  const INTERP = {
    low: {
      normal: "A low dose of dexamethasone, acting like cortisol, suppresses CRH and ACTH through negative feedback, so cortisol falls. That is the normal result, and it is what the low-dose test is for: separating a normal axis from hypercortisolism.",
      cushDis: "No suppression on the low-dose test confirms hypercortisolism but says nothing yet about where it comes from. Move to the high-dose test to locate the source.",
      cushAdr: "No suppression on the low-dose test confirms hypercortisolism. The source is still unknown at this stage — the high-dose test is what separates the three causes.",
      cushEct: "No suppression confirms hypercortisolism. All three causes of Cushing syndrome behave the same way at this dose, which is why the high-dose test exists.",
      cushExo: "The picture is hypercortisolism clinically, but the measured endogenous cortisol is already low because the exogenous drug has suppressed the axis. This diagnosis is made from the history, not from a suppression test.",
      conn: "Conn syndrome is a mineralocorticoid disorder, not a cortisol one. The cortisol axis is intact, so dexamethasone suppresses normally — look at aldosterone and renin instead.",
      _low: "This patient's problem is too little cortisol, not too much. A suppression test is designed for hypercortisolism; the ACTH stimulation test is the one to run here."
    },
    high: {
      normal: "A normal axis suppresses at either dose.",
      cushDis: "Both cortisol and ACTH fall. A pituitary adenoma retains some sensitivity to feedback, so a high enough dose still shuts it down — this is Cushing disease.",
      cushAdr: "Cortisol does not suppress, because the adrenal source is autonomous and does not answer to ACTH. ACTH is already suppressed, because the high cortisol is feeding back on a perfectly normal pituitary. Cortisol unsuppressed with ACTH suppressed is the signature of an adrenal adenoma.",
      cushEct: "Neither value suppresses. An ACTH source outside the pituitary sits outside the feedback loop entirely, so the ACTH stays high and the cortisol it drives stays high — classically a small-cell lung carcinoma.",
      cushExo: "The axis is already suppressed by the drug the patient is taking, so this test adds nothing.",
      conn: "Cortisol is normal and suppresses normally; this test cannot address a mineralocorticoid problem.",
      _low: "A suppression test answers the question 'where is this excess cortisol coming from'. This patient has too little cortisol, so run the ACTH stimulation test instead."
    },
    acth: {
      normal: "Giving ACTH to a normal person produces a large rise in serum cortisol — the comparison the other two results are read against.",
      addison: "No rise at all. The cortex itself has been destroyed, so there is nothing left to respond to ACTH: this is a primary adrenal defect.",
      secondary: "Cortisol rises, but to a lower peak than a normal gland reaches. The cortex is intact and can respond — it has simply been chronically understimulated by a pituitary that cannot make ACTH. That partial response is the signature of secondary insufficiency.",
      tertiary: "A partial rise, as in secondary insufficiency: the cortex is intact but chronically understimulated, here because the hypothalamus makes too little CRH. This test is how tertiary insufficiency is diagnosed.",
      cushExo: "The response is blunted because months of exogenous glucocorticoid have suppressed ACTH and left the cortex atrophic — the reason therapy is tapered rather than stopped.",
      _high: "This patient already makes too much cortisol. The ACTH stimulation test is designed for hypocortisolism; use a dexamethasone suppression test to locate a cortisol excess."
    }
  };

  function tests() {
    const root = $("m-a-test");
    const st = { test: "acth" };
    const render = () => {
      const P = PATIENTS[shared.patient];
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(280px,1fr) 1.7fr">
        <div class="card"><h3>Patient</h3>
          ${seg("atPat", Object.entries(PATIENTS).map(([k, p]) => [k, p.l]), shared.patient)}
          <div class="note" style="margin:12px 0 4px">Test to run</div>${seg("atSeg", Object.entries(TESTS).map(([k, t]) => [k, t.l]), st.test)}
          <div class="facts" style="margin-top:14px">${fact("What this test is for", TESTS[st.test].purpose)}${fact("Baseline cortisol", RESULT[shared.patient].cort + " µg/dL")}${fact("Baseline ACTH", RESULT[shared.patient].acth + " pg/mL")}</div>
        </div>
        <div class="card"><h3>${TESTS[st.test].l} · ${P.l}</h3><div id="atBars"></div><div class="outcome" id="atOut"></div></div></div>`;
      root.querySelectorAll("#atPat button").forEach(b => b.addEventListener("click", () => { shared.patient = b.dataset.v; render(); }));
      wireSeg(root, "atSeg", st, "test", render);
      draw();
    };
    const draw = () => {
      const P = PATIENTS[shared.patient], R = RESULT[shared.patient];
      const r = st.test === "acth" ? R.acthT : R[st.test];
      const [c2, a2, label, tone] = r;
      $("atBars").innerHTML = bars([
        ["Cortisol before", R.cort / 34 * 100, "color-mix(in srgb,var(--muted) 70%,transparent)", R.cort + " µg/dL"],
        ["Cortisol after", c2 / 34 * 100, tone === "yes" ? "var(--ok)" : tone === "no" ? "var(--bad)" : "var(--warn)", c2 + " µg/dL"],
        ["ACTH before", Math.min(100, R.acth / 220 * 100), "color-mix(in srgb,var(--muted) 70%,transparent)", R.acth + " pg/mL"],
        ["ACTH after", Math.min(100, a2 / 220 * 100), tone === "yes" ? "var(--ok)" : tone === "no" ? "var(--bad)" : "var(--warn)", a2 + " pg/mL"]
      ]);
      const key = shared.patient;
      let note = (INTERP[st.test] || {})[key];
      if (!note) note = st.test === "acth" ? INTERP.acth._high : INTERP[st.test]._low;
      const wrong = (st.test === "acth" && P.state > 0) || (st.test !== "acth" && P.state < 0);
      $("atOut").innerHTML = verdict(tone, label) + (wrong ? `<div class="callout warn" style="margin-top:8px"><b>Wrong test for this patient.</b> ${note}</div>` : `<div class="callout" style="margin-top:8px">${note}</div>`);
    };
    render();
  }

  /* ================= ④ MEDULLA LAB ================= */
  function medulla() {
    const root = $("m-a-med");
    const st = { stim: "rest", medulla: true, cortex: true, pnmt: true, pheo: false };
    root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(280px,1fr) 1.6fr">
      <div class="card"><h3>The medulla</h3>
        <div class="note" style="margin-bottom:4px">Situation</div>${seg("meSeg", [["rest", "Rest"], ["stress", "Exercise or cold"], ["hypo", "Hypoglycemia"]], st.stim)}
        <div class="toggles" style="margin-top:12px">
          ${toggle("medulla", "Adrenal medulla present", "Turn off to model bilateral medullectomy", st.medulla)}
          ${toggle("cortex", "Adrenal cortex intact", "Cortisol diffuses into the medulla and induces PNMT", st.cortex)}
          ${toggle("pnmt", "PNMT functional", "Methylates norepinephrine to epinephrine", st.pnmt)}
          ${toggle("pheo", "Pheochromocytoma", "Catecholamine-producing adrenal tumor", st.pheo)}
        </div>
      </div>
      <div class="card"><h3>Catecholamines</h3><div class="stage" id="meStage"></div><div id="meBars" style="margin-top:12px"></div><div class="facts" id="meFacts"></div><div class="outcome" id="meOut"></div></div></div>`;
    wireSeg(root, "meSeg", st, "stim", draw);
    wireToggles(root, st, draw);
    function draw() {
      const drive = { rest: 1, stress: 2.6, hypo: 2.4 }[st.stim];
      const pnmtActive = st.medulla && st.pnmt && st.cortex;
      // epinephrine is medullary only; norepinephrine is mostly neuronal
      let ep = st.medulla ? (pnmtActive ? 1 : 0.12) * drive : 0.04;
      let ne = 1 * drive + (st.medulla ? 0.15 * drive : 0);
      if (st.pheo) { ep += pnmtActive ? 5 : 0.6; ne += 3.2; }
      const vma = (ep + ne) * 0.9;
      const hr = Math.min(165, 68 + ep * 7 + ne * 5);
      const sbp = Math.min(225, 112 + ep * 5.5 + ne * 7);
      const ok = c => c ? "var(--ok)" : "var(--bad)";
      $("meStage").innerHTML = `<svg viewBox="0 0 560 170" font-family="inherit">
        <defs><marker id="mea" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" style="fill:var(--muted)"/></marker></defs>
        <path d="M30 26 q90 -16 180 0 l0 34 q-90 16 -180 0z" style="fill:${st.cortex ? "color-mix(in srgb,var(--n3) 22%,var(--panel))" : "color-mix(in srgb,var(--bad) 12%,var(--panel))"};stroke:${ok(st.cortex)};stroke-width:2"/>
        <text x="120" y="48" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ink)">Adrenal cortex ${st.cortex ? "" : "(destroyed)"}</text>
        <path d="M60 86 q60 -12 120 0 l0 40 q-60 12 -120 0z" style="fill:${st.medulla ? "color-mix(in srgb,var(--r2) 20%,var(--panel))" : "color-mix(in srgb,var(--bad) 10%,var(--panel))"};stroke:${ok(st.medulla)};stroke-width:2;${st.medulla ? "" : "stroke-dasharray:5 4"}"/>
        <text x="120" y="104" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ink)">Medulla ${st.medulla ? "" : "(removed)"}</text>
        <text x="120" y="120" text-anchor="middle" font-size="9.5" style="fill:var(--muted)">chromaffin cells</text>
        ${st.cortex && st.medulla ? `<line x1="120" y1="62" x2="120" y2="80" style="stroke:var(--n3);stroke-width:2.5" marker-end="url(#mea)"/><text x="128" y="76" font-size="9" style="fill:var(--n3)">cortisol diffuses in</text>` : ""}
        <rect x="240" y="92" width="96" height="30" rx="8" style="fill:var(--panel2);stroke:${ok(pnmtActive)};stroke-width:2"/>
        <text x="288" y="105" text-anchor="middle" font-size="10" font-weight="800" style="fill:${ok(pnmtActive)}">PNMT</text>
        <text x="288" y="116" text-anchor="middle" font-size="8.5" style="fill:var(--muted)">NE → EP</text>
        ${pnmtActive ? "" : `<text x="288" y="84" text-anchor="middle" font-size="15" font-weight="900" style="fill:var(--bad)">✕</text>`}
        <line x1="182" y1="107" x2="236" y2="107" style="stroke:var(--muted);stroke-width:2" marker-end="url(#mea)"/>
        <line x1="340" y1="107" x2="436" y2="107" style="stroke:var(--muted);stroke-width:2" marker-end="url(#mea)"/>
        <rect x="440" y="88" width="104" height="38" rx="10" style="fill:color-mix(in srgb,var(--bad) ${Math.min(40, ep * 7)}%,var(--panel));stroke:var(--line)"/>
        <text x="492" y="104" text-anchor="middle" font-size="10" style="fill:var(--ink)">plasma EP</text><text x="492" y="118" text-anchor="middle" font-size="10" font-weight="800" style="fill:var(--ink)">${ep > 3 ? "very high" : ep > 1.6 ? "high" : ep > 0.6 ? "normal" : "low"}</text>
        <rect x="440" y="16" width="104" height="38" rx="10" style="fill:color-mix(in srgb,var(--n1) ${Math.min(40, ne * 7)}%,var(--panel));stroke:var(--line)"/>
        <text x="492" y="32" text-anchor="middle" font-size="10" style="fill:var(--ink)">plasma NE</text><text x="492" y="46" text-anchor="middle" font-size="10" font-weight="800" style="fill:var(--ink)">${ne > 3.5 ? "very high" : ne > 2 ? "high" : "normal"}</text>
        <path d="M300 42 q60 -8 134 -6" style="fill:none;stroke:var(--n1);stroke-width:2" marker-end="url(#mea)"/>
        <text x="318" y="28" text-anchor="middle" font-size="9" style="fill:var(--n1)">postganglionic sympathetic neurons</text>
        ${st.pheo ? `<circle cx="120" cy="140" r="14" style="fill:color-mix(in srgb,var(--bad) 35%,var(--panel));stroke:var(--bad);stroke-width:2"/><text x="142" y="144" font-size="10" font-weight="800" style="fill:var(--bad)">pheochromocytoma</text>` : ""}
      </svg>`;
      $("meBars").innerHTML = bars([
        ["Plasma epinephrine", ep / 7 * 100, ep > 3 ? "var(--bad)" : ep < 0.6 ? "var(--accent)" : "var(--ok)", ep > 3 ? "very high" : ep > 1.6 ? "high" : ep > 0.6 ? "normal" : "low"],
        ["Plasma norepinephrine", ne / 7 * 100, ne > 3.5 ? "var(--bad)" : "var(--ok)", ne > 3.5 ? "very high" : ne > 2 ? "high" : "normal"],
        ["Urinary VMA", vma / 9 * 100, vma > 4.5 ? "var(--bad)" : "var(--ok)", vma > 4.5 ? "high" : "normal"]
      ]);
      $("meFacts").innerHTML = fact("Heart rate", Math.round(hr) + " /min", hr > 100 ? "no" : "yes")
        + fact("Systolic BP", Math.round(sbp) + " mm Hg", sbp > 150 ? "no" : "yes")
        + fact("Urinary VMA", vma > 4.5 ? "Elevated — the diagnostic marker" : "Normal", vma > 4.5 ? "no" : "yes")
        + fact(st.medulla ? "Epinephrine's main targets" : "Without the medulla", st.medulla ? (st.pheo ? "Episodic release → paroxysms" : "Cardiac and skeletal muscle") : "Not essential for life — neuronal NE continues", "yes");
      let v, note;
      if (st.pheo) { v = ["no", "Pheochromocytoma"]; note = "A rare catecholamine-producing adrenal tumor, usually a unilateral benign one. The classical triad is headache (80%), hypertension (90%) and palpitations (64%), with episodic sweating in about 71% — episodic because the tumor releases in bursts. Vanillylmandelic acid is the metabolic end product of the catecholamines, and an increased urinary VMA is the diagnostic marker." + (pnmtActive ? "" : " Note what happens with PNMT inactive here: the tumor's output is norepinephrine-predominant, since epinephrine can only be made by methylating norepinephrine."); }
      else if (!st.medulla) { v = ["mid", "After bilateral medullectomy: epinephrine lost, norepinephrine kept"]; note = "The medulla is the main source of circulating epinephrine, so removing it drops plasma EP sharply. Plasma norepinephrine barely changes, because most of the circulating hormone comes from postganglionic sympathetic neurons throughout the body rather than from the gland. Since norepinephrine is the major stress hormone and rises rapidly with exercise, cold exposure, emergencies and hypoglycemia, those responses survive — which is why the adrenal medulla, unlike the cortex, is not essential for life."; }
      else if (!st.cortex) { v = ["mid", "Cortex gone: the medulla cannot make epinephrine normally"]; note = "Cortisol made in the surrounding cortex diffuses into the medulla and stimulates expression of phenylethanolamine N-methyltransferase, so chromaffin cells normally sit in a far higher cortisol concentration than the systemic circulation ever delivers. Destroy the cortex and that local signal is lost: PNMT falls, less norepinephrine is methylated, and plasma epinephrine drops even though the chromaffin cells themselves are intact. Norepinephrine is unaffected, since it is mostly neuronal."; }
      else if (!st.pnmt) { v = ["mid", "PNMT inactive: norepinephrine is released instead"]; note = "About 80% of chromaffin cells express PNMT, which adds a methyl group to norepinephrine to make epinephrine; the other 20% release norepinephrine. Without the enzyme, the medulla still secretes, but what it secretes is norepinephrine."; }
      else { v = ["yes", { rest: "Resting medulla", stress: "Exercise or cold exposure", hypo: "Hypoglycemia" }[st.stim]]; note = { rest: "At rest, the chromaffin cells — modified postganglionic sympathetic neurons with no axons or dendrites — release a low baseline of epinephrine, with cortisol from the cortex keeping PNMT expressed.", stress: "Norepinephrine is the major stress hormone and rises rapidly with exercise and cold exposure. Epinephrine rises alongside it, raising heart rate and blood pressure and delivering more oxygen and blood sugar to its main targets, cardiac and skeletal muscle.", hypo: "Hypoglycemia is one of the stimuli that raises norepinephrine rapidly, alongside exercise, cold and emergencies. The catecholamine response raises blood sugar to supply cardiac and skeletal muscle." }[st.stim]; }
      $("meOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    draw();
  }

  return { init() { if (!$("m-a-path")) return; pathway(); tests(); medulla(); } };
})();
