/* =====================================================================
   Body & Organs — self-initialising tab (#boRoot).
   Left: body silhouette that morphs per condition (CSS transitions keyed
   on data-st). Right: zoomed organ inset (data-n / data-p styles swapped
   by the Normal ↔ Pathology toggle) + a 3-line exam card.
   Controls: condition pill bar · compare toggle · Blind quiz switch.
   ===================================================================== */
const BodyOrgans = (() => {
  // [key, pill label, category]  category: endo | repro ("" = always shown)
  const COND = [
    ["normal", "Normal", ""], ["graves", "Graves'", "endo"], ["hashi", "Hashimoto's", "endo"], ["cushing", "Cushing's", "endo"],
    ["addison", "Addison's", "endo"], ["acro", "Acromegaly", "endo"], ["cah", "CAH (21-OH)", "endo"], ["hpth", "Primary HyperPTH", "endo"],
    ["pheo", "Pheochromocytoma", "endo"], ["dm", "Diabetes (T1 / T2)", "endo"],
    ["bph", "BPH", "repro"], ["turner", "Turner (45,X)", "repro"], ["kline", "Klinefelter (47,XXY)", "repro"], ["crypt", "Cryptorchidism", "repro"]
  ];
  const NAME = Object.fromEntries(COND.map(c => [c[0], c[1]]));
  const CAT = Object.fromEntries(COND.map(c => [c[0], c[2]]));
  // Compare-variant sub-toggles shown inside the zoom: [key, pill label, full name]. The first is the default.
  const VARS = {
    graves: [["graves", "Graves' (diffuse)", "Graves' disease"], ["tmng", "Toxic multinodular", "Toxic multinodular goiter"]],
    acro: [["acro", "Acromegaly", "Acromegaly"], ["gig", "Gigantism", "Gigantism"], ["dwarf", "Dwarfism (↓GH)", "GH-deficient dwarfism"]],
    hpth: [["p", "Primary", "Primary HyperPTH"], ["s", "Secondary (CKD)", "Secondary HyperPTH (CKD)"], ["hypo", "HypoPTH", "Hypoparathyroidism"],
      ["rick", "Rickets / osteomalacia", "Rickets / osteomalacia"]],
    addison: [["add", "Addison's", "Addison's disease"], ["conn", "Conn's", "Conn's syndrome"]],
    cushing: [["pit", "Cushing's Disease (Pituitary)", "Cushing's disease (pituitary)"], ["adr", "Adrenal Adenoma (Primary)", "Adrenal adenoma (primary)"],
      ["ect", "Ectopic ACTH (Lung)", "Ectopic ACTH (small-cell lung)"], ["exo", "Exogenous Steroids", "Exogenous glucocorticoids"]],
    dm: [["t1", "Type 1", "Type 1 diabetes"], ["t2", "Type 2", "Type 2 diabetes"]]
  };
  // whole-figure stature change [scaleX, scaleY] about the feet (callout targets follow it)
  const FIGK = { turner: [1.03, .86], kline: [.94, 1.06], "acro:gig": [1.05, 1.06], "acro:dwarf": [.82, .78] };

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
    cushing: { lec: ["n3", "Endo 3 · LO4"], shift: "↓CRH · ↑ACTH · ↑Cortisol · High-Dose (8 mg) DXM: Suppresses cortisol",
      why: "An ACTH-secreting pituitary adenoma drives bilateral adrenal hyperplasia and excess cortisol, but retains partial negative feedback to high-dose dexamethasone.",
      clues: ["Most common endogenous cause", "Bilateral hyperplasia", "Suppresses on 8 mg DXM"] },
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
      clues: ["Older man, weak stream", "Urinary obstruction", "Absent after castration", "5α-reductase inhibitor"] },
    pheo: { lec: ["n3", "Endo 3 · LO6"], shift: "↑Epi / NE · ↑Urinary VMA",
      why: "A chromaffin tumor of the medulla (usually unilateral, benign) releases catecholamines in bursts, racing the heart and constricting arterioles; the cortex is untouched.",
      clues: ["Headache · HTN · palpitations", "Episodic sweating", "↑Urinary VMA", "Unilateral adrenal mass"] },
    "dm:t1": { lec: ["n4", "Endo 4 · LO2d"], shift: "↓↓Insulin · ↓C-peptide · ↑Glucose · ketones",
      why: "Autoimmune β-cell destruction leaves almost no insulin, so lipolysis runs on into ketoacidosis and glucose spills into the urine.",
      clues: ["Young, weight loss", "DKA · fruity breath", "Polyuria, polydipsia", "Hyperkalemia"] },
    "dm:t2": { lec: ["n4", "Endo 4 · LO2d"], shift: "Insulin resistance · ↑Insulin / C-peptide early · ↑Glucose",
      why: "Receptor and signaling defects blunt insulin's action, so β cells oversecrete until they fail; enough insulin remains to prevent early ketosis.",
      clues: ["Obesity, age ≥ 45", "Acanthosis nigricans", "Found on screening", "Eye · kidney · foot damage"] },
    turner: { lec: ["r3", "Repro 3 · LO2"], shift: "45,X · ↓Estrogen · ↑FSH / LH",
      why: "Without a second X the ovaries degenerate to streaks, so estrogen is low and FSH/LH escape feedback; the same loss disturbs growth, heart and kidney.",
      clues: ["Short stature, webbed neck", "Shield chest, wide-set nipples", "Bicuspid AV · coarctation", "Horseshoe kidney · amenorrhea"] },
    kline: { lec: ["r3", "Repro 3 · LO2"], shift: "47,XXY · ↓Testosterone · ↓Inhibin B · ↑FSH / LH",
      why: "Seminiferous tubules hyalinize and Leydig output falls, so low inhibin B and testosterone release FSH and LH; low testosterone leaves the epiphyses open longer.",
      clues: ["Tall, long limbs", "Small firm testes", "Gynecomastia", "Infertile"] },
    crypt: { lec: ["r3", "Repro 3 · LO5"], shift: "Testis arrested on its path · ↓Inhibin · ↑FSH",
      why: "A testis held at core body temperature cannot sustain spermatogenesis; descent after 6 months is unlikely, so orchiopexy is done at 6–18 months.",
      clues: ["Empty hemiscrotum", "↑Infertility (bilateral)", "↑Germ cell tumor risk", "Orchiopexy 6–18 mo"] },
    // ---- compare variants (key "cond:variant") ----
    "graves:tmng": { lec: ["n2", "Endo 2 · LO3"], shift: "↓TSH · ↑T₃/T₄ · TSI normal",
      why: "Discrete autonomous nodules hypersecrete thyroid hormone without TSH or antibody, so TSH is suppressed and the orbit is spared.",
      clues: ["Elderly", "Iodine-deficient area", "Lumpy, multinodular gland", "No exophthalmos"] },
    "acro:gig": { lec: ["n1", "Endo 1 · LO4"], shift: "↑GH · ↑IGF-1 (before epiphyseal closure)",
      why: "With the growth plates still open, GH/IGF-1 lengthen the long bones, so the child grows very tall in proportion.",
      clues: ["Child or teen", "Extreme linear growth", "Open epiphyses", "Pituitary adenoma"] },
    "acro:dwarf": { lec: ["n1", "Endo 1 · LO4"], shift: "↓GH · ↓IGF-1",
      why: "Without GH, IGF-1 stays low and the open growth plates add little length, so the child is short but proportionate.",
      clues: ["Short, proportionate", "Childhood onset", "Low IGF-1", "Treated with GH"] },
    "hpth:s": { lec: ["n4", "Endo 4 · LO1d"], shift: "↑PTH · ↓Ca²⁺ · ↑PO₄³⁻",
      why: "Failing kidneys retain phosphate and make little calcitriol, so Ca²⁺ falls and normal glands enlarge to push PTH up.",
      clues: ["Chronic kidney disease", "All four glands enlarged", "Renal bone disease", "Low Ca²⁺ despite high PTH"] },
    "hpth:hypo": { lec: ["n4", "Endo 4 · LO1d"], shift: "↓PTH · ↓Ca²⁺ · ↑PO₄³⁻",
      why: "With the glands removed or damaged (usually thyroid surgery) nothing pulls Ca²⁺ from bone or dumps phosphate: the mirror image of primary disease.",
      clues: ["After thyroid surgery", "Low Ca²⁺, high PO₄³⁻", "Mirror of primary", "Low bone turnover"] },
    "hpth:rick": { lec: ["n4", "Endo 4 · LO1d"], shift: "↓Vit D → ↓Ca²⁺ · ↓PO₄³⁻ · ↑PTH (2°)",
      why: "Too little Ca²⁺ and phosphate to mineralize new osteoid, so bone stays soft and bends — normal bone mass, unlike porous osteoporosis.",
      clues: ["Child: rickets, bowed legs", "Adult: osteomalacia", "Soft bone, bone pain", "vs osteoporosis: porous"] },
    "cushing:adr": { lec: ["n3", "Endo 3 · LO4"], shift: "↓CRH · ↓ACTH · ↑Cortisol · High-Dose (8 mg) DXM: No suppression",
      why: "An autonomous zona fasciculata tumor secretes cortisol independently, shutting off pituitary ACTH and causing atrophy of the healthy contralateral gland.",
      clues: ["ACTH-independent", "Unilateral adrenal mass", "Contralateral atrophy"] },
    "cushing:ect": { lec: ["n3", "Endo 3 · LO4"], shift: "↓CRH · ↑↑ACTH · ↑Cortisol · High-Dose (8 mg) DXM: No suppression",
      why: "A non-pituitary tumor (classically small-cell lung carcinoma) secretes massive unregulated ACTH that ignores dexamethasone feedback.",
      clues: ["Small-cell lung cancer", "Rapid onset", "Hyperpigmentation & hypokalemia"] },
    "cushing:exo": { lec: ["n3", "Endo 3 · LO4"], shift: "↓CRH · ↓ACTH · ↓Endogenous Cortisol (mimics tertiary on labs)",
      why: "Chronic high-dose glucocorticoids (e.g., prednisone) produce full Cushingoid features while suppressing the entire HPA axis and shrinking both adrenals.",
      clues: ["Most common cause overall", "Bilateral adrenal atrophy", "Must taper slowly to avoid adrenal crisis"] },
    "addison:conn": { lec: ["n3", "Endo 3 · LO4"], shift: "↑Aldo · ↓Renin · ↓K⁺ · ↑BP",
      why: "An autonomous zona glomerulosa adenoma drives collecting-duct ENaC and the Na⁺/K⁺ pump, retaining Na⁺ and water and wasting K⁺; high pressure shuts off renin.",
      clues: ["Hypertension", "Hypokalemia", "Metabolic alkalosis", "Low renin"] }
  };

  // ---------- Body callouts: [side, y, text, tx, ty, kind]  kind: "" finding · "hx" hormone ----------
  const ORGANS = [
    ["L", 48, "Pituitary", 220, 56], ["L", 120, "Thyroid", 213, 124], ["L", 186, "Heart", 232, 186],
    ["L", 220, "Pancreas", 214, 228], ["L", 252, "Adrenals", 202, 250], ["L", 392, "Bone", 200, 390],
    ["R", 74, "Eyes", 231, 70], ["R", 132, "Parathyroid", 229, 130], ["R", 268, "Kidneys", 238, 266],
    ["R", 318, "Hands", 292, 332], ["R", 362, "Prostate", 222, 336], ["R", 400, "Testes", 226, 362], ["R", 520, "Feet", 246, 528]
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
      ["L", 340, "Urethra compressed", 218, 340], ["L", 300, "T → DHT", 220, 330, "hx"]],
    pheo: [["L", 44, "Headache", 216, 40], ["L", 186, "Pounding heart", 232, 186], ["L", 300, "↑Urinary VMA", 218, 318, "hx"],
      ["R", 120, "Sweating · pallor", 262, 160], ["R", 210, "Vasoconstriction", 281, 222], ["R", 248, "Adrenal medulla mass", 240, 248],
      ["R", 268, "↑Epi / NE", 238, 256, "hx"]],
    "dm:t1": [["L", 220, "β cells destroyed", 214, 228], ["L", 240, "↓Insulin · ↓C-peptide", 214, 231, "hx"], ["L", 300, "DKA · polyuria", 218, 318],
      ["R", 74, "Retinopathy", 231, 70], ["R", 268, "Nephropathy", 238, 266], ["R", 520, "Neuropathy · ulcer", 241, 532]],
    "dm:t2": [["L", 220, "Insulin resistance", 214, 228], ["L", 240, "↑Insulin (early)", 214, 231, "hx"], ["L", 290, "Central obesity", 188, 292],
      ["R", 74, "Retinopathy", 231, 70], ["R", 120, "Acanthosis nigricans", 230, 121], ["R", 268, "Nephropathy", 238, 266],
      ["R", 520, "Neuropathy · ulcer", 241, 532]],
    turner: [["L", 100, "Webbed neck", 203, 114], ["L", 150, "Shield chest", 190, 166], ["L", 186, "Bicuspid AV · coarct.", 229, 186],
      ["L", 500, "Short stature", 199, 526], ["R", 268, "Horseshoe kidney", 220, 284], ["R", 312, "Streak ovaries", 238, 318],
      ["R", 332, "↓Estrogen · ↑FSH/LH", 220, 316, "hx"]],
    kline: [["L", 48, "↑FSH / LH", 220, 56, "hx"], ["L", 170, "Gynecomastia", 197, 172], ["L", 420, "Long limbs", 190, 440],
      ["R", 290, "Sparse body hair", 252, 292], ["R", 362, "Small firm testes", 226, 362], ["R", 382, "↓T · ↓Inhibin B", 226, 364, "hx"]],
    crypt: [["L", 330, "Undescended testis", 206, 330], ["L", 352, "↑Infertility · tumor", 206, 332], ["R", 300, "Orchiopexy 6–18 mo", 207, 328, "hx"],
      ["R", 364, "Empty hemiscrotum", 216, 365]],
    "graves:tmng": [["L", 48, "↓TSH (suppressed)", 220, 56, "hx"], ["L", 120, "Multinodular goiter", 210, 124], ["L", 186, "Tachycardia", 232, 186],
      ["R", 74, "No exophthalmos", 232, 70], ["R", 132, "TSI normal", 228, 124, "hx"]],
    "acro:gig": [["L", 48, "Pituitary adenoma", 220, 56], ["L", 84, "↑GH → ↑IGF-1", 216, 60, "hx"], ["R", 120, "Tall, proportional", 248, 64],
      ["R", 430, "Open growth plates", 241, 430]],
    "acro:dwarf": [["L", 48, "↓GH (pituitary)", 220, 56, "hx"], ["L", 84, "↓IGF-1", 216, 60, "hx"], ["R", 120, "Short, proportional", 248, 64],
      ["R", 430, "Little linear growth", 241, 430]],
    "hpth:s": [["L", 132, "↑PTH", 229, 131, "hx"], ["R", 132, "4-gland hyperplasia", 230, 131], ["R", 268, "CKD kidney", 241, 266],
      ["L", 300, "↓Ca²⁺ · ↑PO₄³⁻", 236, 270, "hx"], ["L", 392, "Renal bone disease", 200, 390]],
    "hpth:hypo": [["L", 132, "↓PTH", 229, 131, "hx"], ["R", 132, "Glands lost (surgery)", 230, 131], ["L", 300, "↓Ca²⁺ · ↑PO₄³⁻", 236, 270, "hx"],
      ["L", 392, "Low bone turnover", 200, 390]],
    "hpth:rick": [["L", 132, "↑PTH (2°)", 229, 131, "hx"], ["R", 268, "↓Vitamin D", 238, 266, "hx"], ["L", 300, "↓Ca²⁺ · ↓PO₄³⁻", 236, 270, "hx"],
      ["L", 392, "Soft, bowed bone", 200, 390], ["R", 430, "Bowed legs", 241, 430]],
    "addison:conn": [["L", 252, "ZG adenoma (1 side)", 202, 250], ["R", 186, "Hypertension", 236, 186], ["R", 248, "↑Aldo · ↓Renin", 238, 250, "hx"],
      ["R", 272, "Collecting duct ENaC", 240, 268], ["L", 290, "↓K⁺ · alkalosis", 203, 270, "hx"]]
  };

  // Organ hotspots → conditions (a repeat click cycles through them)
  const HOT = { pit: ["acro"], eye: ["graves", "dm"], thy: ["graves", "hashi"], heart: ["graves", "hashi", "pheo", "turner"], pth: ["hpth"],
    adr: ["addison", "cah", "pheo", "cushing"], kid: ["hpth", "dm", "turner"], panc: ["dm", "cushing"], abd: ["cushing"], hand: ["acro"],
    foot: ["acro", "dm"], bone: ["hpth", "cushing"], mouth: ["addison"], pros: ["bph"], gon: ["kline", "crypt"], ovy: ["turner"] };
  const REL = { graves: ["thy", "eye", "heart"], hashi: ["thy", "heart"], cushing: ["abd", "bone"], addison: ["adr", "mouth"],
    acro: ["pit", "hand", "foot"], cah: ["adr"], hpth: ["pth", "kid", "bone"], bph: ["pros"],
    pheo: ["adr", "heart"], dm: ["panc", "eye", "kid", "foot"], turner: ["heart", "kid", "ovy"], kline: ["gon"], crypt: ["gon"],
    "graves:tmng": ["thy", "heart"], "acro:gig": ["pit", "bone"], "acro:dwarf": ["pit"], "hpth:s": ["pth", "kid", "bone"],
    "hpth:hypo": ["pth"], "hpth:rick": ["bone", "pth"], "addison:conn": ["adr", "kid", "heart"] };

  // ---------- Drawing helpers (textbook vector style) ----------
  const f1 = v => +(+v).toFixed(1);
  // mirror an absolute M/L/C/Q path across x = ax (no arcs, no H/V)
  const mirX = (d, ax = 220) => d.replace(/([MLCQ])([^MLCQZ]*)/g, (m, c, nums) =>
    c + nums.trim().split(/[\s,]+/).filter(Boolean).map((v, i) => i % 2 ? v : f1(2 * ax - +v)).join(" ") + " ");
  const ellD = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${cy} C${f1(cx - rx)} ${f1(cy - ry * .55)} ${f1(cx - rx * .55)} ${f1(cy - ry)} ${cx} ${f1(cy - ry)} C${f1(cx + rx * .55)} ${f1(cy - ry)} ${f1(cx + rx)} ${f1(cy - ry * .55)} ${f1(cx + rx)} ${cy} C${f1(cx + rx)} ${f1(cy + ry * .55)} ${f1(cx + rx * .55)} ${f1(cy + ry)} ${cx} ${f1(cy + ry)} C${f1(cx - rx * .55)} ${f1(cy + ry)} ${f1(cx - rx)} ${f1(cy + ry * .55)} ${f1(cx - rx)} ${cy} Z`;
  const SH = (d, id) => `<path d="${d}" fill="url(#${id || "boShd"})" class="bo-shd"/>`;
  // shaded organ: base path (inherits / takes fill) + soft 3-D overlay
  const ORG = (d, cls, extra, id) => `<path d="${d}" class="bo-ol ${cls || ""}" ${extra || ""}/>${SH(d, id)}`;
  // label with a thin leader line. a = text-anchor. Lines "a|b" become two rows.
  const lines = (x, s) => s.split("|").map((t, i) => `<tspan x="${x}" dy="${i ? 12 : 0}">${t}</tspan>`).join("");
  // leader starts just past the end of the text nearest the target (width estimated from the longest row)
  const tw = (s, cw) => Math.max(...s.split("|").map(t => t.length)) * cw;
  const lead = (x, y, a, tx, ty, cls, w) => {
    w = w || 0;
    let lx = a === "end" ? (tx > x ? x + 4 : x - w - 4) : a === "start" ? (tx < x ? x - 4 : x + w + 4) : x, ly = a === "middle" ? y + 4 : y - 4;
    // target sits above/below the text rather than beside it: leave from the text's top or bottom edge
    const x0 = a === "end" ? x - w : a === "start" ? x : x - w / 2, x1 = x0 + w;
    if (a !== "middle" && tx > x0 - 2 && tx < x1 + 2) { lx = Math.min(Math.max(tx, x0 + 4), x1 - 4); ly = ty < y ? y - 13 : y + 4; }
    return `<line x1="${lx}" y1="${ly}" x2="${tx}" y2="${ty}" class="bo-lead ${cls || ""}"/><circle cx="${tx}" cy="${ty}" r="1.8" class="bo-dot ${cls || ""}"/>`;
  };
  // landmark label (always visible). Optional second target pt = where the leader goes in the pathology state
  const LB = (x, y, s, a, tx, ty, ptx, pty) => {
    const w = tw(s, 6.3);
    const ln = ptx === undefined ? lead(x, y, a, tx, ty, "", w)
      : `<g class="bo-m" data-n="opacity:1" data-p="opacity:0">${lead(x, y, a, tx, ty, "", w)}</g><g class="bo-m" data-n="opacity:0" data-p="opacity:1">${lead(x, y, a, ptx, pty, "", w)}</g>`;
    return `${tx === null ? "" : ln}<text x="${x}" y="${y}" class="bo-t" text-anchor="${a}">${lines(x, s)}</text>`;
  };
  // finding label (pathology only, hidden in Blind mode)
  const FXL = (x, y, s, a, tx, ty) => `<g class="bo-fx bo-m" data-n="opacity:0" data-p="opacity:1">${tx === undefined ? "" : lead(x, y, a, tx, ty, "", tw(s, 7))}<text x="${x}" y="${y}" text-anchor="${a}">${lines(x, s)}</text></g>`;
  const T = (x, y, s, cls, a) => `<text x="${x}" y="${y}" class="${cls || "bo-t"}" text-anchor="${a || "middle"}">${lines(x, s)}</text>`;
  const FX = (x, y, s, a) => `<text x="${x}" y="${y}" class="bo-fx bo-m" data-n="opacity:0" data-p="opacity:1" text-anchor="${a || "middle"}">${lines(x, s)}</text>`;
  const HX = (x, y, s, a) => `<text x="${x}" y="${y}" class="bo-hx bo-m" data-n="opacity:0" data-p="opacity:1" text-anchor="${a || "middle"}">${lines(x, s)}</text>`;
  const DIV = x => `<line x1="${x}" y1="10" x2="${x}" y2="230" class="bo-div"/>`;
  const VB = (x, y) => `style="transform-box:view-box;transform-origin:${x}px ${y}px"`;
  const dots = (path, n, color, dur, pn, pp) => Array.from({ length: n }, (_, i) =>
    `<circle r="3.2" fill="${color}" class="bo-m" data-n="opacity:${pn}" data-p="opacity:${pp}"><animateMotion dur="${dur}s" begin="${(-i * dur / n).toFixed(2)}s" repeatCount="indefinite" path="${path}"/></circle>`).join("");

  // shared gradients for the inset (ids are unique to the inset svg)
  const DEFS = () => `<defs>
      <radialGradient id="boShd" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
      <linearGradient id="boCyl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".38" stop-color="#fff" stop-opacity=".28"/><stop offset=".62" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
      <linearGradient id="boBoneG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f4eedc"/><stop offset="1" stop-color="#cdbd92"/></linearGradient>
      <linearGradient id="boSkinI" x1="0" x2="1" y1="0" y2="0"><stop offset="0" class="bo-sk0"/><stop offset=".45" class="bo-sk1"/><stop offset="1" class="bo-sk0"/></linearGradient>
      <radialGradient id="boFatG" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e0b44c"/></radialGradient>
      <pattern id="boOst" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#a8956a" fill-opacity=".55"/><circle cx="5" cy="5" r=".6" fill="#a8956a" fill-opacity=".4"/></pattern>
      <marker id="boArI" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--apc)"/></marker>
      <radialGradient id="boHot" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
    </defs>`;

  // ---------- Body SVG (front view, anatomical position; organs at true positions) ----------
  const SKIN = `class="bo-skin bo-m"`;
  const B_ARM = "M168 148 C158 152 154 168 154 186 C152 206 150 222 150 240 C148 266 142 292 139 318 L156 320 C159 296 165 270 167 244 C169 222 172 204 176 188 Z";
  const B_HAND = "M139 314 C133 320 130 332 132 342 C133 350 137 357 143 358 C149 359 155 355 156 347 C158 337 160 329 162 323 C163 319 160 317 157 320 L156 316 Z";
  const B_LEG = "M177 318 C175 352 179 392 185 430 C187 458 189 486 191 512 L207 512 C208 486 210 458 212 430 C216 398 220 368 220 344 Z";
  const B_FOOT = "M191 508 C188 518 181 524 180 530 C180 536 188 538 197 538 C205 538 210 535 209 528 L207 508 Z";
  const B_TORSO = "M208 132 C198 138 182 139 171 144 C160 149 155 162 156 176 C157 184 164 188 172 190 C174 214 180 240 184 262 C185 282 177 300 176 320 C176 336 190 348 204 351 L220 354 L236 351 C250 348 264 336 264 320 C263 300 255 282 256 262 C260 240 266 214 268 190 C276 188 283 184 284 176 C285 162 280 149 269 144 C258 139 242 138 232 132 Z";
  const B_HEAD = "M220 30 C239 30 248 45 248 63 C248 79 243 91 233 98 C229 101 225 103 220 103 C215 103 211 101 207 98 C197 91 192 79 192 63 C192 45 201 30 220 30 Z";
  const B_EAR = "M193 60 C187 57 185 70 190 77 C192 79 194 78 194 74 Z";
  const HEART = "M-6 -18 C-24 -22 -35 -6 -31 10 C-27 26 -8 40 16 48 C28 34 35 15 30 0 C27 -14 14 -22 4 -18 Z";
  const heartVessels = sw => `<path d="M-14 -16 L-16 -38" class="bo-ves" style="stroke:color-mix(in srgb,var(--accent) 60%,var(--bad));stroke-width:${sw}"/>
      <path d="M-4 -18 C-6 -36 8 -44 18 -38 C26 -34 27 -25 25 -19" class="bo-ves" style="stroke:color-mix(in srgb,var(--bad) 80%,#000);stroke-width:${sw}"/>
      <path d="M5 -16 C3 -28 -6 -32 -12 -30" class="bo-ves" style="stroke:color-mix(in srgb,var(--accent) 45%,var(--bad));stroke-width:${sw * .85}"/>`;
  // thyroid butterfly (anterior/posterior silhouette) — right half described, left half mirrored
  function thyD(cx, cy, k) {
    const S = [[[0, 13]], [[9, 9], [12, -20], [16, -38]], [[19, -50], [34, -52], [38, -36]], [[46, -12], [48, 22], [40, 38]], [[34, 50], [18, 50], [12, 36]], [[9, 28], [5, 26], [0, 26]]];
    const p = ([x, y]) => `${f1(cx + x * k)} ${f1(cy + y * k)}`, q = ([x, y]) => `${f1(cx - x * k)} ${f1(cy + y * k)}`;
    let d = `M${p(S[0][0])}`;
    for (let i = 1; i < S.length; i++) d += ` C${S[i].map(p).join(" ")}`;
    for (let i = S.length - 1; i >= 1; i--) { const [c1, c2] = S[i]; const start = i === 1 ? S[0][0] : S[i - 1][2]; d += ` C${[c2, c1, start].map(q).join(" ")}`; }
    return d + " Z";
  }
  // kidney bean; hilum faces -x when dir = 1, +x when dir = -1
  function beanD(cx, cy, w, h, dir) {
    const P = (x, y) => `${f1(cx + x * w * dir)} ${f1(cy + y * h)}`;
    return `M${P(0, -1)} C${P(.9, -1)} ${P(1, -.45)} ${P(1, 0)} C${P(1, .5)} ${P(.82, 1)} ${P(0, 1)} C${P(-.72, 1)} ${P(-.86, .6)} ${P(-.5, .3)} C${P(-.26, .14)} ${P(-.26, -.14)} ${P(-.5, -.3)} C${P(-.86, -.6)} ${P(-.72, -1)} ${P(0, -1)} Z`;
  }

  function bodySVG() {
    const L = d => d, R = d => mirX(d);
    const ribs = [0, 1, 2, 3, 4].map(i => { const y = 152 + i * 12; const d = `M217 ${y} C204 ${y - 4} 186 ${y} 178 ${y + 14}`; return `<path d="${d}"/><path d="${R(d)}"/>`; }).join("");
    const trRings = Array.from({ length: 8 }, (_, i) => `M216 ${118 + i * 6} L224 ${118 + i * 6}`).join(" ");
    const stria = x => [0, 9, 18].map(d => `<path class="bo-stri bo-m" d="M${x} ${278 + d} l${x > 220 ? 3 : -3} 3 l${x > 220 ? -1 : 1} 3 l${x > 220 ? 4 : -4} 4"/>`).join("");
    const pig = (x, y, rx, ry) => `<ellipse class="bo-pig bo-m" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    return `<svg class="bo-svg" id="boBody" viewBox="-40 0 520 560" role="img" aria-label="Body silhouette with endocrine organs">
      <defs>
        <marker id="boArE" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="var(--e)"/></marker>
        <marker id="boArA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="var(--apc)"/></marker>
        <linearGradient id="boSkinG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" class="bo-sk0"/><stop offset=".42" class="bo-sk1"/><stop offset="1" class="bo-sk0"/></linearGradient>
        <radialGradient id="boBShd" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
        <linearGradient id="boBoneB" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#cdbd92"/><stop offset=".45" stop-color="#f6f0de"/><stop offset="1" stop-color="#c3b185"/></linearGradient>
      </defs>
      <g class="bo-m bo-fig" style="transform-box:view-box;transform-origin:220px 538px">
      <!-- limbs -->
      <path class="bo-skin bo-m bo-limb" d="${L(B_LEG)}"/><path class="bo-skin bo-m bo-limb" d="${R(B_LEG)}"/>
      <path class="bo-skin bo-m bo-foot bo-hot" data-o="foot" d="${L(B_FOOT)}"/><path class="bo-skin bo-m bo-foot bo-hot" data-o="foot" d="${R(B_FOOT)}"/>
      <circle class="bo-ulc" cx="243" cy="532" r="3"/>
      <g class="bo-lm"><path d="M193 428 Q199 436 205 428"/><path d="${R("M193 428 Q199 436 205 428")}"/></g>
      ${pig(200, 432, 6, 5)}${pig(240, 432, 6, 5)}
      <path class="bo-skin bo-m bo-limb" d="${L(B_ARM)}"/><path class="bo-skin bo-m bo-limb" d="${R(B_ARM)}"/>
      <path class="bo-skin bo-m bo-hand bo-hot" data-o="hand" d="${L(B_HAND)}"/><path class="bo-skin bo-m bo-hand bo-hot" data-o="hand" d="${R(B_HAND)}"/>
      <g class="bo-lm"><path d="M139 346 L140 356 M144 348 L145 358 M149 348 L150 357"/><path d="${R("M139 346 L140 356 M144 348 L145 358 M149 348 L150 357")}"/></g>
      ${pig(159, 240, 5, 6)}${pig(281, 240, 5, 6)}${pig(146, 337, 4, 8)}${pig(294, 337, 4, 8)}
      <!-- trunk -->
      <ellipse class="bo-skin bo-m bo-pad" cx="220" cy="133" rx="22" ry="9"/>
      <path class="bo-skin bo-m bo-torso" d="${B_TORSO}"/>
      <g class="bo-lm bo-scrot bo-m"><path d="M211 352 C205 357 206 369 213 371 C217 372 219 370 220 367 C221 370 223 372 227 371 C234 369 235 357 229 352"/></g>
      <path class="bo-ing" d="M203 316 C206 330 210 346 214 358"/>
      <ellipse class="bo-m bo-tes bo-tesL bo-hot bo-ol" data-o="gon" cx="215" cy="361" rx="3.2" ry="4.4"/>
      <ellipse class="bo-m bo-tes bo-tesR bo-hot bo-ol" data-o="gon" cx="225" cy="361" rx="3.2" ry="4.4"/>
      <g class="bo-lm">
        <path d="M211 139 C200 142 190 137 176 142"/><path d="${R("M211 139 C200 142 190 137 176 142")}"/>
        <path d="M216 142 L224 142 L223 204 L220 210 L217 204 Z"/>
        ${ribs}
        <path d="M217 210 C206 226 192 240 184 250"/><path d="${R("M217 210 C206 226 192 240 184 250")}"/>
        <path d="M184 304 C186 292 198 290 206 300 C210 312 212 324 214 334 L226 334 C228 324 230 312 234 300 C242 290 254 292 256 304"/>
        <path d="M217 286 Q220 290 223 286"/>
      </g>
      <path class="bo-skin bo-m bo-abd bo-hot" data-o="abd" d="${ellD(220, 288, 34, 34)}"/>
      ${stria(256)}${stria(184)}
      <ellipse class="bo-m bo-gyn" cx="197" cy="172" rx="11" ry="8"/><ellipse class="bo-m bo-gyn" cx="243" cy="172" rx="11" ry="8"/>
      <circle class="bo-m bo-nip bo-nipL" cx="200" cy="170" r="1.9"/><circle class="bo-m bo-nip bo-nipR" cx="240" cy="170" r="1.9"/>
      <ellipse class="bo-skin bo-m bo-pad" cx="197" cy="140" rx="13" ry="8"/>
      <ellipse class="bo-skin bo-m bo-pad" cx="243" cy="140" rx="13" ry="8"/>
      <path class="bo-m bo-web" d="M208 96 C202 108 192 124 179 141 L198 137 C204 130 208 122 209 112 Z"/><path class="bo-m bo-web" d="${R("M208 96 C202 108 192 124 179 141 L198 137 C204 130 208 122 209 112 Z")}"/>
      <path ${SKIN} d="M209 94 L209 126 C207 132 202 135 196 137 L244 137 C238 135 233 132 231 126 L231 94 Z"/>
      <g class="bo-lm"><path d="M212 104 L217 134 M228 104 L223 134"/></g>
      <path class="bo-m bo-acan" d="M210 121 Q220 127 230 121 M176 152 Q181 158 186 153 M264 152 Q259 158 254 153"/>
      <!-- head -->
      <g class="bo-m bo-head"><path ${SKIN} d="${B_EAR}"/><path ${SKIN} d="${R(B_EAR)}"/><path ${SKIN} d="${B_HEAD}"/></g>
      <g class="bo-m bo-jaw"><path class="bo-jawf" d="M206 86 C207 96 213 103 220 104 C227 103 233 96 234 86 C229 92 225 95 220 95 C215 95 211 92 206 86 Z"/><path class="bo-jawl" d="M206 88 C208 97 213 103 220 104 C227 103 232 97 234 88"/></g>
      <path class="bo-brain" d="M200 62 C196 48 206 38 220 38 C234 38 244 48 240 62 C234 58 226 58 220 60 C214 58 206 58 200 62 Z M214 60 L218 52 M226 60 L222 52"/>
      <path class="bo-brow bo-m" d="M202 62 Q209 58 216 62 M224 62 Q231 58 238 62"/>
      <g class="bo-m bo-eye bo-hot" data-o="eye"><path class="bo-eyew" d="M202 70 Q209 64.5 216 70 Q209 75 202 70 Z"/><circle class="bo-scl bo-m" cx="209" cy="70" r="4"/><circle class="bo-iris" cx="209" cy="70" r="2.6"/><path class="bo-lid" d="M202 70 Q209 64.5 216 70"/></g>
      <g class="bo-m bo-eye bo-hot" data-o="eye"><path class="bo-eyew" d="M224 70 Q231 64.5 238 70 Q231 75 224 70 Z"/><circle class="bo-scl bo-m" cx="231" cy="70" r="4"/><circle class="bo-iris" cx="231" cy="70" r="2.6"/><path class="bo-lid" d="M224 70 Q231 64.5 238 70"/></g>
      <ellipse class="bo-puff bo-m" cx="209" cy="78" rx="6.5" ry="3"/><ellipse class="bo-puff bo-m" cx="231" cy="78" rx="6.5" ry="3"/>
      <path class="bo-nose" d="M220 72 L217.5 83 Q220 85.5 222.5 83"/>
      <ellipse class="bo-pig bo-m bo-hot" data-o="mouth" cx="220" cy="91" rx="7" ry="2.6"/>
      <path class="bo-mouth" d="M213 90.5 Q220 94 227 90.5"/>
      <circle class="bo-ring" cx="220" cy="56" r="5"/>
      <circle class="bo-m bo-pit bo-hot" data-o="pit" cx="220" cy="56" r="4"/>
      <!-- airway + organs -->
      <g class="bo-lm"><path d="M214 103 L226 103 L223.5 112 Q220 115 216.5 112 Z"/><path d="M216 114 L216 166 Q212 174 204 180 M224 114 L224 166 Q228 174 236 180"/><path d="${trRings}"/></g>
      <g class="bo-m bo-thy bo-hot" data-o="thy">${ORG(thyD(220, 124, .27), "", "", "boBShd")}</g>
      <circle class="bo-pth bo-ol" cx="211" cy="119" r="1.8"/><circle class="bo-pth bo-ol" cx="229" cy="119" r="1.8"/><circle class="bo-pth bo-ol" cx="211" cy="130" r="1.8"/>
      <circle class="bo-pth bo-m bo-pth4 bo-hot bo-ol" data-o="pth" cx="229" cy="130" r="1.8"/>
      <g transform="translate(229 188) scale(.42)"><g class="bo-m bo-heart bo-hot" data-o="heart">${heartVessels(6)}${ORG(HEART, "", "", "boBShd")}<path d="M3 -15 C2 4 6 26 14 44" class="bo-groove"/></g></g>
      <g class="bo-panc bo-hot" data-o="panc">${ORG("M204 226 C204 220 212 218 218 222 C226 224 236 220 242 222 C246 224 244 230 238 231 C228 232 220 232 212 234 C206 235 203 231 204 226 Z", "", "", "boBShd")}</g>
      <g class="bo-lm"><path d="M207 271 C210 290 212 304 214 316"/><path d="${R("M207 271 C210 290 212 304 214 316")}"/></g>
      <g class="bo-kid bo-hot" data-o="kid">${ORG(beanD(202, 266, 8, 13, -1), "", "", "boBShd")}</g>
      <g class="bo-kid bo-hot" data-o="kid">${ORG(beanD(238, 266, 8, 13, 1), "", "", "boBShd")}</g>
      <g class="bo-m bo-adr bo-adrL bo-hot" data-o="adr">${ORG("M194 255 C196 249 199 244 202 241 C205 244 208 249 210 255 C205 257 199 257 194 255 Z", "", "", "boBShd")}</g>
      <g class="bo-m bo-adr bo-adrR bo-hot" data-o="adr">${ORG(R("M194 255 C196 249 199 244 202 241 C205 244 208 249 210 255 C205 257 199 257 194 255 Z"), "", "", "boBShd")}</g>
      <path class="bo-m bo-horse" d="M204 274 C209 290 231 290 236 274"/>
      <path class="bo-m bo-stone" d="M231 268 l3 -3 l3 2 l-1 4 l-4 0 z"/>
      <path class="bo-m bo-femur bo-hot" data-o="bone" d="M201 352 C207 348 211 353 208 359 L204 420 C209 423 209 432 200 432 C191 432 191 423 196 420 L197 361 C195 355 196 352 201 352 Z"/>
      <g class="bo-m bo-ovy bo-hot" data-o="ovy"><path d="M206 312 C212 309 216 310 218 312 M234 312 C228 309 224 310 222 312" class="bo-tube"/>
        ${ORG("M220 306 C227 306 229 311 228 316 C227 321 223 325 222 330 L218 330 C217 325 213 321 212 316 C211 311 213 306 220 306 Z", "bo-uter", "", "boBShd")}
        <ellipse cx="203" cy="315" rx="6.5" ry="1.6" class="bo-streak"/><ellipse cx="237" cy="315" rx="6.5" ry="1.6" class="bo-streak"/></g>
      <g class="bo-m bo-blad bo-hot" data-o="pros">${ORG("M220 311 C228 311 232 316 231 321 C230 326 224 329 222 330 L218 330 C216 329 210 326 209 321 C208 316 212 311 220 311 Z", "", "", "boBShd")}</g>
      <g class="bo-m bo-pros bo-hot" data-o="pros">${ORG("M220 330 C225 329 227.5 333 226.5 336 C225.5 339.5 222.5 341 220 341 C217.5 341 214.5 339.5 213.5 336 C212.5 333 215 329 220 330 Z", "", "", "boBShd")}</g>
      <path class="bo-lm" d="M220 341 L220 352"/>
      <path class="bo-arw tsh flow" d="M220 62 L220 112" marker-end="url(#boArE)"/>
      <path class="bo-arw acth flow" d="M218 62 Q212 160 203 240" marker-end="url(#boArA)"/>
      <path class="bo-arw acth flow" d="M222 62 Q228 160 237 240" marker-end="url(#boArA)"/>
      </g>
      <g id="boLab"></g>
    </svg>`;
  }

  // ---------- Inset building blocks ----------
  // anterior neck: thyroid cartilage, cricoid, ringed trachea (muted landmarks)
  function airway(cx, top, bot, w) {
    const ring = y => `<path d="M${cx - w / 2 + 1} ${y} Q${cx} ${y + 5} ${cx + w / 2 - 1} ${y}" class="bo-lmring"/>`;
    let s = `<path d="M${cx - w / 2} ${top + 62} L${cx - w / 2} ${bot} L${cx + w / 2} ${bot} L${cx + w / 2} ${top + 62} Z" class="bo-lmk"/><path d="M${cx - w / 2} ${top + 62} L${cx - w / 2} ${bot} L${cx + w / 2} ${bot} L${cx + w / 2} ${top + 62} Z" fill="url(#boCyl)" class="bo-shd"/>`;
    for (let y = top + 72; y < bot - 4; y += 13) s += ring(y);
    // cricoid ring
    s += `<path d="M${cx - w / 2 - 3} ${top + 50} Q${cx} ${top + 58} ${cx + w / 2 + 3} ${top + 50} L${cx + w / 2 + 3} ${top + 60} Q${cx} ${top + 68} ${cx - w / 2 - 3} ${top + 60} Z" class="bo-lmk"/>`;
    // thyroid cartilage (shield with V-notch / laryngeal prominence)
    s += `<path d="M${cx - 30} ${top} L${cx - 7} ${top} L${cx} ${top + 9} L${cx + 7} ${top} L${cx + 30} ${top} L${cx + 26} ${top + 28} C${cx + 18} ${top + 42} ${cx + 8} ${top + 46} ${cx} ${top + 46} C${cx - 8} ${top + 46} ${cx - 18} ${top + 42} ${cx - 26} ${top + 28} Z" class="bo-lmk"/>
      <path d="M${cx} ${top + 9} L${cx} ${top + 44}" class="bo-lmln"/>`;
    return s;
  }
  // nested pyramid (adrenal) outline: rounded triangle, optional cerebriform waviness
  function triPts(cx, cy, w, h, s, wav, k) {
    let v = [[0, -1], [1.15, .6], [-1.15, .6]].map(([x, y]) => [x * w, y * h]);
    for (let it = 0; it < 3; it++) {                       // corner-cutting (rounded corners)
      const n = [];
      for (let i = 0; i < v.length; i++) { const a = v[i], b = v[(i + 1) % v.length]; n.push([a[0] * .86 + b[0] * .14, a[1] * .86 + b[1] * .14], [a[0] * .14 + b[0] * .86, a[1] * .14 + b[1] * .86]); }
      v = n;
    }
    const d = [];
    for (let i = 0; i < v.length; i++) { const a = v[i], b = v[(i + 1) % v.length]; for (let t = 0; t < 6; t++) d.push([a[0] + (b[0] - a[0]) * t / 6, a[1] + (b[1] - a[1]) * t / 6]); }
    return d.map(([x, y]) => { const th = Math.atan2(y, x); const r = s * (1 + (wav || 0) * (0.55 - Math.abs(Math.sin(th * (k || 9) / 2))) * 2); return [cx + x * r, cy + y * r]; });
  }
  const polyD = pts => "M" + pts.map(p => p.map(f1).join(" ")).join(" L") + " Z";
  const rayHit = (pts, cx, cy, ang) => { let best = null, bd = 9; pts.forEach(([x, y]) => { const a = Math.atan2(y - cy, x - cx); const dd = Math.abs(Math.atan2(Math.sin(a - ang), Math.cos(a - ang))); if (dd < bd) { bd = dd; best = Math.hypot(x - cx, y - cy); } }); return best; };
  // adrenal cross-section. mode: "add" (cortex thins) | "cah" (cortex swells into cerebriform folds)
  function adrenalXS(cx, cy, w, h, mode) {
    const Z = [["Capsule", null, 1.05], ["Glomerulosa", "color-mix(in srgb,var(--a) 72%,var(--panel2))", 1], ["Fasciculata", "color-mix(in srgb,var(--warn) 80%,var(--panel2))", .84],
      ["Reticularis", "color-mix(in srgb,var(--h) 70%,var(--panel2))", .66], ["Medulla", "color-mix(in srgb,var(--e) 80%,#5a2a4a)", .42]];
    const tgt = mode === "add" ? [.6, .6, .55, .5, .42] : mode === "pheo" ? [1.05, 1, .84, .66, .64]
      : mode === "conn" ? [1.05, 1, .84, .66, .42] : [1.27, 1.22, 1.06, .86, .42];
    const oy = cy + 10;                                    // scale origin (medulla centre)
    let s = "";
    Z.forEach(([name, col, sc], i) => {
      const k = tgt[i] / sc, smooth = polyD(triPts(cx, oy, w, h, sc));
      const wavy = polyD(triPts(cx, oy, w, h, sc, i === 4 ? 0 : [.06, .06, .055, .045][i], [18, 18, 18, 14][i]));
      const fill = col ? `fill:${col}` : "fill:none";
      const stroke = i === 0 ? ";stroke:var(--muted);stroke-width:1.5" : "";
      const sulci = mode === "cah" && (i === 1 || i === 2) ? (() => { const b = triPts(cx, oy, w, h, sc); let d = "";
          for (let n = 0; n < 18; n++) { const a = -Math.PI + n * Math.PI / 9 + .001, R0 = rayHit(b, cx, oy, a) / sc;
            const r1 = sc * (1 - .06 * 1.1), r2 = sc - (i === 1 ? .1 : .12);
            d += `M${f1(cx + Math.cos(a) * R0 * r1)} ${f1(oy + Math.sin(a) * R0 * r1)} L${f1(cx + Math.cos(a) * R0 * r2)} ${f1(oy + Math.sin(a) * R0 * r2)} `; }
          return `<path d="${d}" class="bo-sulc bo-m" data-n="opacity:0" data-p="opacity:1"/>`; })() : "";
      if (mode === "cah" && i < 4)
        s += `<g class="bo-m" ${VB(cx, oy)} data-n="transform:scale(1)" data-p="transform:scale(${f1(k * 100) / 100})">
          <path d="${smooth}" class="bo-ol bo-m" style="${fill}${stroke}" data-n="opacity:1" data-p="opacity:0"/>
          <path d="${wavy}" class="bo-ol bo-m" style="${fill}${stroke}" data-n="opacity:0" data-p="opacity:1"/>${sulci}</g>`;
      else
        s += `<path d="${smooth}" class="bo-ol bo-m" style="transform-box:view-box;transform-origin:${cx}px ${oy}px;${fill}${stroke}" data-n="transform:scale(1)" data-p="transform:scale(${f1(k * 100) / 100})${mode === "add" && i && i < 4 ? ";opacity:.8" : ""}${mode === "pheo" && i === 4 ? ";fill:color-mix(in srgb,#8a3a22 80%,var(--bad))" : ""}"/>`;
      if (i === 4 && mode !== "pheo") s += SH(smooth);
    });
    if (mode === "conn") {                                // solitary ZG adenoma bulging from the glomerulosa
      const b = triPts(cx, oy, w, h, 1), a = -2.45, R0 = rayHit(b, cx, oy, a) * .97, nx = f1(cx + Math.cos(a) * R0), ny = f1(oy + Math.sin(a) * R0);
      s += `<g class="bo-m" ${VB(nx, ny)} data-n="transform:scale(.15);opacity:0" data-p="transform:scale(1);opacity:1">${ORG(ellD(nx, ny, 14, 12), "bo-aden", "", "boHot")}</g>`;
      adrenalXS.nod = [nx, ny];
    }
    s += `<circle cx="${cx}" cy="${oy}" r="3.5" class="bo-vein"/><path d="M${cx} ${oy} L${cx + 6} ${oy + h * .5}" class="bo-veinl"/>`;
    // labels on the right: leader lands mid-band in each state
    const base = triPts(cx, oy, w, h, 1);
    const mid = (a, b) => (a + b) / 2;
    const bandN = [1.05, mid(1, .84), mid(.84, .66), mid(.66, .42), .2], bandP = [tgt[0] * 1.02, mid(tgt[1], tgt[2]), mid(tgt[2], tgt[3]), mid(tgt[3], tgt[4]), .2];
    const lx = cx + w * 1.15 * (mode === "cah" ? 1.3 : 1.05) + 14;
    Z.forEach(([name], i) => {
      const y = oy - h * .62 + i * 22 + (i === 4 ? 6 : 0);
      const ang = i === 4 ? 0.2 : -0.95 + i * 0.3, R1 = rayHit(base, cx, oy, ang);
      const pt = r => [f1(cx + Math.cos(ang) * R1 * r), f1(oy + Math.sin(ang) * R1 * r)];
      const [nx, ny] = pt(bandN[i]), [px, py] = pt(bandP[i]);
      s += LB(lx, y, name, "start", nx, ny, px, py);
    });
    return s;
  }
  // kidney with adrenal on top (overview, muted kidney)
  function kidAdr(cx, cy, mode) {
    const adr = "M-30 0 C-22 -16 -10 -32 0 -40 C10 -32 22 -16 30 0 C18 6 -18 6 -30 0 Z";
    const at = (d, x, y) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${f1(+a + x)} ${f1(+b + y)}`);
    const ay = cy - 44;
    const ad = at(adr, cx - 4, ay);
    const wav = polyD(triPts(cx - 4, ay - 12, 26, 28, 1, .05, 16));
    const pT = mode === "add" ? "transform:scale(.55);opacity:.7" : mode === "pheo" ? "transform:scale(1.15)" : "transform:scale(1.3)";
    return `${ORG(beanD(cx, cy, 30, 46, -1), "bo-kidF")}
      <path d="M${cx + 14} ${cy + 4} C${cx + 30} ${cy + 10} ${cx + 34} ${cy + 30} ${cx + 30} ${cy + 60}" class="bo-ureterO"/>
      <g class="bo-m" ${VB(cx - 4, ay + 2)} data-n="transform:scale(1)" data-p="${pT}">
        <g class="bo-m" data-n="opacity:1" data-p="opacity:${mode === "cah" ? 0 : 1}"><path d="${ad}" class="bo-ol" style="fill:color-mix(in srgb,var(--apc) 80%,var(--panel2))"/>${SH(ad)}</g>
        ${mode === "pheo" ? `<g class="bo-m" data-n="opacity:0" data-p="opacity:1">${ORG(ellD(cx - 4, ay - 12, 9, 8), "", 'style="fill:color-mix(in srgb,#8a3a22 80%,var(--bad))"', "boHot")}</g>` : ""}
        ${mode === "cah" ? `<g class="bo-m" data-n="opacity:0" data-p="opacity:1"><path d="${wav}" class="bo-ol" style="fill:color-mix(in srgb,var(--apc) 80%,var(--panel2))"/>${SH(wav)}</g>` : ""}</g>`;
  }
  // honeycomb trabecular bone; some struts vanish in the pathology state
  let clipN = 0;
  function honey(x0, y0, w, h, r, nW, pW, lossFrac, seed) {
    const id = "boClip" + (++clipN);
    const hash = (a, b) => { const t = Math.sin(a * 12.9898 + b * 78.233 + seed * 3.17) * 43758.5453; return t - Math.floor(t); };
    const V = new Map(), E = new Map();
    const vk = (x, y) => Math.round(x * 2) + "," + Math.round(y * 2);
    const jit = (x, y) => { const k = vk(x, y); if (!V.has(k)) V.set(k, [f1(x + (hash(x, y) - .5) * r * .45), f1(y + (hash(y, x) - .5) * r * .45)]); return V.get(k); };
    const dx = Math.sqrt(3) * r, dy = 1.5 * r;
    for (let row = -1; row * dy < h + r; row++) for (let col = -1; col * dx < w + dx; col++) {
      const cx = x0 + col * dx + (row % 2 ? dx / 2 : 0), cy = y0 + row * dy;
      const vs = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i - 30); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
      for (let i = 0; i < 6; i++) { const a = vs[i], b = vs[(i + 1) % 6]; const k = [vk(...a), vk(...b)].sort().join("|"); if (!E.has(k)) E.set(k, [jit(...a), jit(...b)]); }
    }
    let s = `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14"/></clipPath>
      <rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" class="bo-marrow"/><g clip-path="url(#${id})">`;
    for (const [a, b] of E.values()) {
      const lose = hash(a[0] + b[0], a[1] * 1.3 + b[1]) < lossFrac;
      s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="bo-trab bo-m" data-n="stroke-width:${nW}" data-p="stroke-width:${pW}${lose ? ";opacity:0" : ""}"/>`;
    }
    return s + `</g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" class="bo-cortex bo-m" data-n="stroke-width:${Math.max(8, nW * 2.6)}" data-p="stroke-width:${Math.max(2.5, pW * 1.8)}"/>`;
  }
  // anatomical heart for the inset
  const heartBig = (x, y, sc, n, p) => `<g transform="translate(${x} ${y}) scale(${sc})"><g class="bo-beat bo-m" data-n="${n}" data-p="${p}">
      ${heartVessels(6)}${ORG(HEART)}<path d="M3 -15 C2 4 6 26 14 44" class="bo-groove"/><path d="M-26 -4 C-20 6 -10 10 0 8" class="bo-groove"/></g></g>`;

  // Conn's syndrome: ZG adenoma (cross-section) + collecting-duct principal cell (ENaC, ROMK, Na⁺/K⁺ pump)
  function CONN() {
    const NA = "M240 77 L350 77 L380 112 L410 112", K = "M410 142 L382 126 L374 176 L238 176";
    const ch = (y, n, p) => `<rect x="256" y="${y - 7}" width="11" height="14" rx="3" class="bo-chan bo-m" data-n="opacity:${n}" data-p="opacity:${p}"/>`;
    return `${DEFS()}
      ${adrenalXS(90, 108, 44, 52, "conn")}
      ${FXL(6, 28, "Solitary ZG|adenoma", "start", adrenalXS.nod[0] - 6, adrenalXS.nod[1] - 6)}
      ${HX(90, 214, "↑Aldosterone")}${FX(90, 232, "↓Renin (high BP)")}
      ${DIV(232)}
      ${T(247, 36, "Lumen")}${T(321, 36, "Principal cell")}${T(399, 36, "Blood")}
      <rect x="236" y="44" width="22" height="148" rx="4" class="bo-urine"/>
      <rect x="262" y="44" width="118" height="148" rx="12" class="bo-cellF bo-ol"/>
      <rect x="384" y="44" width="30" height="148" rx="4" class="bo-bloodF"/>
      ${ORG(ellD(310, 128, 18, 13), "bo-nuc")}${T(310, 132, "MR")}
      ${ch(77, 1, 1)}${ch(100, 0, 1)}${ch(124, 0, 1)}
      <rect x="256" y="169" width="11" height="14" rx="3" class="bo-chan2"/>
      <circle cx="381" cy="119" r="8" class="bo-pump"/>
      <path d="M392 170 L332 138" class="bo-aldo" marker-end="url(#boArI)"/>
      ${dots(NA, 3, "var(--warn)", 2.4, 1, 1)}${dots(NA, 4, "var(--warn)", 1.6, 0, 1)}
      ${dots(K, 2, "var(--accent)", 2.6, 1, 1)}${dots(K, 3, "var(--accent)", 1.8, 0, 1)}
      ${T(247, 68, "Na⁺")}${T(247, 166, "K⁺")}
      ${T(272, 62, "ENaC", "bo-t", "start")}${T(272, 162, "ROMK", "bo-t", "start")}
      ${T(370, 122, "Na⁺/K⁺|pump", "bo-t", "end")}${T(399, 186, "Aldo")}
      ${FX(324, 212, "↑ENaC → ↑Na⁺ in · ↑K⁺ out")}${HX(324, 232, "↑Aldo · ↓Renin · ↓K⁺ · ↑BP")}`;
  }

  // Cushing's: source → adrenal strip under the profile/bone (y 250–344). v = pit | adr | ect | exo
  function CUSH_SRC(v) {
    const P = (n, p) => `class="bo-m" data-n="${n}" data-p="${p}"`;
    const pulse = (cx, cy, r, col, dur) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="2">
        <animate attributeName="r" values="${r};${r * 2.4}" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="${dur}s" repeatCount="indefinite"/></circle>`;
    const PIT = "M62 300 C110 320 180 318 222 304", ECT = "M146 292 C176 292 200 296 222 302", OUT = "M344 298 L412 298";
    const adrD = "M-30 0 C-22 -16 -10 -32 0 -40 C10 -32 22 -16 30 0 C18 6 -18 6 -30 0 Z";
    // adrenal on top of a small kidney; scale/opacity in the pathology state
    const gland = (cx, sc, op, tumor) => {
      const d = adrD.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${f1(+a * .72 + cx)} ${f1(+b * .72 + 306)}`);
      return `${ORG(beanD(cx, 322, 17, 14, cx < 290 ? 1 : -1), "bo-kidF")}
      <g class="bo-m" ${VB(cx, 306)} data-n="transform:scale(1);opacity:1" data-p="transform:scale(${sc});opacity:${op}">
        <path d="${d}" class="bo-ol" style="fill:color-mix(in srgb,var(--apc) 80%,var(--panel2))"/>${SH(d)}</g>
      ${tumor ? `<g ${P("opacity:0", "opacity:1")}>${pulse(cx, 296, 7, "var(--warn)", 1.3)}${ORG(ellD(cx, 296, 8, 7), "", 'style="fill:color-mix(in srgb,var(--warn) 80%,var(--bad))"', "boHot")}</g>` : ""}`;
    };
    const A = { pit: [1.32, 1, 1.32, 1], adr: [1, 1, .6, .5], ect: [1.4, 1, 1.4, 1], exo: [.6, .5, .6, .5] }[v];
    const cap = { pit: "Bilateral hyperplasia", adr: "Tumor · contralateral atrophy", ect: "Bilateral hyperplasia", exo: "Bilateral atrophy" }[v];
    const lung = `<path d="M122 266 L122 280 M122 280 L112 288 M122 280 L132 288" class="bo-lmln" style="stroke-width:2"/>
      <path d="M110 276 C98 280 96 300 100 310 C104 316 114 314 116 306 L116 286 Z" class="bo-ol" style="fill:color-mix(in srgb,var(--bad) 22%,var(--panel2))"/>
      <path d="M134 276 C146 280 148 300 144 310 C140 316 130 314 128 306 L128 286 Z" class="bo-ol" style="fill:color-mix(in srgb,var(--bad) 22%,var(--panel2))"/>
      ${pulse(138, 294, 5, "var(--bad)", 1)}${ORG(ellD(138, 294, 5.5, 5), "", 'style="fill:color-mix(in srgb,var(--bad) 85%,#3a1010)"', "boHot")}`;
    const pill = `<g transform="rotate(-30 122 292)"><rect x="104" y="284" width="36" height="16" rx="8" class="bo-ol" style="fill:var(--panel2)"/>
      <path d="M122 284 L112 284 A8 8 0 0 0 112 300 L122 300 Z" style="fill:color-mix(in srgb,var(--warn) 85%,var(--panel2))"/>
      <rect x="104" y="284" width="36" height="16" rx="8" fill="none" class="bo-lmln"/></g>`;
    return `<line x1="10" y1="246" x2="410" y2="246" class="bo-div"/>
      <path d="M44 262 L44 282" class="bo-stalk"/>
      <g class="bo-m" ${VB(44, 292)} data-n="transform:scale(1);opacity:1" data-p="${v === "pit" ? "transform:scale(1.08);opacity:1" : "transform:scale(.8);opacity:.45"}">
        ${ORG(ellD(44, 292, 18, 12), "", 'style="fill:color-mix(in srgb,var(--e) 80%,#7a3a6a)"')}</g>
      ${v === "pit" ? `<g ${P("opacity:0", "opacity:1")}>${pulse(48, 293, 6, "var(--bad)", 1.4)}${ORG(ellD(48, 293, 7, 6), "", 'style="fill:color-mix(in srgb,var(--bad) 70%,var(--e))"', "boHot")}</g>` : ""}
      ${LB(44, 334, "Pituitary", "middle", null)}
      <path d="${PIT}" fill="none" stroke="var(--e)" stroke-width="2" ${P("opacity:.8;stroke-dasharray:none", v === "pit" ? "opacity:1;stroke-dasharray:none" : "opacity:.35;stroke-dasharray:4 4")} marker-end="url(#boArI)"/>
      ${dots(PIT, 3, "var(--e)", 2.4, 1, 0)}${v === "pit" ? dots(PIT, 6, "var(--e)", 1.4, 0, 1) : ""}
      <g ${P("opacity:1", "opacity:0")}>${T(150, 330, "ACTH")}</g>
      ${v === "ect" ? `<g ${P("opacity:0", "opacity:1")}>${lung}
        <path d="${ECT}" fill="none" stroke="var(--bad)" stroke-width="2.4" marker-end="url(#boArI)"/></g>
        ${dots(ECT, 8, "var(--bad)", .9, 0, 1)}
        ${FX(122, 324, "Small-cell|lung tumor")}
        <g class="bo-fx bo-m" data-n="opacity:0" data-p="opacity:1"><rect x="72" y="252" width="108" height="17" rx="8.5" style="fill:color-mix(in srgb,#7a4a2e 22%,var(--panel2));stroke:#7a4a2e;stroke-opacity:.6"/>
          <circle cx="83" cy="260.5" r="4.5" fill="#7a4a2e"/><text x="92" y="265" text-anchor="start" style="font-size:10.5px">Hyperpigmentation</text></g>
        ${HX(184, 286, "↑↑ACTH")}` : ""}
      ${v === "exo" ? `<g ${P("opacity:0", "opacity:1")}>${pill}
        <path d="M112 276 C100 256 70 254 58 276" fill="none" stroke="var(--bad)" stroke-width="2.2"/><path d="M52 272 L64 280" stroke="var(--bad)" stroke-width="2.6" stroke-linecap="round"/></g>
        ${FX(122, 324, "Prednisone|(exogenous)")}${HX(96, 258, "↓CRH · ↓ACTH")}` : ""}
      ${v === "pit" ? HX(150, 330, "↑ACTH") : v === "adr" ? HX(150, 330, "↓ACTH") : ""}
      ${gland(250, A[0], A[1], v === "adr")}${gland(318, A[2], A[3], false)}
      <path d="${OUT}" fill="none" stroke="var(--apc)" stroke-width="2" ${P("opacity:.7", v === "exo" ? "opacity:.25" : "opacity:1")} marker-end="url(#boArI)"/>
      ${dots(OUT, 2, "var(--apc)", 2, 1, 0)}${v !== "exo" ? dots(OUT, 5, "var(--apc)", 1.1, 0, 1) : ""}
      <g ${P("opacity:1", "opacity:0")}>${T(380, 288, "Cortisol")}</g>
      ${(v === "exo" ? HX(416, 278, "↓Endogenous|cortisol", "end") : HX(416, 288, "↑Cortisol", "end"))}
      ${FX(284, 259, cap)}`;
  }

  // ---------- Insets (viewBox 0 0 420 240). data-n / data-p = style for Normal / Pathology ----------
  const INSET = {
    normal: { title: "Zoom", svg: () => `${T(210, 112, "Pick a condition, or click a glowing organ on the body.", "bo-t")}${T(210, 134, "The close-up of the affected organ appears here.", "bo-t")}` },

    graves: { title: v => v === "tmng" ? "Zoom · multinodular thyroid (front) + orbit" : "Zoom · thyroid (front) + orbit (side view)", svg: v => {
      const tm = v === "tmng", NOD = [[126, 116, 11, 13], [176, 128, 13, 15], [134, 160, 9, 10], [168, 168, 8, 9], [118, 142, 7, 8]];
      // in TMNG the orbit does not change: pathology style = normal style
      const P = (n, p) => `data-n="${n}" data-p="${tm ? n : p}"`;
      return `${DEFS()}
      ${airway(150, 22, 236, 32)}
      <g class="bo-m" ${VB(150, 136)} data-n="transform:scale(1);fill:var(--a)" data-p="${tm ? "transform:scale(1.24);fill:color-mix(in srgb,var(--warn) 25%,var(--a))" : "transform:scale(1.36);fill:color-mix(in srgb,var(--bad) 55%,var(--a))"}">
        ${ORG(thyD(150, 136, 1))}
        <path d="M128 110 Q122 130 126 150 M172 110 Q178 130 174 150" class="bo-lob"/>
        ${tm ? NOD.map(([x, y, rx, ry]) => `<g class="bo-m" ${VB(x, y)} data-n="transform:scale(.2);opacity:0" data-p="transform:scale(1);opacity:1">${ORG(ellD(x, y, rx, ry), "bo-nod", "", "boHot")}</g>`).join("") : ""}</g>
      ${tm ? "" : [[228, 92, 200], [226, 172, 160]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="bo-m" data-n="opacity:0" data-p="opacity:1"><path class="bo-ab" d="M0 9 L0 1 M0 1 L-6 -7 M0 1 L6 -7"/></g></g>`).join("")}
      ${LB(6, 30, "Thyroid|cartilage", "start", 124, 40)}${LB(6, 80, "Cricoid", "start", 132, 78)}
      ${LB(6, 122, "Lobe", "start", 112, 128)}${LB(6, 164, "Isthmus", "start", 140, 150)}${LB(6, 214, "Trachea", "start", 136, 216)}
      ${tm ? FXL(6, 101, "Nodules", "start", 118, 111) + HX(238, 200, "TSI normal", "end") : HX(236, 76, "TSI", "end")}${HX(236, tm ? 216 : 206, "↑T₃/T₄", "end")}
      ${FX(150, 236, tm ? "Multinodular goiter" : "Diffuse goiter")}
      ${DIV(244)}
      <path d="M380 14 C378 34 380 48 374 60 C346 54 300 76 262 118" class="bo-boneS"/>
      <path d="M384 236 C380 214 382 200 374 190 C346 196 300 176 262 130" class="bo-boneS"/>
      <path d="M372 52 L372 196" class="bo-rim"/>
      <path d="M264 124 C280 122 296 122 312 124" class="bo-nerve"/>
      <g class="bo-m" ${VB(266, 124)} ${P("transform:scale(1)", "transform:scale(1.45,1.2)")}>
        <path d="M262 124 C282 98 310 86 326 98 C316 116 316 132 326 150 C310 162 282 150 262 124 Z" fill="url(#boFatG)" class="bo-ol"/></g>
      <path d="M266 118 C288 102 312 90 330 92" class="bo-m bo-musc" ${P("stroke-width:6", "stroke-width:11")}/>
      <path d="M266 130 C288 146 312 158 330 156" class="bo-m bo-musc" ${P("stroke-width:6", "stroke-width:11")}/>
      <g class="bo-m" ${P("transform:translateX(0)", "transform:translateX(28px)")}>
        ${ORG(ellD(334, 124, 32, 32), "bo-globeF")}
        <path d="M362 106 C372 112 374 136 362 142" class="bo-cornea"/>
        <path d="M360 110 L360 138" class="bo-irisL"/><ellipse cx="356" cy="124" rx="4" ry="9" class="bo-lens"/></g>
      <path d="M368 86 C378 92 382 102 374 109" class="bo-lidS bo-m" ${P("transform:translate(0,0)", "transform:translate(8px,-8px)")}/>
      <path d="M374 139 C382 146 378 156 368 162" class="bo-lidS"/>
      ${LB(414, 44, "Orbital rim", "end", 373, 56)}${LB(252, 204, "Retro-orbital fat", "start", 296, 134)}
      ${LB(252, 30, "Rectus m.", "start", 296, 98)}${tm ? LB(252, 226, "Globe", "start", 330, 152) : LB(252, 226, "Globe", "start", 330, 152, 358, 152)}
      ${FXL(414, 228, tm ? "No exophthalmos" : "Exophthalmos", "end")}`; } },

    hashi: { title: "Zoom · pituitary → thyroid · heart", svg: () => `${DEFS()}
      ${ORG(ellD(34, 40, 12, 10), "", 'style="fill:var(--e)"')}${T(34, 20, "Pituitary")}
      <path d="M46 46 Q92 52 104 92" class="bo-arwin flow bo-m" stroke="var(--e)" data-n="stroke-width:2;opacity:.5" data-p="stroke-width:4.5;opacity:1"/>
      ${dots("M46 46 Q92 52 104 92", 4, "var(--e)", 1.4, 0, 1)}
      ${HX(34, 72, "↑TSH")}
      ${airway(160, 26, 236, 28)}
      <g class="bo-m" ${VB(160, 138)} data-n="transform:scale(.88);fill:var(--a)" data-p="transform:scale(1.16);fill:color-mix(in srgb,var(--a) 45%,#e9e6dc)">
        ${ORG(thyD(160, 138, 1))}
        ${[[-30, -20], [-18, 8], [-28, 26], [-20, -4], [24, -18], [30, 6], [18, 24], [26, 34], [-34, 4], [34, -6], [-10, 18], [12, 18]].map(([dx, dy]) =>
          `<circle cx="${160 + dx}" cy="${138 + dy}" r="3.4" class="bo-lymph bo-m" data-n="opacity:0" data-p="opacity:.95"/>`).join("")}</g>
      ${LB(6, 124, "Lobe", "start", 128, 132)}${LB(6, 208, "Trachea", "start", 148, 214)}
      ${FX(160, 236, "Pale goiter · lymphocytes")}
      ${DIV(270)}
      ${T(346, 22, "Heart")}
      ${heartBig(344, 126, 1.65, "animation-duration:.9s;fill:var(--bad)", "animation-duration:1.9s;fill:color-mix(in srgb,var(--bad) 50%,var(--accent))")}
      ${FX(346, 218, "↓HR · ↓CO")}${FX(346, 234, "Cold intolerance")}` },

    cushing: { vb: "0 0 420 344", title: "Zoom · body profile + trabecular bone · source → adrenals", svg: v => {
      const HEADF = "M118 18 C140 18 156 32 157 52 C158 58 160 62 162 66 C163 70 168 78 170 84 C168 87 164 88 161 88 C162 91 163 93 161 95 C162 97 162 99 159 100";
      const BACK = "L100 240 C96 226 96 212 98 200";
      const N = `${HEADF} C160 104 159 108 154 110 C148 112 142 112 138 114 C138 120 139 126 142 132 C150 138 160 144 164 156 C168 172 166 186 160 194 C160 204 161 214 162 222 C163 230 160 236 156 240 ${BACK} C100 180 96 160 94 146 C92 134 96 124 104 116 C104 106 100 96 96 84 C90 62 92 40 100 28 C106 21 112 18 118 18 Z`;
      const C = `${HEADF} C166 106 166 116 156 120 C150 124 146 124 144 126 C146 128 150 132 152 136 C162 142 168 150 170 162 C176 176 184 192 185 206 C186 222 178 234 166 240 ${BACK} C100 180 98 164 96 152 C84 142 80 124 92 114 C98 106 100 96 96 84 C90 62 92 40 100 28 C106 21 112 18 118 18 Z`;
      const stri = [0, 1, 2, 3].map(i => `M${170 + i * 3} ${192 + i * 9} l4 2 l-3 3 l5 2 l-3 3 l5 2`).join(" ");
      return `${DEFS()}
      <path class="bo-iskin bo-m" d="${N}" data-n="opacity:1" data-p="opacity:0"/>
      <path class="bo-iskin bo-m" d="${C}" data-n="opacity:0" data-p="opacity:1"/>
      <path d="M144 70 C164 76 168 102 152 114" class="bo-lmln bo-m" style="stroke-width:1.6" data-n="opacity:0" data-p="opacity:1"/>
      <path d="M112 52 C104 52 103 68 111 69" class="bo-lmln"/><path d="M146 60 Q150 58 154 61" class="bo-lmln"/><path d="M140 52 Q148 49 156 53" class="bo-lmln"/>
      <path d="${stri}" class="bo-striI bo-m" data-n="opacity:0" data-p="opacity:1"/>
      <path class="bo-iskin bo-m" ${VB(114, 186)} data-n="transform:scaleX(1)" data-p="transform:scaleX(.6)" d="M104 132 C100 152 102 178 105 200 C107 214 109 226 110 240 L124 240 C123 222 123 200 124 184 C125 162 125 144 122 134 Z"/>
      ${LB(118, 12, "Side view", "middle", null)}
      ${FXL(6, 100, "Buffalo|hump", "start", 86, 128)}${FXL(182, 116, "Moon|face", "start", 162, 100)}
      ${FXL(192, 166, "Central|obesity", "start", 182, 190)}${FXL(192, 218, "Purple|striae", "start", 180, 212)}
      ${FXL(6, 184, "Thin arms", "start", 108, 196)}
      ${DIV(244)}
      ${T(332, 18, "Trabecular bone (vertebra)")}
      ${honey(258, 28, 148, 144, 11, 3.4, 1.4, .3, 7)}
      ${FXL(258, 196, "Thin cortex", "start", 262, 172)}${FXL(408, 196, "Wide porous|gaps", "end", 352, 110)}
      ${HX(332, 234, "↑Cortisol → bone loss")}
      ${CUSH_SRC(v || "pit")}`; } },
    addison: { title: v => v === "conn" ? "Zoom · adrenal cortex · collecting duct principal cell" : "Zoom · kidney + adrenal · cortex cross-section",
      svg: v => v === "conn" ? CONN() : `${DEFS()}
      <path d="M22 28 L60 66" class="bo-arwin flow" stroke="var(--apc)" stroke-width="3"/>
      ${dots("M22 28 L60 66", 3, "var(--apc)", 1.1, .35, 1)}
      ${HX(8, 18, "↑ACTH", "start")}
      ${kidAdr(80, 154, "add")}
      ${LB(80, 234, "Kidney", "middle", null)}${LB(8, 86, "Adrenal", "start", 60, 100)}
      <path d="M92 78 L156 40 M104 110 L156 186" class="bo-zoom"/>
      ${adrenalXS(226, 120, 64, 72, "add")}
      ${triPts(226, 130, 64, 72, .575).filter((_, i) => i % 26 === 5).map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.4" class="bo-lymph bo-m" data-n="opacity:0" data-p="opacity:.95"/>`).join("")}
      ${HX(150, 212, "↓Cortisol · ↓Aldosterone", "start")}${FX(150, 230, "Cortex atrophied · medulla spared", "start")}` },

    acro: { title: v => v === "acro" || !v ? "Zoom · sella turcica (side view) + visual fields" : "Zoom · sella turcica (side view) + long bone (child)", svg: v => {
      v = v || "acro";
      const dw = v === "dwarf", P = (n, p) => `data-n="${n}" data-p="${dw ? n : p}"`;
      // long bone of a child: open epiphyseal plates; lengthens (gigantism) or stays short (dwarfism)
      const BONE = "M344 54 C344 44 368 44 368 54 C368 62 364 66 362 72 L362 176 C364 182 368 186 368 194 C368 204 344 204 344 194 C344 186 348 182 350 176 L350 72 C348 66 344 62 344 54 Z";
      const right = v === "acro" ? `${T(356, 52, "Visual fields")}
      ${[326, 386].map(x => `<circle cx="${x}" cy="100" r="25" class="bo-field"/><path d="M${x - 25} 100 L${x + 25} 100 M${x} 75 L${x} 125" class="bo-lmln"/>`).join("")}
      <path d="M326 75 A25 25 0 0 0 326 125 Z" class="bo-m bo-blk" data-n="opacity:0" data-p="opacity:.88"/>
      <path d="M386 75 A25 25 0 0 1 386 125 Z" class="bo-m bo-blk" data-n="opacity:0" data-p="opacity:.88"/>
      ${T(326, 142, "L eye")}${T(386, 142, "R eye")}
      ${FX(356, 176, "Bitemporal|hemianopia")}` : `${T(356, 18, "Long bone (child)")}
      <g class="bo-m" ${VB(356, 124)} data-n="transform:scale(1)" data-p="transform:scale(${dw ? ".9,.68" : "1.05,1.14"})">
        ${ORG(BONE, "bo-boneF", 'style="fill:url(#boBoneG)"')}
        <path d="M347 66 L365 66 M347 182 L365 182" class="bo-m bo-plate" data-n="stroke-width:3" data-p="stroke-width:${dw ? 2 : 4.5}"/></g>
      ${LB(414, 96, "Growth|plate", "end", 366, 68)}${LB(300, 150, "Shaft", "start", 350, 126)}
      ${FX(356, 236, dw ? "Short, proportionate" : "Linear growth")}`;
      return `${DEFS()}
      <path d="M60 40 C100 20 230 20 272 40 L272 80 C246 90 226 96 200 94 C186 93 176 96 168 100 C150 98 130 90 110 84 C92 78 74 78 60 82 Z" class="bo-brainI" style="stroke:none"/>
      <path d="M60 82 C74 78 92 78 110 84 C130 90 150 98 168 100 C176 96 186 93 200 94 C226 96 246 90 272 80" class="bo-lmln"/>
      <path d="M110 60 C130 52 150 60 170 54 M200 52 C220 46 236 54 256 48" class="bo-lmln" opacity=".45"/>
      <path d="M62 160 L86 160 C96 156 104 160 106 166 C106 196 122 216 148 216 C174 216 190 204 192 176 L194 146 C196 138 206 136 208 144 L210 160 L272 160 L272 218 C200 228 120 228 62 218 Z" class="bo-boneF"/>
      <path d="M100 166 L196 166" class="bo-dia"/>
      <path d="M162 98 C162 120 160 150 166 176" class="bo-stalk"/><path d="M162 98 C162 120 160 150 166 176" class="bo-stalkH"/>
      <g class="bo-m" ${VB(134, 196)} data-n="transform:scale(1);opacity:1" data-p="${dw ? "transform:scale(.8);opacity:.55" : "transform:scale(1);opacity:1"}">${ORG("M112 182 C112 170 126 166 142 168 C152 169 157 176 157 186 C157 200 148 210 134 210 C120 210 112 198 112 182 Z", "", 'style="fill:color-mix(in srgb,var(--e) 85%,#7a3a6a)"')}</g>
      ${ORG("M158 176 C168 171 182 176 184 188 C186 200 176 208 164 206 C158 204 156 196 157 188 Z", "", 'style="fill:color-mix(in srgb,var(--e) 45%,var(--panel))"')}
      <g class="bo-m" ${VB(134, 206)} ${P("transform:scale(.45);opacity:.0", "transform:scale(2.85);opacity:1")}>
        ${ORG(ellD(134, 192, 14, 14), "", 'style="fill:color-mix(in srgb,var(--bad) 70%,var(--e))"', "boHot")}</g>
      <g class="bo-m" ${P("transform:translateY(0)", "transform:translateY(-24px)")}>
        <g class="bo-m" ${P("stroke:#9c8f6a", "stroke:color-mix(in srgb,var(--bad) 70%,#000)")}><path d="M84 124 L172 150 M84 150 L172 124" stroke-width="12" fill="none" stroke-linecap="round"/></g>
        <g class="bo-m" ${P("stroke:#efe8d2", "stroke:color-mix(in srgb,var(--bad) 55%,#fff)")}><path d="M84 124 L172 150 M84 150 L172 124" stroke-width="8" fill="none" stroke-linecap="round"/></g>
        <path d="M86 122 L170 147" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/></g>
      ${dw ? LB(6, 112, "Optic chiasm", "start", 88, 132) : LB(6, 112, "Optic chiasm", "start", 88, 132, 88, 108)}${LB(6, 194, "Anterior|lobe", "start", 116, 190)}
      ${LB(268, 50, "Hypothalamus", "end", 220, 70)}${LB(268, 118, "Stalk", "end", 162, 118)}${LB(268, 148, "Posterior|lobe", "end", 176, 194)}
      ${LB(167, 238, "Sella turcica", "middle", null)}
      ${dw ? FXL(6, 170, "↓GH output", "start", 116, 186) : FXL(6, 150, "Adenoma", "start", 104, 160)}${HX(6, 236, dw ? "↓GH → ↓IGF-1" : "↑GH → ↑IGF-1", "start")}
      ${DIV(292)}
      ${right}`; } },

    cah: { title: "Zoom · kidney + adrenal · cortex cross-section", svg: () => `${DEFS()}
      ${ORG(ellD(22, 22, 11, 9), "", 'style="fill:var(--e)"')}${T(38, 26, "Pituitary", "bo-t", "start")}
      <path d="M26 32 Q40 50 52 70" class="bo-arwin flow bo-m" stroke="var(--apc)" data-n="stroke-width:2;opacity:.5" data-p="stroke-width:4;opacity:1"/>${dots("M26 32 Q40 50 52 70", 4, "var(--apc)", 1, .3, 1)}
      ${HX(8, 74, "↑ACTH", "start")}
      ${kidAdr(80, 150, "cah")}
      ${LB(8, 196, "Kidney", "start", 56, 176)}${LB(122, 104, "Adrenal", "start", 98, 98)}
      <path d="M96 82 L148 40 M104 108 L148 182" class="bo-zoom"/>
      ${adrenalXS(222, 116, 56, 64, "cah")}
      ${FX(222, 196, "Cerebriform hyperplasia (both glands)")}
      ${[[80, "↑17-OHP"], [210, "↓Na⁺ · ↑K⁺"], [340, "↑Androgens"]].map(([x, s]) =>
        `<g class="bo-m bo-hxg" data-n="opacity:0" data-p="opacity:1"><rect x="${x - 50}" y="210" width="100" height="24" rx="12" class="bo-badge"/>${T(x, 226, s, "bo-hx")}</g>`).join("")}` },

    hpth: { title: v => ({ s: "Zoom · parathyroids (back) · CKD kidney · bone", hypo: "Zoom · parathyroids (back) · kidney · bone",
        rick: "Zoom · parathyroids (back) · kidney · soft bone" })[v] || "Zoom · thyroid (back view) · kidney cut · bone", svg: v => {
      v = v || "p";
      const kx = 252, ky = 112;
      // per-variant gland size: [other three glands, inferior-right gland]
      const GL = { p: ["transform:scale(1)", "transform:scale(2.5);animation:boGlow 1.6s ease-in-out infinite"], s: ["transform:scale(1.9)", "transform:scale(1.9)"],
        hypo: ["transform:scale(.45);opacity:.35", "transform:scale(.45);opacity:.35"], rick: ["transform:scale(1.4)", "transform:scale(1.4)"] }[v];
      const HXT = { p: ["↑PTH", "↑Ca²⁺ · ↓PO₄³⁻"], s: ["↑PTH", "↓Ca²⁺ · ↑PO₄³⁻"], hypo: ["↓PTH", "↓Ca²⁺ · ↑PO₄³⁻"], rick: ["↑PTH (2°)", "↓Ca²⁺ · ↓PO₄³⁻"] }[v];
      const GLX = { p: "Adenoma", s: "Hyperplasia|(all four)", hypo: "Glands lost|(surgery)", rick: "2° hyperplasia" }[v];
      const BST = "M326 34 C326 26 346 26 346 34 L342 50 L342 162 L346 178 C346 186 326 186 326 178 L330 162 L330 50 Z";
      const BBW = "M326 34 C326 26 346 26 346 34 L344 50 C358 84 358 128 344 162 L346 178 C346 186 326 186 326 178 L330 162 C344 128 344 84 330 50 Z";
      const bone = v === "rick" ? `<path d="${BST}" class="bo-boneF bo-m" data-n="opacity:1" data-p="opacity:0"/>
      <g class="bo-m" data-n="opacity:0" data-p="opacity:1"><path d="${BBW}" class="bo-osteoid"/><path d="${BBW}" fill="url(#boOst)" class="bo-shd"/></g>
      <g class="bo-m" data-n="opacity:0" data-p="opacity:1">${honey(372, 52, 40, 54, 6, 1.1, 1.1, .4, 5)}${T(392, 124, "Osteo-|porosis")}${T(392, 152, "(porous)")}</g>
      ${FX(338, 204, "Soft, bowed")}${HX(362, 222, HXT[1])}` : `${honey(312, 28, 100, 150, 9, 2.8, v === "hypo" ? 3.8 : 1.2, v === "hypo" ? 0 : .3, 3)}
      ${FX(362, 204, v === "hypo" ? "Low turnover" : v === "s" ? "Renal bone loss" : "Resorption")}${HX(362, 222, HXT[1])}`;
      const pyr = [-80, -42, -4, 34, 72].map(a => {
        const r = Math.PI / 180, o = (aa, rx, ry) => [f1(kx + 6 + Math.cos(aa * r) * rx), f1(ky + Math.sin(aa * r) * ry)];
        const [b1x, b1y] = o(a - 13, 33, 60), [b2x, b2y] = o(a + 13, 33, 60), [px, py] = o(a, 14, 28);
        return { d: `M${b1x} ${b1y} Q${f1((b1x + b2x) / 2 + Math.cos(a * r) * 4)} ${f1((b1y + b2y) / 2 + Math.sin(a * r) * 4)} ${b2x} ${b2y} L${px} ${py} Z`, px, py, a };
      });
      return `${DEFS()}
      ${T(80, 16, "Thyroid · back view")}
      <g style="fill:color-mix(in srgb,var(--a) 70%,var(--panel2))">${ORG(thyD(80, 124, .86))}</g>
      <path d="M68 24 L68 236 M92 24 L92 236" class="bo-lmln"/><rect x="68" y="24" width="24" height="212" class="bo-lmkT"/>
      ${[[58, 102], [102, 102], [57, 148]].map(([x, y]) => `<g class="bo-m" ${VB(x, y)} data-n="transform:scale(1)" data-p="${GL[0]}">${ORG(ellD(x, y, 6.5, 5.5), "bo-pthF")}</g>`).join("")}
      <g class="bo-m" ${VB(103, 148)} data-n="transform:scale(1)" data-p="${GL[1]}">
        ${ORG(ellD(103, 148, 6.5, 5.5), "bo-m", 'style="fill:var(--t)" data-n="fill:var(--t)" data-p="fill:${v === "p" ? "color-mix(in srgb,var(--bad) 60%,var(--t))" : "var(--t)"}"', "boHot")}</g>
      ${LB(6, 70, "Superior|parathyroids", "start", 56, 98)}${LB(6, 196, "Inferior|parathyroids", "start", 55, 152)}
      ${LB(80, 238, "Esophagus / trachea", "middle", null)}
      ${v === "p" ? FXL(152, 192, GLX, "end", 112, 162) : FXL(158, 40, GLX, "end", 104, 96)}${HX(152, 210, HXT[0], "end")}
      ${DIV(164)}
      <g class="bo-m" ${VB(kx, ky)} data-n="transform:scale(1);opacity:1" data-p="${v === "s" ? "transform:scale(.8);opacity:.7" : "transform:scale(1);opacity:1"}">
      ${ORG(beanD(kx, ky, 46, 82, 1), "bo-kidC")}
      ${ORG(beanD(kx + 4, ky, 36, 66, 1), "bo-kidM")}
      ${pyr.map(p => `<path d="${p.d}" class="bo-pyr"/>`).join("")}
      <path d="${pyr.map(p => `M${p.px} ${p.py} L${f1(kx - 6)} ${ky}`).join(" ")}" class="bo-calyxO"/>
      <path d="${pyr.map(p => `M${p.px} ${p.py} L${f1(kx - 6)} ${ky}`).join(" ")}" class="bo-calyx"/>
      ${pyr.map(p => `<path d="M${f1(p.px - 5)} ${f1(p.py - 3)} Q${p.px} ${f1(p.py + 4)} ${f1(p.px + 5)} ${f1(p.py - 3)}" class="bo-calyxC"/>`).join("")}
      <path d="M${kx - 2} ${ky - 28} Q${kx - 22} ${ky - 14} ${kx - 30} ${ky + 8} Q${kx - 16} ${ky + 8} ${kx - 2} ${ky + 30} Q${kx + 8} ${ky} ${kx - 2} ${ky - 28} Z" class="bo-pelvisF"/>
      ${v === "s" ? `<path d="M${kx + 44} ${ky - 30} l-7 4 l6 5 M${kx + 46} ${ky + 20} l-8 3 l7 6 M${kx + 20} ${ky - 78} l-2 8 l6 2" class="bo-m bo-scar" data-n="opacity:0" data-p="opacity:1"/>` : ""}</g>
      <path d="M${kx - 30} ${ky + 8} C${kx - 46} ${ky + 16} ${kx - 58} ${ky + 34} ${kx - 60} ${ky + 64} L${kx - 60} ${ky + 128}" class="bo-ureter"/>
      ${dots(`M${kx - 6} ${ky} L${kx - 30} ${ky + 8} C${kx - 46} ${ky + 16} ${kx - 58} ${ky + 34} ${kx - 60} ${ky + 64} L${kx - 60} ${ky + 128}`, 4, "var(--warn)", 1.4, 0, v === "p" ? 1 : 0)}
      ${v === "p" ? `<path d="M${kx - 24} ${ky + 4} l5 -9 l5 5 l7 -7 l2 9 l6 3 l-6 6 l2 8 l-9 -2 l-5 7 l-3 -9 l-7 -3 z" class="bo-m bo-stoneI" ${VB(kx - 15, ky + 5)} data-n="transform:scale(.15);opacity:0" data-p="transform:scale(1);opacity:1"/>` : ""}
      ${LB(296, 18, "Cortex", "end", kx + 32, 46)}${LB(176, 18, "Pyramid", "start", kx - 4, 56)}
      ${LB(184, 236, "Ureter", "start", kx - 60, 214)}${LB(296, 236, "Calyx", "end", kx, 140)}${LB(296, 208, "Pelvis", "end", kx - 4, ky + 22)}
      ${v === "p" ? FXL(170, 62, "Stone", "start", kx - 16, ky) : v === "s" ? FXL(170, 62, "Small, scarred", "start", kx + 30, ky - 40) : ""}
      ${DIV(302)}
      ${T(362, 16, v === "rick" ? "Long bone" : "Bone")}
      ${bone}`; } },

    bph: { title: "Zoom · bladder + prostate (frontal section)", svg: () => {
      const blad = "M210 14 C262 14 290 46 288 78 C286 108 254 130 226 146 L194 146 C166 130 134 108 132 78 C130 46 158 14 210 14 Z";
      const lobe = "M203 146 C180 144 164 158 166 178 C168 198 186 208 203 206 Z";
      return `${DEFS()}
      <clipPath id="boBlCl"><path d="${blad}"/></clipPath>
      <path d="M112 8 C124 22 134 34 150 42" class="bo-ureterO"/><path d="${mirX("M112 8 C124 22 134 34 150 42", 210)}" class="bo-ureterO"/>
      <path d="${blad}" class="bo-lumen"/>
      <g clip-path="url(#boBlCl)"><rect x="120" y="96" width="180" height="150" class="bo-urine bo-m" data-n="transform:translateY(0)" data-p="transform:translateY(-70px)"/>
        <rect x="120" y="96" width="180" height="150" class="bo-m" fill="url(#boCyl)" opacity=".4" data-n="transform:translateY(0)" data-p="transform:translateY(-70px)"/></g>
      <path d="${blad}" class="bo-bladW bo-m" data-n="stroke-width:5" data-p="stroke-width:13"/>
      <path d="M164 60 Q172 56 176 64 M246 64 Q250 56 258 60 M150 96 Q156 90 162 96 M258 96 Q264 90 270 96" class="bo-trabB bo-m" data-n="opacity:0" data-p="opacity:1"/>
      <path d="M196 132 L210 120 L224 132" class="bo-lmln"/>
      <g class="bo-m" ${VB(160, 178)} data-n="transform:scale(1)" data-p="transform:scale(1.28,1.22)">${ORG(lobe, "bo-prosF")}<path d="M178 164 Q186 176 180 192 M192 156 Q198 176 194 198" class="bo-lob"/></g>
      <g class="bo-m" ${VB(260, 178)} data-n="transform:scale(1)" data-p="transform:scale(1.28,1.22)">${ORG(mirX(lobe, 210), "bo-prosF")}<path d="${mirX("M178 164 Q186 176 180 192 M192 156 Q198 176 194 198", 210)}" class="bo-lob"/></g>
      <g class="bo-m" ${VB(210, 150)} data-n="transform:scale(0)" data-p="transform:scale(1)">${ORG(ellD(210, 144, 14, 10), "bo-prosF")}</g>
      <rect x="203" y="138" width="14" height="102" class="bo-m bo-ureth" ${VB(210, 190)} data-n="transform:scaleX(1)" data-p="transform:scaleX(.22)"/>
      <rect x="203" y="138" width="14" height="102" fill="url(#boCyl)" class="bo-m bo-shd" ${VB(210, 190)} data-n="transform:scaleX(1)" data-p="transform:scaleX(.22)"/>
      <rect x="196" y="216" width="28" height="8" rx="3" class="bo-lmk"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="210" cy="120" r="3" class="bo-drip bo-m" style="animation-delay:${-i * .3}s" data-n="animation-duration:1.2s;opacity:1" data-p="animation-duration:3.4s;opacity:${i % 2 ? 0 : 1}"/>`).join("")}
      ${LB(8, 22, "Ureter", "start", 122, 20)}${LB(8, 62, "Bladder wall", "start", 134, 66)}${LB(8, 104, "Urine", "start", 170, 116, 170, 60)}
      ${LB(8, 172, "Prostate", "start", 172, 176)}${LB(412, 150, "Bladder|neck", "end", 222, 142)}${LB(412, 222, "Urethra", "end", 216, 230)}
      ${LB(412, 196, "Ext. sphincter", "end", 224, 220)}
      ${FXL(412, 30, "Urine backs up", "end", 268, 40)}${FXL(412, 76, "Thick, trabeculated|bladder wall", "end", 290, 82)}
      ${FXL(412, 118, "Lobes pinch urethra|to a slit", "end", 214, 178)}
      ${HX(8, 214, "T → DHT", "start")}${HX(8, 230, "(5α-reductase)", "start")}`; } },
    pheo: { title: "Zoom · adrenal medulla (cross-section) · heart · arteriole", svg: () => `${DEFS()}
      ${kidAdr(60, 156, "pheo")}
      ${LB(60, 234, "Kidney", "middle", null)}${LB(4, 46, "Adrenal", "start", 40, 96)}
      <path d="M76 82 L128 54 M88 110 L128 178" class="bo-zoom"/>
      ${adrenalXS(178, 108, 46, 54, "pheo")}
      ${FX(206, 196, "Medulla mass · cortex intact")}${HX(206, 214, "↑Epi / NE · ↑urinary VMA")}${FX(206, 232, "Headache · HTN · palpitations")}
      ${DIV(322)}
      ${T(371, 16, "Heart")}
      ${heartBig(371, 68, .85, "animation-duration:.9s;fill:var(--bad)", "animation-duration:.3s;fill:color-mix(in srgb,var(--bad) 85%,#fff)")}
      ${T(371, 134, "Arteriole")}
      ${ORG(ellD(371, 178, 30, 30), "bo-media")}
      <g class="bo-m" ${VB(371, 178)} data-n="transform:scale(1)" data-p="transform:scale(.38)"><circle cx="371" cy="178" r="19" class="bo-lumenB"/></g>
      ${FX(371, 226, "Constricted")}` },

    dm: { title: "Zoom · pancreas → islet of Langerhans · target organs", svg: v => {
      v = v || "t1";
      const t1 = v === "t1", cx = 115, cy = 170;
      const PANC = "M44 66 C40 48 58 40 74 50 C100 60 130 44 160 40 C176 38 188 44 186 54 C184 62 170 64 156 66 C130 70 104 80 84 92 C66 104 48 96 44 82 Z";
      const ring = (r, n, ph) => Array.from({ length: n }, (_, i) => { const a = ph + i * 2 * Math.PI / n; return [f1(cx + Math.cos(a) * r), f1(cy + Math.sin(a) * r)]; });
      const beta = [[cx, cy], ...ring(10, 6, .3), ...ring(20, 11, .1)];
      const alpha = ring(30.5, 15, 0), delta = ring(25, 3, 1.1);
      const cell = ([x, y], c, n, p) => `<circle cx="${x}" cy="${y}" r="4.4" class="bo-m ${c}" data-n="${n}" data-p="${p}"/>`;
      const lym = [[-14, -8], [8, 12], [16, -14], [-6, 18], [-20, 10], [22, 4], [0, -2], [-10, -22], [12, -24]];
      const amy = [[-12, -6], [10, 10], [14, -12], [-8, 16]];
      const FOOT = "M228 170 L237 170 C237 182 237 190 241 195 C249 199 259 201 265 205 C270 209 268 215 261 216 L231 216 C225 216 222 211 223 204 C224 194 228 184 228 170 Z";
      return `${DEFS()}
      <path d="M38 26 C10 42 10 96 40 114" class="bo-ureterO"/>
      ${ORG(PANC, "bo-pancF")}
      <circle cx="118" cy="58" r="4.5" class="bo-isl"/>
      ${LB(196, 20, "Pancreas", "end", 160, 44)}${LB(6, 128, "Duodenum", "start", 20, 100)}
      <path d="M114 62 L74 132 M122 62 L158 132" class="bo-zoom"/>
      ${ORG(ellD(cx, cy, 48, 48), "bo-acin")}${ORG(ellD(cx, cy, 37, 37), "bo-islet")}
      ${alpha.map(p => cell(p, "bo-alpha", "opacity:1", "opacity:1")).join("")}
      ${delta.map(p => cell(p, "bo-delta", "opacity:1", "opacity:1")).join("")}
      ${beta.map(p => cell(p, "bo-beta", "opacity:1", t1 ? "opacity:0" : "opacity:.75")).join("")}
      ${(t1 ? lym : []).map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="3.6" class="bo-lymph bo-m" data-n="opacity:0" data-p="opacity:.95"/>`).join("")}
      ${(t1 ? [] : amy).map(([dx, dy]) => `<path d="${ellD(cx + dx, cy + dy, 5, 3.4)}" class="bo-amy bo-m" data-n="opacity:0" data-p="opacity:.9"/>`).join("")}
      ${LB(6, 160, "β cells", "start", cx - 8, cy - 4)}${LB(6, 208, "α cells", "start", cx - 24, cy + 19)}
      ${t1 ? FXL(196, 222, "Insulitis", "end", cx + 16, cy - 14) : FXL(196, 222, "Amyloid", "end", cx + 14, cy - 12)}
      ${HX(cx, 236, t1 ? "↓↓Insulin · DKA" : "Insulin resistance")}
      ${DIV(206)}
      ${ORG(ellD(240, 50, 22, 22), "bo-fundus")}<circle cx="248" cy="48" r="5" class="bo-disc"/>
      <path d="M248 48 C238 40 230 36 222 40 M248 48 C238 56 230 62 224 66 M248 48 C254 38 256 34 258 30 M248 48 C256 58 258 62 260 68" class="bo-retv"/>
      <g class="bo-m" data-n="opacity:0" data-p="opacity:1">${[[232, 46, 2.6], [238, 60, 2], [252, 38, 1.8], [228, 56, 1.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="bo-hem"/>`).join("")}
        ${[[244, 62], [234, 38], [254, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" class="bo-exu"/>`).join("")}</g>
      ${T(274, 46, "Eye (fundus)", "bo-t", "start")}${FX(274, 62, "Retinopathy", "start")}
      <g class="bo-m" ${VB(240, 124)} data-n="transform:scale(1);opacity:1" data-p="transform:scale(.84);opacity:.75">${ORG(beanD(240, 124, 15, 24, 1), "bo-kidC")}</g>
      ${T(274, 120, "Kidney", "bo-t", "start")}${FX(274, 136, "Nephropathy", "start")}
      ${ORG(FOOT, "bo-iskin")}
      <g class="bo-m" ${VB(250, 211)} data-n="transform:scale(.2);opacity:0" data-p="transform:scale(1);opacity:1"><path d="${ellD(250, 211, 5, 3)}" class="bo-ulcI"/></g>
      ${T(274, 190, "Foot", "bo-t", "start")}${FX(274, 206, "Neuropathy · ulcer", "start")}
      ${t1 ? "" : FX(312, 232, "+ Acanthosis nigricans")}`; } },

    turner: { title: "Zoom · aorta + valve · kidneys · uterus & ovaries", svg: () => {
      const L = beanD(186, 100, 15, 34, -1), R = beanD(244, 100, 15, 34, 1);
      const OV = (x, s) => `<g class="bo-m" ${VB(x, 116)} data-n="transform:scale(1)" data-p="transform:scale(1.3,.28)">${ORG(ellD(x, 116, 11, 8), "bo-m bo-ovF", 'data-n="fill:color-mix(in srgb,var(--h) 45%,#f3d9c8)" data-p="fill:#e9e3d6"')}
        ${[[-4, -2], [4, 2], [0, 3]].map(([dx, dy]) => `<circle cx="${x + dx * s}" cy="${116 + dy}" r="2" class="bo-foll bo-m" data-n="opacity:1" data-p="opacity:0"/>`).join("")}</g>`;
      return `${DEFS()}
      ${T(66, 16, "Aorta")}
      <path d="M44 72 L40 32 M57 66 L57 26 M70 72 L74 32" class="bo-artS"/>
      <path d="M30 196 L30 104 C30 52 84 52 84 104" class="bo-aortaS"/>
      <path d="M84 104 L84 128" class="bo-aortaS bo-m" data-n="stroke-width:18" data-p="stroke-width:6"/>
      <path d="M84 128 L84 176" class="bo-aortaS"/>
      ${ORG(ellD(30, 198, 13, 13), "bo-valve")}
      <path d="M30 198 L30 186 M30 198 L19.5 204 M30 198 L40.5 204" class="bo-cusp bo-m" data-n="opacity:1" data-p="opacity:0"/>
      <path d="M18 198 L42 198" class="bo-cusp bo-m" data-n="opacity:0" data-p="opacity:1"/>
      ${FXL(98, 112, "Coarc-|tation", "start", 89, 116)}
      ${LB(50, 216, "Aortic valve", "start", 40, 204)}${FXL(50, 234, "→ bicuspid", "start")}
      ${DIV(150)}
      ${T(215, 16, "Kidneys")}
      <path d="M215 30 L215 222" class="bo-lmln" opacity=".4"/>
      <path d="M198 102 C206 140 200 180 202 222 M232 102 C224 140 230 180 228 222" class="bo-ureterO" style="stroke-width:4"/>
      <g class="bo-m" ${VB(186, 100)} data-n="transform:rotate(0deg)" data-p="transform:rotate(-18deg)">${ORG(L, "bo-kidC")}</g>
      <g class="bo-m" ${VB(244, 100)} data-n="transform:rotate(0deg)" data-p="transform:rotate(18deg)">${ORG(R, "bo-kidC")}</g>
      <path d="M194 128 C202 150 228 150 236 128" class="bo-isth bo-m" data-n="opacity:0" data-p="opacity:1"/>
      ${FX(215, 214, "Horseshoe kidney")}
      ${DIV(280)}
      ${T(350, 16, "Uterus + ovaries")}
      <path d="M332 102 C318 92 306 96 300 108 M368 102 C382 92 394 96 400 108" class="bo-tubeI"/>
      <g class="bo-m" ${VB(350, 130)} data-n="transform:scale(1)" data-p="transform:scale(.8)">${ORG("M350 92 C368 92 374 104 372 118 C370 132 360 140 358 152 L358 176 L342 176 L342 152 C340 140 330 132 328 118 C326 104 332 92 350 92 Z", "bo-uterF")}</g>
      ${OV(300, 1)}${OV(400, -1)}
      ${LB(296, 62, "Ovary", "start", 300, 106)}${LB(414, 196, "Uterus", "end", 357, 162)}
      ${FX(350, 214, "Streak ovaries")}${HX(350, 232, "↓Estrogen · ↑FSH/LH")}`; } },

    kline: { title: "Zoom · testis · seminiferous tubules (cross-section)", svg: () => {
      const TUB = [[214, 80], [300, 72], [250, 154], [336, 150]];
      const tub = ([x, y]) => {
        const dots = [[25, 15], [19, 11], [12, 7]].map(([r, n]) => Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n + r; return `<circle cx="${f1(x + Math.cos(a) * r)}" cy="${f1(y + Math.sin(a) * r)}" r="${r > 20 ? 3 : 2.5}"/>`; }).join("")).join("");
        return `<g class="bo-m" ${VB(x, y)} data-n="transform:scale(1)" data-p="transform:scale(.8)">
          <circle cx="${x}" cy="${y}" r="30" class="bo-tubF"/>
          <g class="bo-germ bo-m" data-n="opacity:1" data-p="opacity:0">${dots}<path d="M${x - 4} ${y - 2} q3 -4 6 0 q3 4 6 0 M${x - 6} ${y + 4} q3 -4 6 0" class="bo-tail"/></g>
          <circle cx="${x}" cy="${y}" r="30" class="bo-bm bo-m" data-n="stroke-width:2;stroke:color-mix(in srgb,var(--muted) 70%,var(--panel))" data-p="stroke-width:9;stroke:color-mix(in srgb,var(--h) 35%,#f1d6e2)"/></g>`;
      };
      const LEY = (x, y, n, p) => `<g class="bo-m" data-n="opacity:${n}" data-p="opacity:${p}">${[[0, 0], [7, 3], [2, 8], [-5, 5]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="3.6" class="bo-leyd"/>`).join("")}</g>`;
      return `${DEFS()}
      ${T(80, 16, "Testis")}
      <path d="M90 22 C90 44 91 64 90 86" class="bo-ureterO"/>
      <g class="bo-m" ${VB(80, 104)} data-n="transform:scale(1)" data-p="transform:scale(.55)">
        ${ORG(ellD(80, 104, 30, 40), "bo-tesF")}${ORG("M102 70 C118 82 118 128 100 142 C108 124 110 92 98 74 Z", "bo-epid")}</g>
      ${LB(156, 46, "Epididymis", "end", 106, 80, 94, 91)}
      ${FX(80, 168, "Small, firm|testis")}
      ${DIV(160)}
      ${T(270, 16, "Seminiferous tubules")}
      ${TUB.map(tub).join("")}
      ${LEY(255, 108, 1, 1)}${LEY(293, 128, 1, 1)}${LEY(346, 102, 0, 1)}${LEY(206, 126, 0, 1)}
      ${LB(414, 44, "Tubule", "end", 326, 62)}${LB(414, 112, "Leydig|cells", "end", 300, 130)}
      ${FXL(414, 196, "Hyalinized · no germ cells", "end", 336, 178)}
      ${[[62, "↓Testosterone"], [200, "↓Inhibin B"], [338, "↑FSH / LH"]].map(([x, s]) =>
        `<g class="bo-m bo-hxg" data-n="opacity:0" data-p="opacity:1"><rect x="${x - 56}" y="210" width="112" height="24" rx="12" class="bo-badge"/>${T(x, 226, s, "bo-hx")}</g>`).join("")}`; } },

    crypt: { title: "Zoom · path of testicular descent (one side) · timing", svg: () => {
      const PATH = "M78 66 C84 92 108 112 128 120 L166 144 C176 152 182 160 180 168 C178 180 186 192 194 200";
      const ST = [[80, 72, "1"], [146, 132, "2"], [180, 166, "3"], [194, 200, "4"]];
      const tick = (y, s) => `<path d="M300 ${y} L312 ${y}" class="bo-lmln"/>${T(318, y + 4, s, "bo-t", "start")}`;
      return `${DEFS()}
      <path d="M12 150 C36 122 76 126 102 156 C116 174 134 186 160 190" class="bo-lmln" opacity=".5"/>
      ${ORG(beanD(64, 38, 13, 22, -1), "bo-kidF")}${LB(96, 22, "Kidney", "start", 76, 30)}
      <path d="M122 115 L170 147" class="bo-canal"/>
      ${ORG(ellD(196, 202, 26, 20), "bo-iskin")}
      <path d="${PATH}" class="bo-dpath"/>
      ${ST.map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="7" class="bo-stn"/>${T(x, y + 4, n, "bo-stnT")}`).join("")}
      <path d="M86 76 C108 110 158 140 178 166 C184 176 188 186 192 192" class="bo-cord bo-m" data-n="opacity:1" data-p="opacity:0"/>
      <path d="M86 76 C100 100 122 116 140 124" class="bo-cord bo-m" data-n="opacity:0" data-p="opacity:1"/>
      <g class="bo-m" data-n="transform:translate(0px,0px)" data-p="transform:translate(-48px,-70px)">${ORG(ellD(194, 202, 9, 12), "bo-tesF")}${ORG("M202 194 C208 198 208 210 201 214 C204 208 204 200 200 196 Z", "bo-epid")}</g>
      ${LB(6, 98, "Abdominal", "start", 73, 75)}${LB(6, 150, "Inguinal|canal", "start", 139, 133)}
      ${LB(212, 150, "Prescrotal", "start", 187, 164)}${LB(228, 214, "Scrotum", "start", 216, 206)}
      ${FXL(212, 102, "Arrested|testis", "start", 154, 126)}
      ${FX(120, 236, "↑Infertility · ↑germ cell tumor")}
      ${DIV(292)}
      ${T(354, 18, "Timing")}
      <path d="M306 36 L306 200" class="bo-lmln"/>
      <rect x="301" y="40" width="10" height="36" rx="3" class="bo-bandOk"/><rect x="301" y="112" width="10" height="84" rx="3" class="bo-bandRx"/>
      ${tick(40, "Birth")}${tick(76, "3 mo")}${tick(112, "6 mo")}${tick(160, "12 mo")}${tick(196, "18 mo")}
      ${T(356, 52, "May still|descend", "bo-t", "start")}${T(346, 132, "Orchiopexy|6–18 mo", "bo-fx", "start")}
      ${T(356, 176, "ideal ≤12", "bo-t", "start")}
      ${T(354, 226, "Unlikely after 6 mo")}`; } }

  };

  // ---------- State ----------
  const st = { cond: "normal", path: true, blind: false, answered: false, wrong: [], cyc: {}, cat: "all", v: {} };
  let root, body, inset, cardEl;
  // current variant of a condition, and the lookup key "cond" / "cond:variant" (default variant → plain cond)
  const vOf = k => VARS[k] ? (st.v[k] || VARS[k][0][0]) : "";
  const keyOf = (k, tbl) => { const v = vOf(k), kv = k + ":" + v; return v && tbl[kv] ? kv : tbl[k] ? k : VARS[k] ? k + ":" + VARS[k][0][0] : k; };
  const vName = k => { const v = vOf(k); return v ? VARS[k].find(x => x[0] === v)[2] : NAME[k]; };

  function html() {
    return `<div class="card an-card">
      <div class="an-ctrl bo-pillrow"><span class="note">Condition</span>
        <div class="seg bo-cat" id="boCat" role="group" aria-label="Filter conditions">${[["all", "All"], ["endo", "Endocrine"], ["repro", "Repro"]].map(([k, s]) => `<button data-c="${k}">${s}</button>`).join("")}</div>
        <div class="seg bo-pills" id="boPills">${COND.map(([k, s]) => `<button data-v="${k}">${s}</button>`).join("")}</div></div>
      <div class="an-ctrl">
        <button class="btn bo-cmp" id="boCmp"></button>
        <div class="tg bo-tg" id="boBlind"><span>Blind quiz mode<small>Name and hormones hidden</small></span><span class="sw"></span></div>
      </div>
      <div class="bo-grid">
        <div class="stage bo-left">${bodySVG()}</div>
        <div class="bo-right">
          <div class="stage bo-inwrap"><div class="bo-inhead"><div class="bo-intitle" id="boInTitle"></div><div class="seg bo-var" id="boVar"></div></div><svg class="bo-in" id="boIn" viewBox="0 0 420 240"></svg></div>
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
    const list = st.blind || s === "normal" ? ORGANS.map(o => o.concat(["org"])) : CALL[keyOf(s, CALL)];
    const k = s === "normal" ? null : FIGK[keyOf(s, FIGK)];
    g.innerHTML = list.map(([side, y, txt, tx, ty, kind]) => {
      if (k) { tx = f1(220 + (tx - 220) * k[0]); ty = f1(538 - (538 - ty) * k[1]); }
      const L = side === "L", x = L ? 118 : 322, lx = L ? 124 : 316;
      return `<g class="fade-in"><line x1="${lx}" y1="${y - 4}" x2="${tx}" y2="${ty}" class="bo-lead"/><circle cx="${tx}" cy="${ty}" r="1.8" class="bo-dot"/>
        <text x="${x}" y="${y}" text-anchor="${L ? "end" : "start"}" class="${kind === "hx" ? "bo-hx bo-lbl" : kind === "org" ? "bo-t bo-lbl" : "bo-fx bo-lbl"}">${txt}</text></g>`;
    }).join("");
  }

  function relGlow() {
    body.querySelectorAll(".bo-hot").forEach(e => {
      const rel = !st.blind && st.cond !== "normal" && (REL[keyOf(st.cond, REL)] || []).includes(e.dataset.o);
      e.classList.toggle("bo-rel", rel);
      e.classList.toggle("bo-idle", !st.blind && st.cond === "normal");
    });
  }

  function buildInset() {
    const def = INSET[st.cond], v = vOf(st.cond);
    root.querySelector("#boInTitle").textContent = typeof def.title === "function" ? def.title(v) : def.title;
    inset.setAttribute("viewBox", def.vb || "0 0 420 240");   // a taller inset only where the condition asks for one
    inset.innerHTML = def.svg(v);
    applyMorph(inset, false);
    inset.getBoundingClientRect();                       // commit the normal state so the morph animates
    requestAnimationFrame(() => applyMorph(inset, shown() !== "normal"));
  }

  function card() {
    const c = CARD[keyOf(st.cond, CARD)];
    if (st.blind && !st.answered) {
      cardEl.innerHTML = `<div class="bo-name">Mystery patient <span class="chip">Blind</span></div>
        <div class="bo-row"><span class="bo-k">Your task</span><span>Watch the body and the zoom, flip Normal ↔ Pathology, then pick the condition in the bar above.</span></div>
        ${st.wrong.length ? `<div class="bo-row"><span class="bo-k">Not it</span><span class="bo-tags">${st.wrong.map(w => `<span class="chip bo-no">${NAME[w]}</span>`).join("")}</span></div>` : ""}`;
      return;
    }
    cardEl.innerHTML = `<div class="bo-name">${st.blind ? "✓ " : ""}${vName(st.cond)} <span class="chip ${c.lec[0]}">${c.lec[1]}</span></div>
      <div class="bo-row"><span class="bo-k">Hormone shift</span><span class="bo-shift">${c.shift}</span></div>
      <div class="bo-row"><span class="bo-k">Why it changes</span><span>${c.why}</span></div>
      <div class="bo-row"><span class="bo-k">Exam clues</span><span class="bo-tags">${c.clues.map(x => `<span class="chip">${x}</span>`).join("")}</span></div>
      ${st.blind ? `<div style="margin-top:10px"><button class="btn primary" id="boNext">Next mystery ›</button></div>` : ""}`;
    const nx = cardEl.querySelector("#boNext");
    if (nx) nx.onclick = deal;
  }

  function controls() {
    root.querySelectorAll("#boCat button").forEach(b => b.classList.toggle("on", b.dataset.c === st.cat));
    root.querySelectorAll("#boPills button").forEach(b => {
      const k = b.dataset.v;
      b.hidden = st.cat !== "all" && CAT[k] && CAT[k] !== st.cat;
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
    // compare-variant sub-toggle (hidden while a blind mystery is unanswered: its labels would give the answer away)
    const vb = root.querySelector("#boVar"), vs = VARS[st.cond];
    vb.innerHTML = vs && !(st.blind && !st.answered) ? vs.map(([k, s]) => `<button data-x="${k}" class="${k === vOf(st.cond) ? "on" : ""}">${s}</button>`).join("") : "";
    vb.querySelectorAll("button").forEach(b => b.onclick = () => { st.v[st.cond] = b.dataset.x; st.path = true; render(true); });
  }

  function render(rebuildInset) {
    body.dataset.st = shown();
    body.dataset.v = shown() === "normal" ? "" : vOf(st.cond);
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
    const pool = COND.map(c => c[0]).filter(k => k !== "normal" && k !== st.cond && (st.cat === "all" || CAT[k] === st.cat));
    st.cond = pool[Math.floor(Math.random() * pool.length)];
    if (VARS[st.cond]) st.v[st.cond] = VARS[st.cond][Math.floor(Math.random() * VARS[st.cond].length)][0];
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
    root.querySelectorAll("#boCat button").forEach(b => b.onclick = () => {
      st.cat = b.dataset.c;
      if (st.blind) deal(); else render(false);
    });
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
  // open a condition (and variant) from elsewhere, e.g. a Summary cross-link; leaves Blind mode
  function open(k, v) {
    if (!INSET[k]) return;
    st.blind = false; st.answered = false; st.wrong = [];
    if (st.cat !== "all" && CAT[k] && CAT[k] !== st.cat) st.cat = "all";
    if (v && VARS[k]) st.v[k] = v;
    st.cond = k; st.path = true;
    render(true);
  }
  return { _st: st, _select: select, _deal: deal, _open: open };
})();
