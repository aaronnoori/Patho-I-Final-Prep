/* =====================================================================
   TBL8 practice questions — imported verbatim (lec codes N1/N2/N3)
   2026 Fall MBS TBL8 Practice Questions (CANVAS handout)
   Ids T8-01 … T8-20 keep the handout's own question numbers in `ref`.
   Classified to the lecture each item draws on most:
     N1 (Endo 1) → Q1, Q2, Q17, Q18
     N2 (Endo 2) → Q3, Q4, Q5, Q6, Q7, Q8, Q10, Q12
     N3 (Endo 3) → Q9, Q11, Q13, Q14, Q15, Q16, Q19, Q20
   Stems and options are the course's wording; options are reordered so the
   keyed answer is index 0 (the quiz shuffles at render). Explanations are
   written for this app — no answer key was used, so each answer is derived
   from the lecture physiology. Q3 is internally inconsistent as printed and
   says so in its own explanation.
   ===================================================================== */
QUESTIONS.push(
  {
    id: "T8-01", lec: "N1", lo: "LO5", topic: "Posterior pituitary storage", priority: "must", difficulty: "easy",
    stem: "This hormone is produced from neuron in the hypothalamus and stored in the posterior pituitary. What is this hormone?",
    options: [
      "Anti-diuretic hormone",
      "Growth hormone",
      "Melanocortin stimulating hormone",
      "IGF-1",
      "TSH"
    ],
    answer: 0,
    explanation: "The posterior pituitary is not a gland in the usual sense — it stores no hormone it has made. ADH and oxytocin are synthesized in the cell bodies of magnocellular neurons in the supraoptic and paraventricular nuclei of the hypothalamus, travel down their axons through the infundibulum, and are stored in the nerve terminals of the posterior lobe until an action potential releases them directly into the systemic circulation. Growth hormone, MSH and TSH are all made by anterior pituitary cells (somatotrophs, melanotrophs/corticotroph derivatives, and thyrotrophs) and reach the anterior lobe's cells under hypothalamic control through the hypophyseal portal blood, not down an axon. IGF-1 is not a pituitary hormone at all: it is produced mainly by the liver in response to growth hormone and mediates most of GH's growth effects.",
    ref: "TBL8 Q1 · Endo-1 · LO5 · ADH and oxytocin are made in hypothalamic neurons and stored in posterior pituitary nerve terminals"
  },
  {
    id: "T8-02", lec: "N1", lo: "LO2", topic: "What the hypothalamus does and does not make", priority: "must", difficulty: "easy",
    stem: "Which of the following is not produced from hypothalamus?",
    options: [
      "Prolactin",
      "GnRH",
      "Dopamine",
      "Somatostatin",
      "Oxytocin"
    ],
    answer: 0,
    explanation: "Prolactin is the odd one out: it is secreted by lactotrophs in the anterior pituitary, and its distinguishing feature is that hypothalamic control of it is predominantly inhibitory. The hypothalamus makes GnRH, which drives LH and FSH; dopamine, which is itself the prolactin-inhibiting factor travelling down the portal vessels to restrain the lactotrophs; and somatostatin, which inhibits growth hormone release and opposes GHRH. Oxytocin belongs on the hypothalamic list too, even though it is released from the posterior pituitary, because it is synthesized in hypothalamic magnocellular neurons and merely stored downstream. The clinical consequence of dopamine's inhibitory role is worth holding onto: anything that interrupts the portal connection, such as a stalk lesion or stalk compression, removes dopamine and so raises prolactin while every other anterior pituitary hormone falls.",
    ref: "TBL8 Q2 · Endo-1 · LO2 · Hypothalamus makes GnRH, dopamine, somatostatin and oxytocin; prolactin is an anterior pituitary hormone under dopaminergic inhibition"
  },
  {
    id: "T8-03", lec: "N2", lo: "LO3", topic: "Graves disease: which finding fits", priority: "must", difficulty: "medium",
    stem: "A 45-year-old woman reports a 3-month history of increasing nervousness, heat intolerance, and excessive sweating. She has also experienced palpitations, tremors, and a 10-pound weight loss despite an increased appetite. Her husband has noticed that her eyes appear to be bulging. Which of the following findings is inconsistent with the most likely diagnosis?",
    options: [
      "Decreased plasma levels of thyroid-stimulating hormone (TSH)",
      "Autoimmune stimulation of thyroid-stimulating hormone receptors",
      "Increased plasma levels of triiodothyronine (T3)",
      "Increased plasma levels of thyroxine (T4)",
      "Increased plasma levels of thyroid-stimulating IgG (TSI)"
    ],
    answer: 0,
    explanation: "Flagged item — read the physiology, not the key. The vignette is Graves disease: hyperthyroid symptoms plus exophthalmos, which among the thyroid disorders in this lecture is specific to Graves. The problem is that as printed, all five findings are consistent with Graves disease, so the question as written has no correct answer. Thyroid-stimulating immunoglobulin (TSI) is an IgG autoantibody that binds and activates the TSH receptor, so it raises T4 and T3; the high circulating thyroid hormone then feeds back on the hypothalamus and pituitary and suppresses TSH. Low TSH beside high T4 and T3 is the signature of a primary hyperthyroidism. Option (a) is keyed here because it is almost certainly a typo for increased TSH, which is the one finding that would genuinely be inconsistent — a raised TSH with a raised T4 would point to a TSH-secreting pituitary adenoma or thyroid hormone resistance instead, not Graves. Learn the direction, and expect the corrected version on an exam: in Graves disease, TSH is suppressed.",
    ref: "TBL8 Q3 · Endo-2 · LO3 · Graves: TSI stimulates the TSH receptor → ↑T4/T3 → suppressed TSH. Item appears mis-keyed; an increased TSH would be the inconsistent finding"
  },
  {
    id: "T8-04", lec: "N2", lo: "LO1", topic: "Precursor of thyroid hormone", priority: "must", difficulty: "easy",
    stem: "Which of the following is precursor of thyroid hormones?",
    options: [
      "Tyrosine",
      "Thyroalbumin or albumin",
      "Thyroid stimulating hormone (TSH)",
      "Thyroid binding globulin (TBG)",
      "Transthyretin (TTR)"
    ],
    answer: 0,
    explanation: "T4 and T3 are built from the amino acid tyrosine. Tyrosine residues within the thyroglobulin molecule are iodinated to monoiodotyrosine and diiodotyrosine, and two of those iodinated rings are then coupled: two DIT residues give T4, while MIT plus DIT gives T3. Thyroglobulin is the scaffold that supplies and holds those tyrosines, not the chemical precursor itself. TSH is the trophic signal that drives the whole process, not a building block. Albumin, thyroxine-binding globulin and transthyretin are the three plasma carriers that transport the finished hormone — TBG carries the majority, and because over 99% of T4 is protein-bound, a change in binding protein shifts total hormone without changing the free fraction that determines thyroid status.",
    ref: "TBL8 Q4 · Endo-2 · LO1 · Tyrosine is the precursor; TBG, TTR and albumin are carriers, not precursors"
  },
  {
    id: "T8-05", lec: "N2", lo: "LO1", topic: "What thyroid peroxidase does not do", priority: "must", difficulty: "medium",
    stem: "Thyroid peroxidase (TPO) is an enzyme responsible for thyroid hormone synthesis. This enzyme catalyzes the following reaction, except?",
    options: [
      "Cleavage and release of thyroid hormones",
      "Conversion of iodide to iodine-free radical",
      "Incorporation of iodine to a tyrosine residue of thyroglobulin",
      "Condensation of monoiodotyrosine and diiodotyrosine",
      "Coupling of two diiodotyrosine (DIT) residues to form thyroxine (T4)"
    ],
    answer: 0,
    explanation: "Thyroid peroxidase catalyzes three of the steps at the apical membrane: oxidation of iodide to a reactive iodine species, organification of that iodine onto tyrosine residues of thyroglobulin to make MIT and DIT, and the coupling reactions that join those rings — DIT plus DIT to T4, MIT plus DIT to T3. Both the condensation described in option (c) and the specific DIT-DIT coupling in option (e) are therefore TPO reactions. What TPO does not do is release the hormone. Iodinated thyroglobulin is stored in the follicular colloid; when TSH stimulates the cell, colloid is endocytosed and lysosomal proteases hydrolyze the thyroglobulin backbone to liberate free T4 and T3, which then diffuse into the capillary. The MIT and DIT freed at the same time are deiodinated so the iodine can be recycled. This is also why a TPO-blocking drug stops new synthesis but leaves a store of hormone that keeps the patient hyperthyroid for weeks.",
    ref: "TBL8 Q5 · Endo-2 · LO1 · TPO oxidizes iodide, organifies it onto thyroglobulin and couples MIT/DIT; lysosomal proteases, not TPO, release T4/T3 from thyroglobulin"
  },
  {
    id: "T8-06", lec: "N2", lo: "LO3", topic: "Hashimoto thyroiditis and goiter", priority: "must", difficulty: "medium",
    stem: "(First) is an autoimmune disorder in which the immune system attacks the thyroid gland, leading to decreased production of thyroid hormones (T3 and T4). In addition to the typical signs and symptoms of hypothyroidism, which additional clinical finding may be present (second)?",
    options: [
      "Hashimoto's Thyroiditis; goiter",
      "Myxedema coma; joint pain",
      "Thyroid storm; memory loss",
      "Toxic nodular goiter (TNG); goiter",
      "Grave's disease; memory loss"
    ],
    answer: 0,
    explanation: "Hashimoto thyroiditis is the autoimmune destruction of the thyroid and the commonest cause of hypothyroidism where iodine is sufficient. The additional finding is a goiter, and the mechanism is instructive: as the gland is damaged and T4 and T3 fall, negative feedback on the hypothalamus and pituitary is lifted, TRH and TSH rise, and TSH is trophic for thyroid tissue — so the failing gland is simultaneously enlarged by the very signal that is trying to rescue it. Lymphocytic infiltration adds to the enlargement. Myxedema coma is the extreme decompensated end of untreated hypothyroidism, not the name of the autoimmune disease. Thyroid storm and Graves disease are hyperthyroid, which contradicts the stem's decreased T3 and T4. Toxic nodular goiter does produce a goiter but is a cause of hyperthyroidism and is not autoimmune.",
    ref: "TBL8 Q6 · Endo-2 · LO3 · Hashimoto: autoimmune destruction → ↓T4/T3 → ↑TSH, and TSH's trophic effect produces the goiter"
  },
  {
    id: "T8-07", lec: "N2", lo: "LO1", topic: "Pendrin and apical iodide transport", priority: "should", difficulty: "medium",
    stem: "A patient with congenital hypothyroidism has a defect in iodide transport from thyroid follicular cells into the follicular lumen. Which protein is most directly involved in this process?",
    options: [
      "Pendrin",
      "Thyroglobulin",
      "Deiodinase type 1",
      "TSH receptor",
      "Thyroxine-binding globulin"
    ],
    answer: 0,
    explanation: "Iodide crosses the follicular cell in two distinct steps with two distinct transporters, and the question specifies the second. At the basolateral membrane, the sodium-iodide symporter traps iodide from the blood against its gradient, driven by the sodium gradient. At the apical membrane facing the colloid, pendrin moves that iodide out into the follicular lumen, where TPO can oxidize and organify it. A defect in pendrin starves the organification step and causes congenital hypothyroidism with goiter, and because the same transporter is expressed in the inner ear it may accompany sensorineural hearing loss. Thyroglobulin is the protein scaffold secreted into the lumen, not a transporter. Deiodinase type 1 converts T4 to T3 in peripheral tissues. The TSH receptor is the basolateral GPCR that drives the whole follicular cell. Thyroxine-binding globulin acts in plasma, far downstream of this step.",
    ref: "TBL8 Q7 · Endo-2 · LO1 · NIS takes iodide in basolaterally; pendrin moves it apically into the colloid"
  },
  {
    id: "T8-08", lec: "N2", lo: "LO2", topic: "Primary hypothyroidism: axis pattern", priority: "must", difficulty: "easy",
    stem: "A patient presents with primary hypothyroidism due to autoimmune destruction of the thyroid gland. Which hormonal combination is most likely?",
    options: [
      "↑ TRH → ↑ TSH → ↓ T3/T4",
      "↓ TRH → ↓ TSH → ↓ T3/T4",
      "↑ TRH → ↓ TSH → ↓ T3/T4",
      "↓ TRH → ↑ TSH → ↑ T3/T4",
      "↓ TRH → ↓ TSH → ↑ T3/T4"
    ],
    answer: 0,
    explanation: "Primary means the defect is in the end organ, so read the axis from the bottom up. The destroyed thyroid cannot make T4 or T3, so they fall. Thyroid hormone is the negative feedback signal acting on both the hypothalamus and the anterior pituitary, so removing it releases the brake at both levels: TRH rises and TSH rises. A raised TSH with a low free T4 is the diagnostic pattern of primary hypothyroidism, and the sensitivity of TSH to small falls in thyroid hormone is why TSH rises before T4 leaves the reference range. Option (b) — everything low — is the pattern of secondary or tertiary hypothyroidism, where the pituitary or hypothalamus is the lesion and the thyroid is merely unstimulated. Option (c) is internally inconsistent, since nothing suppresses TSH while TRH is high. Options (d) and (e) both have raised T3 and T4, which cannot describe a destroyed gland.",
    ref: "TBL8 Q8 · Endo-2 · LO2 · Primary hypothyroidism: ↓T4/T3 lifts feedback → ↑TRH, ↑TSH. Secondary/tertiary: everything low"
  },
  {
    id: "T8-09", lec: "N3", lo: "LO4", topic: "Secondary adrenal insufficiency: axis pattern", priority: "must", difficulty: "medium",
    stem: "A patient develops secondary adrenal insufficiency due to destruction of pituitary corticotrophs. Which combination is expected?",
    options: [
      "↑ CRH → ↓ ACTH → ↓ Cortisol",
      "↓ CRH → ↓ ACTH → ↓ Cortisol",
      "↑ CRH → ↑ ACTH → ↓ Cortisol",
      "↓ CRH → ↑ ACTH → ↓ Cortisol",
      "↑ CRH → ↓ ACTH → ↑ Cortisol"
    ],
    answer: 0,
    explanation: "Place the lesion, then work outward in both directions. Corticotrophs are the pituitary cells that make ACTH, so ACTH falls; without ACTH the zona fasciculata is unstimulated and cortisol falls. Now look upstream: cortisol is the negative feedback signal on the hypothalamus as well as the pituitary, so the loss of cortisol lifts that feedback and hypothalamic CRH rises — it simply has no target left to act on. That gives high CRH, low ACTH, low cortisol. Option (b), with CRH also low, would describe a hypothalamic (tertiary) lesion. Option (c), high CRH and high ACTH with low cortisol, is primary adrenal insufficiency, where the adrenal is the problem and the high ACTH explains the hyperpigmentation of Addison disease. The clinically important contrast is mineralocorticoid: aldosterone is driven mainly by the renin-angiotensin system and potassium, so it is preserved in secondary insufficiency and lost in primary.",
    ref: "TBL8 Q9 · Endo-3 · LO4 · Secondary adrenal insufficiency: ↓ACTH → ↓cortisol, and the lost cortisol feedback raises CRH; aldosterone preserved"
  },
  {
    id: "T8-10", lec: "N2", lo: "LO1", topic: "Role of thyroglobulin", priority: "must", difficulty: "easy",
    stem: "A patient with an inherited defect in thyroglobulin synthesis develops hypothyroidism. What is the principal role of thyroglobulin in thyroid hormone production?",
    options: [
      "Providing tyrosine residues for hormone synthesis and storage",
      "Transporting thyroid hormones through the bloodstream to target tissues",
      "Stimulating pituitary secretion of TSH to regulate thyroid hormone production",
      "Converting circulating T4 into active T3 within peripheral tissues",
      "Inhibiting thyroid peroxidase activity to prevent excessive hormone synthesis"
    ],
    answer: 0,
    explanation: "Thyroglobulin is a large glycoprotein synthesized by the follicular cell and secreted into the colloid, and it serves two purposes at once. Its tyrosine residues are the substrate that TPO iodinates and couples, so the hormone is actually assembled while still part of the thyroglobulin backbone; and because the iodinated protein stays in the colloid, the follicle holds a reserve of hormone large enough to supply the body for weeks. Lose thyroglobulin and there is nothing to iodinate and nowhere to store, so hypothyroidism follows. Transport through blood is the job of TBG, transthyretin and albumin. Nothing in the thyroid stimulates TSH secretion — TRH does that, and thyroid hormone inhibits it. Conversion of T4 to T3 in peripheral tissues is carried out by the deiodinases. Thyroglobulin is TPO's substrate, not its inhibitor.",
    ref: "TBL8 Q10 · Endo-2 · LO1 · Thyroglobulin supplies the tyrosine residues for iodination and stores the finished hormone in the colloid"
  },
  {
    id: "T8-11", lec: "N3", lo: "LO3 / LO4", topic: "Exogenous glucocorticoid and the HPA axis", priority: "must", difficulty: "easy",
    stem: "A patient has been taking high-dose prednisone for several months. Which combination of endogenous HPA-axis hormones is expected?",
    options: [
      "↓ CRH → ↓ ACTH → ↓ Cortisol",
      "↑ CRH → ↑ ACTH → ↑ Cortisol",
      "↑ CRH → ↓ ACTH → ↓ Cortisol",
      "↓ CRH → ↑ ACTH → ↑ Cortisol",
      "↑ CRH → ↑ ACTH → ↓ Cortisol"
    ],
    answer: 0,
    explanation: "Prednisone is a glucocorticoid, so the body sees it as cortisol and the feedback loop responds accordingly — note that the question asks for the endogenous hormones. The drug suppresses CRH at the hypothalamus and ACTH at the pituitary, and the chronically unstimulated zona fasciculata atrophies, so endogenous cortisol production falls too. Every level of the axis is down even though the patient is clinically cushingoid from the drug. This is the reason exogenous steroid must be tapered rather than stopped: an atrophied cortex and a suppressed pituitary cannot mount a cortisol response for weeks to months, and abrupt withdrawal precipitates an adrenal crisis. It is also how the dexamethasone suppression test is built, and how exogenous steroid use is distinguished from endogenous Cushing syndrome — here a measured ACTH and cortisol are both low. Option (c) describes a pituitary lesion, and the remaining options all raise ACTH or cortisol, which contradicts feedback.",
    ref: "TBL8 Q11 · Endo-3 · LO3/LO4 · Exogenous glucocorticoid suppresses the whole axis: ↓CRH, ↓ACTH, ↓endogenous cortisol, with cortical atrophy — taper, never stop abruptly"
  },
  {
    id: "T8-12", lec: "N2", lo: "LO5", topic: "Thyroid hormone receptor mechanism", priority: "must", difficulty: "easy",
    stem: "A researcher studies the genomic effects of T3 on target cells. Which mechanism best describes the principal action of thyroid hormone?",
    options: [
      "Binding to nuclear thyroid hormone receptors that regulate gene transcription",
      "Binding to cell-surface Gs-coupled receptors that activate cAMP signaling",
      "Activation of membrane sodium channels that alter cellular ion transport",
      "Direct phosphorylation of cytoplasmic proteins that regulate cell signaling",
      "Inhibition of mitochondrial DNA replication that reduces cellular energy production"
    ],
    answer: 0,
    explanation: "Thyroid hormone is lipophilic, so it crosses the plasma membrane and acts inside the cell. T4 entering the target cell is deiodinated to T3, the active ligand, which binds a nuclear thyroid hormone receptor; the receptor partners with the retinoid X receptor on thyroid response elements in DNA and regulates transcription of target genes. Because the response requires new mRNA and protein, it is slow in onset and long in duration — the hallmark of a nuclear receptor and the reason the clinical effects of treating thyroid disease take weeks. The slow genomic route also explains the increases in Na-K-ATPase and in basal metabolic rate and heat production. Gs-coupled receptors acting through cAMP describe peptide hormones such as TSH and ACTH; receptor tyrosine kinases and JAK2/STAT handle insulin and growth hormone respectively. Thyroid hormone does not open sodium channels directly, and far from inhibiting mitochondria it increases oxidative capacity.",
    ref: "TBL8 Q12 · Endo-2 · LO5 · T3 binds a nuclear receptor and alters gene transcription — slow onset, long duration, unlike the GPCR and tyrosine-kinase classes"
  },
  {
    id: "T8-13", lec: "N3", lo: "LO1 / LO2", topic: "Salt-wasting CAH in a newborn", priority: "must", difficulty: "medium",
    stem: "A 3-week-old male infant is brought to the emergency department with recurrent vomiting, poor feeding, and lethargy. Examination reveals dehydration and hypotension. Laboratory studies show sodium 122 mEq/L, potassium 6.8 mEq/L, glucose 48 mg/dL, and markedly elevated 17-hydroxyprogesterone. Which enzyme is most likely deficient?",
    options: [
      "21-hydroxylase",
      "11β-hydroxylase",
      "17α-hydroxylase",
      "3β-hydroxysteroid dehydrogenase",
      "Aldosterone synthase"
    ],
    answer: 0,
    explanation: "The single most useful number here is the markedly raised 17-hydroxyprogesterone, the substrate that accumulates immediately above a 21-hydroxylase block. 21-hydroxylase is needed twice in the pathway — progesterone to deoxycorticosterone on the mineralocorticoid limb, and 17-hydroxyprogesterone to 11-deoxycortisol on the glucocorticoid limb — so its loss removes both aldosterone and cortisol while leaving the androgen limb intact. That produces exactly this presentation: aldosterone deficiency gives salt wasting with hyponatremia, hyperkalemia, volume depletion and hypotension, and cortisol deficiency gives hypoglycemia and poor stress tolerance, with the crisis typically declaring itself in the first weeks of life. 11β-hydroxylase deficiency instead accumulates 11-deoxycorticosterone, which is a mineralocorticoid, so those patients are hypertensive and hypokalemic rather than salt-wasting. 17α-hydroxylase deficiency blocks cortisol and sex steroids but also raises DOC and causes hypertension. 3β-HSD deficiency impairs all three classes, and 17-hydroxyprogesterone would not be high. Aldosterone synthase deficiency wastes salt but does not touch cortisol or raise 17-OHP.",
    ref: "TBL8 Q13 · Endo-3 · LO1/LO2 · ↑17-OHP + salt wasting (↓Na⁺, ↑K⁺) + hypoglycemia = classic 21-hydroxylase deficiency; 11β- and 17α- blocks cause hypertension via DOC"
  },
  {
    id: "T8-14", lec: "N3", lo: "LO3 / LO4", topic: "Aldosterone's renal target in Conn syndrome", priority: "must", difficulty: "medium",
    stem: "A 51-year-old man has resistant hypertension, muscle cramps, and polyuria. Laboratory studies show potassium 2.7 mEq/L, bicarbonate 34 mEq/L, suppressed renin, and elevated aldosterone. Which renal transport mechanism is most directly increased by the excess hormone?",
    options: [
      "Epithelial sodium channel activity in collecting duct principal cells",
      "Na⁺/K⁺/2Cl⁻ cotransporter in the thick ascending limb",
      "Aquaporin-2 insertion in collecting duct principal cells",
      "Na⁺/glucose cotransporter activity in proximal tubules",
      "Na⁺/Cl⁻ cotransporter activity in distal convoluted tubules"
    ],
    answer: 0,
    explanation: "A raised aldosterone with a suppressed renin identifies primary hyperaldosteronism — Conn syndrome — where the adrenal is the autonomous source and the resulting volume expansion shuts renin off. Aldosterone is a steroid acting on a nuclear mineralocorticoid receptor in the principal cells of the late distal tubule and collecting duct, where it increases transcription of the epithelial sodium channel and of the basolateral Na-K-ATPase. Sodium entering through ENaC is reabsorbed with water, which expands volume and raises blood pressure, and the lumen-negative potential this creates drives secretion of potassium and of hydrogen ions through the adjacent cells — hence the hypokalemia causing his cramps and polyuria, and the metabolic alkalosis shown by a bicarbonate of 34. The other options are real transporters but the wrong ones: NKCC2 in the thick ascending limb and NCC in the distal convoluted tubule are the loop and thiazide targets, aquaporin-2 insertion is the ADH mechanism, and proximal SGLT handles glucose.",
    ref: "TBL8 Q14 · Endo-3 · LO3/LO4 · Conn syndrome: ↑aldosterone with suppressed renin; aldosterone upregulates ENaC in collecting duct principal cells → Na⁺ retention, K⁺ and H⁺ loss"
  },
  {
    id: "T8-15", lec: "N3", lo: "LO1 / LO4", topic: "Which adrenal zone makes cortisol", priority: "must", difficulty: "easy",
    stem: "A 39-year-old woman has progressive central obesity, proximal muscle weakness, easy bruising, and purple abdominal striae. Serum cortisol is elevated, and plasma ACTH is suppressed. CT demonstrates a cortisol-secreting adrenal adenoma. Which histologic region is the most likely origin of this tumor?",
    options: [
      "Zona fasciculata",
      "Zona glomerulosa",
      "Zona reticularis",
      "Adrenal medulla",
      "Chromaffin cell layer"
    ],
    answer: 0,
    explanation: "The adrenal cortex has three zones with three products, and the order from outside in is worth memorizing alongside what each makes: zona glomerulosa produces mineralocorticoids (aldosterone), zona fasciculata produces glucocorticoids (cortisol), and zona reticularis produces androgens (DHEA and androstenedione). A cortisol-secreting adenoma therefore arises from the fasciculata. The hormonal pattern in the stem confirms the lesion is adrenal rather than pituitary: the tumor makes cortisol without regard to ACTH, and the high cortisol feeds back normally on a healthy pituitary, so ACTH is suppressed. In Cushing disease from a pituitary adenoma, ACTH would instead be high or inappropriately normal. The clinical picture — central obesity, proximal myopathy, thin easily bruised skin and purple striae — follows from cortisol's catabolic effects on muscle and connective tissue. The medulla and its chromaffin cells are neural crest derivatives that secrete catecholamines, not steroids, and are the source of pheochromocytoma.",
    ref: "TBL8 Q15 · Endo-3 · LO1/LO4 · Glomerulosa → aldosterone, fasciculata → cortisol, reticularis → androgens; adrenal Cushing has ↑cortisol with suppressed ACTH"
  },
  {
    id: "T8-16", lec: "N3", lo: "LO4 / LO5", topic: "High-dose dexamethasone localizes the ACTH source", priority: "must", difficulty: "hard",
    stem: "A 38-year-old woman presents with progressive weight gain, proximal muscle weakness, easy bruising, and purple abdominal striae. Laboratory studies reveal elevated 24-hour urinary free cortisol and elevated plasma ACTH. Following administration of high-dose dexamethasone, serum cortisol decreases by 70%. Which of the following is the most likely underlying cause?",
    options: [
      "ACTH-secreting pituitary adenoma",
      "Cortisol-secreting adrenal adenoma",
      "Ectopic ACTH production by small-cell lung carcinoma",
      "Exogenous glucocorticoid administration",
      "Bilateral adrenal cortical carcinoma"
    ],
    answer: 0,
    explanation: "Two results together localize the lesion. The elevated ACTH makes this ACTH-dependent hypercortisolism, which immediately excludes the adrenal causes: an adrenal adenoma or carcinoma makes cortisol autonomously and the high cortisol suppresses ACTH. The suppression by high-dose dexamethasone then separates the two ACTH-dependent possibilities. A corticotroph adenoma is still pituitary tissue and retains partial sensitivity to glucocorticoid feedback — its set point is raised, so it resists a low dose but suppresses to a high one, which is the 70% fall seen here. That is Cushing disease. An ectopic source such as small-cell lung carcinoma lies entirely outside the feedback loop and does not suppress at any dose. Exogenous glucocorticoid would give a low ACTH and a low urinary cortisol of its own, not elevated levels of both. Holding the triad in mind — ACTH high or low, then suppressible or not — is the whole logic of the test.",
    ref: "TBL8 Q16 · Endo-3 · LO4/LO5 · ↑ACTH + suppression by high-dose dexamethasone = pituitary (Cushing disease); ectopic ACTH does not suppress; adrenal causes suppress ACTH"
  },
  {
    id: "T8-17", lec: "N1", lo: "LO3 / LO4", topic: "Which cell makes growth hormone", priority: "must", difficulty: "easy",
    stem: "A 12-year-old boy is evaluated for delayed growth and short stature. Laboratory testing reveals decreased growth hormone secretion. Which of the following cells is primarily responsible for producing growth hormone?",
    options: [
      "Somatotroph cells located in the anterior pituitary gland",
      "Thyrotrope cells located in the anterior pituitary gland",
      "Lactotroph cells located in the anterior pituitary gland",
      "Chromaffin cells located in the adrenal medulla",
      "Neurosecretory cells located in the posterior pituitary gland"
    ],
    answer: 0,
    explanation: "Growth hormone comes from somatotrophs, the most abundant cell type in the anterior pituitary, under the opposing control of hypothalamic GHRH and somatostatin. It belongs to the GH-prolactin family of anterior pituitary hormones and signals through a receptor that works via JAK2/STAT, with most of its growth effect delivered indirectly through hepatic IGF-1. The distractors name the right building but the wrong tenant: thyrotrophs make TSH, and lactotrophs make prolactin. Chromaffin cells of the adrenal medulla are modified postganglionic sympathetic neurons that secrete catecholamines. The posterior pituitary holds the axon terminals of hypothalamic neurons storing ADH and oxytocin and makes no hormone of its own. In a child, the consequence of low GH is failure of linear growth while the epiphyseal plates are still open — the mirror image of the gigantism produced by GH excess at the same age.",
    ref: "TBL8 Q17 · Endo-1 · LO3/LO4 · GH is made by anterior pituitary somatotrophs (GHRH stimulates, somatostatin inhibits) and acts largely through hepatic IGF-1"
  },
  {
    id: "T8-18", lec: "N1", lo: "LO4", topic: "Gigantism versus acromegaly", priority: "must", difficulty: "easy",
    stem: "A 15-year-old boy presents with unusually rapid linear growth and a height significantly above the 99th percentile. Laboratory testing reveals elevated growth hormone and IGF-1 levels. Which of the following best explains why this patient develops gigantism rather than acromegaly?",
    options: [
      "Excessive growth hormone secretion occurs before epiphyseal plate closure",
      "Excessive growth hormone secretion occurs after epiphyseal plate closure",
      "Excessive thyroid hormone secretion occurs before epiphyseal plate closure",
      "Excessive cortisol secretion occurs during early skeletal development",
      "Excessive parathyroid hormone secretion occurs during skeletal maturation"
    ],
    answer: 0,
    explanation: "Gigantism and acromegaly are the same hormonal lesion at two different skeletal ages, so timing relative to the epiphyseal plates is the whole answer. While the growth plates remain open, GH acting through IGF-1 drives proliferation of chondrocytes in the epiphyseal cartilage and the long bones keep lengthening, so excess GH in a child or adolescent produces extreme linear height — gigantism, as in this 15-year-old. Once the plates have fused after puberty, the bones can no longer lengthen, and the same GH excess instead thickens bone and enlarges soft tissue: acromegaly, with the enlarging hands, feet, jaw and brow. Option (b) states the acromegaly case and so answers the opposite question. Thyroid hormone, cortisol and PTH all influence the growing skeleton, but the stem has already given the diagnosis away by reporting elevated growth hormone and IGF-1, and neither excess thyroid hormone nor excess cortisol causes overgrowth — cortisol excess in a child stunts growth.",
    ref: "TBL8 Q18 · Endo-1 · LO4 · GH excess before epiphyseal closure → gigantism; the same excess after closure → acromegaly"
  },
  {
    id: "T8-19", lec: "N3", lo: "LO1 / LO2", topic: "11β-hydroxylase deficiency profile", priority: "must", difficulty: "hard",
    stem: "Which hormonal profile is most consistent with classic 11β-hydroxylase deficiency?",
    options: [
      "Decreased cortisol, increased DOC, increased ACTH",
      "Increased cortisol, increased aldosterone, decreased ACTH",
      "Decreased cortisol, decreased DOC, decreased ACTH",
      "Increased cortisol, decreased androgens, increased renin",
      "Increased aldosterone, increased renin, decreased androgens"
    ],
    answer: 0,
    explanation: "11β-hydroxylase catalyzes the last step to cortisol, converting 11-deoxycortisol to cortisol, and on the mineralocorticoid limb it converts 11-deoxycorticosterone to corticosterone. Blocking it therefore drops cortisol, and the loss of cortisol feedback raises ACTH, which drives the pathway harder and piles up substrate above the block. The substrate that matters clinically is DOC, because DOC is itself a mineralocorticoid: it activates the mineralocorticoid receptor, so these patients retain sodium and become hypertensive and hypokalemic, with renin and true aldosterone both suppressed by the volume expansion. The high ACTH also pushes precursors into the androgen limb, so virilization accompanies the hypertension. This is the key contrast with 21-hydroxylase deficiency, where no mineralocorticoid accumulates and the child is salt-wasting and hypotensive instead. The remaining options all raise cortisol or lower ACTH, which no enzyme block downstream of ACTH can do, or raise renin, which volume expansion from DOC excludes.",
    ref: "TBL8 Q19 · Endo-3 · LO1/LO2 · 11β-hydroxylase deficiency: ↓cortisol → ↑ACTH, accumulated DOC acts as a mineralocorticoid → hypertension, hypokalemia, suppressed renin, plus virilization"
  },
  {
    id: "T8-20", lec: "N3", lo: "LO6", topic: "Pheochromocytoma", priority: "must", difficulty: "easy",
    stem: "A 38-year-old woman presents to the emergency department with recurrent episodes of severe headache, palpitations, and profuse sweating. During an episode, her blood pressure is 210/120 mmHg and her heart rate is 125 beats/min. Between episodes, her blood pressure is nearly normal. CT imaging reveals a 4-cm right adrenal mass. Which of the following is the most likely mechanism responsible for her symptoms?",
    options: [
      "Excessive secretion of catecholamines from adrenal medulla",
      "Excessive secretion of cortisol from the adrenal cortex",
      "Increased aldosterone production from the zona glomerulosa",
      "Excessive secretion of ACTH from the anterior pituitary",
      "Increased production of thyroid hormones"
    ],
    answer: 0,
    explanation: "The episodic triad of headache, palpitations and sweating with paroxysmal severe hypertension, set beside an adrenal mass, is pheochromocytoma — a tumor of the chromaffin cells of the adrenal medulla. Those cells are modified postganglionic sympathetic neurons innervated by preganglionic fibers, and they secrete epinephrine and norepinephrine; the medulla is distinctive in using cortisol arriving from the surrounding cortex to drive the final methylation step that makes epinephrine. The intermittent nature of the attacks is the clinical signature and reflects episodic release from the tumor, which is why the pressure is near normal in between. Cortisol excess and aldosterone excess both arise in the cortex and both cause sustained rather than paroxysmal hypertension, without this triad. An ACTH-secreting pituitary adenoma would cause Cushing disease, and would not explain an adrenal mass with episodic catecholamine symptoms. Hyperthyroidism can give palpitations, sweating and tremor but not a 4-cm adrenal mass or a pressure of 210/120.",
    ref: "TBL8 Q20 · Endo-3 · LO6 · Pheochromocytoma: chromaffin cells of the medulla release catecholamines episodically → paroxysmal hypertension with headache, palpitations, sweating"
  }
);
