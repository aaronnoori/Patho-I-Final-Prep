/* =====================================================================
   TBL9 practice questions — imported verbatim (lec codes N4/R1/R2)
   2026 Fall MBS TBL9 Practice Questions (CANVAS handout)
   Ids T9-01 … T9-17 map to the handout's own numbers, which run 1–16
   then jump to 18 (there is no Q17 on the handout); the `ref` of each
   item carries the handout number, so T9-17 reads "TBL9 Q18".
   Classified to the lecture each item draws on most:
     N4 (Endo 4)  → Q1–Q7, Q11, Q12, Q13, Q14
     R1 (Repro 1) → Q8, Q9, Q15, Q16, Q18
     R2 (Repro 2) → Q10  (inhibin straddles R1's HPG axis and R2's testis LO)
   Handout Q12 still carried the professor's own * answer mark, which
   agrees with the answer derived here. No answer key was used.
   ===================================================================== */
QUESTIONS.push(
  {
    id: "T9-01", lec: "N4", lo: "LO1a", topic: "How PTH raises calcium from bone", priority: "must", difficulty: "easy",
    stem: "How does the body restore itself to normal when calcium levels are too low?",
    options: [
      "PTH will stimulate osteoclasts to break down bone, and calcium will enter the blood to restore the level to normal",
      "PTH will stimulate osteoblasts to break down bone, and calcium will enter the blood to restore the level to normal",
      "Calcitonin will stimulate osteoclasts to store calcium in bone",
      "PTH will stimulate osteoclasts to store calcium in bone",
      "Calcitonin will stimulate osteoblasts to buildup bone, and calcium will be used for bone formation"
    ],
    answer: 0,
    explanation: "A fall in ionized calcium is sensed by the calcium-sensing receptor on the chief cells of the parathyroid glands, which releases PTH. PTH restores calcium from three directions: it increases bone resorption, it increases calcium reabsorption in the distal tubule while reducing phosphate reabsorption in the proximal tubule, and it stimulates renal 1α-hydroxylase to make calcitriol, which raises intestinal absorption of calcium. The cell doing the resorbing is the osteoclast, which is why option (b) fails — osteoblasts build bone, they do not break it down. Worth knowing one level deeper, because it is a favourite distractor: osteoclasts carry no PTH receptor. PTH binds the osteoblast, which responds by expressing RANKL; RANKL engages RANK on osteoclast precursors and drives their differentiation and activity. So PTH acts through the osteoblast to stimulate the osteoclast. Calcitonin does the opposite of what the stem needs — it inhibits osteoclasts and lowers calcium — and in options (c) and (d) the direction of calcium movement is reversed as well.",
    ref: "TBL9 Q1 · Endo-4 · LO1a · Low Ca²⁺ → PTH → osteoclast-mediated resorption (via RANKL on osteoblasts), distal Ca²⁺ reabsorption, phosphaturia and calcitriol synthesis"
  },
  {
    id: "T9-02", lec: "N4", lo: "LO1d", topic: "Secondary hyperparathyroidism of renal failure", priority: "must", difficulty: "medium",
    stem: "A 65-year-old female presents with recent onset of bone pain. Serum analysis reveals decreased levels of calcium and elevated levels of parathyroid hormone. Which of the following is likely the mechanism driving the elevated PTH?",
    options: [
      "End stage renal failure",
      "Insufficient Mg intake",
      "Parathyroid adenoma",
      "Decreased functioning of the calcium-sensing receptor (CASR)",
      "Sarcoidosis"
    ],
    answer: 0,
    explanation: "The pairing in the stem is the whole question: a low calcium with a high PTH means the parathyroids are responding appropriately to hypocalcemia, which is secondary hyperparathyroidism. Among the options only end-stage renal failure produces that pattern. The failing kidney cannot carry out 1α-hydroxylation, so calcitriol falls and intestinal calcium absorption with it; phosphate is also retained and complexes calcium, lowering it further. The chronically driven glands hypertrophy and the sustained PTH resorbs bone, giving the renal osteodystrophy that explains her bone pain. Every other option raises calcium rather than lowering it. A parathyroid adenoma is primary hyperparathyroidism — high PTH with high calcium. A loss-of-function calcium-sensing receptor makes the gland read a normal calcium as low, so PTH is inappropriately high and calcium is high too. Sarcoidosis raises calcium through extrarenal 1α-hydroxylase activity in granulomas, which suppresses PTH. Severe magnesium deficiency, rather than driving PTH up, impairs its secretion and causes a functional hypoparathyroidism.",
    ref: "TBL9 Q2 · Endo-4 · LO1d · ↓Ca²⁺ with ↑PTH = secondary hyperparathyroidism; in ESRD from loss of 1α-hydroxylation and phosphate retention → renal osteodystrophy"
  },
  {
    id: "T9-03", lec: "N4", lo: "LO2b", topic: "Final trigger for insulin exocytosis", priority: "must", difficulty: "easy",
    stem: "A researcher studies the final steps of glucose-stimulated insulin secretion. Closure of ATP-sensitive potassium channels causes membrane depolarization in pancreatic beta cells. Which event directly triggers insulin granule exocytosis?",
    options: [
      "Increased calcium influx through voltage-gated calcium channels",
      "Increased sodium influx through voltage-gated sodium channels",
      "Increased potassium efflux through ATP-sensitive potassium channels",
      "Decreased calcium influx through voltage-gated calcium channels",
      "Decreased sodium influx through voltage-gated sodium channels"
    ],
    answer: 0,
    explanation: "Run the β-cell sequence forward. Glucose enters through GLUT-2 and is phosphorylated by glucokinase, the rate-limiting glucose sensor; its metabolism raises the ATP/ADP ratio; ATP closes the ATP-sensitive potassium channel; with potassium no longer leaving, the membrane depolarizes; depolarization opens voltage-gated calcium channels; and the resulting rise in cytosolic calcium is what triggers fusion of insulin granules with the membrane. Calcium is the proximate trigger for exocytosis, which is the step the question asks for. Option (c) reverses the direction of the very step given in the stem — the channel closes, so efflux falls, and continued potassium efflux would prevent depolarization altogether. That is exactly how diazoxide works, holding the channel open to stop insulin release in an insulinoma, while a sulfonylurea closes the same channel to force release in type 2 diabetes. Voltage-gated sodium channels are not the relevant conductance here, and a decrease in calcium entry would stop secretion rather than trigger it.",
    ref: "TBL9 Q3 · Endo-4 · LO2b · Glucose → ↑ATP → K⁺-ATP channel closes → depolarization → Ca²⁺ entry through voltage-gated channels → granule exocytosis"
  },
  {
    id: "T9-04", lec: "N4", lo: "LO2a", topic: "Insulin as the fed-state hormone", priority: "must", difficulty: "easy",
    stem: "A healthy individual experiences increased insulin secretion after a carbohydrate-rich meal. Which combination of metabolic effects is most consistent with insulin action?",
    options: [
      "Increased glycogenesis, increased lipogenesis, and increased protein synthesis",
      "Increased glycogenolysis, increased lipolysis, and increased gluconeogenesis",
      "Increased glycogenolysis, decreased lipogenesis, and increased ketogenesis",
      "Decreased glycogenesis, increased proteolysis, and increased gluconeogenesis",
      "Decreased glucose uptake, increased lipolysis, and increased proteolysis"
    ],
    answer: 0,
    explanation: "Insulin is the hormone of the fed state, and the single idea that answers every question of this shape is that it is anabolic and storage-directed across all three fuels. Carbohydrate: it increases glucose uptake into muscle and adipose tissue by translocating GLUT-4, and stores that glucose as glycogen, so glycogenesis rises while glycogenolysis and gluconeogenesis are suppressed. Fat: it promotes lipogenesis and inhibits lipolysis, and by suppressing the delivery of free fatty acids to the liver it suppresses ketogenesis. Protein: it increases amino acid uptake and protein synthesis and inhibits proteolysis. Only option (a) has all three arrows pointing toward storage. Every other option mixes in a catabolic process — glycogenolysis, lipolysis, gluconeogenesis, ketogenesis or proteolysis — and these describe the fasting state, driven by glucagon with cortisol, catecholamines and growth hormone. Option (e) in particular, with decreased glucose uptake and unrestrained lipolysis and proteolysis, is the picture of insulin deficiency in type 1 diabetes.",
    ref: "TBL9 Q4 · Endo-4 · LO2a · Insulin is anabolic in all three fuels: ↑glycogenesis, ↑lipogenesis, ↑protein synthesis; catabolic arrows belong to the fasted, glucagon-driven state"
  },
  {
    id: "T9-05", lec: "N4", lo: "LO1c", topic: "Calcitriol at the intestine", priority: "must", difficulty: "easy",
    stem: "This hormone acts on the intestines and causes increased absorption of calcium and phosphorus:",
    options: [
      "calcitriol",
      "calcitonin",
      "thyroxine",
      "pancreatic polypeptide",
      "corticotropin releasing factor (CRF)"
    ],
    answer: 0,
    explanation: "Calcitriol — 1,25-dihydroxyvitamin D — is the active form of vitamin D and the only hormone in the calcium system whose main job is at the gut. It acts on a nuclear receptor in the intestinal epithelium to induce calcium-binding proteins and transporters, so it raises absorption of both calcium and phosphate; it also supports PTH's action on bone and promotes mineralization. Note the contrast with PTH at the kidney, where PTH raises calcium but dumps phosphate: calcitriol raises both ions together, which is why it is the hormone that supplies the raw material for bone mineralization. Calcitonin, from the parafollicular C cells of the thyroid, lowers calcium by inhibiting osteoclasts and has no significant intestinal absorptive action. Thyroxine sets metabolic rate, pancreatic polypeptide is an islet hormone with minor effects on gut secretion and appetite, and CRF drives the HPA axis — none of them governs calcium uptake from the intestine.",
    ref: "TBL9 Q5 · Endo-4 · LO1c · Calcitriol raises intestinal absorption of both Ca²⁺ and phosphate; PTH raises Ca²⁺ but is phosphaturic"
  },
  {
    id: "T9-06", lec: "N4", lo: "LO1d", topic: "Primary hyperparathyroidism", priority: "must", difficulty: "medium",
    stem: "A 55-year-old woman presents with recurrent kidney stones, fatigue, and constipation. Laboratory investigations reveal elevated serum calcium, elevated parathyroid hormone (PTH), and decreased serum phosphate. What is the most likely diagnosis?",
    options: [
      "Primary hyperparathyroidism due to a parathyroid adenoma",
      "Secondary hyperparathyroidism due to chronic kidney disease",
      "Secondary hyperparathyroidism due to vitamin D deficiency",
      "Hypoparathyroidism due to autoimmune parathyroid destruction",
      "Tertiary hyperparathyroidism due to prolonged renal disease"
    ],
    answer: 0,
    explanation: "Three results settle this: calcium high, PTH high, phosphate low. A PTH that is high when calcium is already high is inappropriate — a normal gland would have switched off — so the gland itself is the driver, which is primary hyperparathyroidism, most often from a single adenoma. The low phosphate fits, because PTH inhibits proximal tubular phosphate reabsorption. Her symptoms are the classic consequences of hypercalcemia: stones from the filtered calcium load, and fatigue and constipation from the effect of calcium on neuromuscular and smooth muscle excitability. Both secondary forms, whether from chronic kidney disease or from vitamin D deficiency, begin with a low calcium that drives PTH up, so calcium would be low or low-normal, and in renal disease phosphate would be high rather than low. Hypoparathyroidism gives the opposite of everything here — low PTH with low calcium and high phosphate. Tertiary hyperparathyroidism does produce hypercalcemia, but it arises after years of secondary stimulation has left autonomous hyperplastic glands, and the stem gives no renal history.",
    ref: "TBL9 Q6 · Endo-4 · LO1d · ↑Ca²⁺ + ↑PTH + ↓phosphate = primary hyperparathyroidism; secondary forms start from a low Ca²⁺, and CKD retains phosphate"
  },
  {
    id: "T9-07", lec: "N4", lo: "LO2c", topic: "The fasting liver", priority: "must", difficulty: "easy",
    stem: "A 28-year-old healthy woman has been fasting overnight. Her insulin concentration decreases while glucagon secretion increases. Which metabolic response is most likely to occur in the liver?",
    options: [
      "Increased glycogen breakdown and increased hepatic gluconeogenesis",
      "Increased glycogen synthesis and decreased hepatic glucose production",
      "Increased glucose uptake and decreased hepatic ketone production",
      "Increased fatty acid synthesis and decreased hepatic glycogen breakdown",
      "Increased protein synthesis and decreased hepatic glucose release"
    ],
    answer: 0,
    explanation: "The task of the fasting liver is to keep plasma glucose up for the brain, and the insulin-to-glucagon ratio is the signal that tells it to. Glucagon acts on hepatic Gs-coupled receptors, raising cAMP and activating protein kinase A, which stimulates glycogen phosphorylase and inhibits glycogen synthase — so stored glycogen is broken down and released as glucose. Glycogen stores only last on the order of a day, so glucagon simultaneously drives gluconeogenesis from lactate, glycerol and amino acids, and promotes fatty acid oxidation and ketogenesis to spare glucose. The falling insulin permits all of this by withdrawing its inhibition. Every other option describes the fed liver acting under insulin: glycogen synthesis, hepatic glucose uptake, fatty acid synthesis and protein synthesis are all anabolic processes that a low insulin and high glucagon switch off. Option (c) is doubly wrong, since ketone production rises in fasting rather than falls.",
    ref: "TBL9 Q7 · Endo-4 · LO2c · Fasting: ↓insulin/↑glucagon → cAMP/PKA in liver → glycogenolysis and gluconeogenesis, with fatty acid oxidation and ketogenesis"
  },
  {
    id: "T9-08", lec: "R1", lo: "LO1c", topic: "Testosterone, Leydig cells and the Wolffian duct", priority: "must", difficulty: "medium",
    stem: "A 4-day-old healthy male infant is born with normal internal and external male reproductive organs. Karyotype analysis reveals a 46 XY genotype. Production of ______ (first) hormone from ______ (second) cell type is responsible for the development of the normal male seminal vesicles, epididymis, ejaculatory ducts, and ductus deferens?",
    options: [
      "Testosterone; Leydig cells",
      "Testis-determining factor; Sertoli cells",
      "Testis-determining factor; Leydig cells",
      "Testosterone; Sertoli cells",
      "Mullerian inhibitory factor; Sertoli cells"
    ],
    answer: 0,
    explanation: "The four structures listed — epididymis, ductus deferens, seminal vesicles and ejaculatory ducts — are the derivatives of the Wolffian (mesonephric) duct, and what maintains that duct is testosterone secreted locally by the fetal Leydig cells of the interstitium. Keeping the division of labour straight answers most questions in this lecture. SRY expressed in the gonadal ridge commits the gonad to a testis. The Sertoli cells of that testis secrete anti-Müllerian hormone, which regresses the Müllerian duct and so prevents a uterus, fallopian tubes and upper vagina. The Leydig cells secrete testosterone, which maintains the Wolffian duct; and testosterone converted peripherally to dihydrotestosterone by 5α-reductase masculinizes the external genitalia and the prostate. So Sertoli cells handle what must disappear and Leydig cells what must be retained. Options (b) and (c) offer testis-determining factor, which specifies the gonad rather than the ducts, and option (e) names the hormone that removes Müllerian structures, not the one that preserves Wolffian ones.",
    ref: "TBL9 Q8 · Repro-1 · LO1c · Leydig testosterone maintains the Wolffian duct (epididymis, vas, seminal vesicles); Sertoli AMH regresses the Müllerian duct; DHT masculinizes the external genitalia"
  },
  {
    id: "T9-09", lec: "R1", lo: "LO1c", topic: "AMH and the absent uterus", priority: "must", difficulty: "easy",
    stem: "A newborn infant with karyotype 46, XY has male internal and external reproductive structures. The lack of a uterus in this infant can be attributed to the actions of _____ hormone (first) produced from (second) cells?",
    options: [
      "Anti-Mullerian hormone; Sertoli",
      "Dihydrotestosterone: Follicle",
      "Progesterone; Theca",
      "Androstenedione; Granulosa",
      "Dehydroepiandrosterone; Reticularis"
    ],
    answer: 0,
    explanation: "The default fate of the Müllerian (paramesonephric) duct is to develop — into the fallopian tubes, uterus and upper vagina — so a uterus is absent only if something actively suppressed it. That something is anti-Müllerian hormone, a glycoprotein secreted by the Sertoli cells of the fetal testis, which causes the Müllerian duct to regress during the embryonic period. This is why the two testicular cell types must be learned as a pair: AMH from Sertoli cells removes the female duct system, while testosterone from Leydig cells preserves the male one. It is also why a 46,XY fetus with functioning Leydig cells but failed Sertoli function can end up with both a uterus and male internal structures. Dihydrotestosterone does masculinize the external genitalia but plays no part in Müllerian regression, and follicle cells are not present in a male. Theca and granulosa cells belong to the ovarian follicle and make the female sex steroids. DHEA from the adrenal zona reticularis is an androgen precursor with no role in duct regression.",
    ref: "TBL9 Q9 · Repro-1 · LO1c · AMH from fetal Sertoli cells regresses the Müllerian duct — no AMH, no regression, so a uterus persists even in 46,XY"
  },
  {
    id: "T9-10", lec: "R2", lo: "LO1a", topic: "Inhibin as the FSH feedback signal", priority: "must", difficulty: "easy",
    stem: "Follicle-stimulating hormone (FSH) stimulates the steps in sperm cell formation (spermatogenesis). What is the negative feedback signal associated with sperm cell production that inhibits pituitary formation of FSH?",
    options: [
      "Inhibin",
      "Dihydrotestosterone",
      "Estrogen",
      "Luteinizing hormone",
      "Progesterone"
    ],
    answer: 0,
    explanation: "The male axis has two limbs with two separate feedback signals, and matching them correctly is the point of this question. FSH acts on Sertoli cells to support spermatogenesis, and those same Sertoli cells secrete inhibin B in proportion to their activity; inhibin acts selectively on the anterior pituitary to suppress FSH. LH acts on Leydig cells to produce testosterone, and testosterone is the signal that feeds back on both the hypothalamus and the pituitary to restrain GnRH and LH. So inhibin reports on the spermatogenic limb while testosterone reports on the steroid limb. The clinical payoff appears throughout the DSD lecture: damage to the seminiferous tubules and Sertoli cells lowers inhibin and so raises FSH selectively, which is why FSH is the more sensitive marker of tubular failure in Klinefelter syndrome and in cryptorchidism. Dihydrotestosterone acts on peripheral target tissues, LH is a pituitary output rather than a feedback signal, and estrogen and progesterone belong to the female cycle.",
    ref: "TBL9 Q10 · Repro-2 · LO1a · Sertoli inhibin selectively suppresses FSH; Leydig testosterone feeds back on GnRH and LH — tubular damage raises FSH first"
  },
  {
    id: "T9-11", lec: "N4", lo: "LO2d", topic: "Type 2 diabetes at presentation", priority: "must", difficulty: "medium",
    stem: "A 48-year-old man presents with increased thirst, frequent urination, fatigue, and unexplained weight loss over the past three months. His BMI is 31 kg/m², fasting plasma glucose is 168 mg/dL, and HbA1c is 8.2% (normal below 5.7, prediabetic 5.7-6.4%). He has no history of diabetes. Which diagnosis is most likely?",
    options: [
      "Type 2 diabetes mellitus associated with progressive insulin resistance",
      "Type 1 diabetes mellitus caused by autoimmune beta-cell destruction",
      "Diabetes insipidus caused by impaired antidiuretic hormone secretion",
      "Stress-induced hyperglycemia associated with an acute medical illness",
      "Gestational diabetes mellitus associated with pregnancy-related insulin resistance"
    ],
    answer: 0,
    explanation: "The diagnosis of diabetes is secured by the numbers — a fasting glucose of 168 mg/dL against a threshold of 126, and an HbA1c of 8.2% against 6.5% — and the HbA1c, which reflects glycation over the preceding two to three months, confirms this is sustained rather than acute. What then distinguishes the type is the clinical setting: age 48, a BMI of 31 and a gradual three-month onset point to insulin resistance with relative insulin deficiency, which is type 2. The symptoms follow mechanically: glucose above the renal threshold produces an osmotic diuresis, hence the polyuria and the thirst that compensates for it, and the loss of calories in the urine with impaired anabolism accounts for the weight loss. Type 1 typically presents younger and leaner with a more abrupt course and a tendency to ketoacidosis from near-absolute insulin deficiency, although it is not excluded by age alone. Diabetes insipidus causes polyuria and polydipsia with a normal or low glucose, so it cannot explain these values. There is no acute illness described, and gestational diabetes is impossible in a man.",
    ref: "TBL9 Q11 · Endo-4 · LO2d · FPG ≥126 and HbA1c ≥6.5% diagnose diabetes; middle age, obesity and gradual onset point to type 2 insulin resistance"
  },
  {
    id: "T9-12", lec: "N4", lo: "LO1b", topic: "Calcitonin on the osteoclast", priority: "must", difficulty: "easy",
    stem: "A 60-year-old woman with increased bone resorption is given calcitonin as part of her treatment. Follow-up investigations reveal reduced osteoclast activity. Which action best explains the effect of calcitonin on her bones?",
    options: [
      "Decreases bone resorption by inhibiting osteoclasts",
      "Increases calcium release by activating osteoclasts",
      "Increases phosphate release by stimulating osteocytes",
      "Decreases bone formation by inhibiting osteoblasts",
      "Increases calcium absorption by activating osteoblasts"
    ],
    answer: 0,
    explanation: "Calcitonin is secreted by the parafollicular C cells of the thyroid in response to a rise in plasma calcium, and it is the one hormone in this system that lowers calcium. Its principal action is a direct one on the osteoclast — unlike PTH, which must work through the osteoblast and RANKL, calcitonin binds receptors on the osteoclast itself and inhibits it, so bone resorption falls and calcium stays in bone. That is precisely the effect described in the stem, and it is why calcitonin is useful where resorption is excessive. Note that calcitonin's physiological role in humans is modest: thyroidectomy does not cause hypercalcemia and medullary thyroid carcinoma with very high calcitonin does not cause hypocalcemia, because PTH and vitamin D dominate day-to-day regulation. Option (b) reverses the direction entirely and describes what PTH achieves. Calcitonin does not act primarily on osteocytes or osteoblasts, and it reduces rather than increases intestinal and renal handling of calcium.",
    ref: "TBL9 Q12 · Endo-4 · LO1b · Calcitonin from thyroid C cells inhibits osteoclasts directly (no osteoblast intermediary), lowering plasma calcium"
  },
  {
    id: "T9-13", lec: "N4", lo: "LO1c", topic: "Two-step vitamin D activation", priority: "must", difficulty: "easy",
    stem: "Which organ is primarily responsible for converting vitamin D₃ into 25-hydroxyvitamin D (first) and converting 25-hydroxyvitamin D to active vitamin D (second)?",
    options: [
      "liver through hepatic hydroxylation; kidneys through tubular hydroxylation",
      "kidneys through tubular hydroxylation: intestine through mucosal hydroxylation",
      "intestine through mucosal hydroxylation; thyroid through follicular hydroxylation",
      "thyroid through follicular hydroxylation; intestine through mucosal hydroxylation",
      "pancreas through endocrine hydroxylation; liver through hepatic hydroxylation"
    ],
    answer: 0,
    explanation: "Vitamin D needs two hydroxylations in two organs, in a fixed order. Cholecalciferol, made in skin from 7-dehydrocholesterol under ultraviolet light or taken in the diet, is first 25-hydroxylated in the liver to 25-hydroxyvitamin D, the abundant circulating form and the one measured to assess vitamin D status. The second step, 1α-hydroxylation in the proximal tubule of the kidney, yields 1,25-dihydroxyvitamin D (calcitriol), the active hormone. The regulated step is the renal one: PTH stimulates 1α-hydroxylase, as do a low calcium and a low phosphate, which is why calcitriol production is coupled to calcium demand. The sequence explains two diseases in the lecture. Chronic kidney disease removes the second step, so calcitriol falls despite adequate 25-hydroxyvitamin D, producing hypocalcemia and secondary hyperparathyroidism. Liver disease impairs the first. The remaining options misassign the hydroxylations to the intestine, thyroid or pancreas, which are targets or unrelated organs rather than sites of activation — the intestine is where calcitriol acts, not where it is made.",
    ref: "TBL9 Q13 · Endo-4 · LO1c · Liver 25-hydroxylation → kidney 1α-hydroxylation (the PTH-regulated step) → calcitriol; CKD blocks the renal step"
  },
  {
    id: "T9-14", lec: "N4", lo: "LO2a", topic: "GLUT-4 translocation", priority: "must", difficulty: "easy",
    stem: "Following insulin binding to its receptor, skeletal muscle cells increase glucose uptake from the bloodstream. Which mechanism is primarily responsible for this effect?",
    options: [
      "Increased GLUT4 transporter translocation to the plasma membrane",
      "Increased GLUT2 transporter insertion into the plasma membrane",
      "Increased GLUT1 transporter degradation within intracellular vesicles",
      "Increased SGLT1 transporter expression on the plasma membrane",
      "Increased GLUT5 transporter activation within intracellular vesicles"
    ],
    answer: 0,
    explanation: "Insulin binds a receptor tyrosine kinase, which autophosphorylates and phosphorylates IRS proteins, activating a PI3-kinase pathway that moves GLUT-4-containing vesicles from the cytoplasm to fuse with the plasma membrane. The transporter is already made — insulin's action is to translocate it — and GLUT-4 is the insulin-responsive isoform found in skeletal muscle, cardiac muscle and adipose tissue. Because of this, muscle and fat take up glucose only in proportion to insulin, while the tissues that must have glucose regardless use insulin-independent transporters. GLUT-2 is the high-capacity, low-affinity transporter of the β cell, liver, intestine and kidney, where it serves glucose sensing and bulk flux rather than insulin-driven uptake. GLUT-1 provides basal uptake in brain and erythrocytes, and degrading it would reduce uptake rather than increase it. SGLT1 is the sodium-coupled intestinal and renal transporter, and GLUT-5 carries fructose. Impaired GLUT-4 translocation at this step is a central lesion of the insulin resistance behind type 2 diabetes.",
    ref: "TBL9 Q14 · Endo-4 · LO2a · Insulin's receptor tyrosine kinase → PI3K → GLUT-4 translocation in muscle and adipose; GLUT-2 is the β-cell/liver sensor isoform"
  },
  {
    id: "T9-15", lec: "R1", lo: "LO1a", topic: "SRY and gonadal sex", priority: "must", difficulty: "easy",
    stem: "An embryo has a 46,XY karyotype but fails to initiate normal testicular differentiation. Which gene is most directly implicated?",
    options: [
      "The SRY gene on the Y chromosome",
      "The WT1 gene on chromosome eleven",
      "The WNT4 gene on chromosome one",
      "The FOXL2 gene on chromosome three",
      "The CYP19A1 gene on chromosome fifteen"
    ],
    answer: 0,
    explanation: "Genetic sex is set at fertilization, but gonadal sex depends on a single gene being expressed in the indifferent gonad. SRY, the sex-determining region of the Y chromosome, encodes testis-determining factor; it switches on SOX9 in the gonadal ridge and commits the medulla to become a testis with Sertoli and Leydig cells. Without functional SRY a 46,XY embryo cannot make a testis, and the downstream consequences follow automatically: no Sertoli cells means no AMH, so the Müllerian duct persists into a uterus and tubes, and no Leydig cells means no testosterone, so the Wolffian duct regresses and the external genitalia remain female. That is Swyer syndrome, with streak gonads and a female phenotype in a 46,XY individual. WT1 is needed earlier for formation of the urogenital ridge itself rather than for testis determination specifically. WNT4 and FOXL2 belong to the ovarian pathway. CYP19A1 encodes aromatase, which acts in steroid synthesis well downstream of gonadal determination.",
    ref: "TBL9 Q15 · Repro-1 · LO1a · SRY → SOX9 commits the indifferent gonad to a testis; its loss in 46,XY gives streak gonads and a female phenotype (Swyer)"
  },
  {
    id: "T9-16", lec: "R1", lo: "LO1c", topic: "A uterus in 46,XY: which cell failed", priority: "must", difficulty: "medium",
    stem: "A 46,XY fetus develops a uterus despite having functioning testosterone-producing Leydig cells. Dysfunction of which cells may explain this finding?",
    options: [
      "The Sertoli cells within the fetal testes",
      "The germ cells within the seminiferous cords",
      "The Leydig cells in the testicular interstitium",
      "The theca cells surrounding ovarian follicles",
      "The granulosa cells within ovarian follicles"
    ],
    answer: 0,
    explanation: "This question is built to test whether the two testicular cell types can be dissociated, and the stem does the dissociating for you: testosterone production is intact, so the Leydig cells are working, yet a uterus is present. A uterus means the Müllerian duct failed to regress, and the hormone responsible for regressing it is anti-Müllerian hormone from the Sertoli cells. So Sertoli function must be the defect — either absent AMH or an unresponsive AMH receptor — and the result is a 46,XY individual with normally virilized Wolffian derivatives and external genitalia, because testosterone and DHT are unaffected, alongside retained Müllerian structures. Germ cells populate the gonad and are required for fertility, but they do not secrete the duct-regressing signal, so their loss would not produce a uterus. The Leydig cells are explicitly stated to be functioning. Theca and granulosa cells are ovarian and are not present in a fetus whose testes contain Leydig cells.",
    ref: "TBL9 Q16 · Repro-1 · LO1c · Uterus in 46,XY with intact testosterone = failure of Sertoli AMH (or its receptor); Wolffian structures and external genitalia still virilize"
  },
  {
    id: "T9-17", lec: "R1", lo: "LO1c", topic: "DHT and the genital tubercle", priority: "must", difficulty: "hard",
    stem: "A 15-year-old with a 46,XY karyotype is evaluated for undervirilized external genitalia. Imaging reveals bilateral testes and an absence of Müllerian structures. Laboratory investigations demonstrate normal testosterone concentrations but markedly reduced dihydrotestosterone concentrations. Which embryological structure is most directly affected by this hormonal deficiency?",
    options: [
      "Genital tubercle, which normally develops into the penis",
      "Wolffian duct, which normally develops into the epididymis",
      "Müllerian duct, which normally develops into the fallopian tubes",
      "Urogenital ridge, which normally develops into the fetal gonads",
      "Mesonephric tubules, which normally develop into efferent ductules"
    ],
    answer: 0,
    explanation: "A normal testosterone with a markedly low DHT identifies 5α-reductase deficiency, and the value of this question is that it forces you to assign each structure to the correct androgen. Testosterone itself maintains the Wolffian duct, producing a normal epididymis, vas deferens and seminal vesicles — which is why those are intact here. Dihydrotestosterone, made from testosterone by 5α-reductase in the target tissue, is the androgen required for the external genitalia and the prostate: it acts on the genital tubercle to form the penis, and on the urogenital folds and swellings to form the penile urethra and scrotum. Lose DHT and the tubercle develops incompletely, giving the undervirilized external genitalia described, with internal male structures preserved. The absence of Müllerian structures confirms Sertoli AMH was normal, so option (c) is excluded by the stem; the Müllerian duct is unaffected by androgen either way. The urogenital ridge forms before any hormone acts, and the mesonephric tubules, like the rest of the Wolffian system, answer to testosterone rather than DHT.",
    ref: "TBL9 Q18 · Repro-1 · LO1c · Testosterone → Wolffian duct; DHT (via 5α-reductase) → genital tubercle, penile urethra, scrotum and prostate. 5α-reductase deficiency spares internal structures"
  }
);
