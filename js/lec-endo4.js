/* =====================================================================
   Endo 4 — Calcium & phosphate homeostasis; endocrine pancreas (lec "N4")
   Dr. Maiyon Park · Pathophysiology 5160
   Batch 1: N4-01 … N4-10
   LO1a PTH actions on bone and kidney            → 01, 05
   LO1b Ca²⁺ control of PTH; calcitonin; RANKL    → 02, 03
   LO1c vitamin D activation and actions          → 04
   LO1d pathology of PTH and vitamin D            → 04, 05, 06
   LO2a islet cells; insulin and C peptide        → 07
   LO2b insulin secretion; sulfonylurea/diazoxide → 08
   LO2c glucagon                                  → 09
   LO2d type 1 vs type 2 diabetes                 → 10
   Figures: 01 time course · 02 lab table · 07 lab table · 08 β-cell diagram · 09 meal graph
   Deliberately avoids the angles used in TBL9 Q1–7, 11–14.
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N4-01", lec: "N4", lo: "LO1a", topic: "Why PTH raises calcium but lowers phosphate", figure: "n4PTHtime", priority: "must", difficulty: "hard",
    caption: "Serum calcium, serum phosphate and urinary phosphate excretion after parathyroid hormone is infused at a moderate rate, as % of each baseline.",
    stem: "Parathyroid hormone is infused into a healthy volunteer and the measurements shown are followed for 8 hours. Bone resorption driven by PTH releases calcium and phosphate together from hydroxyapatite, yet the serum phosphate falls. Which mechanism best accounts for that fall?",
    options: [
      "PTH inhibits the Na⁺-phosphate cotransporter of the proximal tubule, so urinary phosphate loss outruns what bone resorption delivers",
      "PTH drives phosphate from the plasma into newly forming bone matrix faster than resorption can release it into the circulation",
      "Calcitonin released in response to the rising calcium shifts phosphate out of the plasma and into cells throughout the body",
      "PTH raises 1α-hydroxylase activity, and the calcitriol produced lowers serum phosphate by blocking its absorption from the intestine",
      "Resorption of hydroxyapatite liberates calcium alone, because the phosphate stays bound in the residual bone matrix after mineral is removed"
    ],
    answer: 0,
    explanation: "PTH acts directly on bone and kidney through Gs protein and cAMP, and the renal actions are what set the direction of each ion. In the proximal tubule PTH inhibits the Na⁺-phosphate cotransporter, so phosphate reabsorption falls and phosphaturia follows — the steeply rising urinary phosphate on the figure. At the same time PTH increases calcium reabsorption, reducing urinary calcium loss, and stimulates 1α-hydroxylase to convert 25-hydroxycholecalciferol to active 1,25-dihydroxycholecalciferol, which raises intestinal absorption of calcium. Bone resorption through the RANKL pathway does release calcium and phosphate together, and so does calcitriol, so phosphate is entering the plasma from two directions; the renal leak simply exceeds it. The net result — serum calcium up, serum phosphate down — is the signature of PTH excess, and it is why primary hyperparathyroidism shows hypercalcemia with hypophosphatemia. Calcitriol increases absorption of both calcium and phosphate rather than blocking it, calcitonin lowers calcium by inhibiting osteoclasts and increasing renal excretion, and resorption does not separate calcium from phosphate.",
    ref: "Endo-4 · LO1a · PTH: ↑renal Ca²⁺ reabsorption, ↓phosphate reabsorption (Na⁺-phosphate cotransporter) → phosphaturia; ↑1α-hydroxylase"
  },
  {
    id: "N4-02", lec: "N4", lo: "LO1b", topic: "Ionized calcium is the regulated variable", figure: "n4Ca", priority: "must", difficulty: "hard",
    stem: "Three patients have calcium studies sent for different reasons. Patient A, who has chronic liver disease, has no neuromuscular symptoms at all. Which statement about these results is correct?",
    options: [
      "Patient A has no calcium disorder: the glands sense ionized calcium, which is normal, so PTH is appropriately normal",
      "Patient A has hypoparathyroidism, since a total calcium that low can only be explained by a failure of parathyroid hormone secretion",
      "Patient B's parathyroid glands are responding inappropriately here, because PTH ought to fall rather than rise whenever the serum calcium is low",
      "Patient C's parathyroid glands are responding appropriately to the measured calcium, which is why the PTH has risen along with it",
      "All three patients need calcium replacement, because in each case the total serum calcium lies outside its reference range"
    ],
    answer: 0,
    explanation: "Only the ionized fraction — the free calcium that is not bound to albumin or other proteins — is biologically active and sensed by the parathyroid gland. Patient A's chronic liver disease has lowered albumin, so there is less protein for calcium to bind and the total calcium falls, but the free fraction is untouched. The glands detect nothing abnormal, PTH stays normal, and the patient has no symptoms: this is not a calcium disorder, and treating it would be a mistake. Patient B has a genuinely low ionized calcium, and the raised PTH is the appropriate humoral response — a fall in extracellular calcium stimulates the parathyroid gland to increase PTH within minutes. Patient C has a high ionized calcium with a high PTH, and that is the inappropriate pair: a normal gland facing hypercalcemia should shut off, so an elevated PTH alongside an elevated calcium points to autonomous secretion, as in a parathyroid adenoma. Checking the albumin before acting on a total calcium is the practical lesson.",
    ref: "Endo-4 · LO1b · PTH is secreted in response to low ionized (free) calcium; humoral control of PTH within minutes"
  },
  {
    id: "N4-03", lec: "N4", lo: "LO1b", topic: "How PTH reaches the osteoclast", priority: "must", difficulty: "hard",
    stem: "Purified osteoclasts are cultured on a mineralized surface and exposed to parathyroid hormone; they do not resorb bone. When osteoblasts are added to the same culture and PTH is applied again, the osteoclasts resorb vigorously. Which mechanism best explains these observations?",
    options: [
      "PTH acts on the osteoblast, which signals the osteoclast through the RANKL pathway; PTH also directly drives osteoblasts to form bone",
      "PTH must first be cleaved into an active fragment by an enzyme that only osteoblasts secrete into the culture medium",
      "Osteoclasts respond to PTH only once calcitonin from the osteoblasts has removed its inhibitory effect on their activity",
      "PTH binds its receptor on the osteoclast directly, but the resulting cAMP signal requires calcium that only osteoblasts can supply",
      "Osteoblasts convert 25-hydroxycholecalciferol to calcitriol in the culture, and it is calcitriol rather than PTH that activates the osteoclast"
    ],
    answer: 0,
    explanation: "PTH does two things in bone, and only one of them is direct. It directly stimulates osteoblasts to form new bone. To increase resorption it works through those same osteoblasts, signaling osteoclasts by the receptor activator of nuclear factor kappa-B ligand (RANKL) pathway — so an osteoclast with no osteoblast nearby has nothing to respond to, which is exactly what the first culture shows. The resorption that follows liberates calcium into the blood and supplies mineral for new bone formation, which is why PTH both builds and breaks down bone: remodeling replaces old bone with new throughout life, roughly 5–10% per year in an adult, and resorption is an essential part of maintaining proper bone density. Bone resorption is stimulated by PTH and by 1,25-dihydroxycholecalciferol and inhibited by calcitonin. No activating cleavage step is required, calcitonin comes from thyroid C cells and inhibits rather than permits osteoclast activity, and 1α-hydroxylation occurs in the kidney, not in osteoblasts.",
    ref: "Endo-4 · LO1b · PTH on bone: direct stimulation of osteoblasts; osteoclasts signaled through RANKL; remodeling"
  },
  {
    id: "N4-04", lec: "N4", lo: "LO1c / LO1d", topic: "Vitamin D resistance", priority: "must", difficulty: "hard",
    stem: "A 2-year-old has growth failure, bowed legs and widened wrists. She plays outdoors daily and her diet is adequate. Serum 25-hydroxycholecalciferol is at the upper end of normal, 1,25-dihydroxycholecalciferol is very low, serum calcium is low, phosphate is low and PTH is high. Serum creatinine and urinalysis are normal. Which abnormality best explains her findings?",
    options: [
      "Congenital absence of 1α-hydroxylase, so the kidney cannot make the active hormone even though substrate is plentiful",
      "Dietary vitamin D deficiency, which has depleted the substrate the liver and kidney need to work with",
      "Hepatic failure preventing the first hydroxylation step, so almost no 25-hydroxycholecalciferol reaches the kidney",
      "Chronic renal failure, the more common reason that the kidney cannot carry out the final hydroxylation step",
      "Excess calcitonin from thyroid C cells, which is suppressing bone resorption so strongly that calcium cannot be mobilized"
    ],
    answer: 0,
    explanation: "Trace the activation pathway and the labs locate the block exactly. Cholecalciferol (vitamin D₃) comes from the diet or is made in skin from 7-dehydrocholesterol; the liver converts it to 25-hydroxycholecalciferol; the kidney then converts that to 1,25-dihydroxycholecalciferol, calcitriol, in a step catalyzed by 1α-hydroxylase and stimulated by PTH. Here the substrate 25-hydroxycholecalciferol is plentiful, so neither intake nor the hepatic step is at fault, while the product calcitriol is almost absent — the lesion is the renal enzyme itself, a congenital absence of 1α-hydroxylase, one of the two forms of vitamin D resistance. Without calcitriol the intestine cannot absorb calcium and phosphate, so both fall, the low calcium drives PTH up, and growing bone cannot be mineralized: rickets, with growth failure and skeletal deformity such as bowed legs. Dietary deficiency and hepatic failure would both show a low 25-hydroxycholecalciferol. Chronic renal failure is indeed the commoner cause of the same enzymatic problem, but her creatinine and urinalysis are normal. Calcitonin does not produce this pattern.",
    ref: "Endo-4 · LO1c/LO1d · Vitamin D activation (skin/diet → liver 25-OH → kidney 1α-OH); resistance from congenital absence of 1α-hydroxylase or chronic renal failure; rickets"
  },
  {
    id: "N4-05", lec: "N4", lo: "LO1d", topic: "Hypoparathyroidism after thyroid surgery", priority: "must", difficulty: "hard",
    stem: "Two days after a total thyroidectomy for thyroid cancer, a 44-year-old woman develops perioral numbness and spasm of the hand. Serum calcium is 6.8 mg/dL, serum phosphate is 5.9 mg/dL (high), and PTH is undetectable. Which mechanism best explains her elevated serum phosphate?",
    options: [
      "Without PTH the proximal tubule's Na⁺-phosphate cotransporter is no longer inhibited, so phosphate reabsorption rises",
      "Loss of PTH leaves bone resorption entirely unopposed, and the mineral released from hydroxyapatite is what raises the serum phosphate",
      "Calcitonin levels rise after thyroid surgery, and calcitonin reduces the renal excretion of both calcium and phosphate",
      "The low serum calcium allows more phosphate to stay dissolved in plasma rather than being deposited with calcium in bone",
      "Loss of PTH increases 1α-hydroxylase activity, and the extra calcitriol drives intestinal phosphate absorption upward"
    ],
    answer: 0,
    explanation: "The parathyroid glands sit on the posterior aspect of the thyroid or within its parenchyma, so thyroid surgery — for cancer or for Graves' disease — is a classic cause of hypoparathyroidism, as is parathyroid surgery itself. Removing PTH reverses each of its renal actions. Normally PTH inhibits the Na⁺-phosphate cotransporter in the proximal tubule and causes phosphaturia; without PTH that inhibition is lifted, phosphate is reabsorbed avidly, and serum phosphate rises. Meanwhile renal calcium reabsorption falls and 1α-hydroxylase is no longer stimulated, so less calcitriol is made and the intestine absorbs less calcium — hence the hypocalcemia, which produces her perioral numbness and carpal spasm. Low calcium with high phosphate is the defining pair for hypoparathyroidism and the mirror image of primary hyperparathyroidism's high calcium with low phosphate. Losing PTH reduces rather than unleashes bone resorption; calcitonin increases renal excretion of calcium and phosphate; and 1α-hydroxylase activity falls rather than rises when PTH is gone.",
    ref: "Endo-4 · LO1d · Hypoparathyroidism (thyroid or parathyroid surgery): ↓PTH, hypocalcemia, hyperphosphatemia"
  },
  {
    id: "N4-06", lec: "N4", lo: "LO1d", topic: "Rickets vs osteomalacia", priority: "should", difficulty: "hard",
    stem: "Two patients have long-standing vitamin D deficiency. A 2-year-old has growth failure and bowed legs. A 55-year-old has bone pain with bending and softening of the weight-bearing bones, and imaging shows that her total bone mass is normal. Which statement best explains why the same deficiency produces these different pictures?",
    options: [
      "The child's growth plates are still active, so growing bone cannot be mineralized and deforms; in the adult only newly formed bone is affected",
      "The child has a higher dietary calcium requirement, and it is that requirement alone, rather than any difference in the skeleton, that produces the deformity",
      "The adult's picture is osteoporosis, in which bone mass is lost, while the child's is a defect in the amount of bone matrix laid down",
      "The adult's bones are soft because vitamin D deficiency in adulthood increases osteoclast activity, whereas in children it decreases it",
      "The child cannot absorb calcium from the intestine at all, whereas the adult retains partial absorption and so has a milder form of the same bone disease"
    ],
    answer: 0,
    explanation: "Both diseases come from the same defect — too little calcium and phosphate available to mineralize bone — and differ only in whether the skeleton is still growing. In a child the growth plates are open and bone is being actively laid down, so insufficient calcium and phosphate to mineralize growing bone produces growth failure and skeletal deformities such as bowed legs: that is rickets. In an adult, linear growth has finished, so the problem is confined to the mineralization of newly formed bone: the bones are soft and weak while total bone mass stays normal, with bending and softening of the weight-bearing bones and bone pain. That is osteomalacia, and the preserved total bone mass is exactly what separates it from osteoporosis, where mass itself is lost. Calcium requirements do differ with age, but that is not what makes the child's skeleton deform, and vitamin D deficiency does not reverse its effect on osteoclasts between childhood and adulthood.",
    ref: "Endo-4 · LO1d · Rickets (children: growth failure, deformity) vs osteomalacia (adults: poor mineralization of new bone, normal total bone mass)"
  },
  {
    id: "N4-07", lec: "N4", lo: "LO2a", topic: "C peptide separates endogenous from injected insulin", figure: "n4Cpep", priority: "must", difficulty: "hard",
    stem: "Three adults are investigated for documented fasting hypoglycemia; results drawn during a hypoglycemic episode are shown. Which patient's hypoglycemia is caused by insulin given from outside the body, and what identifies it?",
    options: [
      "Patient 2: insulin is high while C peptide is low, and C peptide accompanies only insulin the β cell has made itself",
      "Patient 1: both insulin and C peptide are high, which is what an injected preparation of insulin produces",
      "Patient 3: the normal values exclude an endogenous source, so the insulin must have come from outside",
      "Patient 2: the low C peptide shows that the β cells have been destroyed, which is itself the cause of the hypoglycemia",
      "Patient 1: C peptide is cleared by the kidney much faster than insulin, so a high level of it indicates an injected source"
    ],
    answer: 0,
    explanation: "Insulin is made from preproinsulin, which contains a signal peptide, the A and B chains and the C peptide. Removing the signal peptide gives proinsulin, and cleaving proinsulin releases insulin — the A and B chains — together with C peptide. Because that cleavage happens inside the β cell, C peptide is secreted in equimolar amounts with insulin and is then excreted unchanged in the urine. Pharmaceutical insulin contains no C peptide. So the two move together whenever the source is the patient's own β cells, and they separate when insulin has been injected: Patient 2's high insulin with a low C peptide can only be exogenous. Patient 1, with both elevated, has an endogenous source secreting too much insulin, and Patient 3's values are unremarkable. The same logic run in reverse is why C peptide is used to test residual β-cell function in a patient already receiving insulin for type 1 diabetes — measuring insulin alone would only measure the injection. A low C peptide here reflects suppression of the patient's own β cells by the exogenous insulin, not their destruction.",
    ref: "Endo-4 · LO2a · Insulin synthesis: preproinsulin → proinsulin → insulin + C peptide, secreted in equimolar amounts; C peptide tests β-cell function"
  },
  {
    id: "N4-08", lec: "N4", lo: "LO2b", topic: "The K⁺ channel: diazoxide and sulfonylurea", figure: "n4Beta", priority: "must", difficulty: "hard",
    stem: "A patient with an insulinoma has recurrent hypoglycemia and is treated with diazoxide, an agent that holds the ATP-sensitive K⁺ channel open. Using the numbered diagram, at which step does it act and what follows?",
    options: [
      "Step 3: holding the channel open keeps K⁺ leaving the cell, so the membrane does not depolarize, step 4 fails and insulin is not released",
      "Step 3: holding the channel open traps K⁺ inside the cell, which depolarizes the membrane and so releases a burst of insulin",
      "Step 1: holding the channel open prevents glucose from entering through GLUT-2, so no ATP is generated and insulin secretion stops",
      "Step 5: holding the channel open blocks the voltage-gated calcium channel directly, which is the step that triggers exocytosis of the granules",
      "Step 2: holding the channel open uncouples glucose from ATP production, so the β cell cannot sense how much glucose has entered"
    ],
    answer: 0,
    explanation: "Follow the normal sequence. Glucose enters the β cell through GLUT-2 (step 1) and is metabolized to ATP (step 2). ATP closes the K⁺ channel in the plasma membrane (step 3), which prevents K⁺ efflux and leaves more K⁺ inside, depolarizing the membrane (step 4); depolarization opens voltage-gated calcium channels, and the calcium influx triggers release of insulin into the bloodstream (step 5). Everything downstream therefore depends on that channel closing. Diazoxide keeps it open, so K⁺ keeps leaving, the membrane does not depolarize, calcium does not enter and insulin is not released — which is why it is used for an insulinoma. Sulfonylurea does the opposite at the same step: it binds the sulfonylurea receptor on the K⁺ channel and closes it the same way ATP does, producing depolarization, calcium influx and insulin release, which is why it treats type 2 diabetes. The remaining options misplace the step or reverse the direction of the potassium movement.",
    ref: "Endo-4 · LO2b · Insulin secretion: GLUT-2 → ATP → K⁺ channel closes → depolarization → Ca²⁺ influx → release; sulfonylurea closes, diazoxide holds open"
  },
  {
    id: "N4-09", lec: "N4", lo: "LO2c", topic: "Why a protein meal raises glucagon", figure: "n4Meal", priority: "must", difficulty: "hard",
    stem: "A healthy volunteer eats a meal of pure carbohydrate on one day and a meal of pure protein on another, with the hormone responses shown. Which statement best explains the glucagon response to the protein meal?",
    options: [
      "Amino acids stimulate both hormones, and the glucagon rise prevents the hypoglycemia insulin would otherwise cause",
      "Protein inhibits glucagon in the same way glucose does, and the apparent rise reflects the slower absorption of amino acids from the gut",
      "Glucagon rises only after plasma glucose has fallen below normal, so the response shown must follow a measurable episode of hypoglycemia",
      "Cholecystokinin released with the protein meal is the sole stimulus, since amino acids themselves have no direct effect on the α cell",
      "Insulin and glucagon are always secreted together in a fixed ratio, so any stimulus that raises one necessarily raises the other as well"
    ],
    answer: 0,
    explanation: "Glucose and amino acids act differently on the two islet hormones, and the protein meal shows why that matters. Glucose stimulates insulin and inhibits glucagon, which is the carbohydrate curve: insulin climbs, glucagon falls, and glucose is stored. Amino acids, by contrast, stimulate insulin and glucagon together — their effects on glucagon are opposite to glucose's, while on insulin they are complementary. The reason is protective: a protein meal still raises insulin, and insulin would drive glucose into cells and promote storage at a moment when almost no carbohydrate is being absorbed. The simultaneous glucagon rise promotes glycogenolysis and gluconeogenesis in the liver, its major target, and holds blood glucose steady. Insulin is the hormone of abundance and glucagon the hormone of starvation, the mirror image, but the mirror is not perfect and this is where it breaks. Cholecystokinin does stimulate glucagon with protein or fat ingestion, but amino acids act on the α cell directly as well, and no measurable hypoglycemia is needed.",
    ref: "Endo-4 · LO2c · Glucagon secretion: glucose inhibits, protein and amino acids stimulate; stimulated by CCK, fasting, exercise; inhibited by insulin and somatostatin"
  },
  {
    id: "N4-10", lec: "N4", lo: "LO2d", topic: "Why type 2 spares the patient ketoacidosis", priority: "must", difficulty: "hard",
    stem: "A 19-year-old presents with weeks of polyuria, polydipsia, polyphagia and weight loss, a fruity odor on the breath, ketones in the urine, serum K⁺ 5.7 mEq/L and an undetectable C peptide. A 58-year-old with obesity is found on screening to have a comparable fasting hyperglycemia, but has no ketones, a normal serum K⁺ and an elevated C peptide. Which single mechanism best explains both of the second patient's differences?",
    options: [
      "He still secretes insulin — more than normal, because of resistance — and that residual insulin restrains lipolysis and keeps driving K⁺ into cells",
      "His obesity provides a reserve of adipose tissue that buffers the ketoacids produced, and fat also binds potassium in the extracellular fluid",
      "Type 2 diabetes is a disorder of insulin sensitivity, so ketoacidosis and hyperkalemia can never occur in it at any stage of the disease",
      "His α cells are destroyed along with the β cells, so no glucagon is available to drive the lipolysis and ketone formation of the first patient",
      "The first patient's findings are explained by his age rather than by his insulin level, since adolescents mobilize fat far more readily than adults"
    ],
    answer: 0,
    explanation: "Type 1 diabetes, about 10% of cases, is an autoimmune destruction of β cells producing a near-absolute insulin deficiency; the undetectable C peptide in the first patient confirms it. Without insulin, cellular uptake of glucose and of potassium both fall, giving hyperglycemia and hyperkalemia, and unrestrained lipolysis generates ketone bodies, producing diabetic ketoacidosis with the fruity acetone odor that is often the first manifestation. Type 2 diabetes, about 90% of cases, is a disorder of insulin sensitivity rather than production. Resistance in peripheral tissue demands more insulin, so insulin and C peptide are elevated early — the raised C peptide here — and that is the whole explanation: enough insulin is produced to prevent extensive lipolysis, so there is no ketoacidosis in the early stage, and enough to keep promoting K⁺ uptake into cells through Na⁺/K⁺-ATPase, so potassium stays normal. The protection is not permanent: β cells can be damaged by the excess demand and fail as the disease progresses, and ketoacidosis may appear later. Obesity is a risk factor, not a buffer; α cells are not destroyed; and age is not the mechanism.",
    ref: "Endo-4 · LO2d · Type 1 (autoimmune β-cell loss → DKA, hyperkalemia, ↓C peptide) vs type 2 (resistance → ↑insulin and C peptide early, no early ketoacidosis)"
  }
);

/* ---------------- Figures for Endo 4 ---------------- */
(() => {
  const smooth = (knots, step = 0.1) => {
    const out = [];
    for (let x = knots[0][0]; x <= knots[knots.length - 1][0] + 1e-9; x += step) {
      let i = 0; while (i < knots.length - 2 && x > knots[i + 1][0]) i++;
      const [x0, y0] = knots[i], [x1, y1] = knots[i + 1];
      const u = (x - x0) / (x1 - x0), w = (1 - Math.cos(Math.PI * u)) / 2;
      out.push([+x.toFixed(2), +(y0 + (y1 - y0) * w).toFixed(1)]);
    }
    return out;
  };
  // β-cell secretion diagram with numbered steps
  const beta = `<svg viewBox="0 0 580 250" font-family="inherit">
    <defs><marker id="n4a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" style="fill:var(--muted)"/></marker></defs>
    <rect x="86" y="40" width="330" height="170" rx="26" style="fill:color-mix(in srgb,var(--n2) 10%,var(--panel));stroke:var(--line);stroke-width:2"/>
    <text x="251" y="203" text-anchor="middle" font-size="11" style="fill:var(--muted)">β cell of the islet of Langerhans</text>
    <rect x="74" y="92" width="24" height="40" rx="7" style="fill:var(--n1)"/><text x="86" y="117" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--bg)">GLUT2</text>
    <circle cx="40" cy="112" r="9" style="fill:var(--n3)"/><text x="40" y="92" text-anchor="middle" font-size="10" style="fill:var(--ink)">glucose</text>
    <line x1="52" y1="112" x2="70" y2="112" style="stroke:var(--muted);stroke-width:2" marker-end="url(#n4a)"/>
    <circle cx="68" cy="146" r="11" style="fill:var(--accent)"/><text x="68" y="150" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bg)">1</text>
    <text x="150" y="108" text-anchor="middle" font-size="11" style="fill:var(--ink)">glucose → ATP</text>
    <circle cx="150" cy="134" r="11" style="fill:var(--accent)"/><text x="150" y="138" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bg)">2</text>
    <line x1="172" y1="104" x2="214" y2="88" style="stroke:var(--muted);stroke-width:2" marker-end="url(#n4a)"/>
    <rect x="212" y="28" width="70" height="24" rx="7" style="fill:var(--n4)"/><text x="247" y="44" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:var(--bg)">K⁺ channel</text>
    <text x="247" y="18" text-anchor="middle" font-size="9" style="fill:var(--muted)">sulfonylurea receptor sits here</text>
    <circle cx="300" cy="40" r="11" style="fill:var(--accent)"/><text x="300" y="44" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bg)">3</text>
    <text x="247" y="70" text-anchor="middle" font-size="10" style="fill:var(--ink)">K⁺ efflux ↓ → membrane depolarizes</text>
    <circle cx="340" cy="86" r="11" style="fill:var(--accent)"/><text x="340" y="90" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bg)">4</text>
    <rect x="404" y="110" width="24" height="40" rx="7" style="fill:var(--bad)"/><text x="416" y="135" text-anchor="middle" font-size="9" font-weight="800" style="fill:var(--bg)">Ca²⁺</text>
    <line x1="460" y1="130" x2="434" y2="130" style="stroke:var(--muted);stroke-width:2" marker-end="url(#n4a)"/>
    <circle cx="470" cy="104" r="11" style="fill:var(--accent)"/><text x="470" y="108" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bg)">5</text>
    <text x="516" y="134" text-anchor="middle" font-size="10" style="fill:var(--ink)">Ca²⁺ in</text>
    ${[[300, 150], [330, 168], [296, 182]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:var(--ok)"/>`).join("")}
    <text x="316" y="130" text-anchor="middle" font-size="10" style="fill:var(--ok)">insulin granules</text>
    <path d="M356 176 q40 14 76 2" style="fill:none;stroke:var(--ok);stroke-width:2.5" marker-end="url(#n4a)"/>
    <text x="470" y="200" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--ok)">insulin into blood</text>
  </svg>`;
  Object.assign(FIGS, {
    n4PTHtime: LINECHART({
      xMin: 0, xMax: 8, yMin: 40, yMax: 210, xLabel: "Hours after the infusion begins", yLabel: "% of baseline",
      xTicks: [[0, "0"], [2, "2"], [4, "4"], [6, "6"], [8, "8"]], yTicks: [[50, "50"], [100, "100"], [150, "150"], [200, "200"]],
      series: [
        { pts: smooth([[0, 100], [1, 104], [3, 114], [5, 120], [8, 123]]), color: "var(--n1)", label: "Serum calcium" },
        { pts: smooth([[0, 100], [1, 93], [3, 80], [5, 74], [8, 71]]), color: "var(--n3)", label: "Serum phosphate" },
        { pts: smooth([[0, 100], [0.7, 150], [2, 186], [5, 196], [8, 192]]), color: "var(--n4)", label: "Urinary phosphate excretion", dash: "7 4" }
      ],
      marks: [{ x: 0.08, label: "PTH", dx: 6 }]
    }),
    n4Ca: FTABLE(["", "Total calcium<br>(8.9–10.3 mg/dL)", "Albumin<br>(3.5–5.0 g/dL)", "Ionized calcium<br>(4.6–5.3 mg/dL)", "PTH<br>(15–65 pg/mL)"], [
      ["Patient A", "7.4", "2.1", "4.9", "34"],
      ["Patient B", "7.5", "4.2", "3.6", "98"],
      ["Patient C", "11.8", "4.0", "6.4", "112"]
    ]),
    n4Cpep: FTABLE(["Drawn during hypoglycemia", "Plasma glucose<br>(70–99 mg/dL fasting)", "Insulin<br>(2–20 µU/mL)", "C peptide<br>(0.8–3.9 ng/mL)"], [
      ["Patient 1", "38", "48", "7.9"],
      ["Patient 2", "36", "52", "0.2"],
      ["Patient 3", "92", "9", "1.6"]
    ]),
    n4Beta: beta,
    n4Meal: LINECHART({
      xMin: 0, xMax: 120, yMin: 0, yMax: 330, xLabel: "Minutes after the meal", yLabel: "% of baseline",
      xTicks: [[0, "0"], [30, "30"], [60, "60"], [90, "90"], [120, "120"]], yTicks: [[0, "0"], [100, "100"], [200, "200"], [300, "300"]],
      series: [
        { pts: smooth([[0, 100], [20, 250], [40, 300], [70, 220], [120, 150]], 1), color: "var(--n1)", label: "Insulin · carbohydrate meal" },
        { pts: smooth([[0, 100], [20, 78], [45, 64], [80, 74], [120, 88]], 1), color: "var(--n3)", label: "Glucagon · carbohydrate meal" },
        { pts: smooth([[0, 100], [20, 134], [45, 152], [80, 128], [120, 112]], 1), color: "var(--n1)", label: "Insulin · protein meal", dash: "7 4" },
        { pts: smooth([[0, 100], [20, 178], [45, 207], [80, 168], [120, 132]], 1), color: "var(--n3)", label: "Glucagon · protein meal", dash: "2 4" }
      ]
    })
  });
})();
