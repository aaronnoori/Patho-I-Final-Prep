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
    id: "N4-14", lec: "N4", lo: "LO2a", topic: "What else changes insulin secretion", priority: "should", difficulty: "hard",
    stem: "A patient with acromegaly and a second patient on long-term high-dose glucocorticoids are both found to have fasting insulin concentrations above the reference range, despite neither receiving any treatment that stimulates the pancreas. Which explanation is most consistent with the regulation of insulin secretion described in the lecture?",
    options: [
      "Growth hormone and cortisol both increase insulin secretion, and both also oppose insulin's action, so the raised insulin reflects a response to the hyperglycemia they cause",
      "Growth hormone and cortisol both inhibit insulin secretion, so the raised insulin must indicate a coexisting insulinoma in each of these two patients",
      "Growth hormone and cortisol act only on the liver, so insulin secretion is unaffected and the raised measurements reflect reduced hepatic clearance of insulin",
      "Growth hormone and cortisol stimulate somatostatin release from the δ cells, and somatostatin in turn increases insulin output from the neighbouring β cells",
      "Growth hormone and cortisol are α agonists at the β cell, and α-adrenergic stimulation is the principal pathway by which the transport of insulin into target cells is promoted"
    ],
    answer: 0,
    explanation: "Insulin secretion answers to more than glucose. The lecture lists hyperglycemia, growth hormone and cortisol as factors that increase insulin secretion, and hypoglycemia and somatostatin as factors that decrease it; it adds that β agonists promote transport of insulin into the cell while α agonists inhibit it. Growth hormone and cortisol both belong on the stimulatory list and both are also counter-regulatory hormones that oppose insulin's action in the periphery, raising blood glucose — GH by inhibiting glucose utilisation and promoting the use of fat, cortisol by driving gluconeogenesis and reducing adipose insulin sensitivity. The result in acromegaly and in glucocorticoid excess is the same: insulin resistance with a compensatory rise in insulin, which is why glucose intolerance accompanies both. Option (b) inverts the listed direction. Option (c) ignores the direct secretory effect. Option (d) reverses somatostatin, which inhibits. And option (e) reverses the adrenergic rule as well as miscasting the two hormones.",
    ref: "Endo-4 · LO2a · ↑insulin secretion: hyperglycemia, GH, cortisol. ↓insulin secretion: hypoglycemia, somatostatin. β agonists promote insulin transport into cells, α agonists inhibit it"
  },
  {
    id: "N4-15", lec: "N4", lo: "LO2a / LO2c", topic: "The islet cell that restrains both neighbours", priority: "should", difficulty: "medium",
    stem: "A tumour arising from the delta cells of the islets of Langerhans secretes large amounts of their normal product. Which combination of effects on the other two major islet hormones is expected, and why?",
    options: [
      "Both insulin and glucagon fall, because somatostatin from the δ cells inhibits the secretion of each of them",
      "Insulin falls and glucagon rises, because somatostatin inhibits the β cell while relieving the inhibition that insulin normally exerts on the α cell",
      "Both insulin and glucagon rise, because somatostatin is the principal stimulus to islet secretion and acts on the β and α cells in parallel",
      "Insulin rises and glucagon falls, because somatostatin acts as a glucose-sensing signal that mimics the fed state within the islet",
      "Neither changes, because somatostatin from the δ cells acts only on the anterior pituitary to inhibit growth hormone and has no action within the islet"
    ],
    answer: 0,
    explanation: "The islets of Langerhans make up only 1 to 2% of pancreatic mass but contain four cell types: β cells, about 65%, secreting insulin; α cells, about 20%, secreting glucagon; δ cells, about 10%, secreting somatostatin; and other cells secreting pancreatic polypeptide. Somatostatin appears on the inhibitory list for both of the major islet hormones — the lecture names it among the factors that decrease insulin secretion and among those that inhibit glucagon secretion — so a δ-cell tumour suppresses both. Option (b) is a tempting partial truth, since insulin does inhibit glucagon, but it ignores somatostatin's direct inhibition of the α cell. Options (c) and (d) reverse the direction. Option (e) confines somatostatin to the hypothalamic role it also has, where it inhibits GH release from the anterior pituitary; the same peptide is made locally by δ cells and acts within the islet, which is a good illustration of one molecule acting as a hormone in one setting and a paracrine in another.",
    ref: "Endo-4 · LO2a/LO2c · Islet cells: β 65% insulin, α 20% glucagon, δ 10% somatostatin. Somatostatin inhibits both insulin and glucagon secretion"
  },
  {
    id: "N4-16", lec: "N4", lo: "LO1a", topic: "How PTH's message gets inside the cell", priority: "should", difficulty: "medium",
    stem: "An investigator shows that PTH's effects on both bone and kidney are abolished in cells engineered to lack a particular G protein, and that the same effects can be reproduced in normal cells by a membrane-permeable analogue of a second messenger. Which mechanism does this identify, and what does it imply about PTH's classification?",
    options: [
      "PTH acts through a Gs protein and cyclic AMP, consistent with its being a peptide hormone acting at a cell-surface receptor",
      "PTH acts through a Gs protein and cyclic AMP, consistent with its being a steroid hormone that must first be converted at the cell surface before entering the nucleus",
      "PTH acts through an intracellular receptor and cyclic AMP, since peptide hormones cross the plasma membrane freely and bind receptors within the cytoplasm",
      "PTH acts through a receptor tyrosine kinase, and the second messenger result reflects an unrelated downstream branch of that same signalling cascade",
      "PTH acts through a nuclear receptor binding DNA directly, which is why its effects on bone and kidney take several days to become measurable"
    ],
    answer: 0,
    explanation: "PTH is a peptide, so it is water-soluble and cannot cross the plasma membrane; its receptor is therefore at the cell surface. The lecture states that PTH's actions on bone and kidney are direct and mediated by Gs protein and cAMP, which is exactly the experimental result described — remove the G protein and signalling fails, supply the second messenger and the response is restored. That classification carries through to the time course, because second messenger systems act within minutes, which fits PTH's role as the rapid responder to a fall in ionized calcium: the gland increases PTH within minutes of a fall in ECF calcium. Contrast this with the lipid-soluble hormones in the same system: calcitriol is a steroid-like hormone acting on an intracellular receptor to induce transcription of calbindin, a slower process taking hours. Option (b) misclassifies PTH as a steroid. Option (c) wrongly has a peptide crossing the membrane. Tyrosine kinase receptors belong to insulin and IGF, and nuclear receptors to the lipid-soluble group.",
    ref: "Endo-4 · LO1a · PTH is a peptide acting at a surface receptor through Gs and cAMP on bone and kidney — minutes, not hours; calcitriol instead acts on an intracellular receptor to induce calbindin"
  },
  {
    id: "N4-17", lec: "N4", lo: "LO1c", topic: "What calcitriol does away from the gut", priority: "should", difficulty: "hard",
    stem: "A patient receiving high-dose vitamin D supplementation develops hypercalcemia and hyperphosphatemia together. Which combination of calcitriol's actions best explains a rise in both ions at once, and how does it differ from the pattern produced by PTH?",
    options: [
      "Calcitriol increases intestinal absorption and renal reabsorption of both calcium and phosphate and stimulates bone resorption, whereas PTH raises calcium but is phosphaturic",
      "Calcitriol increases intestinal absorption of calcium only, so the hyperphosphatemia must have a separate cause, while PTH raises both ions together from bone",
      "Calcitriol acts solely on bone to release both ions, having no renal or intestinal action, whereas PTH acts solely on the intestine and raises calcium alone",
      "Calcitriol increases renal excretion of both ions, so hypercalcemia occurring together with hyperphosphatemia excludes vitamin D excess and points instead to primary hyperparathyroidism",
      "Calcitriol and PTH produce identical patterns, since calcitriol's actions are entirely mediated by its ability to stimulate PTH secretion from the parathyroid gland"
    ],
    answer: 0,
    explanation: "Calcitriol's main effect is at the intestine, where it induces the calcium-binding protein calbindin D and promotes absorption of dietary calcium and phosphate — note both ions. But it acts at two further sites: it increases reabsorption of calcium and phosphate by the kidney, and at bone it stimulates resorption of old bone while promoting mineralization of new bone. Every one of those actions moves calcium and phosphate in the same direction, which is why an excess raises both and why calcitriol is the hormone that supplies the raw material for mineralization. PTH behaves differently at the kidney: it increases calcium reabsorption but inhibits the Na⁺-phosphate cotransporter in the proximal tubule, causing phosphaturia, so primary hyperparathyroidism gives a high calcium with a low phosphate. Holding that contrast makes the laboratory patterns easy to separate. Option (b) truncates calcitriol's actions, option (c) swaps the two hormones' target organs, option (d) reverses the renal handling, and option (e) wrongly makes calcitriol act through PTH.",
    ref: "Endo-4 · LO1c · Calcitriol raises Ca²⁺ and phosphate together (intestinal absorption via calbindin, renal reabsorption, bone resorption plus mineralization); PTH raises Ca²⁺ but is phosphaturic"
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
    id: "N4-19", lec: "N4", lo: "LO2d", topic: "Where long-standing diabetes does its damage", priority: "must", difficulty: "medium",
    stem: "A 64-year-old man with poorly controlled type 2 diabetes of twenty years' duration has numbness affecting both feet and the fingertips of both hands in a symmetrical distribution, a painless ulcer under the first metatarsal head, and deteriorating vision. Which statement best accounts for this combination?",
    options: [
      "These are the characteristic systemic complications of diabetes: a glove and stocking peripheral neuropathy, foot ulceration from that neuropathy with vascular disease, and retinopathy",
      "These findings indicate a separate neurological disease, since diabetic complications are confined to the kidney and the large vessels and spare the peripheral nerves and the retina entirely",
      "The ulcer indicates that his neuropathy is purely motor, since a painless lesion can only arise where muscle weakness has altered the mechanics of weight bearing",
      "The visual deterioration reflects the osmotic effect of hyperglycemia on the lens alone, which is fully reversible within hours of correcting the blood glucose",
      "These complications occur only in type 1 diabetes, where insulin deficiency is absolute, so his diagnosis of type 2 diabetes should be revised to type 1"
    ],
    answer: 0,
    explanation: "The systemic complications of diabetes are a defined list and this patient has three of them. Peripheral neuropathy occurs in a glove and stocking pattern, affecting the most distal territory of the longest nerves first and symmetrically, which matches the feet and fingertips described. Foot ulceration follows from the combination of that peripheral neuropathy, which removes the protective pain that would otherwise prompt offloading, and vascular disease that impairs healing — which is why the ulcer is painless and sits over a pressure point. Diabetic retinopathy accounts for the failing vision and can progress to blindness. The fourth item on the list is cardiovascular disease, with diabetes a major risk factor for myocardial infarction. Options (b) and (e) deny that these complications belong to diabetes or to type 2 specifically, when type 2 is the commoner type and complications relate to duration and control. Option (c) misattributes a painless ulcer to motor neuropathy alone, and option (d) reduces retinopathy to a transient lens effect.",
    ref: "Endo-4 · LO2d · Diabetic complications: glove and stocking peripheral neuropathy, retinopathy progressing to blindness, foot ulcer from neuropathy plus vascular disease, and cardiovascular disease/MI risk"
  },
  {
    id: "N4-20", lec: "N4", lo: "LO2d", topic: "Signs that point to insulin resistance", priority: "should", difficulty: "medium",
    stem: "A 52-year-old woman with a BMI of 34 is noted to have velvety, thickened, hyperpigmented skin in the axillae and at the back of the neck. She also reports recurrent vaginal candidiasis and intermittently blurred vision. She has had no previous diagnosis. Which statement best interprets these findings?",
    options: [
      "They are recognised presenting features of type 2 diabetes, which is often asymptomatic and detected on screening, and she should have her glucose measured",
      "They are recognised presenting features of type 1 diabetes, and the absence of weight loss and ketoacidosis means the disease must be at a very early autoimmune stage",
      "Velvety hyperpigmented skin in the flexures is a feature of Addison disease, so the priority is to assess the hypothalamic–pituitary–adrenal axis rather than glucose",
      "Recurrent candidiasis and blurred vision are unrelated to glucose metabolism, so these findings should be investigated as three separate and independent problems",
      "These findings indicate established diabetic complications and therefore establish that her diabetes has been present for at least fifteen to twenty years"
    ],
    answer: 0,
    explanation: "Type 2 diabetes is often asymptomatic and detected by laboratory screening, so it frequently declares itself through findings like these rather than through the classic polyuria and polydipsia. Acanthosis nigricans — velvety hyperpigmentation of the skin in body folds — is listed among its presentations, along with candida infection, especially vaginitis, and blurry vision. Her age and BMI fit the typical profile, since type 2 develops at 45 or older, obesity is a risk factor, onset is gradual and there is a strong link to family history. The appropriate next step is simply to measure her glucose. Option (b) misassigns the picture to type 1, which presents more abruptly, typically in younger and leaner patients, with weight loss and a tendency to ketoacidosis. Option (c) confuses two kinds of hyperpigmentation: Addison disease darkens elbows, knuckles, nipples and recent scars through raised ACTH and MSH, rather than producing velvety flexural thickening. Option (e) confuses presenting features with the complications of long-standing disease.",
    ref: "Endo-4 · LO2d · Type 2 is often asymptomatic: acanthosis nigricans, candida vaginitis and blurry vision are presenting features; onset at 45+, obesity a risk factor, gradual onset, strong family history"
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
