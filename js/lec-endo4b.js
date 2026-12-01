/* =====================================================================
   Endo 4 — BATCH 2 (lec "N4")  ids N4-11 … N4-20
   Dr. Maiyon Park · Pathophysiology 5160
   Batch 1 took: PTH on Ca vs phosphate, ionized calcium as the regulated
   variable, PTH → RANKL → osteoclast, vitamin D resistance, post-surgical
   hypoparathyroidism, rickets vs osteomalacia, C peptide, the K⁺ channel
   with diazoxide and sulfonylurea, protein meal and glucagon, why type 2
   spares ketoacidosis.
   TBL9 Q1–7 and Q11–14 took PTH on bone, secondary hyperparathyroidism in
   renal failure, calcium entry and insulin exocytosis, insulin's anabolic
   profile, calcitriol at the intestine, primary hyperparathyroidism, the
   fasting liver, type 2 diagnosis, calcitonin on the osteoclast, the
   two-step vitamin D activation and GLUT-4 translocation.
   Left open, and used here:
   LO1a/b PTH's Gs/cAMP signalling; remodelling balance           → 16, 18
   LO1c   calcitriol's renal and bone actions, beyond the gut     → 17
   LO2a   insulin and potassium; what modifies insulin secretion  → 11, 14
   LO2b/c somatostatin restraining both islet hormones            → 15
   LO2d   DKA's acid–base picture; the insulin/C-peptide course of
          type 2; complications; acanthosis nigricans             → 12, 13, 19, 20
   Figures: 11 electrolytes · 12 DKA chemistry · 13 type 2 time course ·
            18 remodelling table
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N4-11", lec: "N4", lo: "LO2a", topic: "Insulin moves potassium, not only glucose", figure: "n4K", priority: "must", difficulty: "hard",
    caption: "Presenting chemistry in a 19-year-old with new type 1 diabetes.",
    stem: "A 19-year-old presents with new type 1 diabetes. His glucose is 486 mg/dL and his serum potassium is 5.9 mEq/L despite several days of heavy osmotic diuresis that has depleted his total body potassium. Which action of insulin best explains why his measured serum potassium is high?",
    options: [
      "Insulin normally drives potassium into cells through the Na⁺-K⁺ ATPase, so insulin deficiency leaves potassium outside the cell even when total body stores are low",
      "Insulin normally drives potassium out of cells into the plasma, so insulin deficiency traps potassium intracellularly and the raised serum value must be a haemolysed sample",
      "Insulin has no effect on potassium, so the raised value reflects the osmotic diuresis alone, which concentrates potassium in the plasma as water is lost",
      "Insulin normally stimulates renal potassium excretion, so insulin deficiency reduces urinary loss and the raised serum potassium reflects renal retention",
      "Insulin normally inhibits the Na⁺-K⁺ ATPase, so its absence accelerates the pump and shifts potassium into the extracellular fluid where it is measured"
    ],
    answer: 0,
    explanation: "Insulin moves both glucose and potassium into cells, and the second action is easy to forget until it matters. Insulin promotes potassium uptake into cells via the Na⁺-K⁺ ATPase, which is one of the ways it lowers serum potassium alongside lowering glucose, amino acids, fatty acids and ketoacids. In type 1 diabetes the near-absolute insulin deficiency reduces cellular uptake of both glucose and potassium, giving hyperglycemia and hyperkalemia together. The clinically important trap is the one the stem sets up: the osmotic diuresis has been flushing potassium out for days, so total body potassium is depleted even though the measured serum level is high, because the potassium that remains is sitting outside the cells. Giving insulin reverses that distribution rapidly and the serum level can fall steeply. Option (b) reverses the direction of insulin's effect and then dismisses a coherent result as artefact. Option (c) denies the effect entirely. Options (d) and (e) misstate insulin's renal and pump actions.",
    ref: "Endo-4 · LO2a · Insulin drives K⁺ into cells via Na⁺-K⁺ ATPase; deficiency gives hyperglycemia with hyperkalemia even when osmotic diuresis has depleted total body K⁺"
  },
  {
    id: "N4-12", lec: "N4", lo: "LO2d", topic: "Reading the acid–base picture in DKA", figure: "n4DKA", priority: "must", difficulty: "hard",
    caption: "Arterial blood gas and chemistry on arrival.",
    stem: "A 22-year-old with type 1 diabetes arrives drowsy and breathing deeply, with a fruity odour on the breath. Her pH is 7.08, bicarbonate 6 mEq/L, glucose 540 mg/dL, sodium 134 mEq/L and chloride 96 mEq/L. Which statement best explains the acid–base disturbance?",
    options: [
      "A high anion gap metabolic acidosis from ketoacid production, with lactic acidosis from anaerobic metabolism contributing, driven by unrestrained lipolysis in insulin deficiency",
      "A normal anion gap metabolic acidosis from bicarbonate loss in the osmotic diuresis, since ketones are excreted in urine rather than accumulating in the plasma",
      "A respiratory acidosis caused by the depressed conscious level, with the deep breathing representing an inadequate compensatory effort by the respiratory system",
      "A metabolic alkalosis masked by the low pH, since the ketoacids are weak acids that cannot lower bicarbonate to this degree without a coexisting vomiting illness",
      "A high anion gap metabolic acidosis caused by the hyperglycemia itself, since glucose is an unmeasured anion that widens the calculated gap in direct proportion to its plasma concentration"
    ],
    answer: 0,
    explanation: "Work the gap: sodium 134 minus chloride 96 minus bicarbonate 6 leaves 32, well above normal, so this is a high anion gap metabolic acidosis, and the unmeasured anions are ketoacids. The mechanism is insulin deficiency, which removes the restraint on lipolysis; the liberated fatty acids are converted to ketone bodies, producing diabetic ketoacidosis, and the acetone accounts for the fruity odour described as a first manifestation of type 1 diabetes. The lecture adds that lactic acidosis from anaerobic glucose metabolism contributes to the gap as well. Her deep breathing is the respiratory compensation for the metabolic acidosis, not a primary respiratory problem, which excludes option (c). Option (b) is excluded by the calculated gap, which is wide rather than normal. Option (d) is excluded by the bicarbonate of 6. Option (e) misidentifies the unmeasured anion: glucose is uncharged and does not contribute to the anion gap, although it does drive the osmotic diuresis and the severe hypovolemia that accompanies the picture.",
    ref: "Endo-4 · LO2d · DKA: insulin deficiency → lipolysis → ketone bodies → high anion gap metabolic acidosis, with lactic acidosis contributing; fruity acetone odour, osmotic diuresis, severe hypovolemia"
  },
  {
    id: "N4-13", lec: "N4", lo: "LO2d", topic: "Insulin is high before it is low", figure: "n4T2course", priority: "must", difficulty: "hard",
    caption: "Fasting glucose, insulin and C peptide followed over fifteen years in one patient with type 2 diabetes.",
    stem: "A patient with type 2 diabetes is followed for fifteen years. Early on, his fasting insulin and C peptide are both well above the reference range while his glucose is only mildly raised; fifteen years later his glucose is much higher while insulin and C peptide have fallen below normal. Which account best explains this course?",
    options: [
      "Peripheral insulin resistance initially demands increased insulin production, so insulin and C peptide rise; the β cells are eventually damaged by that excess demand and fail",
      "The patient was initially misdiagnosed and has type 1 diabetes, since a fall in insulin and C peptide over time can only reflect autoimmune destruction of the β cells",
      "The early elevation reflects exogenous insulin treatment, since only injected insulin can raise the measured insulin concentration above the reference range in diabetes",
      "Insulin and C peptide fall because the assay cross-reacts with the rising glucose concentration, so the apparent decline is analytical rather than a real loss of β-cell output",
      "The early rise reflects increased hepatic clearance of insulin, and the later fall reflects restoration of normal clearance once insulin resistance has fully developed"
    ],
    answer: 0,
    explanation: "Type 2 diabetes is a disorder of insulin sensitivity rather than of insulin production, and that is why its natural history has two phases. Insulin resistance in peripheral organs, compounded by defects in receptors or signalling pathways, means a given amount of insulin achieves less, so the β cells compensate by secreting more — giving the elevated insulin and elevated C peptide of the early stage, with glucose held nearly in range. Because C peptide is secreted in equimolar amounts with endogenous insulin, its elevation confirms the insulin is the patient's own rather than injected, which answers option (c). Over years the β cells are damaged by that excessive demand and fail to produce insulin as the disease progresses, so both insulin and C peptide fall while glucose climbs. Option (b) misreads this as type 1, where the deficiency is near-absolute and autoimmune from the outset rather than appearing after fifteen years of hypersecretion. Options (d) and (e) propose analytical and clearance explanations that the parallel movement of insulin and C peptide does not support.",
    ref: "Endo-4 · LO2d · Type 2: insulin resistance → compensatory ↑insulin and ↑C peptide early; β cells fail under excess demand → both fall as disease progresses. C peptide marks endogenous insulin"
  },
  {
    id: "N4-14", lec: "N4", lo: "LO2b", topic: "β-cell insulin secretion chain (GLUT-2 → K⁺-ATP)", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the β-cell glucose-stimulated insulin secretion chain in order, from glucose entry to exocytosis. Then state which step a sulfonylurea and diazoxide each act on, and in which direction.",
    recall: "Glucose → GLUT-2 → glucokinase → metabolism → ↑ATP/ADP → ATP-sensitive K⁺ channel closes → depolarization → voltage-gated Ca²⁺ channels open → Ca²⁺ influx → insulin exocytosis\nSulfonylurea closes the K⁺-ATP channel → ↑insulin\nDiazoxide holds the K⁺-ATP channel open → ↓insulin",
    answer: 0,
    explanation: "The K⁺-ATP channel is the link between metabolism and membrane voltage: ATP from glucose closes it, K⁺ stops leaving, and the cell depolarizes enough to open voltage-gated Ca²⁺ channels. Drugs act at that same channel, which is why a sulfonylurea can cause hypoglycemia and diazoxide treats an insulinoma. Common slip: saying ATP opens the K⁺ channel, or that diazoxide blocks glucose entry.",
    ref: "Endo-4 · LO2b · GLUT-2 → ATP → K⁺-ATP closes → depolarize → Ca²⁺ in → insulin. Sulfonylurea closes the channel; diazoxide holds it open"
  },
  {
    id: "N4-15", lec: "N4", lo: "LO2a / LO2c", topic: "Islet cells and secretion modifiers", type: "recall", priority: "must", difficulty: "medium",
    stem: "Name the three main islet cell types with their approximate share, hormone and main stimulus. Then list two factors that increase and two that decrease insulin secretion.",
    recall: "β (≈65%) → insulin; ↑glucose (also amino acids)\nα (≈20%) → glucagon; ↓glucose, ↑amino acids (protein meal)\nδ (≈10%) → somatostatin; inhibits both insulin and glucagon\n↑Insulin: hyperglycemia, GH, cortisol (β agonists also ↑)\n↓Insulin: hypoglycemia, somatostatin (α agonists also ↓)",
    answer: 0,
    explanation: "Somatostatin is a paracrine brake on both neighbours, so a δ-cell tumour lowers insulin and glucagon together. A protein meal raises glucagon as well as insulin so that the insulin released for the amino acids does not drop glucose. GH and cortisol raise insulin secretion indirectly by opposing insulin's action and raising glucose. Common slip: having somatostatin inhibit glucagon but stimulate insulin.",
    ref: "Endo-4 · LO2a/LO2c · β 65% insulin, α 20% glucagon, δ 10% somatostatin (inhibits both). ↑insulin: glucose, GH, cortisol; ↓insulin: hypoglycemia, somatostatin"
  },
  {
    id: "N4-16", lec: "N4", lo: "LO1a / LO1b", topic: "PTH: arrow chain to calcium and phosphate", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the PTH response as an arrow chain from the stimulus to its effects on bone, kidney and (indirectly) gut. Include its signalling pathway and how it reaches the osteoclast. What happens to serum Ca²⁺ and phosphate?",
    recall: "↓Ionized Ca²⁺ → chief cells → PTH → Gs → cAMP\nBone: PTH receptor on osteoblasts → RANKL → osteoclast activation → resorption (releases Ca²⁺ + phosphate)\nKidney: ↑Ca²⁺ reabsorption; ↓phosphate reabsorption (phosphaturia); ↑1α-hydroxylase → calcitriol → ↑gut Ca²⁺ absorption\nNet: Ca²⁺ ↑, phosphate ↓",
    answer: 0,
    explanation: "PTH is a peptide acting through Gs and cAMP within minutes. Osteoclasts lack PTH receptors, so PTH works through osteoblasts, which signal with RANKL. Bone resorption releases phosphate as well as calcium, but the renal phosphaturia more than offsets it, which is why PTH excess gives hypophosphatemia. Ionized calcium, not total, is the regulated variable. Common slip: having PTH act directly on osteoclasts, or raising phosphate.",
    ref: "Endo-4 · LO1a/LO1b · ↓Ca²⁺ → PTH (Gs/cAMP) → osteoblast RANKL → osteoclasts; kidney ↑Ca²⁺ reabsorption, phosphaturia, ↑1α-hydroxylase. Net Ca²⁺ ↑, phosphate ↓"
  },
  {
    id: "N4-17", lec: "N4", lo: "LO1c", topic: "Vitamin D activation chain and actions", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write vitamin D's activation chain from skin to active hormone, naming the organ for each hydroxylation, which form is measured to assess stores, and what stimulates the final step. Then give calcitriol's effect on serum Ca²⁺ and phosphate and its receptor type.",
    recall: "7-dehydrocholesterol (skin, UV) or diet → cholecalciferol (D₃) → liver → 25-hydroxycholecalciferol (storage form, measured) → kidney 1α-hydroxylase (↑ by PTH, ↓phosphate) → 1,25-dihydroxycholecalciferol (calcitriol)\nCalcitriol → intracellular receptor → calbindin → ↑gut Ca²⁺ and phosphate absorption; ↑renal reabsorption of both; bone resorption + mineralization\nNet: Ca²⁺ ↑ and phosphate ↑",
    answer: 0,
    explanation: "The liver step is unregulated, so 25-hydroxycholecalciferol reflects stores; the renal 1α-hydroxylase is the controlled step. Calcitriol raises calcium and phosphate together, which is why vitamin D toxicity gives hypercalcemia with hyperphosphatemia, whereas PTH raises calcium but drops phosphate. Deficiency gives rickets in children and osteomalacia in adults. Common slip: measuring calcitriol to judge vitamin D stores.",
    ref: "Endo-4 · LO1c · Skin/diet D₃ → liver 25-OH → kidney 1α-hydroxylase (PTH) → calcitriol → calbindin. Raises Ca²⁺ and phosphate together"
  },
  {
    id: "N4-18", lec: "N4", lo: "LO1b", topic: "Who stimulates resorption and who stops it", figure: "n4Remodel", priority: "should", difficulty: "medium",
    stem: "Bone is continuously remodelled, with roughly 5 to 10% of the adult skeleton replaced each year. A patient has a condition in which bone resorption consistently exceeds formation. Which set of hormonal influences on remodelling is correctly stated?",
    options: [
      "Resorption is stimulated by PTH and by calcitriol and inhibited by calcitonin, so a sustained excess of the first two or a deficiency of the last shifts the balance",
      "Resorption is stimulated by calcitonin and inhibited by PTH and calcitriol, so the imbalance described would follow from a deficiency of parathyroid hormone",
      "Resorption is stimulated by PTH alone, with calcitriol and calcitonin both acting purely on the intestine and having no influence on the remodelling balance",
      "Resorption is stimulated by calcitriol and inhibited by PTH, since PTH's only skeletal action is the direct stimulation of osteoblasts to lay down new bone",
      "Remodelling is not under hormonal control; the 5 to 10% annual turnover is determined solely by mechanical loading of the skeleton and is unaffected by any of the calcium-regulating hormones"
    ],
    answer: 0,
    explanation: "Remodelling is the replacement of old bone with new, and resorption is an essential part of maintaining proper bone density rather than a purely destructive process: osteoclasts break down old bone and osteoblasts form new bone, with roughly 5 to 10% of the adult skeleton turned over each year. The hormonal influences are stated directly — bone resorption is stimulated by PTH and by 1,25-dihydroxycholecalciferol, and inhibited by calcitonin. This is why chronically raised PTH produces the osteoporosis of primary hyperparathyroidism and the renal osteodystrophy of secondary hyperparathyroidism, and why calcitonin is used where resorption is excessive. Option (b) reverses every direction. Option (c) ignores calcitriol's and calcitonin's skeletal actions. Option (d) reverses PTH, and although PTH does directly stimulate osteoblasts to form new bone, its net effect in sustained excess is resorptive, signalling osteoclasts through the RANKL pathway. Option (e) denies hormonal control altogether.",
    ref: "Endo-4 · LO1b · Remodelling ~5–10%/year; resorption stimulated by PTH and calcitriol, inhibited by calcitonin. Osteoclasts resorb, osteoblasts form; PTH reaches osteoclasts via RANKL on osteoblasts"
  },
  {
    id: "N4-19", lec: "N4", lo: "LO1d", topic: "Parathyroid disorders: arrow table", type: "recall", priority: "must", difficulty: "medium",
    stem: "Give serum Ca²⁺, phosphate and PTH arrows for primary hyperparathyroidism, secondary hyperparathyroidism of chronic kidney disease, and hypoparathyroidism after thyroidectomy, with the key clinical clue of each.",
    recall: "Primary hyperPTH (adenoma): Ca²⁺ ↑, phosphate ↓, PTH ↑ — stones, bones, constipation\nSecondary hyperPTH (CKD): Ca²⁺ ↓ or normal, phosphate ↑, PTH ↑↑ — failing kidney retains phosphate and makes little calcitriol; all four glands hyperplastic\nHypoparathyroidism (post-thyroidectomy): Ca²⁺ ↓, phosphate ↑, PTH ↓ — perioral numbness, carpal spasm (tetany)",
    answer: 0,
    explanation: "In primary disease PTH is autonomous, so calcium rises and phosphaturia drops phosphate. In CKD the gland is responding appropriately to low calcium and high phosphate; the kidney cannot excrete phosphate or make calcitriol, so PTH rises without fixing either. Removing the parathyroids with the thyroid leaves low calcium and high phosphate, with neuromuscular irritability. Common slip: predicting low phosphate in secondary hyperparathyroidism.",
    ref: "Endo-4 · LO1d · Primary hyperPTH: Ca ↑ P ↓ PTH ↑. CKD secondary: Ca ↓ P ↑ PTH ↑↑. HypoPTH: Ca ↓ P ↑ PTH ↓ (tetany)"
  },
  {
    id: "N4-20", lec: "N4", lo: "LO2d", topic: "Type 1 vs type 2 diabetes and DKA", type: "recall", priority: "must", difficulty: "medium",
    stem: "Contrast type 1 and type 2 diabetes: mechanism, insulin and C-peptide levels, ketoacidosis risk and why, typical onset, and one skin sign of insulin resistance. Then list the DKA lab picture.",
    recall: "Type 1: autoimmune β-cell destruction; insulin and C-peptide ↓↓; DKA prone (no insulin → unopposed lipolysis and ketogenesis); young, abrupt onset\nType 2: insulin resistance; insulin and C-peptide ↑ early, ↓ late; rarely DKA (residual insulin suppresses ketogenesis); ≥45, obesity, gradual, strong family history; acanthosis nigricans\nDKA: glucose ↑, ketones, ↑anion-gap metabolic acidosis (↓HCO₃⁻, deep rapid breathing), serum K⁺ high-normal or ↑ but total-body K⁺ depleted",
    answer: 0,
    explanation: "Ketoacidosis needs near-absent insulin, because even small amounts of insulin restrain lipolysis and hepatic ketogenesis; that is why type 2 usually presents without it. Insulin drives K⁺ into cells, so insulin lack and acidosis shift K⁺ out, hiding total-body depletion from osmotic diuresis — insulin treatment then drops K⁺. Type 2 is often found on screening, with acanthosis nigricans, candida vaginitis or blurry vision. Common slip: reading a high serum K⁺ in DKA as total-body excess.",
    ref: "Endo-4 · LO2d · Type 1: no insulin or C-peptide, DKA. Type 2: resistance, ↑insulin early, rarely DKA, acanthosis. DKA: anion-gap acidosis, ketones, ↑serum K⁺ with total-body depletion"
  }
);

(() => {
  Object.assign(FIGS, {
    n4K: FTABLE(["Test", "Value", "Reference"], [
      ["Glucose", "<b>486 mg/dL</b>", "70–100"],
      ["Potassium", "<b>5.9 mEq/L</b>", "3.5–5.0"],
      ["Sodium", "132 mEq/L", "135–145"],
      ["Urine output", "Markedly increased for several days", "—"],
      ["Estimated total body K⁺", "<b>Depleted</b>", "—"]
    ]),
    n4DKA: FTABLE(["Test", "Value", "Reference"], [
      ["pH", "<b>7.08</b>", "7.35–7.45"],
      ["Bicarbonate", "<b>6 mEq/L</b>", "22–28"],
      ["Sodium", "134 mEq/L", "135–145"],
      ["Chloride", "96 mEq/L", "98–106"],
      ["Glucose", "540 mg/dL", "70–100"],
      ["Respiration", "Deep and rapid", "—"],
      ["Breath", "Fruity odour", "—"]
    ]),
    n4T2course: LINECHART({
      xMin: 0, xMax: 15, yMin: 0, yMax: 220, xLabel: "Years since diagnosis", yLabel: "% of the upper reference limit",
      xTicks: [[0, "0"], [3, "3"], [6, "6"], [9, "9"], [12, "12"], [15, "15"]],
      yTicks: [[0, "0"], [50, "50"], [100, "100"], [150, "150"], [200, "200"]],
      series: [
        { pts: [[0,106],[3,118],[6,134],[9,158],[12,182],[15,205]], color: "var(--n4)", label: "Fasting glucose", width: 2.8 },
        { pts: [[0,186],[3,178],[6,150],[9,118],[12,86],[15,62]], color: "var(--n1)", label: "Fasting insulin", width: 2.4 },
        { pts: [[0,180],[3,172],[6,146],[9,114],[12,83],[15,60]], color: "var(--n2)", label: "C peptide", dash: "7 5", width: 2.2 }
      ]
    }),
    n4Remodel: FTABLE(["", "Osteoclast", "Osteoblast"], [
      ["Role in remodelling", "Breaks down old bone (resorption)", "Forms new bone"],
      ["Annual turnover in the adult", "~5–10% of the skeleton", "~5–10% of the skeleton"],
      ["Carries the PTH receptor", "No — reached indirectly via RANKL", "<b>Yes</b>"]
    ])
  });
})();


/* =====================================================================
   Endo 4 — BATCH 3 (lec "N4")  ids N4-21 … N4-26
   Memory-recall MCQs (short stems, 5 options), added on request.
   Explanation = core reason, then "The other options fail:" rule-outs; ref ends with
   the High-Yield Takeaway. Correct option sits at a balanced index (answer
   is not always 0 in this block); the quiz still shuffles display order.
   N4-21  LO2a               Islet share of the pancreas
   N4-22  LO1b               Source and stimulus of calcitonin
   N4-23  LO1c               Vitamin D₃ vs D₂ and their sources
   N4-24  LO1c / LO1d        FGF23 on the kidney
   N4-25  LO2a / LO2b        GLUT-2 vs GLUT-4
   N4-26  LO2b / LO2d        Why sulfonylureas need β cells
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N4-21", lec: "N4", lo: "LO2a", topic: "Islet share of the pancreas", priority: "should", difficulty: "easy",
    stem: "Islets of Langerhans make up roughly what share of the pancreatic mass, and which islet cell predominates?",
    options: [
      "About 20%, with α cells (≈65%) predominating",
      "About 1–2%, with α cells (≈65%) predominating over β cells",
      "About 50%, with δ cells (≈65%) predominating",
      "About 10%, with β cells (≈20%) predominating",
      "About 1–2%, with β cells (≈65%) predominating"
    ],
    answer: 4,
    explanation: "Endocrine islets are only 1–2% of the pancreas. Within them β cells (≈65%) secrete insulin, α cells (≈20%) glucagon, δ cells (≈10%) somatostatin, and other cells pancreatic polypeptide. The other options fail: islets are a tiny fraction of the gland, not 10–50%; α cells are ≈20%, δ cells ≈10%, and β cells ≈65%, not 20%.",
    ref: "Endo-4 · LO2a · Islets = 1–2% of pancreas: β 65% (insulin) · α 20% (glucagon) · δ 10% (somatostatin) · PP cells (rest)."
  },
  {
    id: "N4-22", lec: "N4", lo: "LO1b", topic: "Source and stimulus of calcitonin", priority: "must", difficulty: "easy",
    stem: "Calcitonin is secreted by which cells, and what is its main stimulus?",
    options: [
      "Chief cells of the parathyroid glands, in response to a fall in serum Ca²⁺",
      "Thyroid follicular cells, in response to TSH released from the anterior pituitary",
      "Parafollicular C cells of the thyroid, in response to a fall in serum Ca²⁺",
      "Parafollicular C cells of the thyroid, in response to a rise in serum Ca²⁺",
      "Parathyroid chief cells, in response to a rise in serum phosphate"
    ],
    answer: 3,
    explanation: "Parafollicular C cells of the thyroid secrete calcitonin when serum calcium rises; it lowers Ca²⁺ by inhibiting osteoclasts and increasing renal Ca²⁺ and phosphate excretion. The other options fail: parathyroid chief cells make PTH in response to low ionized Ca²⁺; follicular cells make T₄/T₃ under TSH; a fall in Ca²⁺ stimulates PTH, not calcitonin.",
    ref: "Endo-4 · LO1b · Chief cells (4 parathyroids) → PTH when ionized Ca²⁺ ↓. Thyroid C cells → calcitonin when Ca²⁺ ↑ (inhibits osteoclasts)."
  },
  {
    id: "N4-23", lec: "N4", lo: "LO1c", topic: "Vitamin D₃ vs D₂ and their sources", priority: "should", difficulty: "easy",
    stem: "Which statement about the forms of vitamin D is correct?",
    options: [
      "Ergocalciferol (D₂) is the animal form made in skin from 7-dehydrocholesterol; cholecalciferol (D₃) is the plant form",
      "Calcitriol is 25-hydroxycholecalciferol, the active form made by 25-hydroxylation in the liver",
      "Cholecalciferol (D₃) is the animal form made in skin from 7-dehydrocholesterol; ergocalciferol (D₂) is the plant form",
      "25-Hydroxylation takes place in the kidney and 1α-hydroxylation then follows in the liver",
      "UV light converts 7-dehydrocholesterol directly into calcitriol in the skin, so no hepatic or renal hydroxylation is needed"
    ],
    answer: 2,
    explanation: "Cholecalciferol (vitamin D₃) comes from the diet or is made in skin from 7-dehydrocholesterol; ergocalciferol (D₂) is the plant form. The liver makes 25-hydroxycholecalciferol and the kidney's 1α-hydroxylase makes active 1,25-dihydroxycholecalciferol (calcitriol). The other options fail: the first option swaps D₂ and D₃; calcitriol is 1,25-dihydroxy, not 25-hydroxy; the hydroxylation organs are liver then kidney, not the reverse; skin makes only cholecalciferol.",
    ref: "Endo-4 · LO1c · 7-Dehydrocholesterol (skin) → D₃ cholecalciferol (animal; D₂ ergocalciferol = plant) → liver 25-OH → kidney 1α-OH → calcitriol."
  },
  {
    id: "N4-24", lec: "N4", lo: "LO1c / LO1d", topic: "FGF23 on the kidney", priority: "nice", difficulty: "easy",
    stem: "FGF23, released from bone (osteocytes) when phosphate is high, has which effects on the kidney?",
    options: [
      "It inhibits proximal Na⁺–phosphate reabsorption and suppresses 1α-hydroxylase, lowering calcitriol",
      "It stimulates proximal Na⁺–phosphate reabsorption and 1α-hydroxylase, raising calcitriol and phosphate",
      "It inhibits phosphate reabsorption but stimulates 1α-hydroxylase, exactly as PTH does",
      "It increases distal Ca²⁺ reabsorption through calbindin and has no effect on phosphate",
      "It activates renal 25-hydroxylase, increasing the storage form of vitamin D in plasma"
    ],
    answer: 0,
    explanation: "FGF23 is a phosphaturic hormone: it reduces proximal tubular Na⁺–phosphate cotransport and suppresses renal 1α-hydroxylase, so phosphate excretion rises and calcitriol (and therefore gut phosphate absorption) falls. The other options fail: the first option is the reverse of FGF23's action; PTH stimulates 1α-hydroxylase while FGF23 suppresses it; calbindin is a calcitriol-induced gut protein; 25-hydroxylation is hepatic.",
    ref: "Endo-4 · LO1c/LO1d · FGF23 (bone) = phosphaturic: ↓ NaPi reabsorption + ↓ 1α-hydroxylase → ↓ phosphate and ↓ calcitriol. PTH shares the phosphaturia but ↑ 1α-hydroxylase."
  },
  {
    id: "N4-25", lec: "N4", lo: "LO2a / LO2b", topic: "GLUT-2 vs GLUT-4", priority: "must", difficulty: "easy",
    stem: "Which pairing of glucose transporter, location and insulin dependence is correct?",
    options: [
      "GLUT-4 — pancreatic β cell — insulin-independent glucose sensor for insulin release",
      "GLUT-2 — pancreatic β cell — insulin-independent, lets the β cell sense blood glucose",
      "GLUT-2 — skeletal muscle and adipose tissue — inserted into the membrane by insulin",
      "GLUT-4 — skeletal muscle and adipose tissue — always in the membrane, insulin-independent",
      "GLUT-2 — pancreatic α cell — opened by glucagon to trigger its own release"
    ],
    answer: 1,
    explanation: "GLUT-2 lets glucose enter the β cell in proportion to its blood level without insulin, starting the ATP → K⁺-ATP channel closure → depolarization → Ca²⁺ influx chain. GLUT-4 is the insulin-regulated transporter that insulin inserts into muscle and adipose membranes. The other options fail: the β-cell sensor is GLUT-2, not GLUT-4; muscle and fat use insulin-dependent GLUT-4, not GLUT-2; GLUT-4 is held in vesicles until insulin acts; glucagon does not open GLUT-2.",
    ref: "Endo-4 · LO2a/LO2b · GLUT-2 = β-cell glucose sensor, insulin-independent. GLUT-4 = muscle/adipose, inserted by insulin (fails in insulin resistance)."
  },
  {
    id: "N4-26", lec: "N4", lo: "LO2b / LO2d", topic: "Why sulfonylureas need β cells", priority: "must", difficulty: "easy",
    stem: "Why are sulfonylureas used for type 2 diabetes but ineffective in type 1?",
    options: [
      "They close β-cell K⁺-ATP channels to release insulin, so they need surviving β cells",
      "They sensitize GLUT-4 in muscle and adipose, which is absent in type 1 diabetes",
      "They open β-cell K⁺-ATP channels, which are already fully open in type 1 diabetes",
      "They act directly on the insulin receptor, which is down-regulated in type 1 diabetes",
      "They inhibit glucagon from α cells, which are destroyed alongside β cells in type 1"
    ],
    answer: 0,
    explanation: "Sulfonylureas bind the sulfonylurea receptor on the β-cell ATP-sensitive K⁺ channel and close it as ATP does, depolarizing the cell and opening Ca²⁺ channels so insulin is released. Type 1 diabetes destroys the β cells, leaving nothing to stimulate. The other options fail: sulfonylureas act on β cells, not GLUT-4 or the insulin receptor; opening the channel is diazoxide's action, which blocks insulin release; type 1 destroys β cells, not α cells.",
    ref: "Endo-4 · LO2b/LO2d · Same K⁺-ATP channel, opposite actions: sulfonylurea closes it (↑ insulin; type 2) · diazoxide holds it open (↓ insulin; insulinoma)."
  }
);
