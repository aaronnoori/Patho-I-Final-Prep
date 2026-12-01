/* =====================================================================
   Endo 3 — BATCH 2 (lec "N3")  ids N3-11 … N3-20
   Dr. Maiyon Park · Pathophysiology 5160 · Costanzo pp427-440
   Written from the SLO slides, against angles batch 1 and the TBLs left open.
   Batch 1 already took: 21-OH CAH, 17α-OH, glucocorticoids on bone, K⁺→
   aldosterone, primary vs secondary insufficiency, Conn alkalosis/renin,
   high-dose DXM, ACTH stimulation test, medullectomy EP vs NE, cortisol→PNMT.
   TBL8 Q9/11/13–16/19/20 and TBL10 Q15–17 took the rest of the enzyme blocks,
   Conn's ENaC, zone identification and pheochromocytoma recognition.
   This batch works the angles none of them touched:
   LO1 cholesterol desmolase as the ACTH step; zone-specific CYP11B2   → 14, 17
   LO3 diurnal rhythm; permissive α1 effect; diabetogenic action;
       anti-inflammatory and immunosuppressive action                 → 11, 12, 13, 19
   LO4 POMC basis of hyperpigmentation; Cushing's catabolic signs     → 16, 18
   LO5 the low-dose DXM step, which batch 1 skipped                   → 15
   LO6 why VMA rather than catecholamines is measured                 → 20
   Figures: 11 diurnal curve · 13 fasting glucose curve ·
            14 ACTH response bars · 15 low-dose DXM table
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N3-11", lec: "N3", lo: "LO3", topic: "Why the sampling time decides the result", figure: "n3Diurnal", priority: "must", difficulty: "medium",
    caption: "Serum cortisol over 24 hours in a healthy adult. The marker shows when this patient's sample was drawn.",
    stem: "A 44-year-old woman is being evaluated for possible adrenal insufficiency after two years of fatigue, weight loss and dizziness on standing. A serum cortisol drawn at 4 p.m. during a previous clinic visit was 6 µg/dL and was reported as within the reference range, and no further testing was done. Which statement best explains why that result could not exclude her diagnosis?",
    options: [
      "Cortisol is secreted in a diurnal pattern that peaks before awakening and falls to its lowest in the evening, so a mid-afternoon value is low in healthy people too",
      "Cortisol has a half-life of several days, so any single measurement reflects the average of the preceding week and cannot detect a recent change in secretion, whatever time of day the blood is drawn",
      "Cortisol is secreted continuously at a constant rate, so the only way a single sample can mislead is if the laboratory assay has drifted out of calibration",
      "Cortisol concentrations are highest in the evening and lowest on waking, so an afternoon sample would overestimate rather than underestimate her true secretion",
      "Cortisol binding globulin saturates in the afternoon, so the total cortisol measured at 4 p.m. systematically exceeds the biologically active free fraction"
    ],
    answer: 0,
    explanation: "ACTH is released in a pulsatile and diurnal pattern — roughly ten bursts in 24 hours — and cortisol follows it, so a cortisol concentration only means something once you know the clock time it was drawn. Secretion is highest just before awakening, around 8 a.m., and lowest in the evening hours toward midnight. A value of 6 µg/dL therefore sits comfortably in the normal range for late afternoon and would be unremarkable in a healthy person, yet the same number at 8 a.m. would be distinctly low. This is exactly why the lecture specifies that blood cortisol is tested in the morning: the morning peak is the point at which a failing adrenal cortex separates most clearly from a normal one. The remaining options invert or invent the physiology. Cortisol's half-life is on the order of an hour, not days. Secretion is neither constant nor highest in the evening. And while most cortisol is protein-bound, binding globulin does not saturate on a daily cycle in the way described.",
    ref: "Endo-3 · LO3 · ACTH and cortisol are pulsatile and diurnal: lowest near midnight, highest before awakening (~8 a.m.), ~10 bursts/24 h — which is why cortisol is sampled in the morning"
  },
  {
    id: "N3-12", lec: "N3", lo: "LO3", topic: "Why catecholamines stop working without cortisol", priority: "must", difficulty: "hard",
    stem: "A 51-year-old man with known primary adrenal insufficiency is admitted with vomiting and a blood pressure of 76/44 mm Hg. His plasma norepinephrine and epinephrine concentrations are measured and are appropriately elevated for the degree of hypotension, yet an intravenous catecholamine infusion raises his blood pressure far less than expected. Which action of cortisol best accounts for this finding?",
    options: [
      "Cortisol up-regulates α1-adrenergic receptors on arterioles, so without it the vasculature responds poorly to catecholamines that are present in normal or raised amounts",
      "Cortisol is itself the principal arteriolar vasoconstrictor, so the catecholamines have no direct constrictor action of their own once cortisol has been withdrawn",
      "Cortisol is required for the synthesis of norepinephrine from dopamine, so the circulating catecholamines in this patient are biologically inactive precursors that cannot bind the arteriolar receptor",
      "Cortisol prevents the renal clearance of infused catecholamines, so without it an infusion is eliminated before it can reach the arteriolar smooth muscle",
      "Cortisol inhibits catechol-O-methyltransferase in the vessel wall, and without that inhibition the infused catecholamines constrict the arterioles excessively instead"
    ],
    answer: 0,
    explanation: "This is cortisol's permissive effect, and it explains a finding that otherwise looks contradictory — plenty of catecholamine, almost no pressor response. Cortisol maintains the vascular response to catecholamines by up-regulating α1-adrenergic receptors on arteriolar smooth muscle. Lose cortisol and the receptors are down-regulated, so the same concentration of norepinephrine produces far less vasoconstriction. The clinical consequence is the refractory hypotension of an adrenal crisis, which responds to glucocorticoid replacement rather than to escalating pressors, and it is part of why glucocorticoids are described as essential for life. The same mechanism read in the opposite direction explains one component of the hypertension of Cushing syndrome, where excess cortisol increases the responsiveness of arterioles to catecholamines. The distractors each misassign a step: cortisol is not a direct vasoconstrictor, it is not needed for catecholamine synthesis in sympathetic neurons, and the renal clearance and COMT explanations would predict the wrong direction of effect.",
    ref: "Endo-3 · LO3 · Permissive effect: cortisol up-regulates arteriolar α1-adrenergic receptors. No cortisol → poor pressor response (crisis hypotension); excess cortisol → hypertension"
  },
  {
    id: "N3-13", lec: "N3", lo: "LO3", topic: "Why fasting is dangerous without cortisol", figure: "n3Fast", priority: "must", difficulty: "medium",
    caption: "Plasma glucose during a supervised 24-hour fast in a healthy control and in the patient.",
    stem: "A 34-year-old woman with untreated adrenal insufficiency undergoes a supervised fast. Her plasma glucose falls progressively and the fast is stopped at 18 hours for symptomatic hypoglycemia, while a healthy control maintains glucose near 70 mg/dL throughout. Which action of cortisol is most directly responsible for the difference?",
    options: [
      "Cortisol drives hepatic gluconeogenesis and mobilizes the amino acid and fatty acid substrate for it, so without cortisol the liver cannot sustain glucose output once glycogen is exhausted",
      "Cortisol increases glucose uptake into skeletal muscle and adipose tissue, so without it glucose accumulates in those tissues instead of remaining available in the plasma for the brain to draw on during the fast",
      "Cortisol inhibits glucagon release from the pancreatic α cells, so without cortisol the unopposed glucagon depletes hepatic glycogen within the first few hours of the fast",
      "Cortisol increases the sensitivity of adipose tissue to insulin, so without it insulin action is unopposed and continues to suppress hepatic glucose output during the fast",
      "Cortisol stimulates renal reabsorption of filtered glucose, so without it glucose is lost in the urine faster than the liver is able to replace it"
    ],
    answer: 0,
    explanation: "Cortisol's overall effect is catabolic and diabetogenic, and that is precisely what makes it essential for surviving a fast. It promotes gluconeogenesis and glycogen storage in the liver, and it supplies the raw material for that synthesis by increasing protein catabolism while decreasing new protein synthesis, and by increasing lipolysis. It simultaneously decreases glucose utilization by peripheral tissues and decreases the insulin sensitivity of adipose tissue, so the glucose that is made is spared for the brain. Hepatic glycogen is exhausted within about a day, so beyond that point plasma glucose depends on gluconeogenesis — and without cortisol it cannot be sustained, which is why hypoglycemia is a cardinal feature of hypocortisolism alongside hypotension and weight loss. The distractors reverse the direction of cortisol's actions: it decreases rather than increases peripheral glucose uptake, decreases rather than increases adipose insulin sensitivity, does not inhibit glucagon, and has no such role in renal glucose reabsorption.",
    ref: "Endo-3 · LO3 · Cortisol is catabolic and diabetogenic: ↑gluconeogenesis and glycogen storage, ↑proteolysis and lipolysis for substrate, ↓peripheral glucose use, ↓adipose insulin sensitivity. Hypocortisolism → fasting hypoglycemia"
  },
  {
    id: "N3-14", lec: "N3", lo: "LO1 / LO2", topic: "The step ACTH actually controls", figure: "n3ACTHstep", priority: "should", difficulty: "hard",
    caption: "Adrenal venous steroid output in a healthy subject, before and 60 minutes after an intravenous ACTH bolus.",
    stem: "An investigator gives a healthy volunteer an intravenous bolus of ACTH and samples adrenal venous blood. Within an hour the output of cortisol, of aldosterone and of adrenal androgens has all risen. Which single action of ACTH best explains a simultaneous rise in all three classes of steroid?",
    options: [
      "ACTH stimulates cholesterol desmolase, the first and shared step that converts cholesterol to pregnenolone, so more substrate enters every downstream branch at once",
      "ACTH stimulates aldosterone synthase in the zona glomerulosa, and the pregnenolone this generates then diffuses outward to supply the other two zones of the cortex",
      "ACTH stimulates 21-hydroxylase, which lies on the pathway to all three classes of steroid and is therefore the common rate-limiting step for each of them, including the androgens made in the reticularis",
      "ACTH increases the delivery of circulating cortisol back into the adrenal cortex, and that recycled cortisol is then converted into aldosterone and into androgens",
      "ACTH inhibits 17α-hydroxylase, which removes the branch point and allows cholesterol to flow equally into the mineralocorticoid, glucocorticoid and androgen limbs"
    ],
    answer: 0,
    explanation: "All adrenocortical steroid synthesis begins with cholesterol, and cholesterol desmolase — CYP11A1, a mitochondrial enzyme — catalyzes the first step, converting cholesterol to pregnenolone. Because that step sits above every branch point, ACTH acting on it raises the substrate available to the mineralocorticoid, glucocorticoid and androgen limbs simultaneously, which is exactly the pattern observed. This is also the step that explains why chronically raised ACTH in congenital adrenal hyperplasia drives so much precursor into whichever limb remains open. Option (b) misplaces the enzyme and the direction of flow: aldosterone synthase catalyzes terminal steps in the glomerulosa, not the first step, and pregnenolone does not travel between zones to supply them. 21-hydroxylase is not on the androgen route at all, so stimulating it could not raise androgens. Cortisol is not taken back up and reconverted into other steroids. And inhibiting 17α-hydroxylase would divert flow away from glucocorticoids and androgens, reducing two of the three outputs rather than raising all three.",
    ref: "Endo-3 · LO1/LO2 · ACTH stimulates cholesterol desmolase (CYP11A1), the shared first step cholesterol → pregnenolone, so it raises all three steroid classes at once; CYP11A1, CYP11B1 and CYP11B2 are mitochondrial"
  },
  {
    id: "N3-15", lec: "N3", lo: "LO5", topic: "What the low-dose test is for", figure: "n3LowDXM", priority: "must", difficulty: "medium",
    caption: "Serum cortisol the morning after 1 mg of dexamethasone given at 11 p.m.",
    stem: "Four patients are investigated for possible hypercortisolism with an overnight 1 mg dexamethasone suppression test. Patients W and Z suppress their morning cortisol to below 2 µg/dL; patients X and Y do not suppress. Which conclusion is best supported, and what is the appropriate next step?",
    options: [
      "X and Y have hypercortisolism and now need a high-dose test to locate its source, while W and Z are normal and need no further suppression testing",
      "X and Y have hypercortisolism arising in the pituitary, while W and Z have an adrenal or an ectopic source that the low dose was able to suppress",
      "W and Z have hypercortisolism, because a normal hypothalamic–pituitary–adrenal axis is unable to suppress cortisol in response to an exogenous glucocorticoid",
      "All four results are uninterpretable without a paired ACTH, because the low-dose test cannot distinguish a normal subject from a patient with hypercortisolism",
      "X and Y should proceed directly to an ACTH stimulation test, since failure to suppress on the low dose indicates an inability of the adrenal cortex to respond"
    ],
    answer: 0,
    explanation: "The two dexamethasone tests answer two different questions in sequence, and this item is about the first one. The low dose asks only whether hypercortisolism is present. Dexamethasone is a cortisol analogue, so in a normal person it feeds back on the hypothalamus and pituitary, ACTH falls, and the morning cortisol is suppressed — which is what W and Z did. In hypercortisolism of any cause the axis does not respond to so small a dose, so cortisol is not suppressed, as in X and Y. Only then does the high-dose test become useful, because it separates the sources: a pituitary adenoma retains partial feedback sensitivity and suppresses both cortisol and ACTH, an adrenal adenoma fails to suppress cortisol while its ACTH is already suppressed, and an ectopic ACTH source suppresses neither. Option (b) tries to make the low dose do the localizing work of the high dose, and option (c) inverts which group is abnormal. Option (e) reaches for the wrong test: ACTH stimulation evaluates hypocortisolism, not hypercortisolism.",
    ref: "Endo-3 · LO5 · Low-dose (1 mg) DXM separates normal from hypercortisolism; high-dose (8 mg) then localizes the source. ACTH stimulation is the test for hypocortisolism, not for excess"
  },
  {
    id: "N3-16", lec: "N3", lo: "LO2", topic: "11β- vs 17α-hydroxylase deficiency", type: "recall", priority: "must", difficulty: "medium",
    stem: "Compare 11β-hydroxylase and 17α-hydroxylase deficiency: what accumulates, blood pressure, K⁺, renin, androgens and the phenotype each produces.",
    recall: "11β: ↑DOC and ↑11-deoxycortisol → BP ↑, K⁺ ↓, renin ↓; cortisol ↓, ACTH ↑; androgens ↑ → virilization\n17α: ↑DOC → BP ↑, K⁺ ↓, renin ↓, aldosterone ↓; cortisol ↓; androgens and estrogens ↓↓ → 46,XX: no puberty, primary amenorrhea; 46,XY: undervirilized",
    answer: 0,
    explanation: "Both blocks pile up DOC, a mineralocorticoid, so both are the hypertensive forms of CAH with low renin. They are separated by the sex-steroid branch: 11β sits below the branch point, so precursors spill into androgens; 17α sits at the entrance to the branch, so no androgens or estrogens can be made at all. Common slip: expecting virilization in 17α-hydroxylase deficiency.",
    ref: "Endo-3 · LO2 · Both 11β and 17α blocks → ↑DOC → hypertension, ↓K⁺, ↓renin. 11β: androgens ↑ (virilized). 17α: sex steroids ↓↓ (no puberty)"
  },
  {
    id: "N3-17", lec: "N3", lo: "LO1 / LO3", topic: "Adrenal zones: product, regulator, enzyme", type: "recall", priority: "must", difficulty: "medium",
    stem: "For each adrenal layer — zona glomerulosa, fasciculata, reticularis and medulla — name the main product, its main regulator, and the zone-specific enzyme where one applies.",
    recall: "Glomerulosa → aldosterone; angiotensin II and serum K⁺ (ACTH only tonic); aldosterone synthase (CYP11B2) only here\nFasciculata → cortisol; ACTH\nReticularis → adrenal androgens (DHEA, androstenedione); ACTH\nMedulla → epinephrine (≈80%) > norepinephrine; preganglionic sympathetic fibres; PNMT, induced by cortisol",
    answer: 0,
    explanation: "Zone-specific enzymes explain the clinical splits: because only the glomerulosa has aldosterone synthase and answers mainly to angiotensin II and K⁺, aldosterone is preserved when ACTH is lost (secondary insufficiency) and normal in ACTH-driven Cushing disease. Cortisol flowing inward from the cortex induces PNMT, so cortical destruction lowers medullary epinephrine. ACTH's acute action is on cholesterol desmolase, the shared first step. Common slip: making ACTH the main regulator of aldosterone.",
    ref: "Endo-3 · LO1/LO3 · Glomerulosa: aldosterone (Ang II, K⁺; CYP11B2). Fasciculata: cortisol (ACTH). Reticularis: androgens (ACTH). Medulla: epinephrine via cortisol-induced PNMT"
  },
  {
    id: "N3-18", lec: "N3", lo: "LO4", topic: "HPA chain: primary vs secondary adrenal insufficiency", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the HPA axis as an arrow chain. Then give ACTH, cortisol, aldosterone, K⁺ and skin pigmentation in primary (Addison) vs secondary adrenal insufficiency, with the reason pigmentation differs.",
    recall: "CRH → corticotroph (POMC) → ACTH → zona fasciculata → cortisol ⊣ CRH and ACTH\nPrimary (Addison): ACTH ↑↑, cortisol ↓, aldosterone ↓, K⁺ ↑, hyperpigmentation\nSecondary: ACTH ↓, cortisol ↓, aldosterone normal, K⁺ normal, no pigmentation\nPigment: POMC → ACTH + α-MSH (and β-MSH from lipotropin) — high only when ACTH is high",
    answer: 0,
    explanation: "In Addison disease the cortex itself is destroyed, so all zones fail and the lost feedback drives POMC processing, raising ACTH and the melanocyte-stimulating peptides cut from the same precursor. In secondary insufficiency the adrenal is intact; aldosterone survives because the glomerulosa runs on angiotensin II and K⁺. Common slip: expecting hyperkalemia or pigmentation in pituitary disease.",
    ref: "Endo-3 · LO4 · CRH → ACTH → cortisol. Addison: ACTH ↑, aldosterone ↓, K⁺ ↑, pigmented. Secondary: ACTH ↓, aldosterone and K⁺ normal, no pigment"
  },
  {
    id: "N3-19", lec: "N3", lo: "LO5", topic: "Cushing's work-up algorithm", type: "recall", priority: "must", difficulty: "medium",
    stem: "Lay out the work-up of hypercortisolism as a decision chain: the screening test, then the ACTH level, then the high-dose dexamethasone result for Cushing disease, adrenal adenoma and ectopic ACTH.",
    recall: "Screen: low-dose (1 mg overnight) dexamethasone → normal people suppress; Cushing's of any cause does not\nACTH low → adrenal adenoma (autonomous; suppresses neither cortisol nor its own already-low ACTH further)\nACTH high + suppresses on high-dose → Cushing disease (pituitary adenoma)\nACTH high + no suppression on high-dose → ectopic ACTH",
    answer: 0,
    explanation: "The low-dose test establishes that cortisol is autonomous; the ACTH level then separates ACTH-independent (adrenal) from ACTH-dependent disease; the high-dose test separates a pituitary adenoma, which keeps some feedback sensitivity, from an ectopic tumour, which has none. Exogenous glucocorticoid gives low ACTH with low measured endogenous cortisol. Common slip: using the high-dose test as the screening test.",
    ref: "Endo-3 · LO5 · Low-dose DXM screens; ACTH ↓ = adrenal; ACTH ↑ + high-dose suppression = Cushing disease; ACTH ↑ without suppression = ectopic"
  },
  {
    id: "N3-20", lec: "N3", lo: "LO6", topic: "Medulla chain, pheochromocytoma triad and marker", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the final steps of catecholamine synthesis in the adrenal medulla (with the enzyme and what induces it) and the urinary end product. Then give the classic triad of pheochromocytoma and the diagnostic test.",
    recall: "Norepinephrine → (PNMT, induced by cortisol from the cortex) → epinephrine → metabolized to vanillylmandelic acid (VMA)\nTriad: episodic headache, palpitations, sweating — with paroxysmal hypertension\nTest: 24-h urinary VMA (and catecholamines), because secretion is episodic",
    answer: 0,
    explanation: "Chromaffin cells methylate norepinephrine to epinephrine with PNMT, an enzyme whose expression depends on cortisol arriving from the surrounding cortex. Because most circulating norepinephrine comes from sympathetic nerve endings, losing the medulla lowers epinephrine but not norepinephrine, and the medulla is not essential for life. A plasma level drawn between bursts can be normal, so the urinary metabolite that integrates the day's output is used. Common slip: reassuring on a single normal plasma catecholamine.",
    ref: "Endo-3 · LO6 · NE → PNMT (cortisol-induced) → epinephrine → VMA. Pheo: episodic headache, palpitations, sweating + hypertension; measure urinary VMA"
  }
);

(() => {
  const cort = [[0, 3.5], [1, 5], [2, 8], [3, 12], [4, 16], [5, 18], [6, 17], [7, 14], [8, 11],
                [9, 9.5], [10, 8.5], [11, 9.5], [12, 8], [13, 7], [14, 6.5], [15, 6], [16, 5.5],
                [17, 6.5], [18, 5], [19, 4], [20, 3], [21, 2.2], [22, 1.8], [23, 2.4], [24, 3.5]];
  const hrs = h => (h % 24 === 0 ? "midnight" : h === 12 ? "noon" : h < 12 ? h + " am" : (h - 12) + " pm");
  const normGlu = [[0, 92], [2, 88], [4, 84], [6, 80], [8, 78], [10, 76], [12, 74], [14, 73], [16, 72], [18, 71], [20, 70], [22, 70], [24, 69]];
  const patGlu = [[0, 88], [2, 82], [4, 76], [6, 70], [8, 64], [10, 58], [12, 53], [14, 48], [16, 44], [18, 40]];
  Object.assign(FIGS, {
    n3Diurnal: LINECHART({
      xMin: 0, xMax: 24, yMin: 0, yMax: 20, xLabel: "Clock time", yLabel: "Serum cortisol (µg/dL)",
      xTicks: [0, 4, 8, 12, 16, 20, 24].map(h => [h, hrs(h)]),
      yTicks: [[0, "0"], [5, "5"], [10, "10"], [15, "15"], [20, "20"]],
      series: [{ pts: cort, color: "var(--n3)", label: "Serum cortisol", width: 2.6 }],
      points: [{ x: 16, y: 6, label: "this patient's 4 pm sample", dx: -74, dy: -34 }]
    }),
    n3Fast: LINECHART({
      xMin: 0, xMax: 24, yMin: 30, yMax: 100, xLabel: "Hours of fasting", yLabel: "Plasma glucose (mg/dL)",
      xTicks: [[0, "0"], [6, "6"], [12, "12"], [18, "18"], [24, "24"]],
      yTicks: [[30, "30"], [50, "50"], [70, "70"], [90, "90"]],
      series: [
        { pts: normGlu, color: "var(--muted)", label: "Healthy control", dash: "7 5", width: 2.2 },
        { pts: patGlu, color: "var(--n3)", label: "Patient", width: 2.8 }
      ],
      marks: [{ x: 18, label: "fast stopped", dx: -92 }]
    }),
    n3ACTHstep: GROUPBARS({
      groups: ["Cortisol", "Aldosterone", "Adrenal androgens"], yMax: 100, yTicks: [0, 25, 50, 75, 100],
      yLabel: "Adrenal venous output (% of peak)",
      series: [
        { label: "Baseline", color: "color-mix(in srgb,var(--muted) 70%,transparent)", values: [22, 26, 20] },
        { label: "60 min after ACTH", color: "var(--n3)", values: [96, 71, 84] }
      ]
    }),
    n3LowDXM: FTABLE(["Patient", "Morning cortisol after 1 mg dexamethasone", "Suppressed?"], [
      ["W", "1.4 µg/dL", "Yes"],
      ["X", "14.8 µg/dL", "No"],
      ["Y", "19.2 µg/dL", "No"],
      ["Z", "1.1 µg/dL", "Yes"]
    ])
  });
})();


/* =====================================================================
   Endo 3 — BATCH 3 (lec "N3")  ids N3-21 … N3-26
   Memory-recall MCQs (short stems, 5 options), added on request.
   Explanation = core reason, then "The other options fail:" rule-outs; ref ends with
   the High-Yield Takeaway. Correct option sits at a balanced index (answer
   is not always 0 in this block); the quiz still shuffles display order.
   N3-21  LO1                Thinnest cortical zone and its product
   N3-22  LO1 / LO2          Mitochondrial steroidogenic enzymes
   N3-23  LO1 / LO3          Aldosterone synthase activator
   N3-24  LO2                Pulsatile rhythm of adrenal secretion
   N3-25  LO2                Urinary 17-ketosteroids
   N3-26  LO1 / LO6          Diagnostic metabolite by disorder
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N3-21", lec: "N3", lo: "LO1", topic: "Thinnest cortical zone and its product", priority: "should", difficulty: "easy",
    stem: "Which adrenal cortical zone is the thinnest, at about 7% of the cortex, and what does it mainly secrete?",
    options: [
      "Zona glomerulosa — aldosterone, under angiotensin II and K⁺",
      "Zona fasciculata — cortisol, under ACTH control",
      "Adrenal medulla — epinephrine from PNMT-expressing chromaffin cells",
      "Zona glomerulosa — cortisol, made by aldosterone synthase",
      "Zona reticularis — adrenal androgens (DHEA, androstenedione)"
    ],
    answer: 4,
    explanation: "From outside in (GFR): glomerulosa ≈ 15% (salt), fasciculata ≈ 78% (sugar), reticularis ≈ 7% (sex). The reticularis makes DHEA and androstenedione; the cortex is ~80% of the gland and the medulla ~20%. The other options fail: glomerulosa is ~15%; fasciculata is the largest zone (~78%); the medulla is not a cortical zone; glomerulosa makes aldosterone, not cortisol.",
    ref: "Endo-3 · LO1 · GFR = Salt, Sugar, Sex: glomerulosa 15% · fasciculata 78% · reticularis 7%. Cortex ≈ 80% of the gland, medulla ≈ 20%."
  },
  {
    id: "N3-22", lec: "N3", lo: "LO1 / LO2", topic: "Mitochondrial steroidogenic enzymes", priority: "should", difficulty: "easy",
    stem: "Which set of adrenal steroidogenic enzymes is located in the mitochondria?",
    options: [
      "CYP11A1 (desmolase), CYP11B1 (11β-hydroxylase) and CYP11B2 (aldosterone synthase)",
      "21-hydroxylase (CYP21), 17α-hydroxylase (CYP17) and 3β-hydroxysteroid dehydrogenase",
      "PNMT, 21-hydroxylase and aromatase",
      "17,20-lyase, 5α-reductase and 17β-hydroxysteroid dehydrogenase",
      "3β-HSD, aromatase and 11β-hydroxylase"
    ],
    answer: 0,
    explanation: "The lecture names three mitochondrial enzymes: cholesterol desmolase (CYP11A1), which catalyzes the first, ACTH-stimulated step; 11β-hydroxylase (CYP11B1); and aldosterone synthase (CYP11B2). The other options fail: 21-hydroxylase, 17α-hydroxylase and 3β-HSD act in the endoplasmic reticulum; PNMT is a cytosolic medullary enzyme; 5α-reductase and aromatase work in peripheral tissues and gonads; the last set mixes one mitochondrial enzyme with two that are not.",
    ref: "Endo-3 · LO1/LO2 · Mitochondrial trio: CYP11A1 (desmolase, first and rate-setting step, ↑ by ACTH) · CYP11B1 (11β) · CYP11B2 (aldosterone synthase)."
  },
  {
    id: "N3-23", lec: "N3", lo: "LO1 / LO3", topic: "Aldosterone synthase activator", priority: "must", difficulty: "easy",
    stem: "Aldosterone synthase (CYP11B2), the zona glomerulosa–specific terminal enzyme, is activated mainly by which hormone?",
    options: [
      "Cortisol diffusing from the fasciculata",
      "Angiotensin II",
      "Atrial natriuretic peptide",
      "Dopamine from the hypothalamus",
      "17-Hydroxyprogesterone"
    ],
    answer: 1,
    explanation: "Aldosterone synthase is expressed only in the glomerulosa and catalyzes the terminal steps to aldosterone; it is activated by angiotensin II, while a rise in serum K⁺ depolarizes glomerulosa cells to trigger secretion. The other options fail: cortisol from the cortex induces medullary PNMT, not aldosterone synthase; ANP lowers blood pressure and volume; dopamine inhibits prolactin; 17-OHP is the substrate marker of 21-hydroxylase deficiency.",
    ref: "Endo-3 · LO1/LO3 · CYP11B2 = glomerulosa only, terminal aldosterone step, ↑ by angiotensin II; ↑ K⁺ is the key secretion trigger."
  },
  {
    id: "N3-24", lec: "N3", lo: "LO2", topic: "Pulsatile rhythm of adrenal secretion", priority: "should", difficulty: "easy",
    stem: "Which statement about the rhythm of adrenal steroid secretion is correct?",
    options: [
      "Cortisol pulses about every 10 minutes and continue unchanged when ACTH is absent",
      "ACTH drives about 10 cortisol bursts a day, and adrenal androgens follow a similar diurnal pattern",
      "Adrenal androgens peak at midnight, exactly opposite to the cortisol rhythm",
      "Cortisol pulses are driven by plasma K⁺ rather than by pulsatile ACTH release",
      "Cortisol is secreted steadily like thyroid hormone, varying only with binding-protein levels across the day"
    ],
    answer: 1,
    explanation: "ACTH secretion is pulsatile and diurnal, and it drives the pulsatile pattern of the steroids: cortisol comes in about 10 bursts per 24 h, lowest around midnight and highest before waking, and adrenal androgens show a similar bursting diurnal pattern. The other options fail: there are ~10 bursts per day, not one every 10 minutes, and they depend on ACTH; androgens parallel cortisol rather than oppose it; K⁺ governs aldosterone; steady secretion describes thyroid hormone.",
    ref: "Endo-3 · LO2 · ACTH is pulsatile and diurnal → ~10 cortisol bursts/24 h (nadir ≈ midnight, peak ≈ 8 a.m.); adrenal androgens follow the same rhythm."
  },
  {
    id: "N3-25", lec: "N3", lo: "LO2", topic: "Urinary 17-ketosteroids", priority: "should", difficulty: "easy",
    stem: "In 21-hydroxylase deficiency, urinary 17-ketosteroids are increased. These are breakdown products of which steroids?",
    options: [
      "Adrenal androgens such as DHEA and androstenedione",
      "Cortisol and corticosterone",
      "Aldosterone and 11-deoxycorticosterone",
      "Catecholamines, which are excreted in urine as vanillylmandelic acid",
      "Pregnenolone and progesterone"
    ],
    answer: 0,
    explanation: "With the 21-hydroxylase step blocked, precursors are shunted into the androgen pathway; DHEA and androstenedione are metabolized to 17-ketosteroids, which rise in the urine. The other options fail: cortisol and aldosterone are deficient in this block, not overproduced; DOC rises in 11β and 17α deficiency; VMA is the catecholamine metabolite of pheochromocytoma; pregnenolone and progesterone lie upstream and are not 17-ketosteroids.",
    ref: "Endo-3 · LO2 · ↑ Urinary 17-ketosteroids = ↑ androgen breakdown → classic for 21-OH deficiency alongside ↑ 17-OHP and salt wasting."
  },
  {
    id: "N3-26", lec: "N3", lo: "LO1 / LO6", topic: "Diagnostic metabolite by disorder", priority: "must", difficulty: "easy",
    stem: "Which disorder–diagnostic marker pairing is correct?",
    options: [
      "21-Hydroxylase deficiency — increased DOC causing hypertension",
      "11β-Hydroxylase deficiency — decreased DOC with salt wasting",
      "17α-Hydroxylase deficiency — increased 17-OHP and androgen excess",
      "Pheochromocytoma — increased urinary vanillylmandelic acid (VMA)",
      "Conn syndrome — increased plasma renin with hypokalemia"
    ],
    answer: 3,
    explanation: "Epinephrine and norepinephrine are metabolized to vanillylmandelic acid, measurable in plasma and urine, so increased urinary VMA is the diagnostic marker of a catecholamine-secreting pheochromocytoma. The other options fail: 21-OH deficiency raises 17-OHP with salt wasting and low BP; 11β deficiency raises DOC and causes hypertension; 17α deficiency raises DOC with low androgens and cannot make 17-OHP; Conn syndrome suppresses renin.",
    ref: "Endo-3 · LO1/LO6 · Markers: 21-OH → ↑ 17-OHP · 11β → ↑ DOC (+ ↑ 11-deoxycortisol) · 17α → ↑ DOC, ↓ androgens · pheochromocytoma → ↑ urinary VMA."
  }
);
