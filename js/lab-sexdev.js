/* =====================================================================
   Sex Development & Puberty Lab (Repro 1): ① Differentiation ② Puberty
   Built from Dr. Park's Reproduction I slides (LO1–LO4).
   ===================================================================== */
const SexDevLab = (() => {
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
  const steps = list => `<div class="steps">${list.map(([t, state], i) => `<div class="step ${state}"><span class="n">${i + 1}</span><span>${t}</span></div>`).join("")}</div>`;

  /* ================= ① DIFFERENTIATION LAB ================= */
  function differentiation() {
    const root = $("m-s-diff");
    const st = { kar: "xy", sry: true, sox9: true, amh: true, testo: true, red: true, ar: true };
    root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(290px,1fr) 1.6fr">
      <div class="card"><h3>Build the fetus</h3>
        <div class="note" style="margin-bottom:4px">Genetic sex</div>${seg("sdKar", [["xy", "46,XY"], ["xx", "46,XX"]], st.kar)}
        <div class="note" style="margin:12px 0 4px">Gonadal pathway</div>
        <div class="toggles">
          ${toggle("sry", "SRY gene functional", "Encodes testis-determining factor", st.sry)}
          ${toggle("sox9", "SOX9 activation", "The step SRY works through, driving Sertoli differentiation", st.sox9)}
        </div>
        <div class="note" style="margin:12px 0 4px">What the testis secretes</div>
        <div class="toggles">
          ${toggle("amh", "Anti-Müllerian hormone", "From Sertoli cells", st.amh)}
          ${toggle("testo", "Testosterone", "From Leydig cells", st.testo)}
        </div>
        <div class="note" style="margin:12px 0 4px">Target tissues</div>
        <div class="toggles">
          ${toggle("red", "5α-reductase", "Converts testosterone to DHT", st.red)}
          ${toggle("ar", "Androgen receptor", "Needed for any androgen to act", st.ar)}
        </div>
      </div>
      <div class="card"><h3>What develops</h3><div class="stage" id="sdStage"></div><div class="facts" id="sdFacts"></div><div class="outcome" id="sdOut"></div></div></div>`;
    wireSeg(root, "sdKar", st, "kar", draw);
    wireToggles(root, st, draw);
    function draw() {
      const testis = st.kar === "xy" && st.sry && st.sox9;
      const ovary = st.kar === "xx";
      const amh = testis && st.amh, T = testis && st.testo, dht = T && st.red;
      const tActs = T && st.ar, dActs = dht && st.ar;
      const gonad = testis ? "Testis (6–7 wGA)" : ovary ? "Ovary (9 wGA)" : "No testis forms";
      const wolff = tActs ? "Persists → SEED" : "Regresses";
      const mull = amh ? "Regresses" : "Persists → tubes, uterus, upper ⅓ vagina";
      const ext = dActs ? "Penis and scrotum" : "Clitoris, labia, lower ⅔ vagina";
      const col = ok => ok ? "var(--n1)" : "var(--r1)";
      $("sdStage").innerHTML = `<svg viewBox="0 0 560 190" font-family="inherit">
        <defs><marker id="sda" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" style="fill:var(--muted)"/></marker></defs>
        <rect x="8" y="70" width="112" height="48" rx="10" style="fill:var(--panel2);stroke:${testis ? "var(--n1)" : ovary ? "var(--r1)" : "var(--bad)"};stroke-width:2"/>
        <text x="64" y="90" text-anchor="middle" font-size="10" style="fill:var(--muted)">Gonad</text>
        <text x="64" y="106" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--ink)">${testis ? "Testis" : ovary ? "Ovary" : "None"}</text>
        <line x1="120" y1="84" x2="162" y2="56" style="stroke:${amh ? "var(--ok)" : "var(--line)"};stroke-width:2.5" marker-end="url(#sda)"/>
        <text x="142" y="48" text-anchor="middle" font-size="9" style="fill:${amh ? "var(--ok)" : "var(--muted)"}">AMH</text>
        <line x1="120" y1="104" x2="162" y2="130" style="stroke:${T ? "var(--ok)" : "var(--line)"};stroke-width:2.5" marker-end="url(#sda)"/>
        <text x="160" y="152" text-anchor="end" font-size="9" style="fill:${T ? "var(--ok)" : "var(--muted)"}">testosterone</text>
        <rect x="166" y="26" width="150" height="46" rx="10" style="fill:var(--panel2);stroke:${amh ? "var(--r1)" : "var(--n1)"};stroke-width:2"/>
        <text x="241" y="44" text-anchor="middle" font-size="10" style="fill:var(--muted)">Müllerian duct</text>
        <text x="241" y="60" text-anchor="middle" font-size="11" font-weight="800" style="fill:${amh ? "var(--r1)" : "var(--n1)"}">${amh ? "regresses" : "persists"}</text>
        <rect x="166" y="112" width="150" height="46" rx="10" style="fill:var(--panel2);stroke:${tActs ? "var(--n1)" : "var(--r1)"};stroke-width:2"/>
        <text x="241" y="130" text-anchor="middle" font-size="10" style="fill:var(--muted)">Wolffian duct</text>
        <text x="241" y="146" text-anchor="middle" font-size="11" font-weight="800" style="fill:${tActs ? "var(--n1)" : "var(--r1)"}">${tActs ? "persists (SEED)" : "regresses"}</text>
        <line x1="316" y1="135" x2="356" y2="112" style="stroke:${dht ? "var(--ok)" : "var(--line)"};stroke-width:2.5" marker-end="url(#sda)"/>
        <text x="338" y="150" text-anchor="middle" font-size="9" style="fill:${dht ? "var(--ok)" : "var(--muted)"}">DHT</text>
        <rect x="360" y="70" width="190" height="48" rx="10" style="fill:var(--panel2);stroke:${col(dActs)};stroke-width:2"/>
        <text x="455" y="88" text-anchor="middle" font-size="10" style="fill:var(--muted)">External genitalia</text>
        <text x="455" y="104" text-anchor="middle" font-size="11" font-weight="800" style="fill:${col(dActs)}">${dActs ? "male" : "female"}</text>
        ${st.ar ? "" : `<text x="455" y="138" text-anchor="middle" font-size="10" font-weight="800" style="fill:var(--bad)">androgen receptor absent</text>`}
      </svg>`;
      $("sdFacts").innerHTML = fact("Gonad", gonad) + fact("Wolffian duct", wolff) + fact("Müllerian duct", mull) + fact("External genitalia", ext)
        + fact("Uterus present", amh ? "No" : "Yes", amh ? "" : "mid");
      let v, note;
      const typicalM = testis && amh && tActs && dActs, typicalF = ovary && !amh && !tActs;
      if (typicalM) { v = ["yes", "Typical male development"]; note = "SRY activates SOX9, Sertoli cells differentiate and the testis forms at 6–7 weeks. Sertoli cells make anti-Müllerian hormone, which regresses the Müllerian ducts; Leydig cells make testosterone, which keeps the Wolffian ducts and turns them into the seminal vesicles, epididymis, ejaculatory duct and vas deferens — SEED; and 5α-reductase converts testosterone to DHT in the target tissues, which masculinizes the genital tubercle into a penis and forms the scrotum."; }
      else if (typicalF) { v = ["yes", "Typical female development"]; note = "With no Y chromosome there is no SRY, so the bipotential gonad becomes an ovary at about 9 weeks. In the absence of anti-Müllerian hormone and testosterone, the Wolffian ducts regress and the Müllerian ducts persist: their upper ends form the fallopian tubes and their lower ends fuse into the uterus, cervix and upper third of the vagina. The external genitalia follow the same default. Note that the ovary itself comes from the gonadal ridge, not from the ducts."; }
      else if (st.kar === "xy" && (!st.sry || !st.sox9)) { v = ["no", "No testis forms in a 46,XY fetus"]; note = `The testis-determining pathway has failed at ${!st.sry ? "SRY itself" : "SOX9, the step SRY works through"}, so Sertoli cells never differentiate. Everything downstream depends on the testis: without it there is no AMH, so the Müllerian ducts persist, and no testosterone, so the Wolffian ducts regress and the external genitalia stay female. A Y chromosome alone decides nothing — it is SRY and what follows it that does.`; }
      else if (testis && !st.amh && tActs) { v = ["no", "Male internally, but the Müllerian ducts persist"]; note = "Testosterone is doing its job — the Wolffian ducts have become SEED and DHT has masculinized the external genitalia — but without anti-Müllerian hormone from the Sertoli cells nothing regresses the Müllerian ducts, so fallopian tubes and a uterus develop alongside male structures. The two testicular hormones act on separate duct systems, and losing one does not touch the other."; }
      else if (testis && st.amh && !T) { v = ["no", "Müllerian ducts gone, Wolffian ducts gone too"]; note = "Sertoli cells are working, so AMH regresses the Müllerian ducts. But without testosterone from the Leydig cells the Wolffian ducts are not maintained and regress as well, and with no testosterone there is no DHT, so the external genitalia remain female. Neither internal duct system survives."; }
      else if (testis && T && !st.red) { v = ["no", "Internal male structures, female external genitalia"]; note = "Testosterone itself differentiates the epididymis, vas deferens and seminal vesicles, so the Wolffian ducts develop normally and AMH has removed the Müllerian ducts. But masculinization of the genital tubercle and the other external structures requires <b>dihydrotestosterone</b>, made from testosterone by 5α-reductase in the target tissues — without that conversion the external genitalia do not virilize. This is the clearest demonstration that the two androgens have different jobs."; }
      else if (testis && !st.ar) { v = ["no", "Androgens are made but cannot act"]; note = "The testis is present and secreting: AMH has regressed the Müllerian ducts, so there is no uterus. But with no functioning androgen receptor, neither testosterone nor DHT can act on any target tissue — the Wolffian ducts are not maintained and the external genitalia do not masculinize. Hormone levels would be normal or high; it is the response that is missing."; }
      else { v = ["mid", "Mixed pattern"]; note = "Read it one layer at a time: does a testis form (SRY → SOX9 → Sertoli cells), does AMH regress the Müllerian ducts, does testosterone maintain the Wolffian ducts, and does DHT masculinize the external genitalia. Each layer depends on the one above it, and each hormone acts on a different structure."; }
      $("sdOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    draw();
  }

  /* ================= ② HPG AXIS LAB ================= */
  /* ================= ② PUBERTY TIME-LAPSE ================= */
  // age in years → % of the adult level
  const AX = a => a < 0 ? 78 : a < 2 ? 80 - a * 4 : a < 4 ? 72 - (a - 2) * 30 : a < 9 ? 11 : a < 15 ? 11 + (a - 9) * 14 : 92;
  const SEXH = (a, male) => { const on = male ? 11.5 : 10; return a < on ? 5 : a < on + 5 ? 5 + (a - on) / 5 * 88 : 93; };
  const EVENTS = {
    m: [[11, "Leydig cells proliferate — testosterone synthesis rises"], [11.5, "Seminiferous tubule number increases → the testis grows"],
    [12.5, "Accessory organs such as the prostate grow"], [13, "Plasma testosterone rises; pubic and axillary hair appears"],
    [13.5, "The penis grows and the voice deepens"], [14, "Spermatogenesis begins"], [15, "Linear growth spurt"], [17, "Epiphyses close at adult height"]],
    f: [[10, "Breast budding — the first sign of puberty in girls"], [10.5, "Pubic and axillary hair, driven by adrenal androgens"],
    [11.5, "Growth spurt — earlier than in boys"], [12, "Menarche, about 2 years after breast budding"], [14, "Epiphyses close — earlier than in boys"]]
  };
  function hpg() {
    const root = $("m-s-hpg");
    const st = { sex: "f", pulse: true, age: 8 };
    let tl = null;
    const render = () => {
      if (tl) tl.stop();
      tl = Timeline({
        id: "pb", min: 0, max: 18, step: 0.08, value: st.age, fps: 20, loop: false,
        label: v => v < 1 ? `<b style="color:var(--n4)">birth</b>` : `Age <b style="color:var(--n4)">${v.toFixed(1)}</b> y`,
        marks: [[0, "birth"], [4, "childhood"], [10, "puberty"], [17, "adult"]],
        onFrame: v => { st.age = v; draw(); }
      });
      root.innerHTML = `<div class="grid g2" style="grid-template-columns:minmax(270px,1fr) 1.8fr">
        <div class="card"><h3>Who</h3>${seg("hpSex", [["f", "Girl"], ["m", "Boy"]], st.sex)}
          <div class="toggles" style="margin-top:12px">
            ${toggle("pulse", "GnRH arrives in pulses", "Switch off to model a long-acting analogue giving a continuous level", st.pulse)}
          </div>
          <div class="facts" id="hpFacts" style="margin-top:14px"></div>
        </div>
        <div class="card"><h3>From birth to adult</h3>${tl.html()}<div class="stage" id="hpChart"></div><div id="hpEvents" style="margin-top:8px"></div><div class="outcome" id="hpOut"></div></div></div>`;
      root.querySelectorAll("#hpSex button").forEach(b => b.addEventListener("click", () => { st.sex = b.dataset.v; st.age = 8; render(); }));
      wireToggles(root, st, draw);
      tl.wire(root);
    };
    function draw() {
      const a = st.age, male = st.sex === "m";
      const gnrh = AX(a);
      const gon = st.pulse ? gnrh * 0.95 : Math.min(gnrh, 8);
      const sex = st.pulse ? SEXH(a, male) : 5;
      const W = 620, Hh = 200, L = 46, R = 14, T = 14, B = 30;
      const sx = x => L + x / 18 * (W - L - R), sy = y => Hh - B - y / 105 * (Hh - T - B);
      const line = (f, c, dash) => { let d = ""; for (let x = 0; x <= a + 1e-9; x += 0.1) { const y = f(x); d += `${d ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`; } return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:2.4${dash ? ";stroke-dasharray:" + dash : ""}"/>`; };
      const gonF = x => st.pulse ? AX(x) * 0.95 : Math.min(AX(x), 8);
      const sexF = x => st.pulse ? SEXH(x, male) : 5;
      $("hpChart").innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" font-family="inherit">
        <rect x="${sx(0)}" y="${T}" width="${sx(2) - sx(0)}" height="${Hh - T - B}" style="fill:var(--n4);opacity:.1"/>
        <rect x="${sx(male ? 11.5 : 10)}" y="${T}" width="${sx(18) - sx(male ? 11.5 : 10)}" height="${Hh - T - B}" style="fill:var(--n2);opacity:.1"/>
        <text x="${(sx(0) + sx(2)) / 2}" y="${T + 12}" text-anchor="middle" font-size="9" style="fill:var(--muted)">infancy</text>
        <text x="${sx(male ? 11.5 : 10) + 32}" y="${T + 12}" font-size="9" style="fill:var(--muted)">puberty</text>
        <line x1="${L}" y1="${Hh - B}" x2="${W - R}" y2="${Hh - B}" style="stroke:var(--muted);stroke-width:1.4"/>
        <line x1="${L}" y1="${T}" x2="${L}" y2="${Hh - B}" style="stroke:var(--muted);stroke-width:1.4"/>
        ${[0, 4, 8, 12, 16, 18].map(x => `<text x="${sx(x)}" y="${Hh - B + 16}" text-anchor="middle" font-size="10" style="fill:var(--muted)">${x === 0 ? "birth" : x}</text>`).join("")}
        <text x="${(L + W - R) / 2}" y="${Hh - 2}" text-anchor="middle" font-size="10" style="fill:var(--muted)">Age (years)</text>
        <text x="12" y="${(T + Hh - B) / 2}" text-anchor="middle" font-size="10" style="fill:var(--muted)" transform="rotate(-90 12 ${(T + Hh - B) / 2})">% of adult level</text>
        ${line(AX, "var(--n1)")}${line(gonF, "var(--n3)", "6 4")}${line(sexF, male ? "var(--r3)" : "var(--n4)")}
        <line x1="${sx(a)}" y1="${T}" x2="${sx(a)}" y2="${Hh - B}" style="stroke:var(--ink);stroke-width:1.2;stroke-dasharray:3 3;opacity:.6"/>
        <circle cx="${sx(a)}" cy="${sy(gnrh)}" r="4.5" style="fill:var(--n1);stroke:var(--panel);stroke-width:1.5"/>
        <circle cx="${sx(a)}" cy="${sy(gon)}" r="4.5" style="fill:var(--n3);stroke:var(--panel);stroke-width:1.5"/>
        <circle cx="${sx(a)}" cy="${sy(sex)}" r="4.5" style="fill:${male ? "var(--r3)" : "var(--n4)"};stroke:var(--panel);stroke-width:1.5"/>
      </svg><div class="legend"><span><i style="background:var(--n1)"></i>GnRH</span><span><i style="background:var(--n3)"></i>FSH &amp; LH</span><span><i style="background:${male ? "var(--r3)" : "var(--n4)"}"></i>${male ? "Testosterone" : "Estrogen"}</span></div>`;
      const done = EVENTS[st.sex].filter(e => a >= e[0]);
      const next = EVENTS[st.sex].find(e => a < e[0]);
      $("hpEvents").innerHTML = `<div class="steps">${done.slice(-4).map(e => `<div class="step ok fade-in"><span class="n">✓</span><span>${e[1]}</span></div>`).join("")}${next && st.pulse ? `<div class="step"><span class="n">→</span><span style="opacity:.6">next, at ${next[0]} y: ${next[1]}</span></div>` : ""}</div>`;
      $("hpFacts").innerHTML = fact("GnRH", gnrh > 50 ? "High" : "Low", gnrh > 50 ? "yes" : "mid")
        + fact("FSH / LH", gon > 50 ? "High" : "Low", gon > 50 ? "yes" : "mid")
        + fact(male ? "Testosterone" : "Estrogen", sex > 50 ? "Rising / adult" : "Low", sex > 50 ? "yes" : "mid")
        + fact("Events so far", String(done.length) + " of " + EVENTS[st.sex].length);
      let v, note;
      if (!st.pulse) { v = ["no", "Continuous GnRH: puberty never starts"]; note = "A long-acting GnRH analogue holds the level steady rather than delivering pulses, and the gonadotrophs do not answer — FSH, LH and the sex hormones stay flat however far you run the clock. That is why a GnRH analogue given for delayed puberty from a GnRH deficit <b>must be given in a pulsatile fashion</b> to replicate the normal secretory pattern. Pulsatility of the hypothalamic–pituitary axis is required for normal reproductive function."; }
      else if (a < 2) { v = ["mid", "Infancy — the axis is already active"]; note = "GnRH secretion begins at about 4 weeks of gestation and stays high through infancy; FSH and LH begin at 10–12 weeks of gestation and are high through pregnancy and infancy. The axis runs, then quiets down, then restarts."; }
      else if (a < 9) { v = ["mid", "Childhood — the quiet years"]; note = "After infancy GnRH, FSH and LH all fall and stay low until puberty. Low gonadotropins and low sex hormones in a healthy child are <b>normal for age</b> — the trap when a childhood panel is read as hypogonadotropic hypogonadism."; }
      else if (a < (male ? 11.5 : 10)) { v = ["mid", "The axis is waking up"]; note = "The primary event at puberty is an increase in the <b>pulsatile</b> secretion of GnRH. Watch the dashed line follow it: pulsatile GnRH drives pulsatile FSH and LH, and the gonads then secrete their sex hormones."; }
      else { v = ["yes", male ? "Male puberty under way" : "Female puberty under way"]; note = male
        ? "In boys: Leydig cell proliferation raises testosterone synthesis, the number of seminiferous tubules increases so the testis grows, accessory organs such as the prostate grow, plasma testosterone rises with pubic and axillary hair, the penis grows, the voice deepens and spermatogenesis begins — then a linear growth spurt ending in epiphyseal closure at adult height."
        : "In girls: breast budding is the <b>first</b> sign, with menarche about two years later. Pubic and axillary hair precedes menarche and depends on <b>adrenal</b> androgens rather than ovarian estrogen — which is why it can appear before the ovarian axis has done much. The growth spurt and epiphyseal closure both begin and end <b>earlier</b> than in boys."; }
      $("hpOut").innerHTML = verdict(v[0], v[1]) + `<div class="callout" style="margin-top:8px">${note}</div>`;
    }
    render();
  }

  return { init() { if (!$("m-s-diff")) return; differentiation(); hpg(); } };
})();
