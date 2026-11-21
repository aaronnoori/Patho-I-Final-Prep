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
    id: "N2-12", lec: "N2", lo: "LO2 / LO3", topic: "The receptor that TSI hijacks", priority: "must", difficulty: "medium",
    stem: "An investigator shows that adding either TSH or purified immunoglobulin from a patient with Graves disease to cultured thyroid follicular cells produces an identical rise in intracellular cyclic AMP and an identical increase in hormone output. Which statement best explains this result?",
    options: [
      "The TSH receptor is coupled to adenylyl cyclase through a Gs protein, and thyroid-stimulating IgG binds that same receptor and reproduces its second messenger response",
      "Thyroid-stimulating IgG enters the follicular cell and binds the nuclear thyroid hormone receptor, producing the same transcriptional response that TSH produces indirectly",
      "Thyroid-stimulating IgG inhibits the degradation of cyclic AMP rather than binding any receptor, so the rise reflects accumulation of the second messenger TSH had already generated",
      "The TSH receptor is a tyrosine kinase receptor, and the immunoglobulin cross-links two receptors in the same way that TSH does, generating cyclic AMP as a downstream product",
      "Thyroid-stimulating IgG acts on the pituitary thyrotroph rather than the thyroid, so the rise in cyclic AMP seen in these cells reflects a contaminating population of pituitary cells"
    ],
    answer: 0,
    explanation: "TSH is a water-soluble glycoprotein hormone, so it acts at the cell surface: its receptor on the follicular cell is coupled through a Gs protein to adenylyl cyclase, and the second messenger is cAMP. Acting through that pathway, TSH stimulates iodine uptake, TPO synthesis and T4 and T3 release, and exerts its trophic effect on follicular cell size and number. In Graves disease the autoantibody is a thyroid-stimulating immunoglobulin of the IgG class that binds the TSH receptor and produces the same response as TSH — stimulation of hormone synthesis and release together with hypertrophy and hyperplasia of the gland, hence the diffuse goiter. Because TSI is not subject to negative feedback, thyroid hormone rises and TSH is suppressed, leaving a high T4 and T3 with a low TSH. Option (b) confuses the surface receptor with the nuclear receptor for T3 itself. Option (d) assigns TSH the wrong receptor class — tyrosine kinases belong to insulin and IGF. Options (c) and (e) propose mechanisms that the identical dose-response in isolated follicular cells excludes.",
    ref: "Endo-2 · LO2/LO3 · TSH receptor is a Gs-coupled GPCR → adenylyl cyclase → cAMP; thyroid-stimulating IgG binds the same receptor, giving hormone excess plus goiter with a suppressed TSH"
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
    id: "N2-14", lec: "N2", lo: "LO1", topic: "Binding protein falls in liver disease", priority: "should", difficulty: "hard",
    stem: "A patient with advanced hepatic failure has a low total T4 and a low total T3, but is clinically euthyroid with a normal TSH and a normal free T4. Which mechanism best accounts for this laboratory pattern?",
    options: [
      "Reduced hepatic protein synthesis lowers thyroxine-binding globulin, so the total hormone falls while feedback keeps the free hormone — the active fraction — normal",
      "Reduced hepatic deiodination prevents conversion of T4 to T3, so both hormones fall together and the normal TSH reflects a coexisting pituitary failure",
      "Increased hepatic synthesis of thyroxine-binding globulin sequesters hormone, lowering the free fraction and raising the total, which the assay reports as a low total",
      "Hepatic failure destroys the thyroid gland's capacity to respond to TSH, so the gland produces less hormone while the pituitary fails to register the deficit",
      "Hepatic failure accelerates urinary loss of thyroid hormone, so both the total and the free hormone fall, and the normal TSH indicates the loss is too recent to register"
    ],
    answer: 0,
    explanation: "Reading thyroid tests requires separating total hormone from free hormone, because over 99% of circulating T4 is protein-bound and only the free fraction is biologically active. TBG is made in the liver, so when hepatic protein synthesis fails, TBG falls. Less binding protein means a smaller reservoir and a lower total T4 and T3 — but the free hormone initially rises slightly, which inhibits further thyroid hormone synthesis by negative feedback until the free level is restored to normal. The patient therefore ends up euthyroid with a normal free T4 and TSH but a low total. Pregnancy is the mirror image and is worth holding alongside it: the high estrogen inhibits hepatic breakdown of TBG, so TBG rises, the free hormone transiently falls, feedback increases synthesis and release, and the patient ends up with a raised total T4 and T3, a raised TBG and a normal free hormone, clinically euthyroid throughout. Options (c) and (e) move the variables in impossible directions, and options (b) and (d) invent additional organ failures the stem does not support.",
    ref: "Endo-2 · LO1 · Hepatic failure: ↓TBG → ↓total T4/T3 with normal free hormone and TSH. Pregnancy is the mirror: estrogen ↓TBG breakdown → ↑TBG, ↑total T4/T3, normal free hormone"
  },
  {
    id: "N2-15", lec: "N2", lo: "LO3", topic: "The severe end of hypothyroidism", priority: "must", difficulty: "medium",
    stem: "A 63-year-old woman has gained weight over two years and is intolerant of cold. On examination her face is expressionless and puffy, her skin is thickened and firm and does not pit when pressed, and she has lost hair from the scalp and outer eyebrows. Her TSH is markedly elevated. Which statement best describes this presentation?",
    options: [
      "This is myxedema, the severe form of hypothyroidism, in which the non-pitting thickening of the skin is characteristic alongside the metabolic features of a low thyroid state",
      "This is myxedema, which in the severe form of hypothyroidism produces a pitting oedema identical to that of heart failure and is explained by the same rise in systemic venous pressure",
      "The thickened skin indicates hyperthyroidism rather than hypothyroidism, since skin changes accompany the raised metabolic rate of thyrotoxicosis and not a reduced one",
      "The findings indicate adrenal rather than thyroid failure, since the thickened skin and hair loss are features of cortisol deficiency and the raised TSH is incidental",
      "The findings represent cretinism presenting late, since the skin and facial changes described occur only when thyroid deficiency has been present from birth"
    ],
    answer: 0,
    explanation: "Myxedema is the term for severe hypothyroidism, and the skin change is its signature: a thickened, non-pitting oedema, with an expressionless puffy face, generalised swelling, alopecia and hardening of the skin. It sits at the end of a spectrum whose milder features are all present here — a decreased basal metabolic rate with weight gain, decreased heat production with cold sensitivity, decreased cardiac output and hypoventilation. The markedly raised TSH places the lesion in the thyroid gland itself, so this is primary hypothyroidism, most often from autoimmune Hashimoto thyroiditis in a woman of this age. The non-pitting quality is what distinguishes it from the pitting oedema of heart failure, so option (b) fails on the one feature that defines it. Option (c) reverses the thyroid state, which the raised TSH excludes. Cortisol deficiency does not thicken skin — it is associated with hyperpigmentation. And cretinism is by definition the congenital form, with retardation of mental and physical growth, not a late presentation in an adult.",
    ref: "Endo-2 · LO3 · Myxedema = severe hypothyroidism: non-pitting thickened skin, expressionless puffy face, swelling, alopecia, with ↓BMR, cold intolerance, ↓cardiac output and hypoventilation"
  },
  {
    id: "N2-16", lec: "N2", lo: "LO2", topic: "Feedback at two levels, and on the receptor", priority: "should", difficulty: "hard",
    stem: "A patient is given a supraphysiological dose of thyroid hormone. Her TSH becomes undetectable, and her thyrotrophs are subsequently found to respond poorly even when exogenous TRH is administered. Which account of thyroid hormone's negative feedback best explains both observations?",
    options: [
      "Thyroid hormone inhibits TRH release at the hypothalamus and TSH release at the pituitary, and additionally down-regulates the TRH receptor on the thyrotroph",
      "Thyroid hormone acts only at the hypothalamus, so the poor response to exogenous TRH must indicate a structural lesion of the pituitary unrelated to the hormone given",
      "Thyroid hormone acts only at the pituitary, and the preserved hypothalamic TRH output is what eventually restores the thyrotroph's responsiveness within a few hours",
      "Thyroid hormone up-regulates the TRH receptor as part of a positive feedback loop, so the thyrotroph should have responded briskly and the finding must be an artefact",
      "Thyroid hormone inhibits the thyroid gland directly rather than the hypothalamus or pituitary, so the undetectable TSH reflects assay interference by the administered hormone"
    ],
    answer: 0,
    explanation: "Feedback in the HPT axis operates at more than one point, and this question asks you to use all of them. Excess T3 and T4 inhibit release of TRH at the hypothalamus and of TSH at the pituitary, which is why TSH becomes undetectable — the same mechanism that suppresses TSH in Graves disease and in any primary hyperthyroidism. The lecture adds a further layer: thyroid hormone also down-regulates the TRH receptor on the thyrotroph. That explains the second observation, because a thyrotroph with fewer TRH receptors responds poorly even when TRH is supplied from outside, so the blunted response is a consequence of the hormone rather than evidence of a separate pituitary lesion. The principle generalises — sustained exposure to a high hormone concentration causes loss of receptors, the down-regulation described in the first lecture. Option (d) inverts the direction into a positive feedback loop, which would make the axis unstable, and option (e) misplaces the site of feedback entirely.",
    ref: "Endo-2 · LO2 · T3/T4 inhibit TRH at the hypothalamus and TSH at the pituitary, and down-regulate the TRH receptor on the thyrotroph — feedback at two levels plus receptor loss"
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
    id: "N2-18", lec: "N2", lo: "LO1", topic: "Hyperthyroidism wastes muscle", priority: "should", difficulty: "medium",
    stem: "A 39-year-old woman with untreated Graves disease has lost 10 kg despite eating more than usual, and has noticeable wasting of the thigh and shoulder muscles with difficulty climbing stairs. She also reports feeling hot and has a resting heart rate of 112. Which combination of thyroid hormone actions best explains the weight loss with muscle wasting?",
    options: [
      "Thyroid hormone increases Na⁺-K⁺ ATPase and so the basal metabolic rate, and has a catabolic effect that increases metabolic enzymes and decreases muscle mass",
      "Thyroid hormone decreases Na⁺-K⁺ ATPase activity, lowering energy expenditure, so the weight loss must reflect reduced intake despite her reported increase in appetite",
      "Thyroid hormone is purely anabolic, so the muscle wasting indicates a separate myopathy and is unrelated to the thyroid state described in the stem",
      "Thyroid hormone increases the basal metabolic rate solely by activating β1-adrenergic receptors in the heart, and the muscle loss results from the increased cardiac workload",
      "Thyroid hormone causes muscle loss by inhibiting intestinal absorption of amino acids, so the wasting reflects a nutritional deficiency rather than an effect on muscle itself"
    ],
    answer: 0,
    explanation: "Thyroid hormone binds its nuclear receptor, the complex binds the thyroid response element on DNA, and transcription of new proteins follows. Two of those effects answer this question. The first is an increase in Na⁺-K⁺ ATPase production in tissue, which raises the basal metabolic rate with increased oxygen consumption, heat production and body temperature — hence her heat intolerance and the calorie deficit that drives weight loss despite an increased appetite. The second is a catabolic effect: increased metabolic enzymes with a decrease in muscle mass, which is what produces the proximal weakness she describes. The cardiovascular findings run in parallel, through activation of Ca²⁺ ATPase and β1-adrenergic receptors increasing heart rate, contractility and cardiac output, which explains her tachycardia. Option (b) reverses the ATPase effect. Option (c) denies the catabolic action the lecture lists. Option (d) confines the metabolic effect to the heart, when the ATPase effect is general. Option (e) invents a malabsorptive mechanism.",
    ref: "Endo-2 · LO1 · T3 genomic actions: ↑Na⁺-K⁺ ATPase → ↑BMR, O₂ use, heat; catabolic effect → ↓muscle mass; Ca²⁺ ATPase and β1 receptors → ↑HR, contractility, cardiac output"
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
    id: "N2-20", lec: "N2", lo: "LO3", topic: "An antibody that predicts what comes next", priority: "should", difficulty: "medium",
    stem: "A 31-year-old woman is screened in the first trimester of pregnancy. She is clinically euthyroid with a normal free T4, but anti-thyroid peroxidase antibody is strongly positive. Which statement best describes the significance of this result?",
    options: [
      "A positive anti-TPO antibody in pregnancy is a strong indicator that postpartum thyroiditis will develop, so she warrants thyroid function monitoring after delivery",
      "A positive anti-TPO antibody with a normal free T4 is a false positive by definition, since the antibody is only produced once the gland has already been destroyed",
      "A positive anti-TPO antibody indicates Graves disease, since antibodies directed against the thyroid in pregnancy are thyroid-stimulating immunoglobulins",
      "A positive anti-TPO antibody reflects the physiological rise in thyroxine-binding globulin during pregnancy and carries no implication for her thyroid function",
      "A positive anti-TPO antibody means thyroid hormone replacement must be started immediately, since the presence of the antibody is itself diagnostic of hypothyroidism"
    ],
    answer: 0,
    explanation: "Anti-TPO antibody is the diagnostic tool for autoimmune Hashimoto disease and, more generally, a marker of an underlying autoimmune process in the thyroid gland; anti-TBG antibody may also be positive. Its value here is predictive rather than diagnostic: she is euthyroid now, but the lecture singles out the presence of TPO antibody during pregnancy as a strong indicator that postpartum thyroiditis will develop, which makes monitoring after delivery the appropriate response. Option (b) misunderstands the natural history, since the antibody marks an autoimmune process that typically precedes measurable gland failure, which is exactly why it has predictive value. Option (c) confuses the two autoantibodies: the stimulating immunoglobulin of Graves disease binds the TSH receptor, while anti-TPO is directed at the enzyme. Option (d) confuses an antibody with a binding protein. And option (e) overreaches, because an antibody in a euthyroid woman identifies risk rather than established disease, and treatment follows the thyroid function tests.",
    ref: "Endo-2 · LO3 · Anti-TPO antibody marks autoimmune thyroid disease (Hashimoto) and, when positive in pregnancy, strongly predicts postpartum thyroiditis; anti-TBG antibody may also be present"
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
