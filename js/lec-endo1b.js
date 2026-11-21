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
    id: "N1-12", lec: "N1", lo: "LO2", topic: "Trophic and tropic are not the same word", priority: "should", difficulty: "medium",
    stem: "A patient with longstanding untreated primary hypothyroidism has a diffusely enlarged thyroid gland. Her TSH is markedly raised. Which statement correctly describes what TSH is doing to the gland, and names the property responsible?",
    options: [
      "TSH is exerting a trophic effect, increasing follicular cell size and number, which is distinct from its tropic role of directing the gland's hormone output",
      "TSH is exerting a tropic effect, meaning growth of the target tissue, which is the only action an anterior pituitary hormone has on a peripheral gland",
      "TSH is exerting a trophic effect, meaning it redirects iodide uptake away from the gland, so the enlargement reflects colloid accumulation rather than cell growth",
      "TSH has neither property here, since the enlargement in primary hypothyroidism is caused by lymphocytic infiltration alone and is independent of pituitary signalling",
      "TSH is exerting a tropic effect on the hypothalamus rather than the thyroid, and the gland enlarges secondarily as TRH output rises in response to that signal"
    ],
    answer: 0,
    explanation: "The lecture flags this pair of words specifically because they are easily confused and mean different things. Tropic hormones are the anterior pituitary hormones that control the activity of other endocrine glands — TSH, ACTH, FSH and LH direct what their target glands do. Trophic refers to a growth effect on the target tissue, and TSH, ACTH, FSH and LH all have one. Here both are in play: the raised TSH is driving thyroid hormone synthesis, which is the tropic function, and it is simultaneously stimulating proliferation of the follicular cells in size and number, which is the trophic function and is what produces the goiter. The same trophic property explains the bilateral adrenal hyperplasia of congenital adrenal hyperplasia under a chronically raised ACTH. Option (b) defines the wrong word and then asserts growth is the only action, which is wrong on both counts. Option (c) invents a mechanism. Option (d) ignores that a raised TSH alone will enlarge a gland, as in iodine deficiency where there is no autoimmune infiltrate at all.",
    ref: "Endo-1 · LO2 · Tropic = controls another endocrine gland's activity; trophic = growth effect on that gland. TSH, ACTH, FSH and LH are both — hence goiter and adrenal hyperplasia"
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
    id: "N1-15", lec: "N1", lo: "LO1", topic: "Hormones from organs that are not glands", priority: "should", difficulty: "medium",
    stem: "A patient in heart failure has markedly distended atria. A peptide released from the atrial myocardium in response to that stretch is found to be elevated, and it acts to lower blood pressure. Which statement best describes this hormone and the principle it illustrates?",
    options: [
      "Atrial natriuretic peptide lowers pressure by removing plasma volume, and it shows that tissues outside the classical endocrine glands also secrete hormones",
      "Atrial natriuretic peptide raises pressure by retaining plasma volume, and it shows that the heart behaves as a classical endocrine gland under conditions of stretch",
      "Atrial natriuretic peptide is a paracrine mediator acting only on neighbouring myocytes, so it is excluded from the endocrine system despite being measurable in plasma",
      "Atrial natriuretic peptide is produced by the kidney in response to atrial stretch, and the heart's role is limited to generating the mechanical signal that triggers its release",
      "Atrial natriuretic peptide is a steroid, which is why it can be synthesised by a tissue that has no secretory granules and released as soon as the atrium is stretched"
    ],
    answer: 0,
    explanation: "The lecture lists the classical endocrine glands — pineal, hypothalamus, pituitary, thyroid, parathyroid, thymus, adrenal, pancreas, ovary and testis — and then makes the point that other tissues and organs also produce hormones: adipose cells, cells in the walls of the small intestine, the stomach, the kidneys, and the atria, which produce atrial natriuretic peptide to lower blood pressure by removing plasma volume. That is precisely what is happening here, and it is why ANP rises in heart failure. The principle matters because it means an endocrine problem is not confined to the organs on the list. Option (b) reverses the hormone's action, which would make the name natriuretic meaningless. ANP is secreted into the blood and acts on the distant kidney, so it is endocrine rather than paracrine. It is made by atrial myocytes rather than by the kidney. And it is a peptide, not a steroid — the steroid hormones in this course are the gonadal and adrenocortical hormones, made from cholesterol.",
    ref: "Endo-1 · LO1 · Non-classical endocrine tissues: adipose, small intestine, stomach, kidney, and atria — ANP lowers blood pressure by removing plasma volume"
  },
  {
    id: "N1-16", lec: "N1", lo: "LO2 / LO3", topic: "The one hormone that rises when the stalk is cut", priority: "must", difficulty: "hard",
    stem: "A 46-year-old woman has a mass compressing the pituitary stalk. Testing shows low TSH, low ACTH, low LH and FSH, and low growth hormone, but her prolactin is elevated and she has galactorrhea. Which mechanism explains why one hormone moves in the opposite direction to all the others?",
    options: [
      "Prolactin is the only anterior pituitary hormone under predominantly inhibitory hypothalamic control, so interrupting the portal supply removes dopamine and releases the lactotroph",
      "Prolactin is produced in the posterior pituitary rather than the anterior lobe, so a lesion of the stalk cannot reduce its secretion in the way it reduces the hormones of the anterior lobe",
      "Prolactin is the only anterior pituitary hormone whose releasing factor reaches the gland through the systemic circulation rather than through the hypophyseal portal vessels",
      "Prolactin rises because the loss of thyroid and adrenal function removes the negative feedback that these peripheral hormones normally exert on the lactotroph directly",
      "Prolactin rises because the mass itself is a lactotroph adenoma, and a stalk lesion can never raise prolactin unless the tumour is secreting it autonomously"
    ],
    answer: 0,
    explanation: "Most hypothalamic control of the anterior pituitary is stimulatory: TRH drives TSH, CRH drives ACTH, GnRH drives LH and FSH, and GHRH drives GH, so cutting the portal connection makes all of them fall. Prolactin is the exception, because its dominant hypothalamic signal is dopamine, the prolactin-inhibiting hormone, with PRH available as a stimulatory counterpart. Interrupting the stalk therefore removes a brake rather than a drive, and prolactin rises — producing galactorrhea alongside panhypopituitarism. This is the classic pattern of a stalk lesion, and recognising it is clinically useful because it distinguishes stalk compression from a prolactin-secreting adenoma, where other pituitary hormones need not be low. Prolactin is made in lactotrophs of the anterior pituitary, not the posterior lobe, and its control reaches the gland through the same portal vessels as every other hypothalamic factor. Option (d) invents a feedback loop that does not exist. Option (e) is too absolute: stalk compression is itself a recognised cause of hyperprolactinemia, which is the whole point of the pattern.",
    ref: "Endo-1 · LO2/LO3 · Dopamine is the prolactin-inhibiting hormone, so a stalk lesion lowers every anterior pituitary hormone except prolactin, which rises"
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
    id: "N1-18", lec: "N1", lo: "LO4", topic: "GH deficiency depends on when it starts", priority: "must", difficulty: "medium",
    stem: "Two patients have growth hormone deficiency from pituitary disease. Patient 1 developed it at age five; Patient 2 developed it at age forty-two. Which pair of consequences is expected?",
    options: [
      "Patient 1 fails to grow and develops dwarfism, while Patient 2 loses muscle and bone strength and may show cognitive changes but does not become shorter",
      "Patient 1 fails to grow and develops dwarfism, while Patient 2 shows no consequence at all, since growth hormone has no physiological role once linear growth is complete",
      "Patient 1 develops acromegaly because deficiency in childhood is compensated by excess IGF-1, while Patient 2 loses muscle and bone strength progressively",
      "Both patients lose height, because growth hormone maintains the length of the long bones throughout life and its withdrawal allows them to shorten at any age",
      "Patient 1 shows only delayed puberty while Patient 2 develops dwarfism, since the adult skeleton is more dependent on growth hormone than the growing skeleton is"
    ],
    answer: 0,
    explanation: "Growth hormone is secreted throughout life, so its deficiency has consequences at any age — but what those consequences are depends on whether the epiphyseal plates are still open. In a child the plates are open and GH acting through IGF-1 drives cartilage, bone and tissue growth, so deficiency causes failure of linear growth and dwarfism. In an adult the plates have fused, so height is fixed; what is lost instead are GH's ongoing metabolic and anabolic actions, giving loss of muscle and bone strength, and the lecture notes that adult deficiency may also produce cognitive changes. This is the same open-or-closed-plate logic that separates gigantism from acromegaly on the excess side. Option (b) wrongly treats adult GH as redundant. Option (c) confuses deficiency with excess. Option (d) misunderstands bone biology: fused long bones do not shorten. Option (e) simply reverses the two patients.",
    ref: "Endo-1 · LO4 · GH deficiency in childhood → dwarfism; in adulthood → loss of muscle and bone strength and possible cognitive change. Mirrors gigantism vs acromegaly on the excess side"
  },
  {
    id: "N1-19", lec: "N1", lo: "LO4", topic: "What grows in acromegaly, and what does not", priority: "must", difficulty: "medium",
    stem: "A 48-year-old man has noticed over several years that his rings no longer fit, his shoe size has increased and his facial features have coarsened, with wide spaces appearing between his teeth and an enlarged tongue. His height is unchanged from his twenties. Which description best accounts for the pattern of growth he describes?",
    options: [
      "With the epiphyses fused, excess growth hormone enlarges soft tissue and organs and thickens bone through periosteal growth, which widens rather than lengthens the skeleton",
      "With the epiphyses fused, excess growth hormone reopens the growth plates focally in the hands, feet and jaw, which is why the bones of the hands, feet and jaw lengthen while the long bones of the limbs do not",
      "Excess growth hormone acts only on soft tissue once growth is complete, so the changes in his jaw and teeth must reflect a separate dental process unrelated to the hormone",
      "Excess growth hormone causes generalised oedema rather than true tissue growth, so the enlargement is reversible fluid accumulation and the underlying bone is unaffected",
      "Excess growth hormone in adulthood acts through direct effects alone, since IGF-1 production ceases once linear growth has stopped and cannot mediate any further growth"
    ],
    answer: 0,
    explanation: "After epiphyseal closure the long bones cannot lengthen, so excess GH expresses itself differently: there is increased periosteal bone growth, which thickens and broadens bone rather than extending it, together with increased organ size and soft-tissue growth. That produces exactly the described picture — enlarging hands and feet, coarsened facial features, widening spaces between the teeth as the jaw broadens, and enlargement of the tongue. The condition is usually subtle in onset and is typically found in middle age, which is why patients describe changes over years in ring and shoe size rather than presenting acutely; more than 95% arise from a benign pituitary adenoma, with ectopic GH or GHRH secretion a rarer cause. Growth plates do not reopen, so option (b) is wrong. Bone is affected, which excludes options (c) and (d), and the changes are structural rather than fluid. Option (e) is wrong because IGF-1 continues to mediate most of GH's actions throughout life.",
    ref: "Endo-1 · LO4 · Acromegaly: GH excess after epiphyseal closure → periosteal bone growth, organ and soft-tissue enlargement, coarse features, tooth spacing, macroglossia; >95% from a pituitary adenoma"
  },
  {
    id: "N1-20", lec: "N1", lo: "LO3 / LO5", topic: "One hormone makes milk, another moves it", priority: "must", difficulty: "medium",
    stem: "A woman two weeks postpartum has abundant milk on expression by hand but her infant obtains very little during feeding, and she notices no sensation of milk release when the baby latches. Her prolactin is normal. Which explanation best fits, and which hormone is implicated?",
    options: [
      "Milk is being synthesised normally under prolactin but is not being ejected, which is the function of oxytocin acting on the myoepithelial cells of the breast",
      "Milk synthesis has failed because prolactin cannot act without oxytocin as a permissive cofactor, so both the production and the ejection of milk are impaired here",
      "Milk ejection is driven by prolactin and synthesis by oxytocin, so a normal prolactin excludes a hormonal cause and the problem must be purely mechanical",
      "Milk ejection depends on dopamine released during suckling, and the absent sensation indicates that dopamine secretion from the hypothalamus has failed",
      "Milk ejection is an anterior pituitary function, so the normal prolactin establishes that the anterior lobe is intact and the problem cannot be endocrine at all"
    ],
    answer: 0,
    explanation: "The two hormones of lactation do different jobs and the stem separates them cleanly. Prolactin, from the lactotrophs of the anterior pituitary, promotes milk secretion and mammary growth — and her prolactin is normal, with milk demonstrably present. Oxytocin, made in hypothalamic neurons and released from the posterior pituitary, acts on the breast for milk let-down and on the uterus for contraction; without it the milk that has been made cannot be ejected into the ducts, which is exactly the complaint described. Keeping the pair straight also keeps the anatomy straight: prolactin is an anterior pituitary hormone under dopaminergic inhibition, while oxytocin is a posterior pituitary hormone released neurally. Option (b) invents a dependence of prolactin on oxytocin. Option (c) swaps the two hormones' roles. Dopamine inhibits prolactin and has no role in ejection, so option (d) fails. And option (e) forgets that the posterior lobe is also endocrine tissue, and is the lobe at fault here.",
    ref: "Endo-1 · LO3/LO5 · Prolactin (anterior pituitary, inhibited by dopamine) promotes milk secretion and mammary growth; oxytocin (posterior pituitary, neural release) causes milk let-down and uterine contraction"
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
