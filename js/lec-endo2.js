/* =====================================================================
   Endo 2 — Thyroid, HPT axis, Graves/Hashimoto, hypopituitarism,
   hormone receptor mechanisms (lec "N2")
   Dr. Maiyon Park · Pathophysiology 5160 · Chapter 9
   Batch 1: N2-01 … N2-10
   LO1 thyroid hormone synthesis, circulation and actions → 01, 02, 03, 04
   LO2 HPT axis (TRH → TSH → T4/T3, TSH trophic effect)   → 05 (+07, 08)
   LO3 Graves' (hyper) and Hashimoto (hypo)               → 06, 07
   LO4 hypopituitarism / secondary & tertiary hypo        → 08
   LO5 receptor mechanisms (GPCR, TK, JAK2/STAT, nuclear) → 09, 10 (+06)
   Figures: 01 data table · 02 lab table · 05 axis diagram · 06 clinical table · 09 receptor diagram
   Avoids the angles already in TBL8 Q3–12.
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N2-01", lec: "N2", lo: "LO1", topic: "NIS vs TPO inhibitors: where iodide stops", figure: "n2Iodide", priority: "must", difficulty: "hard",
    caption: "Thyroid follicles incubated with radioactive iodide (¹²⁵I⁻) and one of two agents for 2 hours. Values relative to untreated follicles.",
    stem: "A 36-year-old woman with hyperthyroidism is being considered for drug therapy that inhibits a step in thyroid hormone synthesis. To compare two candidate agents, thyroid follicles are incubated with radioactive iodide and either agent X or agent Y. Results are shown. Which identification of the agents is most consistent with the data?",
    options: [
      "X is perchlorate, which blocks the Na⁺/I⁻ symporter; Y is propylthiouracil, which blocks thyroid peroxidase",
      "X is propylthiouracil, which blocks thyroid peroxidase; Y is thiocyanate, which blocks the Na⁺/I⁻ symporter",
      "X is thiocyanate and Y is perchlorate; both block the Na⁺/I⁻ symporter",
      "X blocks pendrin at the apical membrane; Y is propylthiouracil, which blocks thyroid peroxidase",
      "X is propylthiouracil; Y blocks pendrin, so iodide cannot reach the colloid"
    ],
    answer: 0,
    explanation: "Follow the iodide. The Na⁺/I⁻ symporter (NIS) on the basolateral membrane brings iodide from blood into the follicular cell; pendrin moves it across the apical membrane into the colloid; thyroid peroxidase (TPO) then oxidizes iodide to iodine, organifies it onto tyrosines of thyroglobulin (MIT, DIT) and couples them into T3/T4. Agent X stops iodide at the first step: almost none accumulates in the cells, so nothing downstream can happen. That is an NIS inhibitor, thiocyanate or perchlorate. Agent Y lets iodide in normally and lets it reach the colloid (free iodide there actually rises), but none is incorporated into thyroglobulin: the block is at TPO, the step propylthiouracil inhibits. Reversing the pair fails because a TPO block would not reduce uptake into the cell. Two NIS inhibitors would both look like X. A pendrin block would trap iodide inside the cell, raising rather than lowering intracellular radioactivity and emptying the colloid of free iodide, which fits neither column.",
    ref: "Endo-2 · LO1 · Thyroid hormone synthesis: NIS (basolateral), pendrin (apical), TPO (oxidation, organification, coupling); NIS inhibitors vs PTU"
  },
  {
    id: "N2-02", lec: "N2", lo: "LO1", topic: "TBG in pregnancy: total vs free hormone", figure: "n2TBG", priority: "must", difficulty: "hard",
    caption: "Thyroid tests in four women. Reference ranges: total T₄ 5–12 µg/dL; free T₄ 0.8–1.8 ng/dL; TSH 0.4–4.0 mU/L.",
    stem: "A 31-year-old woman at 24 weeks' gestation feels well, with no palpitations, heat intolerance or weight change. Routine testing reports an elevated total T₄, and she is worried she has a thyroid disease. Which profile in the table is most consistent with her, and why?",
    options: [
      "Profile A: estrogen slows hepatic TBG breakdown; feedback raises secretion until free T₄ is normal, so total T₄ stays high",
      "Profile B: pregnancy raises thyroid hormone secretion, so free and total T₄ both rise and TSH is suppressed by negative feedback on the pituitary",
      "Profile C: estrogen lowers TBG, so less hormone is bound and total T₄ falls while free T₄ stays normal",
      "Profile D: the extra TBG binds so much hormone that she becomes hypothyroid, with low free T₄ and high TSH",
      "Profile A: estrogen stimulates TSH release directly, raising T₄ secretion and TBG synthesis together"
    ],
    answer: 0,
    explanation: "T₄ and T₃ circulate mostly bound to thyroxine-binding globulin (TBG), a large inactive reservoir; only the small free fraction is physiologically active and only the free fraction is sensed by negative feedback. In pregnancy, high estrogen inhibits hepatic breakdown of TBG, so TBG rises. The extra TBG binds more hormone, briefly lowering free T₄; the hypothalamus and pituitary respond with more TRH and TSH until synthesis and release restore free T₄ to normal. At steady state, TBG and total T₄ (and T₃) are high, free T₄ is normal, TSH is normal, and she is clinically euthyroid — Profile A. Profile B is true hyperthyroidism, with high free T₄ and suppressed TSH, which fits neither her symptoms nor her physiology. Profile C is the opposite situation, hepatic failure, where decreased protein synthesis lowers TBG, free hormone transiently rises and feedback reduces synthesis until total T₄ falls. Profile D is primary hypothyroidism; feedback prevents raised TBG from producing a sustained fall in free hormone. Estrogen acts on TBG breakdown, not on TSH.",
    ref: "Endo-2 · LO1 · Thyroid hormones in circulation: TBG reservoir, free hormone, pregnancy (↑TBG, euthyroid) vs hepatic failure (↓TBG)"
  },
  {
    id: "N2-03", lec: "N2", lo: "LO1", topic: "Genomic actions of T3: metabolism and heart", priority: "must", difficulty: "hard",
    stem: "A 29-year-old woman with untreated hyperthyroidism has a resting heart rate of 118/min with a forceful apical impulse, warm moist skin, heat intolerance, and a 6-kg weight loss with visible loss of muscle bulk despite a large appetite. Which mechanism best accounts for her increased heat production and increased cardiac contractility together?",
    options: [
      "Via thyroid response elements, T₃ raises synthesis of Na⁺-K⁺ ATPase, Ca²⁺ ATPase and β₁ receptors",
      "T₄ binds a Gs-coupled receptor on the plasma membrane of cardiac and skeletal muscle cells, raising cAMP within seconds",
      "T₃ acts as a direct agonist at cardiac β₁-adrenergic receptors and at mitochondrial uncoupling sites",
      "TSH acts on cardiac muscle and adipose tissue to increase contractility and heat production, independent of thyroid hormone",
      "T₃ is anabolic in skeletal muscle, building new contractile protein whose continuous turnover consumes ATP and releases heat"
    ],
    answer: 0,
    explanation: "Thyroid hormones are lipid soluble. T₃ (made from T₄ in peripheral tissue, and the more active form) enters the target cell, binds a nuclear receptor, and the hormone-receptor complex binds the thyroid response element (TRE) on DNA to stimulate transcription and translation of new proteins. Two of those protein classes explain her picture. More Na⁺-K⁺ ATPase increases basal metabolic rate, oxygen consumption, heat production and body temperature. More Ca²⁺ ATPase and more β₁-adrenergic receptors in the heart raise heart rate, contractility and cardiac output; the Ca²⁺ ATPase loads the sarcoplasmic reticulum, the main source of the calcium for forceful contraction. Her muscle wasting is the catabolic effect: thyroid hormone increases metabolic enzymes and decreases muscle mass, so the anabolic option is backward. The Gs/cAMP mechanism is how TSH acts on the thyroid, not how thyroid hormone acts on tissues. T₃ works by changing gene expression, not by acting as a receptor agonist, and TSH has no direct action on the heart.",
    ref: "Endo-2 · LO1 · Physiological action of thyroid hormone: nuclear receptor/TRE → ↑Na⁺-K⁺ ATPase (BMR, heat), ↑Ca²⁺ ATPase and β₁ receptors (↑CO); catabolic"
  },
  {
    id: "N2-04", lec: "N2", lo: "LO1 / LO3", topic: "Hypothyroidism: carotene, vitamin A and the skin", priority: "should", difficulty: "hard",
    stem: "A 47-year-old woman has 8 months of fatigue, cold intolerance, constipation and a 7-kg weight gain. Her skin is dry, thickened and has a yellowish tint most visible on the palms, but her sclerae are white and her liver tests are normal. She also reports trouble seeing when driving at dusk. TSH is markedly elevated and free T₄ is low. Which mechanism best explains her skin color and night vision?",
    options: [
      "Thyroid hormone is needed to make vitamin A from carotene, so carotene builds up in skin and night vision fails",
      "Low thyroid hormone reduces hepatic bilirubin clearance, so unconjugated bilirubin deposits in the skin and in the retina",
      "Myxedema fluid in the dermis absorbs blue light, giving a yellow tint, and compresses the optic chiasm",
      "High TSH stimulates melanocytes and retinal cells through the shared glycoprotein α subunit",
      "Reduced Na⁺-K⁺ ATPase in retinal cells is the sole cause of the visual symptoms; the skin color is unrelated"
    ],
    answer: 0,
    explanation: "Among the physiological actions of thyroid hormone, Dr. Park lists its importance for forming vitamin A from carotene, with night blindness and skin yellowing as the consequences in hypothyroidism. With too little thyroid hormone, dietary carotene is not converted efficiently, so it accumulates and colors the skin (most visibly the palms), while the reduced vitamin A impairs vision in dim light. White sclerae and normal liver tests point away from bilirubin, which stains the sclerae first. Myxedema explains the thickened, non-pitting skin but not a yellow color, and the optic chiasm is compressed by pituitary tumors, not dermal fluid. TSH does share its α subunit with LH and FSH, but it acts through the TSH receptor on thyroid cells and has no melanocyte action. Reduced Na⁺-K⁺ ATPase lowers BMR and heat production, but it does not explain both findings, and here they share one cause.",
    ref: "Endo-2 · LO1/LO3 · Thyroid hormone needed for vitamin A formation from carotene; night blindness and skin yellowing in hypothyroidism"
  },
  {
    id: "N2-05", lec: "N2", lo: "LO2", topic: "Iodine deficiency: why the gland enlarges", figure: "n2Axis", priority: "must", difficulty: "hard",
    caption: "The hypothalamic–pituitary–thyroid axis. A: TRH to thyrotrophs. B: TSH to follicular cells. C: T₄/T₃ to tissues. D and E: negative feedback on pituitary and hypothalamus.",
    stem: "A 52-year-old woman who grew up and still lives in a region with endemic iodine deficiency has a slowly enlarging, diffusely swollen neck and mild fatigue. Free T₄ is at the low end of normal and TSH is elevated. Using the labeled diagram, which sequence best explains the enlargement of her thyroid gland?",
    options: [
      "Less iodide lowers C, weakening D and E; A and B rise, and sustained B is trophic for follicular cells",
      "Less iodide lowers hormone output at C, which strengthens D and E; B falls, and follicular cells enlarge to compensate for the loss of TSH",
      "B is unchanged; iodide deficiency itself acts as a growth signal that makes follicular cells divide, independent of the axis",
      "A is reduced because iodine is needed to synthesize TRH, so the pituitary enlarges and compresses the thyroid",
      "Autoantibodies mimic B at the TSH receptor, so the gland enlarges while TSH is suppressed"
    ],
    answer: 0,
    explanation: "Iodide is the raw material for T₄/T₃: it must be taken up by NIS, oxidized and organified by TPO onto thyroglobulin. Too little iodide lowers hormone output (C). Free T₄/T₃ is what feeds back to inhibit TRH release from the hypothalamus and TSH release from the pituitary (E and D), so weaker feedback lets TRH and TSH rise (A and B) — the elevated TSH in her labs. TSH does more than stimulate iodide uptake, TPO synthesis and hormone release: it has a trophic effect, increasing follicular cells in size and number. Prolonged TSH stimulation is how a goiter forms, and the extra drive is also what holds her free T₄ near normal. Stronger feedback would lower TSH, the opposite of her labs. Iodide is not a growth signal on its own, and TRH is a peptide with no iodine. Antibodies that mimic TSH describe Graves' disease, with suppressed TSH and high hormone, not this picture.",
    ref: "Endo-2 · LO2 · HPT axis: T₄/T₃ negative feedback on hypothalamus and pituitary; TSH trophic effect → goiter with prolonged stimulation"
  },
  {
    id: "N2-06", lec: "N2", lo: "LO3 / LO5", topic: "Graves' disease vs toxic nodular goiter", figure: "n2Hyper", priority: "must", difficulty: "hard",
    caption: "Two women with hyperthyroidism. TSI = thyroid-stimulating immunoglobulin, reported as % of control (normal < 130%).",
    stem: "Two women are evaluated for thyrotoxicosis. Both have high free T₄ and suppressed TSH; their other findings are shown. Which mechanism best explains Patient 1's disease?",
    options: [
      "IgG binds the TSH receptor and, like TSH, raises cAMP via Gs, driving hormone release and diffuse gland growth",
      "A TSH-secreting pituitary adenoma escapes negative feedback and drives hormone release and growth of the whole gland",
      "Autonomously functioning nodules secrete hormone independent of TSH, and feedback suppresses the rest of the gland",
      "Autoantibodies against thyroid peroxidase activate the enzyme, increasing organification and coupling",
      "The antibody acts on the hypothalamus to increase TRH, which drives TSH and the thyroid"
    ],
    answer: 0,
    explanation: "Patient 1 is Graves' disease, the most common hyperthyroidism, much more common in women. Her TSI is 340% of control (normal below 130%): thyroid-stimulating immunoglobulin is an IgG autoantibody that binds the TSH receptor and produces the same response TSH would. The TSH receptor is a plasma-membrane receptor coupled through Gs to adenylyl cyclase, raising cAMP, so the antibody drives hormone synthesis and release and, through the same trophic signal, hypertrophy and hyperplasia of the whole gland — a diffuse goiter. TSH is low because the high T₄/T₃ suppresses it through negative feedback; the antibody ignores feedback. Exophthalmos, from inflammation of the muscle and fat behind the eye, is specific to Graves'. A TSH-secreting adenoma would give high, not suppressed, TSH. Autonomous nodules are Patient 2: toxic nodular goiter, multiple discrete nodules, elderly, from an iodine-deficient area, with normal TSI. Anti-TPO antibodies mark Hashimoto's thyroiditis and destroy, not stimulate. The antibody targets the thyroid receptor, not the hypothalamus; TRH would actually be suppressed.",
    ref: "Endo-2 · LO3/LO5 · Graves' disease: TSI (IgG) mimics TSH at a Gs/cAMP receptor; ↓TSH by feedback; diffuse goiter, exophthalmos vs toxic nodular goiter"
  },
  {
    id: "N2-07", lec: "N2", lo: "LO3", topic: "Hashimoto thyroiditis: antibodies and the goiter", priority: "must", difficulty: "hard",
    stem: "A 28-year-old woman was found to have a positive anti-thyroid peroxidase antibody at a prenatal visit, with normal thyroid function at the time. Five months after delivery she has fatigue, cold intolerance, constipation and slowed speech. Examination shows a firm, non-tender, diffusely enlarged thyroid. TSH is 22 mU/L and free T₄ is low. Which statement best explains her current findings?",
    options: [
      "Autoimmune attack on the gland cuts hormone synthesis; lost feedback raises TSH, which enlarges the gland",
      "Persistently high TBG from pregnancy binds her T₄, so free T₄ falls while total hormone production is normal",
      "Antibodies against TPO stimulate the TSH receptor, so the gland enlarges but cannot release hormone",
      "Postpartum pituitary damage has reduced TSH secretion, so the thyroid enlarges to compensate for the loss of trophic support",
      "Her TSH is elevated because antibodies cross-react with TSH in the assay; her true thyroid function is normal"
    ],
    answer: 0,
    explanation: "Anti-TPO antibody is the diagnostic marker of autoimmune Hashimoto's thyroiditis, the most common cause of hypothyroidism, typically in women aged 30–50. The lecture also notes that a positive TPO antibody during pregnancy strongly predicts postpartum thyroiditis — exactly her course. TPO normally oxidizes iodide, organifies iodine onto thyroglobulin and couples MIT and DIT, so the autoimmune attack on the gland lowers T₄/T₃. With less hormone, negative feedback on the hypothalamus and pituitary weakens, TSH rises (primary hypothyroidism), and TSH's trophic effect produces the characteristic non-tender goiter. Raised TBG explains a high total T₄ in pregnancy, but feedback keeps free T₄ normal, and TBG falls after delivery. Anti-TPO antibodies are destructive, not stimulating — stimulating TSH-receptor antibodies are Graves'. Pituitary damage would make TSH low, and a low TSH removes trophic support rather than causing a goiter. Her symptoms match the laboratory result, so assay interference is not the explanation.",
    ref: "Endo-2 · LO3 · Hashimoto's thyroiditis: anti-TPO (and anti-TBG) antibodies, ↓T₄ ↑TSH, non-tender goiter; TPO Ab in pregnancy predicts postpartum thyroiditis"
  },
  {
    id: "N2-08", lec: "N2", lo: "LO4", topic: "Secondary hypothyroidism in hypopituitarism", priority: "must", difficulty: "hard",
    stem: "A 45-year-old man received radiation therapy for a pituitary tumor two years ago. He now has fatigue, cold intolerance, weight gain and dry skin. He has also lost libido, and a morning cortisol is low. His thyroid is not palpable. Free T₄ is low, and TSH is low-normal at 0.6 mU/L. Which statement best explains his thyroid status?",
    options: [
      "Anterior pituitary hypofunction has cut TSH, so the thyroid lacks stimulation and trophic support",
      "Primary hypothyroidism from Hashimoto's thyroiditis, with TSH not yet risen enough to be abnormal",
      "Tertiary hypothyroidism from a hypothalamic lesion, since his TSH is not elevated despite a low free T₄",
      "Excess negative feedback from high T₄ has suppressed TSH, and the symptoms reflect peripheral resistance",
      "Radiation destroyed the thyroid gland directly, and TSH stays low because the gland no longer sends feedback"
    ],
    answer: 0,
    explanation: "Hypothyroidism is classified by where the defect lies. Primary disease is in the thyroid: T₄ falls, negative feedback is lost, and TSH rises — the rule. Here free T₄ is low but TSH is low-normal, which is inappropriately low: a pituitary that cannot respond to the loss of feedback. That is secondary hypothyroidism, and Dr. Park's list of causes includes pituitary tumor, radiation therapy and pituitary destruction. Low cortisol and loss of libido show other anterior pituitary axes failing too — hypopituitarism, a hypofunction of the gland as a whole. Without TSH the thyroid also loses its trophic support, so there is no goiter, in contrast to Hashimoto's, where high TSH enlarges the gland. Hashimoto's with this degree of T₄ deficiency would raise TSH clearly. Tertiary hypothyroidism is rare and arises from deficient TSH stimulation or pituitary stalk lesions; with a history of pituitary radiation and multiple pituitary axes down, the pituitary is the site. His T₄ is low, not high. Loss of thyroid feedback would raise TSH, not lower it.",
    ref: "Endo-2 · LO4 · Hypopituitarism: secondary hypothyroidism (pituitary tumor, radiation, destruction) — ↓T₄ with inappropriately low TSH, no goiter"
  },
  {
    id: "N2-09", lec: "N2", lo: "LO5", topic: "GH receptor: JAK2 → STAT → IGF-1", figure: "n2Recept", priority: "must", difficulty: "hard",
    caption: "Two receptors that signal through tyrosine phosphorylation. Numbered components belong to receptor B.",
    stem: "A 6-year-old boy is well below the third percentile for height. Plasma GH is high and IGF-1 is very low. In cultured hepatocytes from a biopsy, GH binds its receptor with normal affinity, but no tyrosine phosphorylation follows binding, STAT proteins remain unphosphorylated in the cytoplasm, and the IGF-1 gene is not transcribed. Insulin-stimulated receptor phosphorylation in the same cells is normal. Which numbered component is most likely defective?",
    options: [
      "2, the Janus kinase that supplies the receptor's tyrosine kinase activity",
      "1, the extracellular GH-binding domain of the receptor",
      "3, the transcription factor that moves into the nucleus once it has been phosphorylated",
      "4, the IGF-1 gene's response element in the nucleus",
      "The intrinsic tyrosine kinase domain of receptor A, which the GH receptor shares"
    ],
    answer: 0,
    explanation: "Receptor A is the insulin receptor: a tyrosine kinase receptor with intrinsic kinase activity in the receptor molecule; insulin binding dimerizes the receptors and they phosphorylate tyrosine residues on each other. Receptor B is the GH receptor, a tyrosine kinase-associated receptor: it has no intrinsic kinase activity and depends on a linked Janus kinase 2 (JAK2). Once GH binds, JAK2 phosphorylates tyrosines, which activates STAT (signal transducer and activator of transcription); STAT translocates to the nucleus and stimulates transcription, including IGF-1 in the liver. The boy's cells bind GH normally (so component 1 works) but show no tyrosine phosphorylation at all, and STAT is never phosphorylated: the failure is the kinase, JAK2 (component 2). A STAT defect alone would still show receptor tyrosine phosphorylation, and a defect at the gene (4) would leave STAT phosphorylated and in the nucleus. The GH receptor does not use an intrinsic kinase, and insulin signaling is normal. His GH is high because low IGF-1 removes the negative feedback on GHRH and GH — the same logic as Endo 1.",
    ref: "Endo-2 · LO5 · Tyrosine kinase receptor (insulin, intrinsic kinase) vs tyrosine kinase-associated GH receptor: JAK2 → STAT → IGF-1 transcription in liver"
  },
  {
    id: "N2-10", lec: "N2", lo: "LO5", topic: "Lipid-soluble hormones: calbindin and ENaC", priority: "should", difficulty: "hard",
    stem: "An investigator measures calcium absorption across intestinal epithelium after adding 1,25-dihydroxycholecalciferol. Absorption begins to rise only after several hours, coincides with appearance of the calcium-binding protein calbindin, and is abolished when gene transcription is blocked. In a second experiment, aldosterone added to collecting duct principal cells increases Na⁺ reabsorption after a similar delay. Which statement best describes the mechanism the two hormones share?",
    options: [
      "Both bind cytoplasmic or nuclear receptors that start transcription of transport proteins: calbindin and ENaC",
      "Both bind Gs-coupled surface receptors, and the resulting cAMP opens existing Ca²⁺ and Na⁺ channels within seconds",
      "Both bind receptors with intrinsic tyrosine kinase activity that phosphorylate transporters already in the membrane",
      "Both use the JAK2–STAT pathway, so the delay reflects the time STAT takes to reach the nucleus",
      "Both act directly on the ions: 1,25-dihydroxycholecalciferol chelates Ca²⁺ and aldosterone binds Na⁺ in the lumen"
    ],
    answer: 0,
    explanation: "Steroid hormones, thyroid hormone and 1,25-dihydroxycholecalciferol (active vitamin D₃) are lipid soluble. Their receptors sit in the cytoplasm or nucleus, and receptor activation initiates DNA transcription and protein synthesis. That is inherently slow — hours — and it disappears when transcription is blocked, matching both experiments. The proteins made deliver the effect: 1,25-dihydroxycholecalciferol induces calbindin, which promotes intestinal Ca²⁺ absorption; aldosterone induces synthesis of epithelial Na⁺ channels (ENaC) in principal cells to increase Na⁺ reabsorption (testosterone, likewise, induces skeletal muscle proteins). Gs/cAMP is the water-soluble hormone mechanism (TSH, for example) and acts in seconds to minutes on existing proteins. Intrinsic tyrosine kinase activity belongs to the insulin receptor, and JAK2–STAT to the GH receptor; both start at the cell surface. Neither hormone binds ions directly.",
    ref: "Endo-2 · LO5 · Lipid-soluble hormone receptors (steroid, thyroid, 1,25-(OH)₂D₃): transcription → calbindin (Ca²⁺ absorption), ENaC (aldosterone); slow, hours"
  }
);

/* ---------------- Figures for Endo 2 ---------------- */
(() => {
  // HPT axis diagram with labeled arrows A–E
  const axis = `<svg viewBox="0 0 560 300" font-family="inherit">
    <defs><marker id="n2a" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" style="fill:var(--muted)"/></marker>
    <marker id="n2f" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" style="fill:var(--warn)"/></marker></defs>
    ${[["Hypothalamus", 18], ["Anterior pituitary · thyrotrophs", 108], ["Thyroid · follicular cells", 198]].map(([t, y]) => `<rect x="150" y="${y}" width="230" height="50" rx="11" style="fill:var(--panel);stroke:var(--line);stroke-width:1.5"/><text x="265" y="${y + 30}" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--ink)">${t}</text>`).join("")}
    <line x1="230" y1="70" x2="230" y2="104" style="stroke:var(--muted);stroke-width:2.5" marker-end="url(#n2a)"/><text x="214" y="92" text-anchor="end" font-size="15" font-weight="800" style="fill:var(--ink)">A</text><text x="240" y="92" font-size="11" style="fill:var(--muted)">TRH (portal)</text>
    <line x1="230" y1="160" x2="230" y2="194" style="stroke:var(--muted);stroke-width:2.5" marker-end="url(#n2a)"/><text x="214" y="182" text-anchor="end" font-size="15" font-weight="800" style="fill:var(--ink)">B</text><text x="240" y="182" font-size="11" style="fill:var(--muted)">TSH</text>
    <line x1="265" y1="250" x2="265" y2="285" style="stroke:var(--muted);stroke-width:2.5" marker-end="url(#n2a)"/><text x="249" y="276" text-anchor="end" font-size="15" font-weight="800" style="fill:var(--ink)">C</text><text x="275" y="276" font-size="11" style="fill:var(--muted)">T₄/T₃ → tissues</text>
    <path d="M380 223 L470 223 L470 133 L392 133" style="fill:none;stroke:var(--warn);stroke-width:2;stroke-dasharray:6 4" marker-end="url(#n2f)"/>
    <path d="M470 133 L470 43 L392 43" style="fill:none;stroke:var(--warn);stroke-width:2;stroke-dasharray:6 4" marker-end="url(#n2f)"/>
    <text x="482" y="138" font-size="15" font-weight="800" style="fill:var(--ink)">D</text><text x="482" y="48" font-size="15" font-weight="800" style="fill:var(--ink)">E</text>
    <text x="482" y="160" font-size="10" style="fill:var(--warn)">inhibits</text><text x="482" y="70" font-size="10" style="fill:var(--warn)">inhibits</text>
  </svg>`;
  // Receptor diagram
  const rec = `<svg viewBox="0 0 560 280" font-family="inherit">
    <defs><marker id="n2r" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" style="fill:var(--muted)"/></marker></defs>
    <rect x="10" y="96" width="540" height="20" rx="4" style="fill:color-mix(in srgb,var(--muted) 25%,transparent)"/><text x="545" y="90" text-anchor="end" font-size="10" style="fill:var(--muted)">plasma membrane</text>
    <text x="110" y="20" text-anchor="middle" font-size="14" font-weight="800" style="fill:var(--ink)">Receptor A</text>
    <circle cx="110" cy="46" r="10" style="fill:var(--n3)"/><text x="126" y="50" font-size="10" style="fill:var(--muted)">insulin</text>
    ${[90, 130].map(x => `<rect x="${x - 9}" y="56" width="18" height="44" rx="6" style="fill:var(--n1)"/><rect x="${x - 7}" y="112" width="14" height="22" rx="3" style="fill:var(--n1)"/><rect x="${x - 12}" y="134" width="24" height="30" rx="6" style="fill:var(--accent2)"/><text x="${x}" y="181" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--ok)">P</text>`).join("")}
    <text x="110" y="205" text-anchor="middle" font-size="10" style="fill:var(--muted)">kinase domain is part of</text><text x="110" y="218" text-anchor="middle" font-size="10" style="fill:var(--muted)">the receptor molecule</text>
    <text x="380" y="20" text-anchor="middle" font-size="14" font-weight="800" style="fill:var(--ink)">Receptor B</text>
    <circle cx="350" cy="46" r="10" style="fill:var(--n3)"/><text x="324" y="50" text-anchor="end" font-size="10" style="fill:var(--muted)">GH</text>
    ${[330, 370].map(x => `<rect x="${x - 9}" y="56" width="18" height="44" rx="6" style="fill:var(--n2)"/><rect x="${x - 7}" y="112" width="14" height="36" rx="3" style="fill:var(--n2)"/>`).join("")}
    <text x="395" y="74" font-size="15" font-weight="800" style="fill:var(--ink)">1</text>
    ${[312, 388].map(x => `<rect x="${x - 15}" y="128" width="30" height="24" rx="8" style="fill:var(--accent2)"/>`).join("")}<text x="415" y="146" font-size="15" font-weight="800" style="fill:var(--ink)">2</text>
    <circle cx="430" cy="196" r="13" style="fill:var(--warn)"/><text x="430" y="200" text-anchor="middle" font-size="9" font-weight="800" style="fill:var(--bg)">STAT</text><text x="452" y="200" font-size="15" font-weight="800" style="fill:var(--ink)">3</text>
    <path d="M395 156 L420 184" style="stroke:var(--muted);stroke-width:2" marker-end="url(#n2r)"/>
    <ellipse cx="500" cy="240" rx="52" ry="32" style="fill:color-mix(in srgb,var(--n1) 12%,var(--panel));stroke:var(--line)"/><text x="500" y="236" text-anchor="middle" font-size="10" style="fill:var(--muted)">nucleus</text><text x="500" y="252" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ink)">IGF-1 gene</text>
    <text x="558" y="232" text-anchor="end" font-size="15" font-weight="800" style="fill:var(--ink)">4</text>
    <path d="M442 206 L460 222" style="stroke:var(--muted);stroke-width:2" marker-end="url(#n2r)"/>
  </svg>`;
  Object.assign(FIGS, {
    n2Iodide: FTABLE(["Measurement (2 h)", "Agent X", "Agent Y"], [
      ["Radioiodide inside follicular cells", "5%", "100%"],
      ["Free (non-organified) radioiodide in colloid", "4%", "240%"],
      ["Radioiodine incorporated into thyroglobulin (MIT + DIT)", "3%", "2%"],
      ["T₄/T₃ released", "↓↓", "↓↓"]
    ]),
    n2TBG: FTABLE(["Profile", "TBG", "Total T₄ (µg/dL)", "Free T₄ (ng/dL)", "TSH (mU/L)"], [
      ["A", "↑", "15.8", "1.3", "2.1"],
      ["B", "Normal", "18.2", "3.6", "&lt;0.01"],
      ["C", "↓", "3.9", "1.2", "1.8"],
      ["D", "Normal", "3.1", "0.4", "14.6"]
    ]),
    n2Axis: axis,
    n2Hyper: FTABLE(["", "Patient 1", "Patient 2"], [
      ["Age", "34", "74"],
      ["Lives in", "Iodine-sufficient region", "Region of endemic iodine deficiency"],
      ["TSI (% of control)", "340%", "95%"],
      ["Thyroid examination", "Diffuse, symmetric goiter", "Multiple discrete nodules"],
      ["Eyes", "Bilateral proptosis (exophthalmos)", "Normal"]
    ]),
    n2Recept: rec
  });
})();
