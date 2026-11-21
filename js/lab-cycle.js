/* =====================================================================
   Cycles & Gametes Lab (Repro 2): ① Menstrual cycle time-lapse
   ② Spermatogenesis animation ③ Oocyte attrition across a lifetime
   Animated models — every one runs on the shared Timeline control.
   ===================================================================== */
const CycleLab = (() => {
  const $ = id => document.getElementById(id);
  const seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${v === cur ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const fact = (k, v, c) => `<div class="fact"><span class="note">${k}</span><b class="${c || ""}">${v}</b></div>`;
  const verdict = (cls, txt) => `<div class="verdict ${cls === "mid" ? "" : cls}" style="${cls === "mid" ? "color:var(--warn)" : ""}">${txt}</div>`;
  let tlCycle = null, tlSperm = null, tlLife = null;

  /* ================= ① MENSTRUAL CYCLE TIME-LAPSE ================= */
  // hormone levels as % of own peak, by cycle day
  const curve = knots => d => {
    let i = 0; while (i < knots.length - 2 && d > knots[i + 1][0]) i++;
    const [x0, y0] = knots[i], [x1, y1] = knots[i + 1];
    const u = Math.max(0, Math.min(1, (d - x0) / (x1 - x0)));
    return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * u)) / 2;
  };
  const H = {
    fsh: curve([[1, 55], [4, 62], [9, 42], [12, 48], [13.5, 88], [15, 40], [22, 26], [26, 32], [28, 52]]),
    lh: curve([[1, 20], [9, 24], [12, 42], [13.6, 100], [15, 30], [22, 16], [28, 20]]),
    e2: curve([[1, 14], [6, 22], [10, 58], [12.8, 100], [15, 40], [21, 62], [25, 40], [28, 15]]),
    p4: curve([[1, 6], [13, 6], [16, 26], [21, 92], [25, 62], [28, 8]])
  };
  const phaseOf = d => d <= 5 ? "menses" : d < 13 ? "follicular" : d <= 15 ? "ovulation" : "luteal";
  const PHASE = {
    menses: ["Menstruation (days 1–5)", "The corpus luteum of the previous cycle has become the corpus albicans, so progesterone and estrogen have collapsed and the endometrium is shed. FSH is rising again, recruiting a new cohort of about 10–20 antral follicles."],
    follicular: ["Follicular phase", "FSH drives follicular growth and raises granulosa aromatase; the theca supplies androgens under LH and the granulosa aromatizes them to estradiol, so estrogen climbs. The dominant follicle is selected around days 5–7 and the rest undergo atresia. Estrogen is driving endometrial proliferation."],
    ovulation: ["Ovulation (~day 14)", "Sustained high estrogen flips feedback from negative to positive and triggers the LH surge — the one example of positive feedback in the lecture. The surge makes the primary oocyte complete meiosis I, giving a secondary oocyte and the first polar body, and the Graafian follicle ruptures. The secondary oocyte is released arrested in metaphase II and is captured by the fallopian tube."],
    luteal: ["Luteal phase (~14 days)", "LH forms and maintains the corpus luteum from the ruptured follicle, and it secretes mainly progesterone with some estrogen. Progesterone converts the proliferated endometrium into a secretory lining, firms the cervix, inhibits uterine contraction and inhibits further ovulation. Without fertilization the corpus luteum regresses into the corpus albicans and the hormones fall."]
  };
  function cycle() {
    const root = $("m-y-cyc");
    const st = { preg: false };
    const render = () => {
      if (tlCycle) tlCycle.stop();
      tlCycle = Timeline({
        id: "cy", min: 1, max: 28, step: 0.25, value: 1, fps: 16, loop: !st.preg,
        label: v => `Day <b style="color:var(--n4)">${Math.round(v)}</b> of 28`,
        marks: [[5, "menses"], [13.8, "ovulation"], [22, "luteal peak"]],
        onFrame: draw
      });
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(260px,1fr) 2fr">
        <div class="card"><h3>Cycle</h3>
          <div class="note" style="margin-bottom:4px">If fertilization occurs on day 14</div>
          ${seg("cyPreg", [["no", "No fertilization"], ["yes", "Fertilization"]], st.preg ? "yes" : "no")}
          <div class="facts" id="cyFacts" style="margin-top:14px"></div>
        </div>
        <div class="card"><h3>28 days</h3>
          ${tlCycle.html()}
          <div class="stage" id="cyChart"></div>
          <div class="stage" id="cyOvary" style="margin-top:6px"></div>
          <div class="outcome" id="cyOut"></div></div></div>`;
      root.querySelectorAll("#cyPreg button").forEach(b => b.addEventListener("click", () => {
        st.preg = b.dataset.v === "yes";
        root.querySelectorAll("#cyPreg button").forEach(x => x.classList.toggle("on", x === b));
        render();
      }));
      tlCycle.wire(root);
    };
    const draw = d => {
      const preg = st.preg && d > 14;
      const fsh = H.fsh(d), lh = H.lh(d);
      let e2 = H.e2(d), p4 = H.p4(d);
      if (preg) { const k = Math.min(1, (d - 16) / 8); p4 = Math.max(p4, 92 - 10 * (1 - k) + 8 * k); e2 = Math.max(e2, 62 + 20 * k); }
      // ---- hormone chart drawn up to the current day ----
      const W = 620, Hh = 210, L = 44, R = 12, T = 12, B = 30;
      const sx = x => L + (x - 1) / 27 * (W - L - R), sy = y => Hh - B - y / 105 * (Hh - T - B);
      const path = f => { let s = ""; for (let x = 1; x <= d + 1e-9; x += 0.25) s += `${s ? "L" : "M"}${sx(x).toFixed(1)} ${sy(f(x)).toFixed(1)}`; return s; };
      const pregPath = f => { let s = ""; for (let x = 1; x <= d + 1e-9; x += 0.25) { let y = f(x); if (st.preg && x > 14) { const k = Math.min(1, (x - 16) / 8); y = f === H.p4 ? Math.max(y, 92 - 10 * (1 - k) + 8 * k) : Math.max(y, 62 + 20 * k); } s += `${s ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`; } return s; };
      const series = [["FSH", H.fsh, "var(--n3)", path(H.fsh)], ["LH", H.lh, "var(--r1)", path(H.lh)],
      ["Estrogen", H.e2, "var(--n1)", pregPath(H.e2)], ["Progesterone", H.p4, "var(--n2)", pregPath(H.p4)]];
      $("cyChart").innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" font-family="inherit">
        <rect x="${sx(1)}" y="${T}" width="${sx(5) - sx(1)}" height="${Hh - T - B}" style="fill:var(--r1);opacity:.12"/>
        <rect x="${sx(13)}" y="${T}" width="${sx(15) - sx(13)}" height="${Hh - T - B}" style="fill:var(--n3);opacity:.14"/>
        <line x1="${L}" y1="${Hh - B}" x2="${W - R}" y2="${Hh - B}" style="stroke:var(--muted);stroke-width:1.4"/>
        <line x1="${L}" y1="${T}" x2="${L}" y2="${Hh - B}" style="stroke:var(--muted);stroke-width:1.4"/>
        ${[1, 7, 14, 21, 28].map(x => `<text x="${sx(x)}" y="${Hh - B + 16}" text-anchor="middle" font-size="10" style="fill:var(--muted)">${x}</text>`).join("")}
        <text x="${(L + W - R) / 2}" y="${Hh - 2}" text-anchor="middle" font-size="10" style="fill:var(--muted)">Cycle day</text>
        <text x="12" y="${(T + Hh - B) / 2}" text-anchor="middle" font-size="10" style="fill:var(--muted)" transform="rotate(-90 12 ${(T + Hh - B) / 2})">% of peak</text>
        ${series.map(([n, f, c, pd]) => `<path d="${pd}" style="fill:none;stroke:${c};stroke-width:2.4;stroke-linejoin:round"/>`).join("")}
        ${series.map(([n, f, c]) => { const y = n === "Estrogen" ? e2 : n === "Progesterone" ? p4 : n === "FSH" ? fsh : lh; return `<circle cx="${sx(d)}" cy="${sy(y)}" r="4.5" style="fill:${c};stroke:var(--panel);stroke-width:1.6"/>`; }).join("")}
        <line x1="${sx(d)}" y1="${T}" x2="${sx(d)}" y2="${Hh - B}" style="stroke:var(--ink);stroke-width:1.2;stroke-dasharray:3 3;opacity:.6"/>
        ${d >= 13.4 && d <= 15.2 ? `<text x="${sx(11.6)}" y="${T + 18}" text-anchor="end" font-size="11" font-weight="800" style="fill:var(--r1)" class="pulse">LH surge ▸</text>` : ""}
      </svg><div class="legend">${series.map(([n, f, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join("")}</div>`;
      // ---- ovary + endometrium ----
      const folSize = d < 13.9 ? 6 + Math.min(1, Math.max(0, (d - 4) / 9)) * 26 : 0;
      const ovulating = d >= 13.6 && d <= 15.4;
      const lut = d > 14.2 ? Math.min(1, (d - 14.2) / 2.2) * (preg ? 1 : d > 24 ? Math.max(0.18, 1 - (d - 24) / 4) : 1) : 0;
      const endo = Math.max(6, d <= 5 ? 26 - (d - 1) * 5 : 6 + (Math.min(d, 14) - 5) * 2.6 + (d > 14 ? Math.min(d - 14, 8) * 1.5 : 0) * (preg || d < 26 ? 1 : 0.4));
      const oo = d < 13.9 ? "Primary · prophase I" : d < 14.4 ? "Meiosis I completing" : preg ? "Ovum + 2nd polar body" : "Secondary · metaphase II";
      $("cyOvary").innerHTML = `<svg viewBox="0 0 620 150" font-family="inherit">
        <ellipse cx="118" cy="82" rx="100" ry="56" style="fill:color-mix(in srgb,var(--r1) 10%,var(--panel));stroke:var(--r1);stroke-width:1.8"/>
        <text x="118" y="18" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ink)">Ovary</text>
        ${folSize ? `<circle cx="100" cy="86" r="${folSize}" style="fill:color-mix(in srgb,var(--n4) 22%,var(--panel));stroke:var(--n4);stroke-width:2"/>
          <circle cx="100" cy="86" r="${Math.max(3, folSize * 0.3)}" style="fill:var(--n4)"/>
          <text x="100" y="${86 + folSize + 14}" text-anchor="middle" font-size="9" style="fill:var(--muted)">${d < 5 ? "primordial / primary" : d < 9 ? "secondary" : d < 13 ? "antral → dominant" : "Graafian"}</text>` : ""}
        ${ovulating ? `<g><circle cx="100" cy="86" r="28" style="fill:none;stroke:var(--n4);stroke-width:2;stroke-dasharray:6 5"/>
          <text x="100" y="128" text-anchor="middle" font-size="9" style="fill:var(--muted)">ruptured follicle</text>
          <path d="M134 78 L226 50" style="stroke:var(--r1);stroke-width:2.5" class="flow"/>
          <circle cx="240" cy="46" r="8" style="fill:var(--n4);stroke:var(--panel);stroke-width:2"/>
          <text x="240" y="28" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--r1)" class="pulse">ovulation</text>
          <text x="240" y="70" text-anchor="middle" font-size="9" style="fill:var(--muted)">oocyte → tube</text></g>` : ""}
        ${lut > 0.05 ? `<circle cx="134" cy="84" r="${18 + 14 * lut}" style="fill:color-mix(in srgb,var(--n2) ${Math.round(26 * lut)}%,var(--panel));stroke:${lut < 0.45 && !preg && d > 24 ? "var(--muted)" : "var(--n2)"};stroke-width:2;${lut < 0.45 && !preg && d > 24 ? "stroke-dasharray:5 4" : ""}"/>
          <text x="134" y="88" text-anchor="middle" font-size="9" font-weight="700" style="fill:var(--ink)">${!preg && d > 25.5 ? "corpus albicans" : "corpus luteum"}</text>` : ""}
        <rect x="300" y="${118 - endo}" width="300" height="${endo}" rx="3" style="fill:color-mix(in srgb,var(--r2) 34%,var(--panel));stroke:var(--r2);stroke-width:1.5;transition:all .25s"/>
        <rect x="300" y="118" width="300" height="12" rx="2" style="fill:var(--line)"/>
        <text x="450" y="28" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ink)">Endometrium</text>
        <text x="450" y="146" text-anchor="middle" font-size="9.5" style="fill:var(--muted)">${d <= 5 ? "shedding" : d < 14.2 ? "proliferative — estrogen" : preg ? "secretory, maintained for implantation" : d < 26 ? "secretory — progesterone" : "support withdrawn"}</text>
        ${d <= 5 ? `<g>${[0, 1, 2, 3].map(i => `<path d="M${330 + i * 70} 120 q6 14 0 24" style="fill:none;stroke:var(--bad);stroke-width:2" class="flow"/>`).join("")}</g>` : ""}
      </svg>`;
      const P = PHASE[phaseOf(d)];
      $("cyFacts").innerHTML = fact("Phase", P[0]) + fact("Oocyte", oo) + fact("Dominant structure", d < 13.9 ? "Growing follicle" : d < 14.4 ? "Rupturing follicle" : (!preg && d > 25.5 ? "Corpus albicans" : "Corpus luteum"))
        + fact("Endometrium", d <= 5 ? "Shedding" : d < 14.2 ? "Proliferative" : "Secretory", d <= 5 ? "no" : "yes");
      let note = P[1];
      if (preg) note = "Fertilization has occurred, so the corpus luteum does not regress: it keeps secreting progesterone and estrogen to support implantation and maintain the endometrium until the placenta takes over hormone production at about 8–12 weeks. Compare this with the no-fertilization run, where the same structure becomes the corpus albicans and the hormones fall away.";
      $("cyOut").innerHTML = verdict(phaseOf(d) === "ovulation" ? "mid" : "yes", P[0]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    };
    render();
  }

  /* ================= ② SPERMATOGENESIS ANIMATION ================= */
  const SPERM = [
    { t: 0, name: "Spermatogonium", n: 1, ploidy: "2n2C (46)", where: "Basal lamina", note: "Undifferentiated diploid stem cells sit at the basal lamina of the seminiferous tubule epithelium and proliferate by <b>mitosis</b>. One daughter stays as stem cell; the other commits." },
    { t: 1, name: "Primary spermatocyte", n: 1, ploidy: "2n2C (46)", where: "Adluminal, inside the barrier", note: "The committed daughter grows and enters <b>meiosis I</b>, arrested in prophase. It has crossed the tight junctions of the Sertoli cells into the adluminal compartment, behind the blood–testis barrier." },
    { t: 2, name: "Secondary spermatocytes", n: 2, ploidy: "1n1C (23)", where: "Adluminal", note: "<b>Meiosis I completes</b>, halving the chromosome number: two haploid secondary spermatocytes. Unlike the oocyte, the cytoplasm divides evenly — no polar bodies." },
    { t: 3, name: "Spermatids", n: 4, ploidy: "1n1C (23)", where: "Adluminal", note: "<b>Meiosis II</b> gives four haploid spermatids from the one primary spermatocyte. Compare oogenesis, where the same two divisions yield a single usable cell." },
    { t: 4, name: "Spermatozoa", n: 4, ploidy: "1n1C (23)", where: "Lumen", note: "<b>Spermiogenesis</b>: the maturation phase. Spermatids differentiate into spermatozoa with a flagellum to swim — a change of shape and equipment, with <b>no further division</b>, so four spermatids give four sperm." },
    { t: 5, name: "Epididymis", n: 4, ploidy: "1n1C (23)", where: "Epididymis", note: "Sertoli cells secrete aqueous fluid that carries the sperm out of the tubule. The <b>epididymis</b> is the primary site of further maturation and storage, where sperm stay viable for several months — but they still cannot fertilize until capacitation in the female tract." }
  ];
  function spermato() {
    const root = $("m-y-sperm");
    if (tlSperm) tlSperm.stop();
    tlSperm = Timeline({
      id: "sp", min: 0, max: 5, step: 0.04, value: 0, fps: 18, loop: false,
      label: v => `Stage <b style="color:var(--n1)">${Math.min(5, Math.floor(v) + 1)}</b> of 6`,
      marks: SPERM.map(s => [s.t, s.name.split(" ")[0]]),
      onFrame: draw
    });
    root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(250px,1fr) 2fr">
      <div class="card"><h3>One spermatogonium</h3><div class="facts" id="spFacts"></div>
        <p class="note" style="margin-top:10px">Spermatogenesis runs continuously from puberty onward, fed by spermatogonial stem cells — the contrast with the fixed oocyte pool.</p></div>
      <div class="card"><h3>Through the seminiferous tubule</h3>${tlSperm.html()}<div class="stage" id="spStage"></div><div class="outcome" id="spOut"></div></div></div>`;
    tlSperm.wire(root);
    function draw(v) {
      const i = Math.min(SPERM.length - 1, Math.floor(v)), S = SPERM[i], frac = v - i;
      const y0 = 150, yTop = 44;                         // basal lamina → lumen
      const y = y0 - (v / 5) * (y0 - yTop);
      const cells = [];
      const n = S.n;
      for (let k = 0; k < n; k++) {
        const spread = n === 1 ? 0 : (k - (n - 1) / 2) * (n === 2 ? 46 : 30);
        cells.push([300 + spread, y]);
      }
      const isSperm = v >= 4;
      $("spStage").innerHTML = `<svg viewBox="0 0 620 200" font-family="inherit">
        <rect x="20" y="${y0 + 12}" width="580" height="10" rx="3" style="fill:var(--muted);opacity:.5"/>
        <text x="30" y="${y0 + 36}" font-size="10" style="fill:var(--muted)">basal lamina</text>
        <rect x="20" y="18" width="580" height="12" rx="4" style="fill:color-mix(in srgb,var(--n1) 24%,transparent)"/>
        <text x="30" y="14" font-size="10" style="fill:var(--n1)">lumen of the seminiferous tubule</text>
        <line x1="86" y1="30" x2="86" y2="${y0 + 12}" style="stroke:var(--n2);stroke-width:3;opacity:.55"/>
        <line x1="514" y1="30" x2="514" y2="${y0 + 12}" style="stroke:var(--n2);stroke-width:3;opacity:.55"/>
        <text x="86" y="${y0 + 36}" text-anchor="middle" font-size="9" style="fill:var(--n2)">Sertoli</text>
        <text x="514" y="${y0 + 36}" text-anchor="middle" font-size="9" style="fill:var(--n2)">Sertoli</text>
        <line x1="86" y1="112" x2="514" y2="112" style="stroke:var(--n2);stroke-width:2;stroke-dasharray:7 5;opacity:.75"/>
        <text x="560" y="108" text-anchor="end" font-size="9" style="fill:var(--n2)">blood–testis barrier (tight junctions)</text>
        ${cells.map(([cx, cy], k) => isSperm
        ? `<g class="fade-in"><ellipse cx="${cx}" cy="${cy}" rx="9" ry="7" style="fill:var(--n1)"/><path d="M${cx + 9} ${cy} q14 -7 26 0 q-14 7 -26 0" style="fill:none;stroke:var(--n1);stroke-width:2"/></g>`
        : `<circle cx="${cx}" cy="${cy}" r="${i === 0 ? 15 : i === 1 ? 19 : 14}" style="fill:color-mix(in srgb,var(--n4) ${i === 0 ? 30 : 45}%,var(--panel));stroke:var(--n4);stroke-width:2"/>
             <circle cx="${cx}" cy="${cy}" r="${i === 0 ? 6 : i === 1 ? 8 : 5}" style="fill:var(--n4);opacity:.75"/>`).join("")}
        <text x="300" y="${y - 32}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--ink)">${S.name}</text>
        <text x="300" y="${y + 40}" text-anchor="middle" font-size="10" style="fill:var(--muted)">${S.ploidy} · ${n} cell${n > 1 ? "s" : ""}</text>
        ${frac > 0.15 && frac < 0.85 && i < 4 ? `<text x="300" y="${y - 50}" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--ok)" class="pulse">${i === 0 ? "mitosis" : i === 1 ? "meiosis I" : i === 2 ? "meiosis II" : "spermiogenesis"}</text>` : ""}
      </svg>`;
      $("spFacts").innerHTML = fact("Stage", S.name) + fact("Cells from one spermatogonium", String(S.n)) + fact("Ploidy", S.ploidy) + fact("Position", S.where);
      $("spOut").innerHTML = verdict(i === 5 ? "yes" : "mid", S.name) + `<div class="callout" style="margin-top:8px">${S.note}</div>`;
    }
  }

  /* ================= ③ OOCYTE ATTRITION ACROSS A LIFETIME ================= */
  const LIFE = [
    [0, 6.85, "20 weeks' gestation", "About <b>6–7 million</b> germ cells — oogonia and oocytes — the most there will ever be. Most degenerate over the next two months through <b>atresia</b>."],
    [26, 6.1, "Late gestation", "Atresia is already well under way. Some oogonia differentiate into primary oocytes, begin meiosis I and arrest in prophase I inside primordial follicles; most oogonia have differentiated or degenerated before birth."],
    [40, 6.0, "Birth", "About <b>1–2 million</b> primary oocytes remain. From here on no major new primary oocytes form — the entire reproductive life draws on this pool."],
    [62, 5.4, "Childhood", "The pool keeps falling through atresia even though nothing is being ovulated. Follicles can develop before puberty, but maturation to ovulation begins only after it."],
    [76, 5.0, "Puberty", "About <b>300,000–400,000</b> remain. Each cycle now recruits a cohort of roughly 10–20 antral follicles, one becomes dominant, and the rest undergo atresia."],
    [90, 3.6, "Reproductive years", "Only about <b>400–500</b> secondary oocytes are ovulated in a lifetime. Atresia, not ovulation, accounts for virtually all of the loss."],
    [100, 2.4, "Menopause", "The ovarian follicle reserve is near depleted, with a few viable oocytes remaining, marking the end of reproductive function. Males, by contrast, keep producing new spermatogonia from stem cells."]
  ];
  function lifespan() {
    const root = $("m-y-life");
    if (tlLife) tlLife.stop();
    tlLife = Timeline({
      id: "lf", min: 0, max: 100, step: 0.6, value: 0, fps: 18, loop: false,
      label: v => { const s = [...LIFE].reverse().find(p => v >= p[0]) || LIFE[0]; return s[2]; },
      marks: [[3, "20 wGA"], [40, "birth"], [76, "puberty"], [95, "menopause"]],
      onFrame: draw
    });
    root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(250px,1fr) 2fr">
      <div class="card"><h3>The pool</h3><div class="facts" id="lfFacts"></div>
        <p class="note" style="margin-top:10px">Press play and watch where the losses actually happen — almost all of them before this person could ever ovulate.</p></div>
      <div class="card"><h3>Germ cells across a lifetime</h3>${tlLife.html()}<div class="stage" id="lfChart"></div><div class="outcome" id="lfOut"></div></div></div>`;
    tlLife.wire(root);
    function yAt(x) { let i = 0; while (i < LIFE.length - 2 && x > LIFE[i + 1][0]) i++; const [x0, y0] = LIFE[i], [x1, y1] = LIFE[i + 1]; const u = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, u)))) / 2; }
    function draw(v) {
      const W = 620, Hh = 220, L = 52, R = 14, T = 14, B = 34;
      const sx = x => L + x / 100 * (W - L - R), sy = y => Hh - B - (y - 2) / 5.2 * (Hh - T - B);
      let d = ""; for (let x = 0; x <= v + 1e-9; x += 0.5) d += `${d ? "L" : "M"}${sx(x).toFixed(1)} ${sy(yAt(x)).toFixed(1)}`;
      const cur = yAt(v), count = Math.pow(10, cur);
      const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + " million" : n >= 1e3 ? Math.round(n / 1e3) + ",000" : Math.round(n);
      const stage = [...LIFE].reverse().find(p => v >= p[0]) || LIFE[0];
      $("lfChart").innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" font-family="inherit">
        <rect x="${sx(0)}" y="${T}" width="${sx(40) - sx(0)}" height="${Hh - T - B}" style="fill:var(--n4);opacity:.1"/>
        <rect x="${sx(76)}" y="${T}" width="${sx(100) - sx(76)}" height="${Hh - T - B}" style="fill:var(--r1);opacity:.1"/>
        <text x="${(sx(0) + sx(40)) / 2}" y="${T + 13}" text-anchor="middle" font-size="10" style="fill:var(--muted)">fetal life</text>
        <text x="${(sx(76) + sx(100)) / 2}" y="${T + 13}" text-anchor="middle" font-size="10" style="fill:var(--muted)">reproductive years</text>
        ${[[7, "10M"], [6, "1M"], [5, "100k"], [4, "10k"], [3, "1k"]].map(([y, t]) => `<line x1="${L}" y1="${sy(y)}" x2="${W - R}" y2="${sy(y)}" style="stroke:var(--line);stroke-width:.6"/><text x="${L - 8}" y="${sy(y) + 4}" text-anchor="end" font-size="10" style="fill:var(--muted)">${t}</text>`).join("")}
        <line x1="${L}" y1="${Hh - B}" x2="${W - R}" y2="${Hh - B}" style="stroke:var(--muted);stroke-width:1.4"/>
        <line x1="${L}" y1="${T}" x2="${L}" y2="${Hh - B}" style="stroke:var(--muted);stroke-width:1.4"/>
        ${[[0, "20 wGA", "start"], [40, "birth", "middle"], [76, "puberty", "middle"], [100, "menopause", "end"]].map(([x, t, a]) => `<text x="${sx(x)}" y="${Hh - B + 16}" text-anchor="${a}" font-size="10" style="fill:var(--muted)">${t}</text>`).join("")}
        <path d="${d}" style="fill:none;stroke:var(--r1);stroke-width:2.8;stroke-linejoin:round"/>
        <circle cx="${sx(v)}" cy="${sy(cur)}" r="6" style="fill:var(--r1);stroke:var(--panel);stroke-width:2"/>
        <text x="${sx(v) + (v > 72 ? -10 : 12)}" y="${sy(cur) - 12}" text-anchor="${v > 72 ? "end" : "start"}" font-size="12" font-weight="800" style="fill:var(--r1)">${fmt(count)}</text>
        <text x="12" y="${(T + Hh - B) / 2}" text-anchor="middle" font-size="10" style="fill:var(--muted)" transform="rotate(-90 12 ${(T + Hh - B) / 2})">Germ cells (log scale)</text>
      </svg>`;
      $("lfFacts").innerHTML = fact("Stage", stage[2]) + fact("Oocytes remaining", fmt(count)) + fact("Ovulated so far", v < 77 ? "0" : Math.floor((v - 77) / 23 * 450) + " of ~400–500")
        + fact("Lost to atresia", v < 1 ? "—" : fmt(Math.max(0, Math.pow(10, 6.85) - count)));
      $("lfOut").innerHTML = verdict(v >= 95 ? "no" : "mid", stage[2]) + `<div class="callout" style="margin-top:8px">${stage[3]}</div>`;
    }
  }

  return { init() { if (!$("m-y-cyc")) return; cycle(); spermato(); lifespan(); } };
})();
