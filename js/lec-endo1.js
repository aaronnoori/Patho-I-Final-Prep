/* =====================================================================
   Endo 1 — Hypothalamus, anterior & posterior pituitary (lec "N1")
   Dr. Maiyon Park · Pathophysiology 5160 · Chapter 9 pp 402–427
   Written from the slide deck + session learning outcomes (slide 2).
   Batch 1: N1-01 … N1-10
   LO1 hormones: structure, solubility, feedback        → 01, 02
   LO2 hypothalamic–pituitary relationship              → 03, 04
   LO3 three families of anterior pituitary hormones    → 05, 06
   LO4 growth hormone, IGF-1 and related pathology      → 04, 07, 08
   LO5 posterior pituitary hormones                     → 03, 09, 10
   Figures: 01 table · 02 graph · 04 lab table · 07 graph · 09 bar chart
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N1-01", lec: "N1", lo: "LO1", topic: "Structure vs solubility: receptor location", figure: "n1Fractions", priority: "must", difficulty: "hard",
    caption: "Two hormones (A and B), each studied in its own target cells. Radiolabeled precursor uptake, binding to subcellular fractions, and the effect of blocking new gene transcription.",
    stem: "An investigator characterizes two hormones of the same endocrine axis. Hormone A dissolves freely in plasma, and hormone B travels mostly bound to a carrier protein. Results are shown. Which pair of hormones best fits A and B?",
    options: [
      "A is ACTH; B is cortisol",
      "A is TSH; B is thyroxine",
      "A is cortisol; B is ACTH",
      "A is growth hormone; B is prolactin",
      "A is oxytocin; B is ADH"
    ],
    answer: 0,
    explanation: "Read the table as two separate classifications. Structure: B incorporates labeled cholesterol, so it is a steroid hormone (gonadal or adrenocortical); A incorporates labeled amino acids, so it is amino acid-based. Solubility: A is water soluble and binds the plasma-membrane fraction, so it acts through a cell-surface receptor and its effect does not require new transcription; B is lipid soluble, binds the cytoplasmic/nuclear fraction, and its effect is delayed and blocked by a transcription inhibitor because an intracellular receptor changes gene expression. ACTH (a peptide from the POMC family) and cortisol (an adrenocortical steroid) fit both columns. TSH/thyroxine is the trap: thyroxine is lipid soluble with an intracellular receptor, so it would match B's solubility, but it is an amino acid derivative and would not incorporate cholesterol. Swapping ACTH and cortisol reverses every row. Growth hormone and prolactin are both peptides from the same family, and oxytocin and ADH are both peptides with surface receptors, so neither pair contains a steroid.",
    ref: "Endo-1 · LO1 · Peptide vs steroid (structure) and water- vs lipid-soluble (solubility); receptor location"
  },
  {
    id: "N1-02", lec: "N1", lo: "LO1", topic: "Positive vs negative feedback", figure: "n1Surge", priority: "should", difficulty: "hard",
    caption: "Plasma estrogen and LH across one menstrual cycle (each scaled to its own peak).",
    stem: "A 27-year-old woman tracks her hormones across one menstrual cycle. Through most of the cycle, rising ovarian hormone output lowers anterior pituitary gonadotropin secretion. Over the 1–2 days around point X, however, the relationship changes. Which statement best describes the regulation operating at point X?",
    options: [
      "Positive feedback: sustained high estrogen drives further LH and FSH release, a self-augmenting loop",
      "Negative feedback: high estrogen inhibits GnRH, so the LH peak reflects a delayed rebound after suppression",
      "Receptor down-regulation: high estrogen removes its own receptors from gonadotrophs, releasing LH from inhibition",
      "A neural release mechanism: hypothalamic neurons store LH in axon terminals and release it directly into the blood",
      "A humoral release mechanism: LH is released in direct response to a change in plasma ion concentration"
    ],
    answer: 0,
    explanation: "Negative feedback is the rule: the final hormone of an axis feeds back on the anterior pituitary or hypothalamus to limit its own further secretion, which makes the loop self-limiting. That describes most of this cycle. Positive feedback is the uncommon exception in which the hormone's action causes more of its own stimulus to be secreted, so the loop is self-augmenting. The lecture's example is exactly this one: estrogen acting on FSH and LH secretion by the anterior pituitary during the menstrual cycle. At X, estrogen has been high for a sustained period and LH rises steeply in step with it rather than falling. A rebound after suppression would follow a fall in estrogen, not a peak. Down-regulation is a change in receptor number on target cells, not a reversal of the feedback sign. The neural mechanism describes ADH and oxytocin, which are made in hypothalamic neurons and released from the posterior pituitary; LH is an anterior pituitary glycoprotein released under GnRH control. The humoral mechanism is the Ca²⁺–parathyroid example.",
    ref: "Endo-1 · LO1 · Negative feedback (self-limiting) vs positive feedback (self-augmenting: estrogen → LH/FSH)"
  },
  {
    id: "N1-03", lec: "N1", lo: "LO2", topic: "Pituitary stalk: portal system vs axons", priority: "must", difficulty: "hard",
    stem: "A 34-year-old man has his pituitary stalk (infundibulum) completely severed in a motor vehicle accident. The anterior and posterior lobes are otherwise undamaged. Over the following days he passes large volumes of dilute urine. Which pattern of anterior pituitary hormone secretion is most likely?",
    options: [
      "TSH, ACTH, GH, LH and FSH decrease, while prolactin increases",
      "TSH, ACTH, GH, LH, FSH and prolactin all decrease",
      "TSH, ACTH, GH, LH, FSH and prolactin all increase",
      "Unchanged, because the stalk carries only axons to the posterior lobe",
      "TSH, ACTH, GH, LH and FSH increase, while prolactin decreases"
    ],
    answer: 0,
    explanation: "The stalk carries both lines of hypothalamic control, so cutting it breaks both. Hormonal control of the anterior pituitary: hypothalamic neurons secrete releasing or inhibiting hormones into a primary capillary plexus, and portal veins carry them to the anterior pituitary. Severing the stalk interrupts the portal system, so the trophs lose their stimulatory releasing hormones (TRH, CRH, GHRH, GnRH) and TSH, ACTH, GH, LH and FSH fall. Lactotrophs are the exception because their dominant hypothalamic control is inhibitory: dopamine (prolactin-inhibiting hormone). Remove dopamine and prolactin secretion rises. Neural control of the posterior pituitary: ADH is made in hypothalamic neurosecretory cells and transported down axons to be stored in the posterior lobe, so cutting those axons deprives the kidney of ADH, which is why he has polyuria with dilute urine. Uniform loss of all six hormones would ignore the dopamine brake; uniform increase or prolactin falling reverses the direction of control. The stalk is not axons alone — the portal veins run through it as well.",
    ref: "Endo-1 · LO2 · Hypothalamic–pituitary portal system (hormonal) vs posterior pituitary axons (neural); dopamine as prolactin-inhibiting hormone"
  },
  {
    id: "N1-04", lec: "N1", lo: "LO2 / LO4", topic: "Locating the lesion in the GH axis", figure: "n1GHaxis", priority: "must", difficulty: "hard",
    caption: "Plasma GHRH, growth hormone and IGF-1 in four patients, relative to reference ranges. GHRH was measured in peripheral plasma.",
    stem: "A 51-year-old woman has a 5-year history of increasing ring and shoe size, widened spaces between her teeth, and coarse facial features. MRI shows a diffusely enlarged pituitary without a discrete adenoma, and CT reveals a mass in the pancreas. Which hormone profile in the table is most consistent with her disease, and why?",
    options: [
      "Patient 2, because tumor GHRH drives somatotrophs regardless of IGF-1 feedback, so all three are high",
      "Patient 1, because a growth-hormone-secreting pituitary adenoma suppresses GHRH through negative feedback while GH and IGF-1 rise",
      "Patient 3, because the pancreatic mass destroys the source of IGF-1, so GHRH and GH rise without any target effect",
      "Patient 4, because the pancreatic mass secretes somatostatin, which suppresses the entire axis",
      "Patient 2, because GH and IGF-1 exert positive feedback on hypothalamic GHRH release"
    ],
    answer: 0,
    explanation: "Acromegaly is excess GH after epiphyseal closure: periosteal bone growth, enlarged hands and feet, widened tooth spaces and coarsened features. Most cases come from a pituitary adenoma, but the lecture lists ectopic over-secretion of GH or GHRH as a less common cause — and her imaging (diffuse pituitary enlargement, no adenoma, plus a pancreatic mass) points to an ectopic GHRH source. Work the axis from the top: the tumor's GHRH continually drives somatotrophs, so GH is high, and GH drives hepatic IGF-1 production, so IGF-1 is high. IGF-1 and GH normally inhibit GHRH and GH secretion through negative feedback, but a tumor is not under that control, so plasma GHRH stays elevated: all three up is Patient 2. Patient 1 is the usual pituitary adenoma: GH and IGF-1 high, and GHRH appropriately suppressed by negative feedback, but her pituitary has no adenoma and her GHRH would not be suppressed. Patient 3 (GHRH up, GH and IGF-1 down) is a pituitary somatotroph failure with loss of feedback, and IGF-1 is made in the liver, not the pancreas. Patient 4 (everything low) would fit somatostatin inhibition or hypothalamic failure but cannot produce acromegaly. GH and IGF-1 feed back negatively, not positively.",
    ref: "Endo-1 · LO2/LO4 · GHRH → GH → IGF-1 (liver), negative feedback, acromegaly from adenoma vs ectopic GHRH"
  },
  {
    id: "N1-05", lec: "N1", lo: "LO3", topic: "POMC and hyperpigmentation in Addison disease", priority: "must", difficulty: "hard",
    stem: "A 42-year-old woman has 6 months of fatigue, weight loss and dizziness on standing. Examination shows darkening of the skin over her knuckles, in her palmar creases and in a surgical scar, with patchy brown pigmentation of the gums. Morning cortisol is low and plasma ACTH is markedly elevated. Which mechanism best explains her skin and mucosal findings?",
    options: [
      "Lost cortisol feedback raises corticotroph POMC output, and ACTH and POMC-derived MSH both stimulate melanocytes",
      "Low cortisol directly activates melanocytes, since cortisol normally binds melanocyte surface receptors to inhibit pigment production",
      "High ACTH is cleaved into β-endorphin, which stimulates melanocytes in skin creases and mucosa",
      "Loss of negative feedback raises TSH, which shares an α subunit with MSH and stimulates melanocytes",
      "The adrenal cortex, no longer making cortisol, diverts cholesterol into melanin synthesis"
    ],
    answer: 0,
    explanation: "This is Addison disease, primary adrenal insufficiency: the adrenal cortex (the ACTH target tissue) fails, cortisol falls, and the hypothalamus and anterior pituitary are released from negative feedback. Corticotrophs respond by producing more pro-opiomelanocortin. POMC is a precursor that endopeptidases cleave into ACTH, β- and γ-lipotropin, β-endorphin and melanocyte-stimulating hormone. Because POMC and ACTH contain MSH activity, the excess drives pigmentation, characteristically in scars, skin creases such as the knuckles, and mucous membranes such as the gums. Cortisol is a lipid-soluble steroid with an intracellular receptor and does not act as a surface brake on melanocytes. β-endorphin is a POMC product but is not the pigment signal. TSH belongs to the glycoprotein family (α and β subunits), not the POMC family, and MSH has no α subunit. Cholesterol is diverted toward steroid synthesis, never melanin.",
    ref: "Endo-1 · LO3 · POMC family (ACTH, β-endorphin, MSH); Addison disease: ↑POMC/ACTH by negative feedback → hyperpigmentation"
  },
  {
    id: "N1-06", lec: "N1", lo: "LO3", topic: "Glycoprotein hormones: shared α, specific β", priority: "should", difficulty: "hard",
    stem: "A research laboratory measures LH with an immunoassay built on a single antibody against the hormone's α subunit. Samples from a woman 9 weeks into pregnancy and from a man with very high TSH both read as having strikingly elevated 'LH', although neither has an LH abnormality. Which change would best make the assay specific for LH?",
    options: [
      "Use an antibody against the LH β subunit, since the α subunit is shared by TSH, FSH, LH and hCG",
      "Use an antibody against the LH α subunit with higher affinity, because LH's α subunit differs slightly from that of TSH and hCG",
      "Use an antibody against ACTH, because LH is processed from the same precursor protein",
      "Measure LH in a lipid extract of plasma, because glycoprotein hormones are lipid soluble",
      "Use an antibody against the β subunit of TSH, because TSH and LH share a β subunit that confers specificity"
    ],
    answer: 0,
    explanation: "TSH, FSH and LH form the glycoprotein family of anterior pituitary hormones. Each is a heterodimer: the α subunit is identical across all three (it is synthesized from the same mRNA), and the β subunit differs and confers specificity — which is why TSH acts on the thyroid while FSH and LH act on the ovaries and testes. Placental hCG is structurally related to this family. An antibody against the α subunit therefore cannot tell these hormones apart, and it lights up in pregnancy (high hCG) and in a man with high TSH. Only an antibody against the LH-specific β subunit solves the problem. The α subunit is identical, not slightly different, so raising affinity does nothing. ACTH comes from POMC, a different family and precursor. Glycoprotein hormones are amino acid-based and water soluble. The β subunit is what differs between hormones, so it cannot be shared by TSH and LH.",
    ref: "Endo-1 · LO3 · Glycoprotein hormones (TSH, FSH, LH): identical α subunit, specific β subunit; hCG is structurally related"
  },
  {
    id: "N1-07", lec: "N1", lo: "LO4", topic: "Pulsatile GH: why IGF-1 is the marker", figure: "n1Pulse", priority: "must", difficulty: "hard",
    caption: "Plasma GH sampled every 20 minutes over 24 hours in a healthy adult (solid), with IGF-1 in the same person (dashed, relative scale). ● = a single 09:00 clinic sample. Shaded = sleep.",
    stem: "A 46-year-old man has enlarging hands and feet, a protruding jaw with widening gaps between his teeth, and new glucose intolerance. A single growth hormone level drawn at 09:00 in clinic is within the reference range. Based on the secretion pattern shown, which statement best explains how acromegaly should be evaluated?",
    options: [
      "Measure IGF-1: GH comes in brief pulses, so one sample can hit a trough, while IGF-1 stays steady",
      "The normal 09:00 GH excludes acromegaly, because GH secretion peaks in the morning",
      "GH should be repeated in the afternoon, because GH is secreted continuously at a steady rate once a person is awake",
      "IGF-1 should be measured, because it is produced by the anterior pituitary alongside GH and is co-secreted in the same pulses",
      "Somatostatin should be measured, because high somatostatin is the cause of acromegaly"
    ],
    answer: 0,
    explanation: "GH is released in pulsatile bursts about every 2 hours, with the largest burst in the first two hours of deep sleep, and very low levels between bursts. The marked 09:00 sample sits in an inter-pulse trough, so a normal random GH says very little — it neither confirms nor excludes excess. Most GH action is carried out by IGF-1 (somatomedin), which the liver makes in response to GH. IGF-1 integrates GH exposure over time and does not swing pulse to pulse, which is why the lecture calls an increased IGF-1 the diagnostic marker for acromegaly. GH peaks in sleep, not in the morning, and its secretion is never steady. IGF-1 comes from the liver, not the pituitary, and its stability is the whole point. Somatostatin inhibits GH secretion; acromegaly comes from too much GH (usually a pituitary adenoma), not too much somatostatin.",
    ref: "Endo-1 · LO4 · Pulsatile GH secretion (every ~2 h; largest in deep sleep); IGF-1 as diagnostic marker for acromegaly"
  },
  {
    id: "N1-08", lec: "N1", lo: "LO4", topic: "Direct GH vs IGF-1 actions: glucose intolerance", priority: "must", difficulty: "hard",
    stem: "A 49-year-old man with acromegaly from a pituitary adenoma has fasting hyperglycemia. His fasting insulin level is higher than normal, and his plasma free fatty acids are elevated. Visual field testing shows loss of the outer (temporal) half of the visual field in both eyes. Which mechanism best explains his hyperglycemia?",
    options: [
      "Direct GH actions: less glucose use, more gluconeogenesis and lipolysis, so insulin resistance",
      "Indirect actions via IGF-1: IGF-1 blocks insulin receptors, so insulin cannot lower glucose",
      "Compression of the optic chiasm by the tumor disrupts hypothalamic control of insulin secretion",
      "Excess somatostatin from the adenoma suppresses insulin secretion from the pancreas",
      "GH stimulates protein synthesis, which consumes glucose and triggers compensatory hepatic glucose release"
    ],
    answer: 0,
    explanation: "Separate GH's two arms. Indirect (via IGF-1): growth of cartilage, bone and tissue, protein synthesis and cell proliferation. Direct (GH itself): metabolic — GH inhibits glucose utilization, promotes the use of fats for fuel, and increases blood glucose. In acromegaly these direct actions explain the insulin resistance and glucose intolerance listed on the slide: more hepatic gluconeogenesis, more fat breakdown (his raised free fatty acids), and compensatory insulin secretion from the pancreas, which is why insulin is high rather than low. IGF-1 is insulin-like and its receptors resemble the insulin receptor; it does not block insulin action. The bitemporal hemianopia is real but separate: the adenoma compresses the optic chiasm, which explains the visual loss, not the glucose. Somatostatin inhibits GH and is not what a GH-secreting adenoma makes. Protein synthesis does not account for raised glucose, raised insulin and raised fatty acids together.",
    ref: "Endo-1 · LO4 · Direct GH actions (↓glucose use, ↑fat use, ↑blood glucose) vs indirect IGF-1 actions; acromegaly: insulin resistance, bitemporal hemianopia"
  },
  {
    id: "N1-09", lec: "N1", lo: "LO5", topic: "Neurophysin II and central diabetes insipidus", figure: "n1Osm", priority: "must", difficulty: "hard",
    caption: "Urine osmolality in a healthy control and two patients with lifelong polyuria: at baseline, after 8 hours of water restriction, and 1 hour after an injection of ADH.",
    stem: "A 9-year-old boy has had excessive urination and intense thirst since early childhood; his father and paternal grandfather have the same problem. Genetic testing identifies a point mutation in the gene that encodes ADH together with its carrier protein. Which patient's results match this boy, and what explains his response?",
    options: [
      "Patient A: mutant NPII/ADH never reaches the posterior pituitary, but the kidney responds to injected ADH",
      "Patient B: mutant NPII/ADH never reaches the posterior pituitary, so injected ADH cannot concentrate the urine",
      "Patient A: a defective V2 receptor in collecting duct principal cells fails to respond to endogenous ADH",
      "Patient B: mutant neurophysin I prevents ADH transport, and the kidney fails to respond to ADH",
      "Patient A: aquaporin 2 is inserted into the basolateral rather than the luminal membrane, which ADH injection corrects"
    ],
    answer: 0,
    explanation: "ADH is synthesized in hypothalamic neurosecretory cells, carried down their axons bound to its carrier protein neurophysin II, and stored in posterior pituitary axon terminals (neurophysin I carries oxytocin). Point mutations in ADH or neurophysin II cause central diabetes insipidus: the hormone is not delivered or released, so the kidney never receives the signal. The kidney itself is normal, which is the key to reading the graph. Patient A cannot concentrate urine even with water restriction, but once ADH is injected it binds V2 receptors on principal cells of the late distal tubule and collecting duct, aquaporin 2 inserts into the luminal membrane, water is reabsorbed and urine osmolality rises sharply. Patient B fails to respond even to injected ADH, so the defect lies in the kidney's response (V2 receptor or aquaporin 2), not in ADH supply. A V2 receptor defect would make Patient A unresponsive to injected ADH as well. Neurophysin I transports oxytocin, not ADH. Aquaporin 2 inserts at the luminal membrane, and nothing in this boy's genetics affects the kidney.",
    ref: "Endo-1 · LO5 · Neurophysin II carries ADH; ADH/NPII mutations → central DI; ADH → V2 → aquaporin 2 (luminal)"
  },
  {
    id: "N1-10", lec: "N1", lo: "LO5", topic: "ADH at two receptors: V1 and V2", priority: "should", difficulty: "hard",
    stem: "A 28-year-old man loses about 1.5 L of blood from a femoral wound. His blood pressure is 88/54 mm Hg, and his plasma ADH concentration rises sharply. An investigator studying the response in an animal model selectively blocks one ADH receptor subtype: urine output and osmolality stay appropriate for volume loss, but total peripheral resistance rises less than in untreated animals and blood pressure recovers more slowly. Which receptor was blocked, and where does it act?",
    options: [
      "V1 receptors on arteriolar smooth muscle, which mediate vasoconstriction and a rise in TPR",
      "V2 receptors on principal cells of the late distal tubule and collecting duct, which mediate aquaporin 2 insertion",
      "V1 receptors on collecting duct principal cells, which mediate water reabsorption",
      "V2 receptors on arteriolar smooth muscle, which mediate vasoconstriction",
      "Oxytocin receptors on vascular smooth muscle, which mediate the pressor response to ADH"
    ],
    answer: 0,
    explanation: "ADH (vasopressin) has two actions in the lecture, through two receptors. In the kidney it activates V2 receptors on principal cells of the late distal tubule and collecting duct, promoting insertion of aquaporin 2 into the luminal membrane so that water is reabsorbed and urine is concentrated. In blood vessels it activates V1 receptors on arteriolar smooth muscle, causing constriction that raises total peripheral resistance and blood pressure — the reason it is also called vasopressin. In the experiment, the renal water-conserving response is intact (urine output and osmolality appropriate), so V2 signaling still works, while the rise in TPR is blunted: the V1 receptor was blocked. The other options swap the receptors between their tissues, and oxytocin acts on the breast (milk let-down) and uterus (contraction), not on the ADH pressor response.",
    ref: "Endo-1 · LO5 · ADH: V2 → aquaporin 2 in principal cells (water reabsorption); V1 → arteriolar constriction (↑TPR, ↑BP)"
  }
);

/* ---------------- Figures for Endo 1 ---------------- */
(() => {
  // GH pulses: sum of Gaussians over 24 h (hour 0 = 08:00); sleep from hour 15 (23:00) to 22.5 (06:30)
  const pulses = [[2.1, 2.2], [4.3, 1.6], [6.4, 2.8], [8.6, 1.9], [10.8, 2.4], [13.0, 1.5], [16.0, 17], [17.9, 9], [19.9, 5.2], [21.9, 3.4]];
  const gh = [];
  for (let t = 0; t <= 24.001; t += 1 / 3) {
    let v = 0.45; pulses.forEach(([c, a]) => v += a * Math.exp(-Math.pow((t - c) / 0.32, 2)));
    gh.push([t, +v.toFixed(2)]);
  }
  const hrs = h => { const x = (8 + h) % 24; return String(x).padStart(2, "0") + ":00"; };
  // cycle curves (relative to own peak)
  const smooth = (knots, step = 0.25) => { const out = []; for (let d = knots[0][0]; d <= knots[knots.length - 1][0] + 1e-6; d += step) { let i = 0; while (i < knots.length - 2 && d > knots[i + 1][0]) i++; const [x0, y0] = knots[i], [x1, y1] = knots[i + 1]; const u = (d - x0) / (x1 - x0), w = (1 - Math.cos(Math.PI * u)) / 2; out.push([d, y0 + (y1 - y0) * w]); } return out; };
  const estro = smooth([[1, 18], [6, 22], [9, 45], [12.5, 100], [14.5, 45], [16, 38], [21, 64], [25, 40], [28, 18]]);
  const lh = smooth([[1, 9], [11, 11], [12.7, 22], [13.8, 100], [15, 22], [16.5, 10], [28, 8]], 0.1);

  Object.assign(FIGS, {
    n1Fractions: FTABLE(["Property", "Hormone A", "Hormone B"], [
      ["Radiolabel incorporated during synthesis", "<sup>14</sup>C-amino acids", "<sup>14</sup>C-cholesterol"],
      ["Binding in target cells", "Plasma-membrane fraction", "Cytoplasmic / nuclear fraction"],
      ["Onset of cellular response", "Seconds to minutes", "Hours"],
      ["Response with gene transcription blocked", "Unchanged", "Abolished"]
    ]),
    n1Surge: LINECHART({
      xMin: 0, xMax: 28, yMin: 0, yMax: 110, xLabel: "Day of menstrual cycle", yLabel: "% of own peak",
      xTicks: [[1, "1"], [7, "7"], [14, "14"], [21, "21"], [28, "28"]], yTicks: [[0, "0"], [50, "50"], [100, "100"]],
      series: [{ pts: estro, color: "var(--n4)", label: "Estrogen" }, { pts: lh, color: "var(--n1)", label: "LH" }],
      marks: [{ x: 13.2, label: "X", dx: -16 }]
    }),
    n1GHaxis: FTABLE(["", "Plasma GHRH", "Growth hormone", "IGF-1"], [
      ["Patient 1", "↓", "↑", "↑"],
      ["Patient 2", "↑", "↑", "↑"],
      ["Patient 3", "↑", "↓", "↓"],
      ["Patient 4", "↓", "↓", "↓"]
    ]),
    n1Pulse: LINECHART({
      xMin: 0, xMax: 24, yMin: 0, yMax: 20, xLabel: "Clock time", yLabel: "GH (ng/mL)",
      xTicks: [0, 4, 8, 12, 16, 20, 24].map(h => [h, hrs(h)]), yTicks: [[0, "0"], [5, "5"], [10, "10"], [15, "15"], [20, "20"]],
      bands: [{ x1: 15, x2: 22.5, color: "var(--accent2)", label: "sleep" }],
      series: [{ pts: gh, color: "var(--n1)", label: "Growth hormone", width: 2 }, { pts: [[0, 7.5], [24, 7.5]], color: "var(--n2)", label: "IGF-1 (relative)", dash: "7 5" }],
      points: [{ x: 1, y: 0.6, label: "09:00 sample", dx: -18, dy: 40 }]
    }),
    n1Osm: GROUPBARS({
      groups: ["Healthy control", "Patient A", "Patient B"], yMax: 1000, yTicks: [0, 250, 500, 750, 1000], yLabel: "Urine osmolality (mOsm/kg H₂O)",
      series: [
        { label: "Baseline", color: "color-mix(in srgb,var(--muted) 70%,transparent)", values: [550, 110, 105] },
        { label: "After 8 h water restriction", color: "var(--n3)", values: [920, 140, 135] },
        { label: "1 h after ADH injection", color: "var(--n1)", values: [940, 610, 150] }
      ]
    })
  });
})();
