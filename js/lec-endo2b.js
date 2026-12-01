/* =====================================================================
   Endo 2 — BATCH 2 (lec "N2")  ids N2-11 … N2-20
   Dr. Maiyon Park · Pathophysiology 5160 · Chapter 9 pp 402–427
   Batch 1 took: NIS vs TPO inhibitors, TBG in pregnancy, genomic T3
   actions, carotene and the skin, iodine-deficiency goiter, Graves vs
   toxic nodular goiter, Hashimoto antibodies, secondary hypothyroidism,
   GH receptor JAK2/STAT, lipid-soluble hormones (calbindin, ENaC).
   TBL8 Q3–8, 10, 12 took Graves recognition, tyrosine as precursor, the
   TPO reactions, Hashimoto + goiter, pendrin, the primary hypothyroid
   axis pattern, thyroglobulin's role and the T3 nuclear receptor.
   Left open, and used here:
   LO1 T4 vs T3 (abundance, potency, half-life); TBG in liver disease;
       catabolic effect on muscle                                 → 13, 14, 18
   LO2 TSH's own receptor (Gs/cAMP); down-regulation of the TRH
       receptor; iodine excess as a cause of hypothyroidism       → 12, 16, 19
   LO3 myxedema; cretinism; anti-TPO in pregnancy                 → 15, 17, 20
   LO5 insulin's intrinsic tyrosine kinase vs GH's JAK2-associated
       receptor — the contrast the SLO asks for                   → 11
   Figures: 11 receptor table · 13 hormone decay curves ·
            17 congenital screening table · 19 iodine panel
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N2-11", lec: "N2", lo: "LO5", topic: "Two tyrosine kinases, only one intrinsic", figure: "n2Receptors", priority: "must", difficulty: "hard",
    caption: "Two cell-surface receptors compared.",
    stem: "Two hormone receptors both signal through tyrosine phosphorylation, yet only one of them is itself an enzyme. A mutation that abolishes the catalytic activity encoded within the receptor protein itself would impair signalling by which hormone, and why?",
    options: [
      "Insulin, because its receptor has intrinsic tyrosine kinase activity in its own β subunits, whereas the growth hormone receptor has none and borrows JAK2 instead",
      "Growth hormone, because its receptor contains the kinase domain within the receptor protein, while the insulin receptor recruits a separate cytoplasmic kinase after binding",
      "Both equally, because the two receptors are structurally identical and differ only in the hormone each one binds at its extracellular surface",
      "Neither, because both hormones act through G protein-coupled receptors and generate cAMP rather than phosphorylating tyrosine residues on intracellular targets",
      "Insulin, because its receptor is a nuclear receptor whose catalytic domain phosphorylates transcription factors directly once the hormone has entered the cell"
    ],
    answer: 0,
    explanation: "This is the distinction the learning outcome asks for. The insulin receptor is a tyrosine kinase receptor in the strict sense: it has two extracellular α subunits and two membrane-spanning β subunits, and the β subunits carry intrinsic tyrosine kinase activity. Insulin binding causes dimerization and autophosphorylation of tyrosine residues on the receptor itself, and the active kinase then phosphorylates protein kinases, phosphatases, phospholipases and G proteins to produce insulin's metabolic actions; the complex is afterwards internalised by endocytosis for degradation, storage or recycling. The growth hormone receptor is a tyrosine kinase-associated receptor: it has no catalytic activity of its own and instead links to Janus kinase 2, which supplies the kinase activity, phosphorylates STAT, and sends STAT to the nucleus to drive transcription of targets including hepatic IGF-1. So a mutation destroying a kinase domain within the receptor protein disables insulin signalling and not GH signalling. The IGF-1 receptor resembles the insulin receptor, which is why the two hormones share actions.",
    ref: "Endo-2 · LO5 · Insulin receptor = intrinsic tyrosine kinase (2α + 2β, autophosphorylation); GH receptor = tyrosine kinase-associated, uses JAK2 → STAT → IGF-1 transcription"
  },
  {
    id: "N2-12", lec: "N2", lo: "LO1", topic: "Thyroid hormone synthesis, step by step", type: "recall", priority: "must", difficulty: "medium",
    stem: "List the steps of thyroid hormone synthesis in order, from iodide in plasma to T₄ and T₃ in plasma, naming the transporter or enzyme at each step. Where is most T₃ actually made?",
    recall: "1. NIS (basolateral, Na⁺-driven) traps I⁻ → 2. pendrin moves I⁻ into the colloid → 3. TPO oxidation (I⁻ → I₂) → 4. TPO organification: iodinates thyroglobulin tyrosines → MIT, DIT → 5. TPO coupling: DIT + DIT → T₄; MIT + DIT → T₃ → 6. endocytosis and proteolysis of thyroglobulin → secretion of T₄ ≫ T₃\nMost T₃ is made peripherally by deiodinases (T₄ → T₃)",
    answer: 0,
    explanation: "TPO performs three consecutive jobs (oxidation, organification, coupling), so blocking it stops everything after iodide trapping, while blocking NIS stops the uptake step itself. Thyroglobulin supplies the tyrosine residues and is TPO's substrate. The gland secretes mostly T₄, the long-lived storage form; T₃ is the active hormone, largely generated in tissues. Common slip: putting coupling before organification, or calling T₄ the more active hormone.",
    ref: "Endo-2 · LO1 · NIS → pendrin → TPO (oxidation → organification → coupling) → proteolysis → T₄ ≫ T₃; peripheral deiodinases make most T₃"
  },
  {
    id: "N2-13", lec: "N2", lo: "LO1", topic: "Why T4 is the one that is stored", figure: "n2Decay", priority: "must", difficulty: "hard",
    caption: "Plasma concentration of each hormone after secretion stops, as a percentage of the starting level.",
    stem: "A patient stops taking thyroid hormone replacement abruptly. Which statement about T4 and T3 best explains why her thyroid status changes only gradually over the following week or two?",
    options: [
      "T4 circulates in far greater amount and has a half-life of about six days against T3's one day, so the large protein-bound T4 pool continues to supply T3 by peripheral conversion",
      "T3 circulates in far greater amount and has the longer half-life of the two, so it sustains thyroid status while the smaller and shorter-lived T4 pool disappears quickly",
      "Both hormones have half-lives of several hours, so the slow change must reflect the time required for the nuclear receptors themselves to be degraded rather than any property of the two hormones",
      "T4 is the biologically active hormone at the nuclear receptor and T3 is an inactive storage form, so the decline in clinical effect tracks the fall in T4 alone",
      "Thyroid hormone is secreted in pulses like growth hormone, so a single measurement after stopping replacement cannot reflect the true rate at which the hormone is cleared"
    ],
    answer: 0,
    explanation: "Several features of thyroid hormone in the circulation combine to produce this inertia. Much more T4 is secreted than T3, and the great majority of it is bound to thyroxine-binding globulin, which provides a large reservoir of circulating hormone with only a small physiologically active free fraction. The half-lives differ accordingly: about six days for T4 against one day for T3. Because T3 is generated from T4 in peripheral tissues by the deiodinases, that long-lived T4 pool keeps supplying active hormone after secretion stops, so thyroid status drifts rather than crashes. Option (b) reverses both the abundance and the half-lives. Option (c) is wrong on the numbers by orders of magnitude. Option (d) reverses the activity relationship: T3 has the higher biological activity and is the hormone that occupies the nuclear receptor. Option (e) borrows GH's secretory pattern — the lecture contrasts the two explicitly, noting that thyroid hormone secretion is steady rather than pulsatile.",
    ref: "Endo-2 · LO1 · Much more T4 than T3, mostly TBG-bound; half-life T4 ≈ 6 days, T3 ≈ 1 day; T3 is made from T4 peripherally and is the more active. Secretion is steady, unlike pulsatile GH"
  },
  {
    id: "N2-14", lec: "N2", lo: "LO1", topic: "TBG states: total vs free hormone", type: "recall", priority: "must", difficulty: "medium",
    stem: "Predict total T₄, free T₄ and TSH (↑, ↓ or normal) in (1) pregnancy and (2) hepatic failure, and state the binding-protein change behind each.",
    recall: "Pregnancy: ↑TBG (estrogen) → total T₄ ↑, free T₄ normal, TSH normal\nHepatic failure: ↓TBG synthesis → total T₄ ↓, free T₄ normal, TSH normal",
    answer: 0,
    explanation: "Only the free hormone is active and only the free hormone is sensed by feedback, so when the carrier protein changes, the axis restores free T₄ and the patient stays euthyroid; only the total measurement moves, in the same direction as TBG. Estrogen raises TBG in pregnancy, and the failing liver makes less of it. Common slip: reading a high total T₄ in pregnancy as hyperthyroidism.",
    ref: "Endo-2 · LO1 · TBG changes move total T₄/T₃ only; free hormone and TSH stay normal. Pregnancy ↑TBG, liver failure ↓TBG"
  },
  {
    id: "N2-15", lec: "N2", lo: "LO3 / LO4", topic: "Primary vs secondary vs tertiary hypothyroidism", type: "recall", priority: "must", difficulty: "medium",
    stem: "Give the arrows for TRH, TSH and free T₄ in primary, secondary and tertiary hypothyroidism, and name where the lesion is in each. Which one has a goiter?",
    recall: "Primary (thyroid): TRH ↑, TSH ↑, free T₄ ↓ — goiter possible (TSH trophic drive)\nSecondary (pituitary): TRH ↑, TSH ↓, free T₄ ↓ — no goiter\nTertiary (hypothalamus): TRH ↓, TSH ↓, free T₄ ↓ — no goiter",
    answer: 0,
    explanation: "Start at the lesion and follow the feedback: every level above the broken one rises because it has lost negative feedback, and every level below it falls. Only primary disease leaves TSH high enough to stimulate the gland's growth. Secondary hypothyroidism usually comes with other pituitary losses (for example after pituitary radiation). Common slip: expecting TSH to be high in every hypothyroid patient.",
    ref: "Endo-2 · LO3/LO4 · Above the lesion ↑, below it ↓. Primary: TSH ↑; secondary and tertiary: TSH ↓ (TRH ↑ in secondary, ↓ in tertiary)"
  },
  {
    id: "N2-16", lec: "N2", lo: "LO2 / LO3", topic: "TSH receptor signalling, Graves' vs Hashimoto antibodies", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the TSH receptor's signalling pathway. Then name the antibody that drives Graves' disease and the marker antibody of Hashimoto thyroiditis, with the resulting TSH and free T₄ arrows for each.",
    recall: "TSH → TSH receptor (GPCR) → Gs → adenylyl cyclase → cAMP → PKA → hormone synthesis and gland growth\nGraves': thyroid-stimulating IgG (TSI) activates the TSH receptor → free T₄ ↑, TSH ↓, diffuse goiter, exophthalmos\nHashimoto: anti-TPO antibody → gland destruction → free T₄ ↓, TSH ↑, goiter; anti-TPO in pregnancy predicts postpartum thyroiditis",
    answer: 0,
    explanation: "TSI mimics TSH at its own receptor, producing the same cAMP signal without feedback control, so the gland is both overactive and enlarged while pituitary TSH is suppressed. Hashimoto is the opposite autoimmune outcome: destruction with a compensatory TSH rise. Common slip: calling TSI a receptor-blocking antibody, or naming anti-TPO as the cause of Graves' hyperthyroidism.",
    ref: "Endo-2 · LO2/LO3 · TSH receptor = Gs → cAMP. Graves': TSI stimulates it (T₄ ↑, TSH ↓). Hashimoto: anti-TPO, destruction (T₄ ↓, TSH ↑)"
  },
  {
    id: "N2-17", lec: "N2", lo: "LO3", topic: "Why congenital hypothyroidism is screened for", figure: "n2Congenital", priority: "must", difficulty: "medium",
    caption: "Thyroid function in three newborns screened on day 3 of life.",
    stem: "Three newborns are screened. Infant A has a normal TSH and free T4. Infant B has a markedly raised TSH with a low free T4. Infant C has a normal TSH with a normal free T4 but a family history of maternal Hashimoto thyroiditis. Which infant requires immediate treatment, and what is the consequence of delay?",
    options: [
      "Infant B, who has primary congenital hypothyroidism; untreated, this becomes cretinism with retardation of both mental and physical growth",
      "Infant B, who has secondary congenital hypothyroidism; untreated, the consequence is confined to slowed linear growth, which can be corrected at any later age",
      "Infant C, because maternal autoimmune disease guarantees transfer of the disease to the infant regardless of the infant's own thyroid function tests",
      "Infant A, because a normal TSH in the first days of life is itself abnormal and indicates failure of the physiological neonatal TSH surge to occur",
      "None of the three, because thyroid hormone is not required for brain development until the second year of life, so treatment may safely be deferred"
    ],
    answer: 0,
    explanation: "A raised TSH with a low free T4 is primary hypothyroidism — the thyroid gland itself is failing and the pituitary is responding appropriately — so Infant B is the one affected, and option (b) misnames the level of the lesion, which would show a low TSH. The reason this matters so urgently is cretinism: severe hypothyroidism in infancy, characterised by retardation of mental and physical growth, which arises when the thyroid gland has not developed normally. The neurological damage is not fully reversible once established, so the window for treatment is early, and that is precisely why congenital hypothyroidism is screened for at birth and treated with hormone replacement — a strategy that dates to the crude thyroid extracts of 1891. Option (b)'s claim that growth can be corrected at any later age misses the irreversible cognitive component. Maternal autoimmune disease raises the index of suspicion but does not override normal results in the infant. And option (e) states the opposite of the reason screening exists.",
    ref: "Endo-2 · LO3 · ↑TSH with ↓free T4 in a newborn = primary congenital hypothyroidism; untreated it causes cretinism, with mental and physical growth retardation — hence newborn screening"
  },
  {
    id: "N2-18", lec: "N2", lo: "LO1", topic: "T₃ genomic targets and their effects", type: "recall", priority: "must", difficulty: "medium",
    stem: "T₃ acts through which kind of receptor? Name four genomic targets or actions of T₃ and the clinical effect each produces in hyperthyroidism.",
    recall: "Intracellular (nuclear) thyroid hormone receptor → gene transcription\n↑Na⁺-K⁺ ATPase → ↑BMR, O₂ use, heat (heat intolerance, weight loss)\n↑β1-adrenergic receptors → ↑HR, contractility, cardiac output\n↑Ca²⁺ ATPase (sarcoplasmic reticulum) → faster cardiac relaxation, ↑contractility\nCatabolic: ↑metabolic enzymes, protein breakdown → ↓muscle mass (proximal weakness)",
    answer: 0,
    explanation: "Thyroid hormones are lipid-soluble and act on nuclear receptors, so their effects take hours and involve new protein synthesis. The Na⁺-K⁺ ATPase is the main driver of the raised metabolic rate; the extra β1 receptors make the heart behave as if sympathetic tone were increased. Common slip: describing T₃ as acting through a surface Gs-coupled receptor (that is TSH).",
    ref: "Endo-2 · LO1 · T₃ → nuclear receptor → ↑Na⁺-K⁺ ATPase (↑BMR, heat), ↑β1 receptors and Ca²⁺ ATPase (↑HR, contractility), catabolism (↓muscle)"
  },
  {
    id: "N2-19", lec: "N2", lo: "LO3", topic: "Too much iodine, not too little", figure: "n2Iodine", priority: "should", difficulty: "hard",
    stem: "Three patients are assessed. Patient 1 lives in an iodine-deficient region and has a goiter. Patient 2 has been taking a very high-dose iodine supplement for several months and has a raised TSH with a low free T4. Patient 3 is healthy. Which statement correctly interprets Patient 2?",
    options: [
      "Excessive iodine intake is itself a recognised cause of primary hypothyroidism, so the raised TSH with low free T4 reflects the supplement rather than ruling it out",
      "Excessive iodine intake cannot cause hypothyroidism, since iodine is the substrate for hormone synthesis, so Patient 2 must have an unrelated autoimmune thyroiditis",
      "The raised TSH in Patient 2 indicates a pituitary adenoma secreting TSH, since a thyroid receiving abundant iodine cannot fail to produce adequate hormone",
      "Patient 2 and Patient 1 have the same underlying problem, since a goiter and a raised TSH both indicate that the gland is short of the iodine it needs",
      "The low free T4 in Patient 2 is an artefact of iodine interference in the assay, and the true free hormone concentration is certain to be normal"
    ],
    answer: 0,
    explanation: "It is intuitive that too little iodine causes hypothyroidism, and that is Patient 1: insufficient substrate lowers hormone output, TSH rises, and its trophic effect on the follicular cells produces the goiter of endemic iodine deficiency. What the lecture also lists among the primary causes of hypothyroidism, alongside Hashimoto thyroiditis and the treatment of toxic goiter, is excessive iodine intake — so an excess at the other end of the range produces the same clinical endpoint by a different route. Patient 2's raised TSH with a low free T4 is a primary hypothyroid pattern, and the history of sustained high-dose iodine is the explanation rather than a reason to look elsewhere. Option (c) misreads the axis: a TSH-secreting adenoma would drive the thyroid and give a high free T4, not a low one. Option (d) collapses two opposite exposures into one mechanism. And option (e) dismisses a coherent clinical picture as assay error, which the accompanying raised TSH makes untenable.",
    ref: "Endo-2 · LO3 · Primary hypothyroidism causes include Hashimoto thyroiditis, treatment of toxic goiter and excessive iodine intake; iodine deficiency instead gives ↑TSH with goiter"
  },
  {
    id: "N2-20", lec: "N2", lo: "LO5", topic: "Match hormone to receptor pathway", type: "recall", priority: "must", difficulty: "medium",
    stem: "Match each hormone to its receptor type and signalling pathway, and give one gene product or effect: insulin, growth hormone, TSH, aldosterone, calcitriol.",
    recall: "Insulin → receptor with intrinsic tyrosine kinase (β subunits autophosphorylate)\nGH → cytokine-type receptor with no intrinsic kinase → JAK2 → STAT → IGF-1 transcription\nTSH → Gs-coupled GPCR → adenylyl cyclase → cAMP\nAldosterone → intracellular receptor → new ENaC (Na⁺ channel) synthesis — hours\nCalcitriol → intracellular receptor → calbindin synthesis → ↑Ca²⁺ absorption — hours",
    answer: 0,
    explanation: "Peptides and amines bind surface receptors and act in minutes; lipid-soluble hormones cross the membrane, bind intracellular receptors and act in hours because they work by making new proteins (ENaC, calbindin). The two tyrosine-kinase pathways are the classic contrast: insulin's kinase is part of its receptor, GH borrows JAK2. Common slip: assigning JAK2 to the insulin receptor.",
    ref: "Endo-2 · LO5 · Insulin = intrinsic tyrosine kinase; GH = JAK2/STAT; TSH = Gs/cAMP; aldosterone and calcitriol = intracellular receptors making ENaC and calbindin"
  }
);

(() => {
  const dec = (hl, n) => { const p=[]; for (let d=0; d<=21; d++) p.push([d, 100*Math.pow(0.5, d/hl)]); return p; };
  Object.assign(FIGS, {
    n2Receptors: FTABLE(["", "Receptor A", "Receptor B"], [
      ["Hormone", "Insulin", "Growth hormone"],
      ["Location", "Cell surface", "Cell surface"],
      ["Subunits", "2 extracellular (α) + 2 membrane-spanning (β)", "Single membrane-spanning chain"],
      ["Catalytic activity", "<b>Within the receptor's own β subunits</b>", "<b>None — supplied by an associated kinase</b>"],
      ["On hormone binding", "Dimerization and autophosphorylation of tyrosines", "Associated kinase phosphorylates a transcription factor"],
      ["End point", "Phosphorylation of kinases, phosphatases, phospholipases", "Transcription of target genes including hepatic IGF-1"]
    ]),
    n2Decay: LINECHART({
      xMin: 0, xMax: 21, yMin: 0, yMax: 100, xLabel: "Days after secretion stops", yLabel: "Plasma concentration (% of starting level)",
      xTicks: [[0, "0"], [3, "3"], [6, "6"], [12, "12"], [18, "18"], [21, "21"]],
      yTicks: [[0, "0"], [25, "25"], [50, "50"], [75, "75"], [100, "100"]],
      series: [
        { pts: dec(6), color: "var(--n2)", label: "Hormone A", width: 2.8 },
        { pts: dec(1), color: "var(--warn)", label: "Hormone B", dash: "7 5", width: 2.4 }
      ]
    }),
    n2Congenital: FTABLE(["Newborn", "TSH", "Free T4", "Other"], [
      ["A", "Normal", "Normal", "—"],
      ["B", "<b>Markedly raised</b>", "<b>Low</b>", "—"],
      ["C", "Normal", "Normal", "Mother has Hashimoto thyroiditis"]
    ]),
    n2Iodine: FTABLE(["Patient", "Iodine intake", "TSH", "Free T4", "Gland"], [
      ["1", "Deficient (endemic region)", "Raised", "Low-normal", "Goiter"],
      ["2", "<b>Very high dose for months</b>", "<b>Raised</b>", "<b>Low</b>", "Not enlarged"],
      ["3", "Adequate", "Normal", "Normal", "Normal"]
    ])
  });
})();


/* =====================================================================
   Endo 2 — BATCH 3 (lec "N2")  ids N2-21 … N2-26
   Memory-recall MCQs (short stems, 5 options), added on request.
   Explanation = core reason, then "The other options fail:" rule-outs; ref ends with
   the High-Yield Takeaway. Correct option sits at a balanced index (answer
   is not always 0 in this block); the quiz still shuffles display order.
   N2-21  LO1                Freeing T₄/T₃ from thyroglobulin
   N2-22  LO1                Where most T₃ comes from
   N2-23  LO1                Minor thyroid hormone carriers
   N2-24  LO1                Coupling products of TPO
   N2-25  LO5                Insulin receptor subunits
   N2-26  LO5                Second messengers of water-soluble hormones
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N2-21", lec: "N2", lo: "LO1", topic: "Freeing T₄/T₃ from thyroglobulin", priority: "should", difficulty: "easy",
    stem: "After TSH-stimulated endocytosis of colloid into the follicular cell, how are T₄ and T₃ released from thyroglobulin?",
    options: [
      "Thyroid peroxidase cleaves the hormones off thyroglobulin in the colloid",
      "Lysosomal proteases hydrolyze thyroglobulin, freeing T₄ and T₃",
      "Pendrin carries iodinated thyroglobulin across the basolateral membrane",
      "5′-Deiodinase in the follicular lumen excises T₄ from thyroglobulin",
      "The Na⁺/I⁻ symporter co-transports T₄ out of the follicular cell"
    ],
    answer: 1,
    explanation: "Iodinated thyroglobulin is taken back into the follicular cell by endocytosis; the vesicles fuse with lysosomes, whose proteases break down thyroglobulin and release T₄ and T₃ to diffuse into the blood. The other options fail: TPO oxidizes, organifies and couples but does not cleave; pendrin moves iodide (not thyroglobulin) apically into the colloid; deiodinase converts T₄ to T₃ in peripheral tissues; NIS brings iodide in at the basolateral membrane.",
    ref: "Endo-2 · LO1 · Release step: colloid endocytosis → lysosomal proteolysis of thyroglobulin → T₄ (mostly) and T₃ secreted."
  },
  {
    id: "N2-22", lec: "N2", lo: "LO1", topic: "Where most T₃ comes from", priority: "must", difficulty: "easy",
    stem: "Most circulating T₃, the more active thyroid hormone, is produced in which way?",
    options: [
      "By direct secretion of T₃ as the thyroid gland's main product",
      "By TPO coupling two DIT molecules within the follicular colloid",
      "By hepatic iodination of reverse T₃ while it circulates bound to albumin",
      "By thyroid peroxidase adding iodine to circulating T₄ in plasma",
      "By 5′-deiodinase removing one iodine from T₄ in peripheral tissues"
    ],
    answer: 4,
    explanation: "The thyroid secretes mostly T₄; T₃ is made from T₄ in peripheral tissues when 5′-deiodinase removes an iodine from the outer ring. The other options fail: the gland's main product is T₄, not T₃; DIT + DIT gives T₄; reverse T₃ is not iodinated into T₃; TPO works only inside the thyroid follicle.",
    ref: "Endo-2 · LO1 · Thyroid secretes mainly T₄ (prohormone, t½ ≈ 6 d); peripheral 5′-deiodinase makes active T₃ (t½ ≈ 1 d)."
  },
  {
    id: "N2-23", lec: "N2", lo: "LO1", topic: "Minor thyroid hormone carriers", priority: "nice", difficulty: "easy",
    stem: "TBG carries most bound thyroid hormone. Which two plasma proteins carry most of the remainder?",
    options: [
      "Calbindin and albumin",
      "Thyroglobulin and transthyretin (TTR)",
      "Transthyretin (TTR) and albumin",
      "Neurophysin I and neurophysin II",
      "Cortisol-binding globulin and SHBG"
    ],
    answer: 2,
    explanation: "Thyroid hormone circulates bound to thyroxine-binding globulin (about 70%), transthyretin (about 10–15%) and albumin (about 15–20%); less than 1% is free and active. The other options fail: calbindin is an intestinal Ca²⁺-binding protein induced by calcitriol; thyroglobulin stays in the follicle as the storage matrix; neurophysins carry ADH and oxytocin; CBG and SHBG carry steroids.",
    ref: "Endo-2 · LO1 · Thyroid hormone carriers: TBG ≈ 70% > albumin ≈ 15–20% ≈ TTR ≈ 10–15%; only the free fraction acts and feeds back."
  },
  {
    id: "N2-24", lec: "N2", lo: "LO1", topic: "Coupling products of TPO", priority: "must", difficulty: "easy",
    stem: "Thyroid peroxidase couples iodotyrosines on thyroglobulin. Which coupling produces T₃?",
    options: [
      "DIT + DIT",
      "MIT + MIT",
      "MIT + DIT",
      "T₄ + MIT",
      "Tyrosine + DIT"
    ],
    answer: 2,
    explanation: "Monoiodotyrosine (one iodine) coupled with diiodotyrosine (two) gives triiodothyronine, T₃; two DITs give tetraiodothyronine, T₄. The other options fail: DIT + DIT makes T₄; MIT + MIT would carry only two iodines; T₄ is a product, not a coupling substrate; uniodinated tyrosine is not coupled.",
    ref: "Endo-2 · LO1 · TPO steps: oxidize I⁻ → organify tyrosine (MIT, DIT) → couple: MIT + DIT = T₃, DIT + DIT = T₄."
  },
  {
    id: "N2-25", lec: "N2", lo: "LO5", topic: "Insulin receptor subunits", priority: "should", difficulty: "easy",
    stem: "Where does the insulin receptor's tyrosine kinase activity reside?",
    options: [
      "In its two extracellular α subunits, which also bind insulin",
      "In JAK2, a separate cytoplasmic kinase associated with the receptor tail",
      "In its two membrane-spanning β subunits, intrinsic to the receptor",
      "In adenylyl cyclase, which the receptor activates through Gs",
      "In a nuclear receptor that binds a hormone response element"
    ],
    answer: 2,
    explanation: "The insulin receptor is a heterotetramer of two extracellular α subunits (which bind insulin) and two membrane-spanning β subunits that carry intrinsic tyrosine kinase activity and autophosphorylate. The other options fail: α subunits bind insulin but have no kinase; JAK2 is the associated kinase of the GH receptor; Gs/cAMP is the TSH receptor pathway; nuclear receptors serve steroid and thyroid hormones.",
    ref: "Endo-2 · LO5 · Insulin receptor = 2α (outside, bind insulin) + 2β (span membrane, intrinsic tyrosine kinase). GH receptor borrows JAK2 instead."
  },
  {
    id: "N2-26", lec: "N2", lo: "LO5", topic: "Second messengers of water-soluble hormones", priority: "should", difficulty: "easy",
    stem: "Water-soluble hormones bind cell-surface G protein–coupled receptors. Which set lists the second messengers these receptors use?",
    options: [
      "cAMP, cGMP and IP₃",
      "JAK2, STAT and IGF-1",
      "Calbindin, ENaC and Na⁺-K⁺ ATPase",
      "Thyroid response elements on nuclear DNA",
      "Tyrosine-phosphorylated α subunits"
    ],
    answer: 0,
    explanation: "Surface G protein–coupled receptors relay the signal through second messengers — cAMP, cGMP or IP₃ — giving fast effects; TSH, for example, acts via Gs → adenylyl cyclase → cAMP. The other options fail: JAK2–STAT is the GH (tyrosine kinase–associated) pathway; calbindin, ENaC and Na⁺-K⁺ ATPase are proteins induced by lipid-soluble hormones; response elements are nuclear-receptor targets; insulin's kinase is on its β, not α, subunits.",
    ref: "Endo-2 · LO5 · Water-soluble → surface GPCR → cAMP / cGMP / IP₃ (fast). Lipid-soluble (steroid, thyroid, calcitriol) → intracellular receptor → transcription (hours)."
  }
);
