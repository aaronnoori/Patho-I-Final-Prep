/* =====================================================================
   Summary tab — Master Pathology & DSD Reference Matrix (#mxRoot).
   Covers the lecture conditions that are NOT pills in Body & Organs.
   Controls: Endocrine | DSDs / Repro filter · search · Blur to self-test.
   Cross-links jump to Steroid blocks, Cortisol feedback and Body & Organs.
   ===================================================================== */
const SummaryMatrix = (() => {
  // link specs: [label, view, arg]  arg = mode key (Steroid blocks / Cortisol feedback) or "cond:variant" (Body & Organs)
  const SB11 = ["Steroid blocks · 11β ›", "steroid-flow", "11"], SB17 = ["Steroid blocks · 17α ›", "steroid-flow", "17"];
  // ---- Endocrine: [condition, lecture chip, defect, hormone arrows, classic clue, links]
  const ENDO = [
    ["Central diabetes insipidus", ["n1", "Endo 1 · LO5"],
      "Point mutation in ADH or neurophysin II → no ADH released → no V2 signal, so no AQP2 inserted in the luminal membrane",
      "↓ADH · ↑plasma osm · ↓urine osm",
      "Polyuria of large volumes of dilute urine; corrects with injected ADH", []],
    ["Secondary adrenal insufficiency", ["n3", "Endo 3 · LO4"],
      "Anterior pituitary fails to make ACTH",
      "↓ACTH → ↓Cortisol · aldosterone normal",
      "Glucocorticoid symptoms only: no ↑K⁺, acidosis or volume loss, no hyperpigmentation; ACTH stim → blunted rise",
      [["Cortisol feedback ›", "cortisol-loop", "secondary"], ["vs Addison's ›", "body-organs", "addison:add"]]],
    ["Tertiary adrenal insufficiency", ["n3", "Endo 3 · LO4"],
      "Hypothalamus makes too little CRH (rare)",
      "↓CRH → ↓ACTH → ↓Cortisol · aldosterone normal",
      "Same as secondary — no hyperpigmentation (ACTH low); located with the ACTH stimulation test", []],
    ["Secondary hypothyroidism", ["n2", "Endo 2 · LO3"],
      "Pituitary tumor, radiation or destruction → ↓TSH (part of hypopituitarism)",
      "↓TSH (or inappropriately normal) → ↓T₃/T₄",
      "Hypothyroid but no goiter — nothing is driving the gland",
      [["vs Hashimoto's ›", "body-organs", "hashi"]]],
    ["Tertiary hypothyroidism", ["n2", "Endo 2 · LO3"],
      "Hypothalamic TRH deficiency or pituitary stalk lesion (rare)",
      "↓TRH → ↓TSH → ↓T₃/T₄",
      "No goiter; TSH low with low T₄", []],
    ["CAH — 11β-hydroxylase", ["n3", "Endo 3 · LO2"],
      "CYP11B1 block: no corticosterone or cortisol → ↑ACTH → bilateral hyperplasia",
      "↓Cortisol · ↑DOC · ↑Androgens · ↓Renin",
      "11 = high BP + virilization; ↓K⁺, alkalosis (DOC is a mineralocorticoid)", [SB11]],
    ["CAH — 17α-hydroxylase", ["n3", "Endo 3 · LO2"],
      "17α-OH / 17,20-lyase block: no cortisol or sex steroids; precursors stay in the mineralocorticoid limb",
      "↓Cortisol · ↑DOC, ↑corticosterone · ↓Androgens · ↓Renin, ↓Aldo",
      "17 = high BP + low androgens; 46,XY undervirilized, 46,XX normal at birth then delayed puberty", [SB17]],
    ["Cretinism", ["n2", "Endo 2 · LO3"],
      "Congenital / infant hypothyroidism — gland did not develop normally",
      "↓T₄/T₃ · ↑TSH (if thyroidal)",
      "Infant: retarded mental and physical growth — the reason newborns are screened",
      [["vs Hashimoto's ›", "body-organs", "hashi"]]],
    ["Myxedema", ["n2", "Endo 2 · LO3"],
      "Severe hypothyroidism in the adult",
      "↓↓T₄/T₃ · ↑TSH (if primary)",
      "Thick non-pitting skin, puffy expressionless face, cold intolerance, ↓HR",
      [["Hashimoto's in Body & Organs ›", "body-organs", "hashi"]]]
  ];
  // ---- DSDs: [condition, chip, karyotype & defect, gonads, internal ducts, external / puberty, hormones, classic clue, links]
  const DSD = [
    ["46,XX male", ["r3", "Repro 3 · LO1"],
      "46,XX · SRY translocated onto X (Xp–Yp crossover in paternal meiosis)", "Small, firm testes",
      "No Müllerian ducts (Sertoli AMH)", "Male", "↓T · ↑FSH / LH",
      "Azoospermia, infertility, gynecomastia in adolescence", [["vs Klinefelter ›", "body-organs", "kline"]]],
    ["Swyer syndrome", ["r3", "Repro 3 · LO1"],
      "46,XY · nonfunctional SRY (mutation / deletion)", "Streak gonads",
      "Uterus + tubes present (no AMH)", "Female; poor breast development", "↓Estrogen · ↓T · ↑FSH / LH",
      "Primary amenorrhea; pregnancy possible with donor oocytes", [["vs Turner (streaks) ›", "body-organs", "turner"]]],
    ["CAIS", ["r3", "Repro 3 · LO4"],
      "46,XY · defective androgen receptor", "Testes, undescended",
      "Uterus absent (AMH works); short blind vagina", "Female; normal breasts (aromatized T); absent pubic / axillary hair",
      "T normal / ↑ · ↑LH (no receptor feedback)",
      "Primary amenorrhea in a well-developed girl", [["Cryptorchidism ›", "body-organs", "crypt"]]],
    ["5α-reductase deficiency", ["r3", "Repro 3 · LO4"],
      "46,XY · SRD5A2 defect (AR)", "Testes",
      "Male internal tract (T-driven); no Müllerian", "Female-appearing at birth → virilizes at puberty",
      "T normal / ↑ · ↓DHT · ↑T:DHT",
      "Voice deepens, phallus grows, testes descend at puberty", [["DHT in BPH ›", "body-organs", "bph"]]],
    ["Aromatase deficiency", ["r3", "Repro 3 · LO4"],
      "46,XX or 46,XY · CYP19A1 defect (AR)", "Ovaries / testes",
      "Normal for karyotype", "46,XX: ambiguous at birth, no breasts, primary amenorrhea",
      "↓Estrogen · ↑Androgens",
      "Tall (late epiphyseal closure), insulin resistance, fatty liver", []],
    ["Kallmann syndrome", ["r3", "Repro 3 · LO3"],
      "46,XY or XX · GnRH neurons fail to migrate from the olfactory placode", "Small, immature",
      "Normal for karyotype", "Failure to start or finish puberty",
      "↓GnRH · ↓FSH / LH · ↓T or ↓E",
      "Hypogonadotropic hypogonadism + anosmia; undescended testes", [["Cryptorchidism ›", "body-organs", "crypt"]]],
    ["47,XYY (Jacobs)", ["r3", "Repro 3 · LO2"],
      "Paternal meiosis II nondisjunction (YY sperm)", "Normal testes",
      "Normal male", "Normal male", "Normal T",
      "Tall, severe acne; fertility normal", [["vs Klinefelter ›", "body-organs", "kline"]]]
  ];

  const st = { cat: "all", q: "", blur: false };
  let root;

  const links = L => L.length ? `<div class="mx-links">${L.map(([t, v, a]) => `<button class="mx-go" data-go="${v}" data-a="${a}">${t}</button>`).join("")}</div>` : "";
  const chip = c => `<span class="chip ${c[0]}">${c[1]}</span>`;
  const B = s => `<td class="mx-b">${s}</td>`;

  function html() {
    const endoRows = ENDO.map(([n, c, d, h, k, L]) => `<tr data-cat="endo"><td class="mx-n"><b>${n}</b>${chip(c)}${links(L)}</td>${B(d)}${B(`<b class="mx-arw">${h}</b>`)}${B(k)}</tr>`).join("");
    const dsdRows = DSD.map(([n, c, kd, g, i, e, h, k, L]) => `<tr data-cat="repro"><td class="mx-n"><b>${n}</b>${chip(c)}${links(L)}</td>${B(kd)}${B(g)}${B(i)}${B(e)}${B(`<b class="mx-arw">${h}</b>`)}${B(k)}</tr>`).join("");
    return `<h3>Master pathology &amp; DSD reference matrix <span class="chip">Endo 1–4 · Repro 1–3</span></h3>
      <p class="note">Every lecture condition that is not a pill in Body &amp; Organs. Defect → hormone arrows → classic clue.</p>
      <div class="mx-ctrl">
        <div class="seg" id="mxCat">${[["all", "All"], ["endo", "Endocrine"], ["repro", "DSDs / Repro"]].map(([k, s]) => `<button data-c="${k}">${s}</button>`).join("")}</div>
        <input type="search" id="mxQ" class="mx-q" placeholder="Search: e.g. AMH, ↓TSH, anosmia…" aria-label="Search the matrix">
        <div class="tg mx-tg" id="mxBlur"><span>Blur to self-test<small>Click a cell to reveal it</small></span><span class="sw"></span></div>
        <span class="note" id="mxCount"></span>
      </div>
      <div class="mx-sec" data-sec="endo"><div class="mx-sub">Remaining endocrine conditions</div>
        <div class="tablewrap"><table class="sheet mx-tab"><tr><th>Condition</th><th>Defect</th><th>Hormone arrows</th><th>Classic clue</th></tr>${endoRows}</table></div>
        <p class="note mx-none" hidden>No endocrine matches.</p></div>
      <div class="mx-sec" data-sec="repro"><div class="mx-sub">Disorders of sexual development — compared</div>
        <div class="tablewrap"><table class="sheet mx-tab mx-dsd"><tr><th>Condition</th><th>Karyotype · defect</th><th>Gonads</th><th>Internal ducts</th><th>External · puberty</th><th>Hormones</th><th>Classic clue</th></tr>${dsdRows}</table></div>
        <p class="note mx-none" hidden>No DSD matches.</p></div>`;
  }

  const norm = s => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[₀-₉]/g, d => "0123456789"["₀₁₂₃₄₅₆₇₈₉".indexOf(d)]);

  function apply() {
    root.querySelectorAll("#mxCat button").forEach(b => b.classList.toggle("on", b.dataset.c === st.cat));
    root.querySelector("#mxBlur").classList.toggle("on", st.blur);
    root.classList.toggle("mx-blur", st.blur);
    const q = norm(st.q.trim());
    let shown = 0;
    root.querySelectorAll(".mx-sec").forEach(sec => {
      const on = st.cat === "all" || sec.dataset.sec === st.cat;
      sec.hidden = !on;
      let n = 0;
      sec.querySelectorAll("tr[data-cat]").forEach(tr => {
        const hit = !q || norm(tr.textContent).includes(q);
        tr.hidden = !hit; if (hit && on) n++;
      });
      sec.querySelector(".mx-none").hidden = n > 0;
      sec.querySelector(".tablewrap").hidden = n === 0;
      shown += n;
    });
    root.querySelector("#mxCount").textContent = `${shown} of ${ENDO.length + DSD.length}`;
  }

  function go(view, arg) {
    location.hash = "#" + view;
    setTimeout(() => {
      if (view === "body-organs" && typeof BodyOrgans !== "undefined" && BodyOrgans._open) { const [k, v] = arg.split(":"); BodyOrgans._open(k, v); }
      if (view === "steroid-flow") { const b = document.querySelector(`#sfMode button[data-v="${arg}"]`); if (b) b.click(); }
      if (view === "cortisol-loop") { const b = document.querySelector(`#hpPat button[data-v="${arg}"]`); if (b) b.click(); }
    }, 60);
  }

  function init() {
    root = document.getElementById("mxRoot");
    if (!root) return;
    root.innerHTML = html();
    root.querySelectorAll("#mxCat button").forEach(b => b.onclick = () => { st.cat = b.dataset.c; apply(); });
    root.querySelector("#mxQ").oninput = e => { st.q = e.target.value; apply(); };
    root.querySelector("#mxBlur").onclick = () => { st.blur = !st.blur; root.querySelectorAll(".mx-rev").forEach(c => c.classList.remove("mx-rev")); apply(); };
    root.addEventListener("click", e => {
      const g = e.target.closest(".mx-go");
      if (g) { go(g.dataset.go, g.dataset.a); return; }
      const c = e.target.closest("td.mx-b");
      if (c && st.blur) c.classList.toggle("mx-rev");
    });
    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  return { _st: st, _apply: apply };
})();
