/* =====================================================================
   Body & Organs — self-initialising tab (#boRoot).
   Left: body silhouette that morphs per condition (CSS transitions keyed
   on data-st). Right: zoomed organ inset (data-n / data-p styles swapped
   by the Normal ↔ Pathology toggle) + a 3-line exam card.
   Controls: condition pill bar · compare toggle · Blind quiz switch.
   ===================================================================== */
const BodyOrgans = (() => {
  const COND = [
    ["normal", "Normal"], ["graves", "Graves'"], ["hashi", "Hashimoto's"], ["cushing", "Cushing's"],
    ["addison", "Addison's"], ["acro", "Acromegaly"], ["cah", "CAH (21-OH)"], ["hpth", "Primary HyperPTH"], ["bph", "BPH"]
  ];
  const NAME = Object.fromEntries(COND);

  // ---------- Exam cards ----------
  const CARD = {
    normal: { lec: ["n1", "All axes"], shift: "Feedback intact · every axis in range",
      why: "Each target hormone feeds back on its trophic hormone, which holds organ size and output steady.",
      clues: ["Pick a condition above", "or click a glowing organ"] },
    graves: { lec: ["n2", "Endo 2 · LO3"], shift: "↓TSH · ↑T₃/T₄ · +TSI",
      why: "TSI binds and stimulates the TSH receptor, so the whole gland grows and overproduces T₃/T₄, which suppresses pituitary TSH.",
      clues: ["Diffuse goiter", "Exophthalmos", "Tachycardia, palpitations", "Heat intolerance, weight loss"] },
    hashi: { lec: ["n2", "Endo 2 · LO3–4"], shift: "↓T₄/T₃ · ↑TSH · anti-TPO",
      why: "Autoimmune destruction lowers T₄/T₃; with feedback lost, TSH rises and its trophic effect enlarges the gland.",
      clues: ["Non-tender goiter", "Cold intolerance, weight gain", "↓HR, ↓cardiac output", "Myxedema facies"] },
    cushing: { lec: ["n3", "Endo 3 · LO4"], shift: "↑Cortisol · ACTH ↑ (pituitary/ectopic) or ↓ (adrenal/exogenous)",
      why: "Cortisol is catabolic in muscle and bone and moves fat centrally, so the limbs thin while face, neck and trunk fill out.",
      clues: ["Moon face, buffalo hump", "Purple striae", "Hyperglycemia, HTN", "Osteoporosis"] },
    addison: { lec: ["n3", "Endo 3 · LO4"], shift: "↓Cortisol · ↓Aldosterone · ↑ACTH (↑MSH)",
      why: "With the cortex destroyed, cortisol feedback is lost; excess POMC yields ACTH and MSH, which darken skin and mucosa.",
      clues: ["Hyperpigmentation", "Hypotension", "↑K⁺, metabolic acidosis", "Hypoglycemia, weight loss"] },
    acro: { lec: ["n1", "Endo 1 · LO4"], shift: "↑GH · ↑IGF-1 (somatotroph adenoma)",
      why: "After the epiphyses close, GH/IGF-1 drive periosteal and soft-tissue growth while the adenoma pushes up on the optic chiasm.",
      clues: ["Coarse features, big jaw/brow", "Large hands and feet", "Bitemporal hemianopia", "Insulin resistance"] },
    cah: { lec: ["n3", "Endo 3 · LO2"], shift: "↓Cortisol · ↓Aldo · ↑ACTH · ↑17-OHP · ↑Androgens",
      why: "A 21-hydroxylase block cuts cortisol, so unchecked ACTH enlarges both adrenals and shunts precursors into androgens.",
      clues: ["Salt wasting ↓Na⁺ ↑K⁺", "Virilized 46,XX newborn", "↑17-OHP marker", "Hypotension"] },
    hpth: { lec: ["n4", "Endo 4 · LO1d"], shift: "↑PTH · ↑Ca²⁺ · ↓PO₄³⁻",
      why: "An autonomous adenoma keeps secreting PTH despite high Ca²⁺, pulling calcium out of bone and into the urine.",
      clues: ["Kidney stones", "Osteoporosis, bone pain", "Constipation", "Hypophosphatemia"] },
    bph: { lec: ["r2", "Repro 2 · LO1c"], shift: "Testosterone → DHT (5α-reductase) · ↑prostate growth",
      why: "DHT drives hyperplasia of prostate glands and stroma, and the prostate surrounds the urethra, so it narrows.",
      clues: ["Older man, weak stream", "Urinary obstruction", "Absent after castration", "5α-reductase inhibitor"] }
  };

  // ---------- Body callouts: [side, y, text, tx, ty, kind]  kind: "" finding · "hx" hormone ----------
  const ORGANS = [
    ["L", 48, "Pituitary", 220, 56], ["L", 120, "Thyroid", 213, 124], ["L", 186, "Heart", 232, 186],
    ["L", 220, "Pancreas", 214, 228], ["L", 252, "Adrenals", 202, 250], ["L", 392, "Bone", 200, 390],
    ["R", 74, "Eyes", 231, 70], ["R", 132, "Parathyroid", 229, 130], ["R", 268, "Kidneys", 238, 266],
    ["R", 318, "Hands", 292, 332], ["R", 362, "Prostate", 222, 336], ["R", 520, "Feet", 246, 528]
  ];
  const CALL = {
    graves: [["L", 48, "↓TSH (suppressed)", 220, 56, "hx"], ["L", 120, "Diffuse goiter", 210, 124], ["L", 186, "Tachycardia", 232, 186],
      ["R", 74, "Exophthalmos", 232, 70], ["R", 132, "+TSI → TSH receptor", 228, 124, "hx"]],
    hashi: [["L", 48, "Pituitary", 220, 56], ["L", 92, "↑TSH trophic drive", 220, 96, "hx"], ["L", 132, "Non-tender goiter", 210, 126],
      ["R", 76, "Puffy face · myxedema", 232, 78], ["R", 186, "Slow heart · cold", 238, 186]],
    cushing: [["L", 70, "Moon face", 198, 76], ["R", 136, "Buffalo hump", 244, 138], ["L", 212, "Thin arms (wasting)", 165, 210],
      ["R", 240, "↑Cortisol", 238, 250, "hx"], ["R", 276, "Central obesity", 266, 282], ["R", 306, "Purple striae", 262, 300],
      ["L", 392, "Osteoporosis", 200, 390], ["L", 456, "Thin legs", 196, 456]],
    addison: [["L", 48, "↑ACTH / MSH pulses", 220, 56, "hx"], ["R", 92, "Gums", 222, 91], ["L", 240, "Elbows", 160, 239],
      ["R", 252, "Cortex destroyed", 238, 250], ["L", 330, "Palmar creases", 148, 333], ["R", 432, "Knees", 241, 432]],
    acro: [["L", 48, "Pituitary adenoma", 220, 56], ["R", 62, "Bitemporal hemianopia", 232, 70], ["R", 98, "Big jaw + brow", 232, 100],
      ["L", 84, "↑GH → ↑IGF-1", 216, 60, "hx"], ["L", 332, "Large hands", 148, 334], ["R", 520, "Large feet", 248, 530]],
    cah: [["L", 48, "↑ACTH (no feedback)", 220, 56, "hx"], ["L", 252, "Bilateral hyperplasia", 202, 250],
      ["R", 240, "↑17-OHP · ↑androgens", 238, 248, "hx"], ["R", 274, "Salt wasting ↓Na⁺ ↑K⁺", 240, 268, "hx"]],
    hpth: [["L", 132, "↑PTH", 229, 131, "hx"], ["R", 132, "Parathyroid adenoma", 230, 131], ["R", 268, "Kidney stone", 241, 269],
      ["L", 392, "Osteoporotic bone", 200, 390], ["L", 300, "↑Ca²⁺ · ↓PO₄³⁻", 236, 270, "hx"]],
    bph: [["R", 312, "Distended bladder", 224, 318], ["R", 350, "Enlarged prostate", 224, 336],
      ["L", 340, "Urethra compressed", 218, 340], ["L", 300, "T → DHT", 220, 330, "hx"]]
  };

  // Organ hotspots → conditions (a repeat click cycles through them)
  const HOT = { pit: ["acro"], eye: ["graves"], thy: ["graves", "hashi"], heart: ["graves", "hashi"], pth: ["hpth"],
    adr: ["addison", "cah", "cushing"], kid: ["hpth"], panc: ["cushing"], abd: ["cushing"], hand: ["acro"], foot: ["acro"],
    bone: ["hpth", "cushing"], mouth: ["addison"], pros: ["bph"] };
  const REL = { graves: ["thy", "eye", "heart"], hashi: ["thy", "heart"], cushing: ["abd", "bone"], addison: ["adr", "mouth"],
    acro: ["pit", "hand", "foot"], cah: ["adr"], hpth: ["pth", "kid", "bone"], bph: ["pros"] };

  // ---------- Body SVG ----------
  const SKIN = `class="bo-skin bo-m"`;
  function bodySVG() {
    const arm = (rot, px, rx) => `
      <g transform="rotate(${rot} ${px} 150)">
        <rect class="bo-skin bo-m bo-limb" x="${rx}" y="148" width="18" height="176" rx="9"/>
        <ellipse class="bo-skin bo-m bo-hand bo-hot" data-o="hand" cx="${rx + 9}" cy="334" rx="10" ry="15"/>
        <circle class="bo-pig bo-m" cx="${rx + 9}" cy="240" r="6"/>
        <ellipse class="bo-pig bo-m" cx="${rx + 9}" cy="337" rx="4" ry="8"/>
      </g>`;
    const stria = x => [0, 9, 18].map(d => `<path class="bo-stri bo-m" d="M${x} ${278 + d} q${x > 220 ? 6 : -6} 4 ${x > 220 ? 3 : -3} 11"/>`).join("");
    return `<svg class="bo-svg" id="boBody" viewBox="-40 0 520 560" role="img" aria-label="Body silhouette with endocrine organs">
      <defs>
        <marker id="boArE" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="var(--e)"/></marker>
        <marker id="boArA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="var(--apc)"/></marker>
      </defs>
      <rect class="bo-skin bo-m bo-limb" x="186" y="330" width="28" height="190" rx="13"/>
      <rect class="bo-skin bo-m bo-limb" x="226" y="330" width="28" height="190" rx="13"/>
      <ellipse class="bo-skin bo-m bo-foot bo-hot" data-o="foot" cx="195" cy="528" rx="17" ry="8"/>
      <ellipse class="bo-skin bo-m bo-foot bo-hot" data-o="foot" cx="245" cy="528" rx="17" ry="8"/>
      <circle class="bo-pig bo-m" cx="200" cy="432" r="6"/><circle class="bo-pig bo-m" cx="240" cy="432" r="6"/>
      ${arm(8, 172, 163)}${arm(-8, 268, 259)}
      <ellipse class="bo-skin bo-m bo-pad" cx="220" cy="134" rx="20" ry="9"/>
      <path ${SKIN} d="M208 136 L232 136 Q262 140 272 152 L266 230 Q258 270 256 300 L260 345 L180 345 L184 300 Q182 270 174 230 L168 152 Q178 140 208 136 Z"/>
      <ellipse class="bo-skin bo-m bo-abd bo-hot" data-o="abd" cx="220" cy="288" rx="34" ry="34"/>
      ${stria(256)}${stria(184)}
      <ellipse class="bo-skin bo-m bo-pad" cx="197" cy="140" rx="13" ry="8"/>
      <ellipse class="bo-skin bo-m bo-pad" cx="243" cy="140" rx="13" ry="8"/>
      <rect ${SKIN} x="208" y="96" width="24" height="46"/>
      <ellipse class="bo-skin bo-m bo-head" cx="220" cy="66" rx="28" ry="34"/>
      <ellipse class="bo-skin bo-m bo-jaw" cx="220" cy="92" rx="18" ry="10"/>
      <path class="bo-brain" d="M197 50 Q220 28 243 50"/>
      <path class="bo-brow bo-m" d="M202 61 Q209 57 216 61 M224 61 Q231 57 238 61"/>
      <g class="bo-m bo-eye bo-hot" data-o="eye"><circle class="bo-scl bo-m" cx="209" cy="70" r="5.5"/><circle class="bo-iris" cx="209" cy="70" r="2.8"/></g>
      <g class="bo-m bo-eye bo-hot" data-o="eye"><circle class="bo-scl bo-m" cx="231" cy="70" r="5.5"/><circle class="bo-iris" cx="231" cy="70" r="2.8"/></g>
      <ellipse class="bo-puff bo-m" cx="209" cy="78" rx="6.5" ry="3"/><ellipse class="bo-puff bo-m" cx="231" cy="78" rx="6.5" ry="3"/>
      <ellipse class="bo-pig bo-m bo-hot" data-o="mouth" cx="220" cy="91" rx="7" ry="2.6"/>
      <path class="bo-mouth" d="M212 90 Q220 94 228 90"/>
      <circle class="bo-ring" cx="220" cy="56" r="5"/>
      <circle class="bo-m bo-pit bo-hot" data-o="pit" cx="220" cy="56" r="4"/>
      <g class="bo-m bo-thy bo-hot" data-o="thy"><ellipse cx="213" cy="124" rx="6" ry="9"/><ellipse cx="227" cy="124" rx="6" ry="9"/><rect x="213" y="125" width="14" height="5" rx="2"/></g>
      <circle class="bo-pth" cx="211" cy="119" r="1.8"/><circle class="bo-pth" cx="229" cy="119" r="1.8"/><circle class="bo-pth" cx="211" cy="130" r="1.8"/>
      <circle class="bo-pth bo-m bo-pth4 bo-hot" data-o="pth" cx="229" cy="130" r="1.8"/>
      <path class="bo-m bo-heart bo-hot" data-o="heart" d="M232 196 C212 182 220 170 228 174 C230 175 232 177 232 179 C232 177 234 175 236 174 C244 170 252 182 232 196 Z"/>
      <ellipse class="bo-panc bo-hot" data-o="panc" cx="222" cy="228" rx="17" ry="5" transform="rotate(-10 222 228)"/>
      <ellipse class="bo-kid bo-hot" data-o="kid" cx="202" cy="266" rx="8" ry="13"/><ellipse class="bo-kid bo-hot" data-o="kid" cx="238" cy="266" rx="8" ry="13"/>
      <path class="bo-m bo-adr bo-hot" data-o="adr" d="M195 254 L202 243 L209 254 Z"/><path class="bo-m bo-adr bo-hot" data-o="adr" d="M231 254 L238 243 L245 254 Z"/>
      <path class="bo-m bo-stone" d="M237 268 l3 -3 l3 2 l-1 4 l-4 0 z"/>
      <rect class="bo-m bo-femur bo-hot" data-o="bone" x="196" y="352" width="8" height="78" rx="4"/>
      <ellipse class="bo-m bo-blad bo-hot" data-o="pros" cx="220" cy="320" rx="10" ry="8"/>
      <circle class="bo-m bo-pros bo-hot" data-o="pros" cx="220" cy="335" r="5.5"/>
      <path class="bo-arw tsh flow" d="M220 62 L220 112" marker-end="url(#boArE)"/>
      <path class="bo-arw acth flow" d="M218 62 Q212 160 203 240" marker-end="url(#boArA)"/>
      <path class="bo-arw acth flow" d="M222 62 Q228 160 237 240" marker-end="url(#boArA)"/>
      <g id="boLab"></g>
    </svg>`;
  }

  // ---------- Insets (viewBox 0 0 420 240). data-n / data-p = style for Normal / Pathology ----------
  const T = (x, y, s, cls, a) => `<text x="${x}" y="${y}" class="${cls || "bo-t"}" text-anchor="${a || "middle"}">${s}</text>`;
  const FX = (x, y, s, a) => `<text x="${x}" y="${y}" class="bo-fx bo-m" data-n="opacity:0" data-p="opacity:1" text-anchor="${a || "middle"}">${s}</text>`;
  const HX = (x, y, s, a) => `<text x="${x}" y="${y}" class="bo-hx bo-m" data-n="opacity:0" data-p="opacity:1" text-anchor="${a || "middle"}">${s}</text>`;
  const DIV = x => `<line x1="${x}" y1="14" x2="${x}" y2="226" class="bo-div"/>`;
  const dots = (path, n, color, dur, pn, pp) => Array.from({ length: n }, (_, i) =>
    `<circle r="3.2" fill="${color}" class="bo-m" data-n="opacity:${pn}" data-p="opacity:${pp}"><animateMotion dur="${dur}s" begin="${(-i * dur / n).toFixed(2)}s" repeatCount="indefinite" path="${path}"/></circle>`).join("");
  const thyroid = (cx, cy, n, p, extra) => `<g class="bo-m" style="transform-box:view-box;transform-origin:${cx}px ${cy}px" data-n="${n}" data-p="${p}">
      <ellipse cx="${cx - 24}" cy="${cy}" rx="20" ry="40"/><ellipse cx="${cx + 24}" cy="${cy}" rx="20" ry="40"/><rect x="${cx - 24}" y="${cy + 4}" width="48" height="14" rx="6"/>${extra || ""}</g>`;
  const trachea = (cx, y0, y1) => `<rect x="${cx - 12}" y="${y0}" width="24" height="${y1 - y0}" rx="8" class="bo-trach"/>` +
    Array.from({ length: Math.floor((y1 - y0) / 16) }, (_, i) => `<line x1="${cx - 12}" x2="${cx + 12}" y1="${y0 + 10 + i * 16}" y2="${y0 + 10 + i * 16}" class="bo-div"/>`).join("");
  let clipN = 0;
  const trab = (x0, y0, w, h, nW, pW, k) => {
    const id = "boClip" + (++clipN);
    let s = `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="12"/></clipPath><g clip-path="url(#${id})">`;
    for (let i = 0; i < k; i++) {
      const x = x0 + 10 + i * (w - 20) / (k - 1);
      const lose = i % 3 === 1 ? ";opacity:.12" : "";
      s += `<line x1="${x - 14}" y1="${y0 + 10}" x2="${x + 14}" y2="${y0 + h - 10}" class="bo-trab bo-m" data-n="stroke-width:${nW}" data-p="stroke-width:${pW}${lose}"/>`;
      s += `<line x1="${x + 14}" y1="${y0 + 10}" x2="${x - 14}" y2="${y0 + h - 10}" class="bo-trab bo-m" data-n="stroke-width:${nW}" data-p="stroke-width:${pW}${i % 3 === 2 ? ";opacity:.12" : ""}"/>`;
    }
    return s + "</g>";
  };
  const heartPath = "M0 22 C-26 4 -16 -14 -6 -9 C-3 -7 0 -4 0 -1 C0 -4 3 -7 6 -9 C16 -14 26 4 0 22 Z";
  const wavyDome = (cx, by, w, h) => {
    const pts = []; const N = 40;
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = Math.PI * t;
      const r = 1 + 0.09 * Math.sin(t * Math.PI * 14);
      pts.push([cx - Math.cos(a) * w * r, by - Math.sin(a) * h * r]);
    }
    return "M" + pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" L") + " Z";
  };

  const INSET = {
    normal: { title: "Zoom", svg: () => `${T(210, 112, "Pick a condition, or click a glowing organ on the body.", "bo-t")}${T(210, 134, "The close-up of the affected organ appears here.", "bo-t")}` },

    graves: { title: "Zoom · thyroid + orbit (side view)", svg: () => `
      ${T(110, 20, "Thyroid")}${trachea(110, 32, 212)}
      ${thyroid(110, 122, "transform:scale(1);fill:var(--a)", "transform:scale(1.42);fill:color-mix(in srgb,var(--bad) 55%,var(--a))")}
      ${[[22, 60], [198, 62], [22, 180], [198, 182]].map(([x, y]) => `<g transform="translate(${x} ${y})"><g class="bo-m" data-n="opacity:0" data-p="opacity:1"><path class="bo-ab" d="M0 9 L0 1 M0 1 L-6 -7 M0 1 L6 -7"/></g></g>`).join("")}
      ${HX(22, 44, "TSI")}${HX(198, 44, "↑T₃/T₄")}
      ${FX(110, 232, "Diffuse goiter")}
      ${DIV(232)}
      ${T(326, 20, "Orbit (side view)")}
      <path d="M296 62 Q252 124 296 186" class="bo-bone" stroke-width="9"/>
      <ellipse cx="292" cy="124" rx="16" ry="30" class="bo-fat bo-m" style="transform-box:view-box;transform-origin:276px 124px" data-n="transform:scale(1)" data-p="transform:scale(2,1.2)"/>
      <g class="bo-m" data-n="transform:translateX(0)" data-p="transform:translateX(24px)">
        <circle cx="320" cy="124" r="26" class="bo-globe"/><circle cx="343" cy="124" r="8" class="bo-irisin"/></g>
      <path d="M352 92 Q362 108 354 116 M354 132 Q362 140 352 156" class="bo-lid"/>
      ${FX(326, 232, "Exophthalmos")}` },

    hashi: { title: "Zoom · thyroid + heart", svg: () => `
      <circle cx="34" cy="38" r="11" fill="var(--e)"/>${T(34, 18, "Pituitary")}
      <path d="M46 44 Q92 50 98 88" class="bo-arwin flow bo-m" stroke="var(--e)" data-n="stroke-width:2;opacity:.5" data-p="stroke-width:4.5;opacity:1"/>
      ${dots("M46 44 Q92 50 98 88", 4, "var(--e)", 1.4, 0, 1)}
      ${HX(34, 70, "↑TSH")}
      ${T(150, 20, "Thyroid")}${trachea(150, 32, 212)}
      ${thyroid(150, 128, "transform:scale(1);fill:var(--a)", "transform:scale(1.32);fill:color-mix(in srgb,var(--a) 40%,var(--panel2))",
        [[-30, -20], [-18, 8], [-28, 26], [-20, -2], [24, -18], [30, 6], [18, 24], [26, 32], [-6, 10], [6, 12]].map(([dx, dy]) =>
          `<circle cx="${150 + dx}" cy="${128 + dy}" r="3.2" fill="var(--accent)" class="bo-m" data-n="opacity:0" data-p="opacity:.9"/>`).join(""))}
      ${FX(150, 232, "Non-tender goiter · lymphocytes")}
      ${DIV(280)}
      ${T(350, 20, "Heart")}
      <g transform="translate(350 112) scale(2.8)"><path d="${heartPath}" class="bo-beat bo-m" data-n="animation-duration:.9s;fill:var(--bad)" data-p="animation-duration:1.9s;fill:color-mix(in srgb,var(--bad) 50%,var(--accent))"/></g>
      ${FX(350, 214, "↓HR · ↓CO")}${FX(350, 232, "Cold intolerance")}` },

    cushing: { title: "Zoom · trabecular bone", svg: () => `
      ${T(210, 20, "Trabecular bone (vertebra)")}
      <rect x="40" y="34" width="340" height="150" rx="18" class="bo-marrow"/>
      ${trab(40, 34, 340, 150, 5, 1.6, 10)}
      <rect x="40" y="34" width="340" height="150" rx="18" class="bo-cortex bo-m" data-n="stroke-width:14" data-p="stroke-width:4"/>
      ${FX(110, 208, "Thin cortex")}${FX(310, 208, "Lost trabeculae")}
      ${HX(210, 232, "↑Cortisol → ↓bone formation, ↑resorption")}` },

    addison: { title: "Zoom · adrenal cross-section", svg: () => `
      ${T(140, 20, "Adrenal gland")}
      <path d="M14 34 L54 76" class="bo-arwin flow" stroke="var(--apc)" stroke-width="3"/>
      ${dots("M14 34 L54 76", 3, "var(--apc)", 1.1, .35, 1)}
      ${HX(18, 26, "↑ACTH", "start")}
      <ellipse cx="140" cy="132" rx="122" ry="80" class="bo-cap"/>
      <ellipse cx="140" cy="132" rx="120" ry="78" class="bo-m" style="transform-box:view-box;transform-origin:140px 132px;fill:color-mix(in srgb,var(--a) 70%,var(--panel2))" data-n="transform:scale(1);opacity:1" data-p="transform:scale(.62);opacity:.45"/>
      <ellipse cx="140" cy="132" rx="106" ry="68" class="bo-m" style="transform-box:view-box;transform-origin:140px 132px;fill:var(--warn)" data-n="transform:scale(1);opacity:1" data-p="transform:scale(.6);opacity:.45"/>
      <ellipse cx="140" cy="132" rx="72" ry="46" class="bo-m" style="transform-box:view-box;transform-origin:140px 132px;fill:var(--b)" data-n="transform:scale(1);opacity:1" data-p="transform:scale(.72);opacity:.45"/>
      <ellipse cx="140" cy="132" rx="48" ry="28" fill="var(--e)"/>
      ${[[60, 100], [80, 178], [210, 92], [226, 166], [40, 140], [160, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="var(--accent)" class="bo-m" data-n="opacity:0" data-p="opacity:.9"/>`).join("")}
      ${[["color-mix(in srgb,var(--a) 70%,var(--panel2))", "Glomerulosa"], ["var(--warn)", "Fasciculata"], ["var(--b)", "Reticularis"], ["var(--e)", "Medulla"]]
        .map(([c, s], i) => `<rect x="286" y="${46 + i * 22}" width="11" height="11" rx="2" fill="${c}"/>${T(304, 56 + i * 22, s, "bo-t", "start")}`).join("")}
      ${HX(350, 160, "↓Cortisol")}${HX(350, 180, "↓Aldosterone")}
      ${FX(140, 232, "Cortex destroyed (autoimmune)")}` },

    acro: { title: "Zoom · pituitary (side view) + visual fields", svg: () => `
      ${T(150, 20, "Pituitary (side view)")}
      ${T(150, 58, "Hypothalamus")}
      <line x1="150" y1="66" x2="150" y2="172" stroke="var(--e)" stroke-width="5"/>
      <g class="bo-m" data-n="transform:translateY(0);stroke:var(--t)" data-p="transform:translateY(-12px);stroke:var(--bad)">
        <path d="M108 104 L192 132 M108 132 L192 104" stroke-width="7" fill="none" stroke-linecap="round"/></g>
      ${T(8, 98, "Optic chiasm", "bo-t", "start")}
      <path d="M8 170 L62 170 Q62 220 150 220 Q238 220 238 170 L284 170" class="bo-bone" stroke-width="9"/>
      ${T(8, 236, "Sella turcica", "bo-t", "start")}
      <ellipse cx="150" cy="192" rx="42" ry="22" fill="var(--e)" opacity=".55"/>
      <circle cx="150" cy="196" r="16" class="bo-m" style="transform-box:view-box;transform-origin:150px 212px;fill:color-mix(in srgb,var(--bad) 70%,var(--e))" data-n="transform:scale(.55)" data-p="transform:scale(2.9)"/>
      ${FX(8, 128, "Adenoma", "start")}${HX(8, 144, "↑GH", "start")}
      ${DIV(292)}
      ${T(356, 52, "Visual fields")}
      <circle cx="326" cy="100" r="25" class="bo-field"/><circle cx="386" cy="100" r="25" class="bo-field"/>
      <path d="M326 75 A25 25 0 0 0 326 125 Z" class="bo-m bo-blk" data-n="opacity:0" data-p="opacity:.85"/>
      <path d="M386 75 A25 25 0 0 1 386 125 Z" class="bo-m bo-blk" data-n="opacity:0" data-p="opacity:.85"/>
      ${T(326, 142, "L eye")}${T(386, 142, "R eye")}
      ${FX(356, 176, "Bitemporal")}${FX(356, 192, "hemianopia")}` },

    cah: { title: "Zoom · both adrenals", svg: () => `
      <circle cx="210" cy="28" r="11" fill="var(--e)"/>${T(228, 32, "Pituitary", "bo-t", "start")}
      ${["M200 40 Q130 46 106 74", "M220 40 Q290 46 314 74"].map(d => `<path d="${d}" class="bo-arwin flow bo-m" stroke="var(--apc)" data-n="stroke-width:2;opacity:.5" data-p="stroke-width:4;opacity:1"/>${dots(d, 4, "var(--apc)", 1, .3, 1)}`).join("")}
      ${HX(210, 64, "↑ACTH")}
      ${[100, 320].map(cx => `
        <ellipse cx="${cx}" cy="152" rx="34" ry="44" fill="var(--h)" opacity=".75"/>
        <g class="bo-m" style="transform-box:view-box;transform-origin:${cx}px 110px" data-n="transform:scale(1)" data-p="transform:scale(1.8)">
          <path d="M${cx - 30} 110 Q${cx} 78 ${cx + 30} 110 Z" fill="var(--apc)" class="bo-m" data-n="opacity:1" data-p="opacity:0"/>
          <path d="${wavyDome(cx, 110, 30, 30)}" fill="var(--apc)" class="bo-m" data-n="opacity:0" data-p="opacity:1"/>
        </g>`).join("")}
      ${T(8, 16, "Adrenals on kidneys", "bo-t", "start")}
      ${FX(210, 128, "Cerebriform")}${FX(210, 144, "hyperplasia")}
      ${[[80, "↑17-OHP"], [210, "↓Na⁺ · ↑K⁺"], [340, "↑Androgens"]].map(([x, s]) =>
        `<g class="bo-m bo-hxg" data-n="opacity:0" data-p="opacity:1"><rect x="${x - 50}" y="208" width="100" height="24" rx="12" class="bo-badge"/>${T(x, 225, s, "bo-hx")}</g>`).join("")}` },

    hpth: { title: "Zoom · parathyroid · kidney · bone", svg: () => `
      ${T(75, 20, "Parathyroids (back)")}
      <ellipse cx="53" cy="110" rx="18" ry="42" fill="var(--a)" opacity=".4"/><ellipse cx="97" cy="110" rx="18" ry="42" fill="var(--a)" opacity=".4"/>
      ${[[53, 82], [97, 82], [53, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="var(--t)"/>`).join("")}
      <circle cx="97" cy="140" r="6" class="bo-m" style="transform-box:view-box;transform-origin:97px 140px" data-n="transform:scale(1);fill:var(--t)" data-p="transform:scale(2.6);fill:color-mix(in srgb,var(--bad) 60%,var(--t))"/>
      ${FX(75, 200, "Adenoma")}${HX(75, 218, "↑PTH")}
      ${DIV(150)}
      ${T(212, 20, "Kidney")}
      <ellipse cx="212" cy="104" rx="34" ry="54" fill="var(--h)" opacity=".75"/><ellipse cx="222" cy="112" rx="12" ry="20" class="bo-pelvis"/>
      <path d="M224 158 L232 196" class="bo-ureter"/>
      ${dots("M224 132 L224 158 L232 196", 4, "var(--warn)", 1.3, 0, 1)}
      <path d="M216 112 l7 -7 l8 4 l-2 9 l-9 1 z" class="bo-m bo-stoneI" style="transform-box:view-box;transform-origin:222px 112px" data-n="transform:scale(.2);opacity:0" data-p="transform:scale(1);opacity:1"/>
      ${FX(212, 218, "Ca²⁺ stone")}
      ${DIV(276)}
      ${T(346, 20, "Bone")}
      <rect x="302" y="40" width="88" height="130" rx="12" class="bo-marrow"/>${trab(302, 40, 88, 130, 4, 1.4, 4)}
      <rect x="302" y="40" width="88" height="130" rx="12" class="bo-cortex bo-m" data-n="stroke-width:10" data-p="stroke-width:3"/>
      ${FX(346, 200, "Resorption")}${HX(346, 218, "↑Ca²⁺ · ↓PO₄³⁻")}` },

    bph: { title: "Zoom · bladder neck + prostate", svg: () => `
      <ellipse cx="200" cy="66" rx="72" ry="44" class="bo-bladder bo-m" data-n="stroke-width:3" data-p="stroke-width:9"/>
      <ellipse cx="200" cy="150" rx="46" ry="34" class="bo-m" style="transform-box:view-box;transform-origin:200px 150px;fill:color-mix(in srgb,var(--b) 70%,var(--panel2))" data-n="transform:scale(1)" data-p="transform:scale(1.6,1.45)"/>
      <rect x="193" y="104" width="14" height="128" class="bo-m bo-ureth" style="transform-box:view-box;transform-origin:200px 168px" data-n="transform:scaleX(1)" data-p="transform:scaleX(.3)"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="200" cy="110" r="3" class="bo-drip bo-m" style="animation-delay:${-i * .3}s" data-n="animation-duration:1.2s;opacity:1" data-p="animation-duration:3.4s;opacity:${i % 2 ? 0 : 1}"/>`).join("")}
      ${T(8, 70, "Bladder", "bo-t", "start")}<line x1="62" y1="66" x2="126" y2="66" class="bo-lead"/>
      ${T(8, 154, "Prostate", "bo-t", "start")}<line x1="66" y1="150" x2="150" y2="150" class="bo-lead"/>
      ${T(412, 226, "Urethra", "bo-t", "end")}<line x1="360" y1="222" x2="208" y2="222" class="bo-lead"/>
      ${FX(412, 60, "Thick bladder wall", "end")}${FX(412, 150, "Urethra narrowed", "end")}${FX(412, 168, "Weak stream", "end")}
      ${HX(8, 200, "T → DHT", "start")}${HX(8, 216, "(5α-reductase)", "start")}` }
  };

  // ---------- State ----------
  const st = { cond: "normal", path: true, blind: false, answered: false, wrong: [], cyc: {} };
  let root, body, inset, cardEl;

  function html() {
    return `<div class="card an-card">
      <div class="an-ctrl"><span class="note">Condition</span>
        <div class="seg bo-pills" id="boPills">${COND.map(([k, s]) => `<button data-v="${k}">${s}</button>`).join("")}</div></div>
      <div class="an-ctrl">
        <button class="btn bo-cmp" id="boCmp"></button>
        <div class="tg bo-tg" id="boBlind"><span>Blind quiz mode<small>Name and hormones hidden</small></span><span class="sw"></span></div>
      </div>
      <div class="bo-grid">
        <div class="stage bo-left">${bodySVG()}</div>
        <div class="bo-right">
          <div class="stage bo-inwrap"><div class="bo-intitle" id="boInTitle"></div><svg class="bo-in" id="boIn" viewBox="0 0 420 240"></svg></div>
          <div class="bo-card" id="boCard"></div>
        </div>
      </div>
    </div>`;
  }

  function applyMorph(scope, on) {
    scope.querySelectorAll("[data-n]").forEach(e => {
      if (e._base === undefined) e._base = e.getAttribute("style") || "";
      e.setAttribute("style", e._base + ";" + (on ? e.dataset.p : e.dataset.n));
    });
  }

  function shown() { return st.cond !== "normal" && st.path ? st.cond : "normal"; }

  function labels() {
    const g = body.querySelector("#boLab");
    const s = shown();
    const list = st.blind || s === "normal" ? ORGANS.map(o => o.concat(["org"])) : CALL[s];
    g.innerHTML = list.map(([side, y, txt, tx, ty, kind]) => {
      const L = side === "L", x = L ? 118 : 322, lx = L ? 124 : 316;
      return `<g class="fade-in"><line x1="${lx}" y1="${y - 4}" x2="${tx}" y2="${ty}" class="bo-lead"/><circle cx="${tx}" cy="${ty}" r="1.8" class="bo-dot"/>
        <text x="${x}" y="${y}" text-anchor="${L ? "end" : "start"}" class="${kind === "hx" ? "bo-hx bo-lbl" : kind === "org" ? "bo-t bo-lbl" : "bo-fx bo-lbl"}">${txt}</text></g>`;
    }).join("");
  }

  function relGlow() {
    body.querySelectorAll(".bo-hot").forEach(e => {
      const rel = !st.blind && st.cond !== "normal" && (REL[st.cond] || []).includes(e.dataset.o);
      e.classList.toggle("bo-rel", rel);
      e.classList.toggle("bo-idle", !st.blind && st.cond === "normal");
    });
  }

  function buildInset() {
    const def = INSET[st.cond];
    root.querySelector("#boInTitle").textContent = def.title;
    inset.innerHTML = def.svg();
    applyMorph(inset, false);
    inset.getBoundingClientRect();                       // commit the normal state so the morph animates
    requestAnimationFrame(() => applyMorph(inset, shown() !== "normal"));
  }

  function card() {
    const c = CARD[st.cond];
    if (st.blind && !st.answered) {
      cardEl.innerHTML = `<div class="bo-name">Mystery patient <span class="chip">Blind</span></div>
        <div class="bo-row"><span class="bo-k">Your task</span><span>Watch the body and the zoom, flip Normal ↔ Pathology, then pick the condition in the bar above.</span></div>
        ${st.wrong.length ? `<div class="bo-row"><span class="bo-k">Not it</span><span class="bo-tags">${st.wrong.map(w => `<span class="chip bo-no">${NAME[w]}</span>`).join("")}</span></div>` : ""}`;
      return;
    }
    cardEl.innerHTML = `<div class="bo-name">${st.blind ? "✓ " : ""}${NAME[st.cond]} <span class="chip ${c.lec[0]}">${c.lec[1]}</span></div>
      <div class="bo-row"><span class="bo-k">Hormone shift</span><span class="bo-shift">${c.shift}</span></div>
      <div class="bo-row"><span class="bo-k">Why it changes</span><span>${c.why}</span></div>
      <div class="bo-row"><span class="bo-k">Exam clues</span><span class="bo-tags">${c.clues.map(x => `<span class="chip">${x}</span>`).join("")}</span></div>
      ${st.blind ? `<div style="margin-top:10px"><button class="btn primary" id="boNext">Next mystery ›</button></div>` : ""}`;
    const nx = cardEl.querySelector("#boNext");
    if (nx) nx.onclick = deal;
  }

  function controls() {
    root.querySelectorAll("#boPills button").forEach(b => {
      const k = b.dataset.v;
      b.classList.toggle("on", !st.blind ? k === st.cond : st.answered && k === st.cond);
      b.classList.toggle("bo-ok", st.blind && st.answered && k === st.cond);
      b.classList.toggle("bo-bad", st.blind && st.wrong.includes(k));
    });
    const cmp = root.querySelector("#boCmp");
    cmp.disabled = st.cond === "normal";
    cmp.innerHTML = st.cond === "normal" ? "⇄ Normal ↔ Pathology" : st.path ? "⇄ Showing pathology" : "⇄ Showing normal";
    cmp.classList.toggle("primary", st.cond !== "normal" && st.path);
    root.querySelector("#boBlind").classList.toggle("on", st.blind);
    root.querySelector(".bo-left").parentElement.classList.toggle("bo-blind", st.blind && !st.answered);
  }

  function render(rebuildInset) {
    body.dataset.st = shown();
    labels(); relGlow(); controls(); card();
    if (rebuildInset) buildInset(); else applyMorph(inset, shown() !== "normal");
  }

  function select(k) {
    if (st.blind) {
      if (st.answered) return;
      if (k === st.cond) st.answered = true;
      else if (!st.wrong.includes(k)) st.wrong.push(k);
      render(false);
      return;
    }
    st.cond = k; st.path = true;
    render(true);
  }

  function deal() {
    const pool = COND.map(c => c[0]).filter(k => k !== "normal" && k !== st.cond);
    st.cond = pool[Math.floor(Math.random() * pool.length)];
    st.path = true; st.answered = false; st.wrong = [];
    render(true);
  }

  function init() {
    root = document.getElementById("boRoot");
    if (!root) return;
    root.innerHTML = html();
    body = root.querySelector("#boBody");
    inset = root.querySelector("#boIn");
    cardEl = root.querySelector("#boCard");
    root.querySelectorAll("#boPills button").forEach(b => b.onclick = () => select(b.dataset.v));
    root.querySelector("#boCmp").onclick = () => { if (st.cond === "normal") return; st.path = !st.path; render(false); };
    root.querySelector("#boBlind").onclick = () => {
      st.blind = !st.blind;
      if (st.blind) deal(); else { st.answered = false; st.wrong = []; render(false); }
    };
    body.addEventListener("click", e => {
      const h = e.target.closest(".bo-hot");
      if (!h || st.blind) return;
      const list = HOT[h.dataset.o]; if (!list) return;
      const i = list.indexOf(st.cond);
      select(list[(i + 1) % list.length]);
    });
    body.querySelectorAll(".bo-hot").forEach(h => {
      const t = document.createElementNS("http://www.w3.org/2000/svg", "title");
      t.textContent = "Show: " + HOT[h.dataset.o].map(k => NAME[k]).join(" / ");
      h.appendChild(t);
    });
    render(true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  return { _st: st, _select: select, _deal: deal };
})();
