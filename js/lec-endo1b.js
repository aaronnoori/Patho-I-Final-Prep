/* =====================================================================
   Endo 1 — BATCH 2 (lec "N1")  ids N1-11 … N1-20
   Dr. Maiyon Park · Pathophysiology 5160 · Chapter 9 pp 402–427
   Batch 1 took: structure vs solubility, positive vs negative feedback,
   portal system vs axons, locating the GH-axis lesion, POMC/Addison,
   glycoprotein α and β subunits, pulsatile GH and IGF-1 as the marker,
   direct GH vs IGF-1 on glucose, neurophysin II and central DI, V1 vs V2.
   TBL8 Q1, 2, 17, 18 took ADH storage, what the hypothalamus makes,
   somatotrophs, and gigantism vs acromegaly.
   Left open, and used here:
   LO1 three release mechanisms; autocrine/paracrine; receptor
       up- and down-regulation; non-classical endocrine tissues  → 11, 13, 14, 15
   LO2 trophic vs tropic; dopamine and the lactotroph            → 12, 16
   LO4 GH across the lifespan; GH deficiency by age; acromegaly
       as a soft-tissue and periosteal disease                   → 17, 18, 19
   LO5 prolactin makes milk, oxytocin ejects it                  → 20
   Figures: 11 release-mechanism table · 13 messenger table ·
            14 dose-response curves · 17 GH lifespan curve
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N1-11", lec: "N1", lo: "LO1 / LO2", topic: "Three ways a gland is told to secrete", figure: "n1Release", priority: "must", difficulty: "medium",
    caption: "Three endocrine responses, each triggered by a different kind of signal.",
    stem: "Three secretory events are compared: TSH release after TRH arrives through the portal vessels; ADH release when hypothalamic neurons fire; and PTH release when ionized calcium falls. Which classification of the triggering mechanisms is correct?",
    options: [
      "TSH is hormonal, ADH is neural and PTH is humoral — the stimulus is another hormone, an action potential, and a blood-borne ion respectively",
      "All three are hormonal, since in each case a hormone released by one cell ultimately causes a second cell to secrete its own hormone into the blood",
      "TSH is humoral, ADH is hormonal and PTH is neural, because calcium reaches the parathyroid gland along sympathetic fibres rather than in the plasma",
      "TSH is neural and ADH is hormonal, since the anterior pituitary is innervated directly by the hypothalamus while the posterior lobe receives a portal supply",
      "All three are humoral, because every endocrine signal must travel in the blood to reach its target and so is by definition a blood-borne stimulus"
    ],
    answer: 0,
    explanation: "The lecture groups hormone release into three mechanisms, and each of these events is the standard example of one of them. The hormonal mechanism is a hormone stimulating the release of another hormone, as in the hypothalamic–pituitary–thyroid and hypothalamic–pituitary–adrenal axes: TRH travels down the portal vessels and makes the thyrotroph secrete TSH. The neural mechanism is a nerve impulse directly causing release, which is how ADH and oxytocin leave the posterior pituitary — hypothalamic neurons fire, and the hormone stored in their axon terminals is discharged into the circulation. The humoral mechanism is a change in the level of an ion or nutrient in the blood acting directly on the gland, and the classic example is ionized calcium acting on the parathyroid. Option (d) reverses the anatomy that batch 1 established: the anterior lobe receives the portal supply and the posterior lobe the axons. Options (b) and (e) collapse three distinct mechanisms into one and lose the distinction the lecture is drawing.",
    ref: "Endo-1 · LO1/LO2 · Release mechanisms: hormonal (HPT, HPA axes), neural (ADH and oxytocin from the posterior pituitary), humoral (Ca²⁺ acting on the parathyroid)"
  },
  {
    id: "N1-12", lec: "N1", lo: "LO2", topic: "HPT axis arrow chain + trophic vs tropic", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the hypothalamic–pituitary–thyroid axis as an arrow chain from hypothalamus to target hormone, naming the route each signal travels and where feedback acts. Then name the TSH effect that produces a goiter.",
    recall: "TRH (hypothalamus) → hypophyseal portal veins → thyrotroph → TSH → thyroid follicular cell → T₄ ≫ T₃\nT₃/T₄ feed back negatively on TRH and TSH\nGoiter = TSH's trophic effect (↑follicular cell size and number); directing hormone output is its tropic effect",
    answer: 0,
    explanation: "The anterior pituitary is controlled hormonally: hypothalamic releasing hormones enter a primary capillary plexus and reach the trophs through the portal veins. TSH is both tropic (it controls another endocrine gland's output) and trophic (it makes that gland grow), which is why chronically raised TSH in primary hypothyroidism or iodine deficiency enlarges the thyroid. The same dual role explains bilateral adrenal hyperplasia when ACTH is high. Common slip: treating 'trophic' and 'tropic' as spellings of one word.",
    ref: "Endo-1 · LO2 · TRH → TSH → T₄/T₃ with negative feedback at both levels. Tropic = controls the gland's output; trophic = makes it grow, hence goiter and adrenal hyperplasia"
  },
  {
    id: "N1-13", lec: "N1", lo: "LO1", topic: "Endocrine, paracrine or autocrine", figure: "n1Messenger", priority: "should", difficulty: "medium",
    caption: "Three chemical signals and where each one acts.",
    stem: "Three signalling events are described: somatostatin released by a hypothalamic neuron travelling in portal blood to inhibit the somatotroph; a growth factor released by a cell acting on receptors on that same cell; and a mediator released by one islet cell acting on an adjacent islet cell of a different type. Which classification is correct, and which of the three counts as endocrine signalling?",
    options: [
      "Hormonal, autocrine and paracrine respectively; only the first is endocrine, because autocrine and paracrine messengers act locally and are excluded from the endocrine system",
      "Paracrine, autocrine and hormonal respectively; all three are endocrine, since any chemical messenger that binds a receptor on a target cell meets the definition",
      "Autocrine, paracrine and hormonal respectively; only the third is endocrine, because endocrine signalling is defined by the distance travelled rather than by the route the messenger takes to its target",
      "Hormonal, paracrine and autocrine respectively; the first two are endocrine because both reach their target through the extracellular fluid rather than through a duct",
      "All three are endocrine, because the hypothalamus, the growth factor and the islet are all part of endocrine organs and their products therefore qualify as hormones"
    ],
    answer: 0,
    explanation: "The lecture defines hormones as long-distance chemical signals that travel in blood or lymph after being produced in a gland or tissue, and it then explicitly sets two local messengers outside the endocrine system. Autocrines are chemicals that act on the same cell that secreted them, which matches the second event. Paracrines are locally acting chemicals that affect neighbouring cells other than the one that secreted them, which matches the third — somatostatin from the islet δ cell acting on the adjacent β and α cells is the standard example. The first event is the genuine endocrine case: the messenger is secreted into a vascular compartment and carried to a distant target. Note that the same molecule can act in more than one mode depending on where it is released, which is why the classification follows the route rather than the molecule. Options (b), (d) and (e) all expand the definition of endocrine to cover local messengers, which is exactly the distinction the lecture draws; option (c) also assigns the first two events the wrong labels.",
    ref: "Endo-1 · LO1 · Hormones travel in blood or lymph to distant targets; autocrines act on the secreting cell and paracrines on neighbours, and neither counts as part of the endocrine system"
  },
  {
    id: "N1-14", lec: "N1", lo: "LO1", topic: "Why the same hormone level gives different responses", figure: "n1Receptors", priority: "must", difficulty: "hard",
    caption: "Target-tissue response plotted against plasma hormone concentration in three states.",
    stem: "An investigator measures the response of a target tissue across a range of plasma hormone concentrations in three conditions. Curve 1 is the control. Curve 2 reaches the same maximum but requires a higher hormone concentration to do so. Curve 3 has a markedly reduced maximum at every concentration. Which interpretation best fits the determinants of target cell activation described in the lecture?",
    options: [
      "Curve 2 reflects reduced receptor affinity and curve 3 reflects a reduced number of receptors, since affinity shifts the concentration needed while receptor number limits the attainable response",
      "Curve 2 reflects a reduced number of receptors and curve 3 reflects increased hormone clearance, since degradation by enzymes in the liver and kidney lowers the maximum response a tissue is able to achieve",
      "Both curves reflect changes in plasma hormone concentration alone, since target cell activation depends only on how much hormone reaches the tissue and not on the receptor",
      "Curve 2 reflects up-regulation of receptors and curve 3 reflects down-regulation, so both curves describe the same process observed at two different hormone concentrations",
      "Curve 3 reflects increased receptor affinity, because a receptor that binds hormone more tightly releases it more slowly and therefore cannot be reused for a further response"
    ],
    answer: 0,
    explanation: "Target cell activation depends on three things: the blood level of the hormone, the number of receptors on the target cell, and the affinity between receptor and hormone. Separating the last two is what this question asks. Lowering affinity means more hormone is needed to occupy the same proportion of receptors, so the curve shifts to the right while the maximum achievable response is unchanged, because the receptors are all still there — that is curve 2. Reducing receptor number lowers the ceiling, because even saturating hormone can only engage as many receptors as exist, so the maximum falls — that is curve 3. Receptor number is itself regulated: up-regulation produces more receptors, while down-regulation causes loss of receptors when hormone binding is sustained, which is how chronic exposure to a high hormone concentration blunts the response. Option (b) misassigns curve 2 and then invokes clearance, which lowers the hormone concentration reaching the tissue rather than the tissue's maximum response. Option (c) ignores receptors altogether, and options (d) and (e) misstate the directions.",
    ref: "Endo-1 · LO1 · Target cell activation depends on hormone level, receptor number and receptor affinity; up-regulation adds receptors, down-regulation removes them after sustained binding"
  },
  {
    id: "N1-15", lec: "N1", lo: "LO2 / LO3", topic: "Hypothalamic control of each anterior pituitary hormone", type: "recall", priority: "must", difficulty: "medium",
    stem: "For each anterior pituitary hormone, name its controlling hypothalamic hormone and whether that control is stimulatory or inhibitory: TSH, ACTH, GH, LH/FSH, prolactin.",
    recall: "TSH ← TRH (+)\nACTH ← CRH (+)\nGH ← GHRH (+) and somatostatin (−)\nLH/FSH ← GnRH (+, must be pulsatile)\nProlactin ← dopamine (−) — the only dominantly inhibitory control",
    answer: 0,
    explanation: "Every anterior pituitary troph is driven by a hypothalamic releasing hormone delivered by the portal system, except the lactotroph, whose dominant control is the inhibitory dopamine brake. GH is the one hormone with a strong dual control: GHRH stimulates and somatostatin inhibits. GnRH works only when pulsatile; continuous GnRH down-regulates the gonadotroph. Common slip: listing a prolactin-releasing hormone as the main control, which hides why prolactin rises when the stalk is cut.",
    ref: "Endo-1 · LO2/LO3 · TRH→TSH, CRH→ACTH, GHRH(+)/somatostatin(−)→GH, pulsatile GnRH→LH/FSH; dopamine inhibits prolactin, the only dominantly inhibitory control"
  },
  {
    id: "N1-16", lec: "N1", lo: "LO2 / LO5", topic: "Stalk section: predict every arrow", type: "recall", priority: "must", difficulty: "medium",
    stem: "The pituitary stalk is completely severed. Give the direction of change for TSH, ACTH, GH, LH, FSH, prolactin and ADH, with the one-line reason for each group.",
    recall: "TSH ↓, ACTH ↓, GH ↓, LH ↓, FSH ↓ — portal delivery of releasing hormones lost\nProlactin ↑ — dopamine brake lost\nADH ↓ → central diabetes insipidus — axons from the supraoptic/paraventricular nuclei to the posterior lobe are cut",
    answer: 0,
    explanation: "The stalk carries both lines of hypothalamic control: the portal veins (hormonal control of the anterior lobe) and the axons of the neurosecretory cells (neural control of the posterior lobe). Cutting it removes the releasing hormones, so five anterior hormones fall, but prolactin rises because its dominant control is inhibitory. ADH is made in the hypothalamus and stored in the posterior lobe, so severed axons cause polyuria with dilute urine. Common slip: predicting prolactin falls with the others.",
    ref: "Endo-1 · LO2/LO5 · Stalk cut: every anterior hormone ↓ except prolactin ↑ (dopamine lost); ADH ↓ → central DI because the axons are cut"
  },
  {
    id: "N1-17", lec: "N1", lo: "LO4", topic: "Growth hormone across a lifetime", figure: "n1Lifespan", priority: "must", difficulty: "medium",
    caption: "Mean daily growth hormone secretion from birth to old age.",
    stem: "A 13-year-old boy is growing rapidly and his growth hormone secretion is far above what it was at age eight, although his pituitary is structurally normal. Which explanation best accounts for the surge in GH secretion at this stage of life?",
    options: [
      "Rising sex steroids at puberty — estrogen in girls and testosterone in boys — drive a large increase in GH secretion, producing the pubertal growth spurt",
      "Growth hormone secretion rises steadily from birth to old age, so the increase at thirteen simply reflects the normal cumulative trajectory of pituitary maturation",
      "The epiphyseal plates close at the start of puberty, and their closure removes the inhibitory signal that had restrained somatotroph secretion throughout childhood",
      "Somatostatin secretion ceases entirely at puberty, and the resulting unopposed GHRH stimulation is what accounts for the surge in growth hormone output",
      "IGF-1 produced by the liver rises first at puberty and stimulates the somatotroph directly, so the GH rise is a consequence of the IGF-1 increase rather than its cause"
    ],
    answer: 0,
    explanation: "The lifespan pattern of GH secretion has a particular shape worth knowing. Secretion increases steadily from birth into early childhood, is stable through childhood, then surges hugely at puberty under the influence of estrogen in girls and testosterone in boys, which is what produces the growth spurt. After puberty secretion declines, reaching its lowest level in senescence. Superimposed on that trajectory is the pulsatile pattern — bursts roughly every two hours, the largest in the first two hours of deep sleep. Option (b) describes a steady rise that would leave the elderly with the highest GH levels, which is the reverse of the truth. Option (c) misplaces epiphyseal closure, which occurs at the end of puberty rather than the start and is what terminates linear growth. Somatostatin continues to oppose GHRH throughout life rather than disappearing. And option (e) inverts the axis: GH drives hepatic IGF-1 production, and IGF-1 feeds back to inhibit GH rather than to stimulate it.",
    ref: "Endo-1 · LO4 · GH rises from birth into early childhood, is stable through childhood, surges at puberty under estrogen/testosterone, then declines, lowest in senescence; pulses every ~2 h, largest in deep sleep"
  },
  {
    id: "N1-18", lec: "N1", lo: "LO4", topic: "GH axis arrow chain to IGF-1", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the growth hormone axis as an arrow chain from the hypothalamus to the growth effect, including its two hypothalamic controls, the hepatic receptor's signalling pathway and the product that mediates growth. Why is that product, not GH, measured?",
    recall: "GHRH (+) / somatostatin (−) → somatotroph → GH (pulsatile) → liver GH receptor → JAK2 → STAT → IGF-1 → bone, cartilage and soft-tissue growth\nIGF-1 is measured because GH is pulsatile; IGF-1 is steady and integrates GH secretion",
    answer: 0,
    explanation: "GH binds a receptor with no intrinsic kinase activity; the receptor recruits JAK2, which phosphorylates STAT proteins that move to the nucleus and switch on IGF-1 transcription in the liver. IGF-1 mediates the growth-promoting effects, while GH's direct metabolic effects (lipolysis, insulin antagonism) do not need IGF-1. Because GH is released in pulses, a single GH level can be normal in acromegaly; IGF-1 is the screening test. Common slip: placing the tyrosine kinase inside the GH receptor itself (that is the insulin receptor).",
    ref: "Endo-1 · LO4 · GHRH/somatostatin → GH → liver JAK2/STAT → IGF-1 → growth. Pulsatile GH makes IGF-1 the marker"
  },
  {
    id: "N1-19", lec: "N1", lo: "LO4", topic: "GH excess and deficiency 2×2", type: "recall", priority: "must", difficulty: "medium",
    stem: "Name the result of GH excess and of GH deficiency, each before and after epiphyseal closure (four answers), and say what kind of bone growth occurs in adult excess.",
    recall: "Excess before closure → gigantism (linear growth, very tall)\nExcess after closure → acromegaly (periosteal growth: wide, not long bones; coarse features, large hands/feet, tooth spacing, macroglossia)\nDeficiency in childhood → dwarfism (short stature)\nDeficiency in adulthood → ↓muscle and bone strength ± cognitive change, no change in height",
    answer: 0,
    explanation: "Whether GH can lengthen bone depends entirely on the open growth plate. Once epiphyses fuse, excess GH thickens bone through periosteal growth and enlarges soft tissue and organs, which gives acromegaly's coarse features. More than 95% of acromegaly comes from a pituitary adenoma. Deficiency mirrors this: dwarfism in children, but loss of strength rather than height in adults. Common slip: saying an adult with a GH-secreting adenoma gets taller.",
    ref: "Endo-1 · LO4 · GH excess: gigantism (open plates) vs acromegaly (closed, periosteal). GH deficiency: dwarfism (child) vs ↓muscle/bone strength (adult)"
  },
  {
    id: "N1-20", lec: "N1", lo: "LO3 / LO5", topic: "Posterior pituitary: ADH and oxytocin", type: "recall", priority: "must", difficulty: "medium",
    stem: "ADH and oxytocin: where are they synthesized, how do they reach the posterior pituitary, and what is each one's action? Include ADH's two receptors and where each sits.",
    recall: "Made in the supraoptic and paraventricular nuclei → carried down axons with neurophysin → stored in the posterior lobe → released by action potentials (neural release)\nADH: V2 (collecting-duct principal cells) → aquaporin-2 insertion → water reabsorption; V1 (arteriolar smooth muscle) → vasoconstriction, ↑TPR\nOxytocin: milk let-down (myoepithelial cells) and uterine contraction (prolactin makes the milk)",
    answer: 0,
    explanation: "The posterior pituitary makes nothing: it stores hormones synthesized by magnocellular hypothalamic neurons, which is why neurophysin mutations or cut axons cause central DI. ADH conserves water through V2 receptors and raises pressure through V1 receptors (hence 'vasopressin'). Oxytocin ejects milk that prolactin, an anterior pituitary hormone under dopamine inhibition, has synthesized. Common slip: swapping V1 and V2, or crediting prolactin with let-down.",
    ref: "Endo-1 · LO3/LO5 · ADH and oxytocin are made in the SON/PVN and released neurally. ADH: V2 → aquaporin-2; V1 → vasoconstriction. Oxytocin ejects milk; prolactin makes it"
  }
);

(() => {
  const resp = (kd, max) => { const p=[]; for (let c=0; c<=100; c+=2) p.push([c, max*c/(c+kd)]); return p; };
  Object.assign(FIGS, {
    n1Release: FTABLE(["Event", "What reaches the gland", "Route"], [
      ["Thyrotroph secretes TSH", "TRH, a hypothalamic hormone", "Hypophyseal portal blood"],
      ["Posterior pituitary secretes ADH", "An action potential in a hypothalamic neuron", "Axon to the nerve terminal"],
      ["Parathyroid chief cell secretes PTH", "A fall in ionized calcium", "Plasma, acting directly on the gland"]
    ]),
    n1Messenger: FTABLE(["Signal", "Where it is released", "Where it acts"], [
      ["Somatostatin from a hypothalamic neuron", "Into the portal capillaries", "On the somatotroph in the anterior pituitary"],
      ["A growth factor released by a cell", "Into the surrounding fluid", "On receptors of the very cell that released it"],
      ["A mediator from one islet cell", "Into the surrounding fluid", "On an adjacent islet cell of a different type"]
    ]),
    n1Receptors: LINECHART({
      xMin: 0, xMax: 100, yMin: 0, yMax: 105, xLabel: "Plasma hormone concentration (% of maximal)", yLabel: "Target tissue response (%)",
      xTicks: [[0, "0"], [25, "25"], [50, "50"], [75, "75"], [100, "100"]],
      yTicks: [[0, "0"], [25, "25"], [50, "50"], [75, "75"], [100, "100"]],
      series: [
        { pts: resp(12, 100), color: "var(--n1)", label: "Curve 1 (control)", width: 2.6 },
        { pts: resp(45, 100), color: "var(--n2)", label: "Curve 2", dash: "7 5", width: 2.4 },
        { pts: resp(12, 42), color: "var(--n3)", label: "Curve 3", width: 2.4 }
      ]
    }),
    n1Lifespan: LINECHART({
      xMin: 0, xMax: 80, yMin: 0, yMax: 100, xLabel: "Age (years)", yLabel: "Mean daily GH secretion (% of peak)",
      xTicks: [[0, "birth"], [10, "10"], [20, "20"], [40, "40"], [60, "60"], [80, "80"]],
      yTicks: [[0, "0"], [25, "25"], [50, "50"], [75, "75"], [100, "100"]],
      bands: [{ x1: 11, x2: 17, color: "var(--accent2)", label: "puberty" }],
      series: [{ pts: [[0,22],[2,34],[5,38],[8,38],[10,45],[12,72],[14,97],[16,88],[18,66],[20,52],[25,44],[30,38],[40,30],[50,24],[60,18],[70,13],[80,9]], color: "var(--n1)", label: "Growth hormone", width: 2.8 }]
    })
  });
})();


/* =====================================================================
   Endo 1 — BATCH 3 (lec "N1")  ids N1-21 … N1-26
   Memory-recall MCQs (short stems, 5 options), added on request.
   Explanation = core reason, then "The other options fail:" rule-outs; ref ends with
   the High-Yield Takeaway. Correct option sits at a balanced index (answer
   is not always 0 in this block); the quiz still shuffles display order.
   N1-21  LO2                Anterior pituitary cell types by abundance
   N1-22  LO2 / LO3          What corticotrophs secrete
   N1-23  LO5                Neurophysin I cargo
   N1-24  LO3                Structural family of prolactin
   N1-25  LO1                Steroid vs amino-acid-derived hormones
   N1-26  LO4                GH actions that need IGF-1
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N1-21", lec: "N1", lo: "LO2", topic: "Anterior pituitary cell types by abundance", priority: "should", difficulty: "easy",
    stem: "Which pairing of anterior pituitary cell type and its approximate share of the gland's cells is correct?",
    options: [
      "Thyrotrophs — about 50% of anterior pituitary cells",
      "Lactotrophs — about 40% of anterior pituitary cells",
      "Corticotrophs — only about 5% of anterior pituitary cells",
      "Gonadotrophs — about 35% of anterior pituitary cells",
      "Somatotrophs — about 50% of anterior pituitary cells"
    ],
    answer: 4,
    explanation: "Somatotrophs (GH) are the most abundant anterior pituitary cells at roughly half the gland. Corticotrophs are 10–25%, gonadotrophs and lactotrophs 10–15% each, and thyrotrophs about 10%. The other options fail: Thyrotrophs are the smallest population (~10%), not 50%; lactotrophs and gonadotrophs are each only 10–15%; corticotrophs are 10–25%, well above 5%.",
    ref: "Endo-1 · LO2 · Somatotrophs ≈ 50% (most abundant); corticotrophs 10–25%; gonadotrophs and lactotrophs 10–15% each; thyrotrophs ≈ 10%."
  },
  {
    id: "N1-22", lec: "N1", lo: "LO2 / LO3", topic: "What corticotrophs secrete", priority: "must", difficulty: "easy",
    stem: "Corticotrophs of the anterior pituitary respond to CRH. Which hormones do they release?",
    options: [
      "TSH and prolactin, both cut from the POMC precursor",
      "LH and FSH, which share a common glycoprotein α subunit with TSH",
      "ACTH together with MSH, both cut from the POMC precursor",
      "GH and prolactin, members of the GH/prolactin family",
      "ADH and oxytocin, carried down axons by neurophysins"
    ],
    answer: 2,
    explanation: "CRH stimulates corticotrophs to release ACTH and MSH, which are processed from pro-opiomelanocortin (POMC) along with β-endorphin and lipotropins. The other options fail: TSH and prolactin come from thyrotrophs and lactotrophs and are not POMC products; LH/FSH are gonadotroph glycoproteins; GH/prolactin are somatotroph and lactotroph products; ADH and oxytocin are hypothalamic hormones stored in the posterior lobe.",
    ref: "Endo-1 · LO2/LO3 · CRH → corticotrophs (10–25%) → ACTH + MSH, both from POMC. That shared precursor is why high ACTH darkens the skin."
  },
  {
    id: "N1-23", lec: "N1", lo: "LO5", topic: "Neurophysin I cargo", priority: "must", difficulty: "easy",
    stem: "Which hormone does neurophysin I carry from the hypothalamus to the posterior pituitary?",
    options: [
      "ADH (vasopressin)",
      "Prolactin",
      "Oxytocin",
      "Thyrotropin-releasing hormone",
      "ACTH"
    ],
    answer: 2,
    explanation: "Neurophysins are the carrier proteins for the two posterior pituitary hormones: neurophysin I carries oxytocin and neurophysin II carries ADH down the hypothalamic axons to the axon terminals. The other options fail: ADH travels with neurophysin II (point mutations in NPII cause central DI); prolactin and ACTH are anterior pituitary peptides; TRH reaches the anterior lobe through the portal veins and uses no neurophysin.",
    ref: "Endo-1 · LO5 · Neurophysin I → oxytocin; neurophysin II → ADH. NPII or ADH mutation → central diabetes insipidus."
  },
  {
    id: "N1-24", lec: "N1", lo: "LO3", topic: "Structural family of prolactin", priority: "should", difficulty: "easy",
    stem: "Anterior pituitary hormones fall into three structural families. Which family does prolactin belong to?",
    options: [
      "The glycoprotein family, sharing an α subunit with TSH, LH and FSH",
      "The GH/prolactin family, structurally similar to growth hormone",
      "The POMC family, cleaved from the same precursor as ACTH and MSH",
      "The steroid family, synthesized from cholesterol in the lactotroph",
      "The posterior pituitary family, carried by neurophysin with oxytocin"
    ],
    answer: 1,
    explanation: "Prolactin and GH form one family on the basis of structural similarity. The glycoprotein family is TSH, LH and FSH (shared α, specific β; hCG is related), and the POMC family is ACTH, MSH, β-endorphin and the lipotropins. The other options fail: the α-subunit family is glycoprotein hormones only; POMC yields ACTH/MSH, not prolactin; prolactin is a peptide, not a steroid; oxytocin is a posterior pituitary hormone with its own carrier.",
    ref: "Endo-1 · LO3 · Three families: glycoprotein (TSH, LH, FSH; hCG related) · POMC (ACTH, MSH, β-endorphin) · GH/prolactin."
  },
  {
    id: "N1-25", lec: "N1", lo: "LO1", topic: "Steroid vs amino-acid-derived hormones", priority: "must", difficulty: "easy",
    stem: "Which pair of hormones are both steroids synthesized from cholesterol?",
    options: [
      "Cortisol and ACTH",
      "Thyroxine and testosterone",
      "Aldosterone and ADH (vasopressin)",
      "Cortisol and testosterone",
      "Estradiol and prolactin"
    ],
    answer: 3,
    explanation: "Steroid hormones are the adrenocortical and gonadal hormones, all made from cholesterol; cortisol (adrenal cortex) and testosterone (testis) are both steroids. The other options fail: ACTH, ADH and prolactin are peptides; thyroxine is lipid soluble but is an amino-acid (tyrosine) derivative, not a cholesterol-derived steroid.",
    ref: "Endo-1 · LO1 · Steroids = adrenocortical + gonadal hormones (from cholesterol). Thyroid hormone is lipid soluble but tyrosine-derived; both act on intracellular receptors."
  },
  {
    id: "N1-26", lec: "N1", lo: "LO4", topic: "GH actions that need IGF-1", priority: "must", difficulty: "easy",
    stem: "Which action of growth hormone is mediated indirectly through IGF-1 (somatomedin) rather than by GH itself?",
    options: [
      "Mobilization of stored fat for fuel by increased lipolysis",
      "Stimulation of cartilage and bone growth with cell proliferation",
      "A rise in blood glucose from reduced glucose utilization",
      "Increased hepatic gluconeogenesis that raises the fasting blood glucose",
      "Insulin resistance that produces glucose intolerance"
    ],
    answer: 1,
    explanation: "GH stimulates the liver to make IGF-1, which acts on receptors similar to the insulin receptor to drive cartilage, bone and tissue growth, protein synthesis and cell proliferation. The other options fail: lipolysis, reduced glucose use, increased gluconeogenesis and insulin resistance are all direct metabolic (anti-insulin) actions of GH.",
    ref: "Endo-1 · LO4 · IGF-1 (liver) = growth: cartilage, bone, protein synthesis, proliferation. Direct GH = metabolic: lipolysis and ↑ blood glucose."
  }
);
