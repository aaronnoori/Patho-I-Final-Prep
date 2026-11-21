/* =====================================================================
   Endo 3 — Adrenal cortex & medulla (lec "N3")
   Dr. Maiyon Park · Pathophysiology 5160 · Costanzo pp 427–440
   Batch 1: N3-01 … N3-10
   LO1 zones, hormones, synthesis pathway & enzyme blocks  → 01
   LO2 congenital defects (CAH, 17α-hydroxylase)           → 01, 02
   LO3 HPA axis; actions of cortisol and aldosterone       → 03, 04
   LO4 Addison, secondary, Cushing, Conn                   → 05, 06
   LO5 DXM suppression & ACTH stimulation tests            → 07, 08
   LO6 adrenal medulla & pheochromocytoma                  → 09, 10
   Figures: 01 pathway diagram · 02 enzyme table · 05 lab table ·
            07 DXM table · 08 ACTH bar chart
   Deliberately avoids the angles used in TBL8 Q9, 11, 13–16, 19, 20.
   ===================================================================== */
QUESTIONS.push(
  {
    id: "N3-01", lec: "N3", lo: "LO1 / LO2", topic: "21-hydroxylase deficiency: why the gland enlarges", figure: "n3Path", priority: "must", difficulty: "hard",
    caption: "Adrenal steroid synthesis. Vertical steps A, B, C and F; horizontal steps D and E.",
    stem: "A 6-year-old girl has pubic and axillary hair, a height above the 97th percentile with an advanced bone age, and an enlarged clitoris. Urinary 17-ketosteroids and serum 17α-hydroxyprogesterone are both markedly elevated, and CT shows bilateral enlargement of both adrenal glands. The defect is at the step labeled B. Which mechanism best explains both the bilateral adrenal enlargement and her androgen excess?",
    options: [
      "Low cortisol lifts the feedback on ACTH; the high ACTH enlarges the cortex, and precursors stalled above the block are diverted along D and E into androgens",
      "The block raises aldosterone, and the resulting mineralocorticoid excess is what drives both the growth of the gland and the virilization of her genitalia",
      "An androgen-secreting adrenal adenoma is the primary problem here, and the raised 17α-hydroxyprogesterone simply reflects that tumor's incomplete steroid synthesis",
      "Cortisol deficiency is sensed by the ovaries, which respond by secreting adrenal-type androgens and enlarging the adrenal glands by a trophic signal",
      "Loss of activity at step E diverts precursors into cortisol, and it is the excess cortisol that enlarges the gland and masculinizes the child"
    ],
    answer: 0,
    explanation: "Step B is 21-hydroxylase, and its deficiency is the most common congenital adrenal hyperplasia. The block prevents progesterone from becoming deoxycorticosterone and 17α-hydroxyprogesterone from becoming 11-deoxycortisol, so cortisol (and aldosterone) production falls. Decreased cortisol removes negative feedback on the hypothalamus and anterior pituitary, so ACTH rises. That raised ACTH does two things at once: it stimulates cholesterol desmolase, driving more cholesterol into the pathway, and it is trophic for the cortex, producing the bilateral hyperplasia that gives the disease its name. Because the vertical route is blocked, the accumulating substrate — 17α-hydroxyprogesterone, the diagnostic marker — is shunted horizontally through the 17,20-lyase step into DHEA and androstenedione. The result is virilization with a penis-like clitoris and scrotum-like labia in a female fetus, and if untreated, accelerated linear growth, early pubic and axillary hair, raised urinary 17-ketosteroids and suppression of gonadal function. Aldosterone is low here, not high, and salt wasting is characteristic. Bilateral enlargement argues against a single adenoma, and the ovaries do not make adrenal androgens or drive adrenal growth. Step E is 17,20-lyase, which leads away from cortisol, not toward it.",
    ref: "Endo-3 · LO1/LO2 · CAH from 21-hydroxylase deficiency: ↓cortisol → ↑ACTH → bilateral hyperplasia; precursors shunted to androgens; ↑17-OHP, ↑17-ketosteroids"
  },
  {
    id: "N3-02", lec: "N3", lo: "LO2", topic: "17α-hydroxylase deficiency", figure: "n3Enzymes", priority: "must", difficulty: "hard",
    caption: "Three congenital blocks in adrenal steroid synthesis. DOC = 11-deoxycorticosterone.",
    stem: "A 16-year-old with a 46,XX karyotype has never menstruated and has had no breast development. She has normal-appearing external genitalia. Blood pressure is 158/98 mm Hg, serum potassium is 2.9 mEq/L, and arterial pH shows a metabolic alkalosis. Which deficiency in the table fits her, and what links her hypertension to her absent sexual development?",
    options: [
      "Deficiency 3: one horizontal block cuts cortisol and sex steroids, while high ACTH drives the open limb and the DOC it makes acts as a mineralocorticoid",
      "Deficiency 1: the block diverts precursors into androgens, and those androgens raise blood pressure while suppressing the ovaries",
      "Deficiency 2: the block raises deoxycorticosterone and adrenal androgens together, so the hypertension and the absent puberty would arise for entirely separate reasons",
      "Deficiency 3: aldosterone itself is markedly elevated, and her ovaries fail to develop because that aldosterone excess suppresses gonadotropin secretion",
      "Deficiency 1: salt wasting raises renin and angiotensin II, which produces the hypertension, and cortisol deficiency delays puberty"
    ],
    answer: 0,
    explanation: "17α-hydroxylase deficiency, a rare form of congenital adrenal hyperplasia, is deficiency 3: cortisol low, mineralocorticoid activity high, adrenal androgens low. The enzyme performs a horizontal step, converting pregnenolone to 17α-hydroxypregnenolone and progesterone to 17α-hydroxyprogesterone, so blocking it cuts off everything to the right — cortisol and the sex steroids — in one stroke. Reduced cortisol raises ACTH, which drives the only limb still open, and 11-deoxycorticosterone accumulates. DOC has mineralocorticoid activity, so it produces exactly the picture of mineralocorticoid excess: sodium and water retention with hypertension, potassium wasting with hypokalemia, and metabolic alkalosis. The sex-steroid arm explains the rest: a 46,XX patient has normal genitalia at birth but delayed secondary sexual development and primary amenorrhea, while a 46,XY patient is undervirilized with female-like or ambiguous genitalia. Deficiency 1 is 21-hydroxylase: androgens are high, so a girl is virilized rather than underdeveloped, and the patient salt-wastes rather than becoming hypertensive. Deficiency 2 is 11β-hydroxylase, which also raises DOC and causes hypertension, but androgens are high, so it cannot explain absent sexual development. Aldosterone itself is not high in 17α-hydroxylase deficiency; the mineralocorticoid effect comes from DOC.",
    ref: "Endo-3 · LO2 · 17α-hydroxylase deficiency: ↓cortisol, ↓sex steroids, ↑DOC → hypertension, hypokalemia, metabolic alkalosis; 46,XX primary amenorrhea"
  },
  {
    id: "N3-03", lec: "N3", lo: "LO3", topic: "Glucocorticoid effects on bone", priority: "must", difficulty: "hard",
    stem: "A 58-year-old woman has taken a glucocorticoid daily for two years. She now has a vertebral compression fracture, thin skin that bruises easily, a surgical wound that healed poorly, central obesity with thin arms and legs, and a fasting glucose of 162 mg/dL. Which combination of effects best explains her bone loss?",
    options: [
      "Less type I collagen is made, osteoblast activity falls, osteoclast activity rises, and intestinal calcium absorption decreases",
      "Osteoblast activity rises while osteoclasts are inhibited, so bone turns over too slowly to repair ordinary microdamage",
      "Glucocorticoids increase intestinal calcium absorption, and the resulting calcium load suppresses bone formation",
      "Glucocorticoids build new bone matrix but block its mineralization, so the matrix that is formed stays structurally weak",
      "The muscle wasting removes mechanical loading from the skeleton, and that unloading is the only mechanism by which these drugs weaken the bone"
    ],
    answer: 0,
    explanation: "Glucocorticoids inhibit bone formation by several routes at once. They decrease synthesis of type I collagen, the major component of bone matrix, so less matrix is laid down. They decrease the proliferation, differentiation and activity of osteoblasts while increasing osteoclast activity, so formation falls as resorption rises. And they decrease intestinal calcium absorption. Together these produce the osteoporosis listed among the effects of glucocorticoid excess, alongside the rest of her picture: hyperglycemia from the catabolic and diabetogenic actions, muscle wasting from increased proteolysis, central obesity with thin extremities from redistributed fat and increased lipolysis, and poor wound healing with thin skin from decreased protein synthesis. The second and fourth options reverse the direction of the cellular effects; these drugs suppress osteoblasts and stimulate osteoclasts, and the problem is too little matrix rather than a mineralization defect. Intestinal calcium absorption falls rather than rises. Muscle wasting does occur, but it is not the mechanism of bone loss, which is a direct effect on bone cells and matrix.",
    ref: "Endo-3 · LO3 · Glucocorticoid actions: ↓type I collagen, ↓osteoblasts, ↑osteoclasts, ↓intestinal Ca²⁺ absorption → osteoporosis"
  },
  {
    id: "N3-04", lec: "N3", lo: "LO3", topic: "How potassium triggers aldosterone secretion", priority: "must", difficulty: "hard",
    stem: "Isolated zona glomerulosa cells are perfused while the potassium concentration of the bath is raised. Aldosterone secretion increases within minutes. When extracellular calcium is removed from the bath, the same rise in potassium no longer increases aldosterone secretion. Which sequence best explains the normal response?",
    options: [
      "Raised potassium depolarizes the glomerulosa cell, opening voltage-sensitive calcium channels; the rise in intracellular calcium triggers secretion",
      "The raised potassium hyperpolarizes the cell, which closes potassium channels and allows calcium to accumulate inside the cell",
      "Potassium enters the cell and binds a cytoplasmic receptor that initiates transcription of aldosterone synthase over several hours",
      "Potassium acts on the anterior pituitary to increase ACTH, and ACTH is the signal that stimulates the glomerulosa to secrete aldosterone",
      "Potassium is sensed by the juxtaglomerular cells, and the renin released from them is what acts directly on the glomerulosa cell in this preparation"
    ],
    answer: 0,
    explanation: "The serum potassium level is a key regulator of aldosterone secretion, and the mechanism is electrical. A rise in extracellular potassium depolarizes the zona glomerulosa cell. Depolarization opens voltage-sensitive calcium channels, intracellular calcium rises, and the rise in calcium triggers aldosterone secretion — which is why removing extracellular calcium abolishes the response, the experimental result given. The loop makes physiological sense: aldosterone then increases potassium excretion by stimulating the epithelial sodium channel in principal cells of the collecting duct, bringing serum potassium back down. The second option reverses the electrical direction; raising extracellular potassium depolarizes rather than hyperpolarizes. Aldosterone is a steroid, so transcription is involved in its actions on target cells, but the stimulus for its secretion here is minutes-fast and calcium-dependent, not a transcriptional response to potassium. The other main regulator is angiotensin II, which activates aldosterone synthase; ACTH is needed only at a tonic low level for glomerulosa function, and this preparation contains no pituitary and no juxtaglomerular cells at all.",
    ref: "Endo-3 · LO3 · Regulation of aldosterone: ↑serum K⁺ → depolarization → voltage-sensitive Ca²⁺ channels → ↑intracellular Ca²⁺ → secretion"
  },
  {
    id: "N3-05", lec: "N3", lo: "LO4", topic: "Primary vs secondary adrenal insufficiency", figure: "n3PrimSec", priority: "must", difficulty: "hard",
    stem: "Two patients have months of fatigue, weakness, anorexia, weight loss, hypotension and documented hypoglycemia. Their other findings are shown. Which statement best explains why patient 1 has electrolyte disturbances and skin changes that patient 2 lacks?",
    options: [
      "Patient 1 lost every cortical zone, so aldosterone went with cortisol and high ACTH carries MSH activity; patient 2's low ACTH still runs the glomerulosa",
      "Patient 1 simply has more advanced disease; given enough time, patient 2 will go on to develop exactly the same potassium, bicarbonate and pigmentation changes",
      "Patient 1 has lost cortisol, and it is cortisol itself that normally suppresses melanocytes and maintains potassium excretion",
      "Patient 2 has an additional aldosterone-secreting adenoma, which is masking the potassium and bicarbonate changes of adrenal insufficiency",
      "Patient 1 has high ACTH, and ACTH is the main drive to aldosterone secretion, so the glomerulosa fails only when ACTH is high"
    ],
    answer: 0,
    explanation: "Patient 1 has Addison disease, primary adrenal insufficiency, in which autoimmune destruction takes out all zones of the cortex and only becomes apparent once about 90% of the gland is gone. Losing the glomerulosa means losing aldosterone, which gives hyperkalemia, metabolic acidosis and extracellular fluid volume contraction with hypotension. Losing cortisol removes negative feedback, so ACTH rises; because ACTH and lipotropin carry α- and β-MSH activity, the skin darkens, characteristically at the elbows, knees, nail beds, nipples, areolae and recent scars. Patient 2 has secondary insufficiency: the pituitary fails to produce ACTH, so cortisol falls and the glucocorticoid symptoms are the same, but ACTH is low, which means no hyperpigmentation. Aldosterone is preserved because the zona glomerulosa is driven mainly by angiotensin II and potassium and needs only a tonic, low level of ACTH — hence no hyperkalemia, no metabolic acidosis and no volume contraction. Severity is not the issue; the two differ in which hormone classes are lost. Cortisol does not act on melanocytes, and ACTH is not the main drive to aldosterone, which is the point of the comparison.",
    ref: "Endo-3 · LO4 · Addison disease vs secondary adrenocortical insufficiency: aldosterone preserved and no hyperpigmentation when ACTH is low"
  },
  {
    id: "N3-06", lec: "N3", lo: "LO4", topic: "Conn syndrome: alkalosis and suppressed renin", priority: "must", difficulty: "hard",
    stem: "A 51-year-old man has hypertension that persists despite three medications, with muscle cramps and polyuria. Serum potassium is 2.7 mEq/L and bicarbonate is 34 mEq/L. Plasma aldosterone is high and plasma renin activity is suppressed. CT shows a solitary 2-cm adrenal nodule. Which pair of mechanisms best explains his metabolic alkalosis and his suppressed renin?",
    options: [
      "Aldosterone drives H⁺ excretion and bicarbonate reabsorption in α-intercalated cells; and volume expansion raises renal perfusion pressure, which inhibits renin",
      "Aldosterone increases bicarbonate excretion in the collecting duct; and renin is low because the adenoma secretes a substance that destroys the juxtaglomerular cells",
      "The alkalosis comes from the hypokalemia alone, with no direct renal acid handling involved; and renin is low because aldosterone acts directly on the juxtaglomerular cell as its physiological inhibitor",
      "Aldosterone promotes H⁺ excretion in the principal cells; and renin is suppressed because the high potassium excretion lowers renal perfusion pressure",
      "Both findings follow from angiotensin II, which is high in this disease and drives acid excretion while suppressing renin by negative feedback"
    ],
    answer: 0,
    explanation: "This is Conn syndrome, primary hyperaldosteronism, usually from a solitary aldosterone-producing adenoma whose secretion is independent of the renin–angiotensin–aldosterone system. Two different collecting duct cell types carry the effects. In the principal cells, aldosterone stimulates the epithelial sodium channel, so sodium and water are retained and potassium is excreted: extracellular fluid volume expansion with hypertension, and hypokalemia. In the α-intercalated cells, aldosterone promotes H⁺ excretion and bicarbonate reabsorption, which produces the metabolic alkalosis. Renin is suppressed because the volume expansion raises renal perfusion pressure, and increased perfusion pressure inhibits renin secretion — the finding that separates primary hyperaldosteronism from the secondary forms, in which renin is high. Treatment is the aldosterone antagonist spironolactone, followed by surgical removal of the tumor. The alternatives reverse the direction of bicarbonate handling, misassign acid secretion to the principal cells, or invoke a direct action of aldosterone on the juxtaglomerular cell rather than the perfusion-pressure mechanism. Angiotensin II is low here, not high, precisely because the aldosterone excess is autonomous.",
    ref: "Endo-3 · LO4 · Conn syndrome: ENaC in principal cells (Na⁺ retention, K⁺ loss), H⁺ excretion and HCO₃⁻ reabsorption in α-intercalated cells; ↑perfusion pressure suppresses renin"
  },
  {
    id: "N3-07", lec: "N3", lo: "LO5", topic: "High-dose dexamethasone: reading cortisol and ACTH together", figure: "n3DXM", priority: "must", difficulty: "hard",
    stem: "Three patients with hypercortisolism each fail to suppress on a low-dose dexamethasone test. They then undergo a high-dose test, with the results shown. Which patient has a cortisol-secreting adrenal adenoma, and what identifies it?",
    options: [
      "Patient B: the adrenal source is autonomous so cortisol does not suppress, while the high cortisol has already suppressed ACTH through a normal pituitary",
      "Patient A: cortisol does not suppress because the adrenal gland ignores dexamethasone entirely, and the ACTH is suppressed directly by the dexamethasone itself",
      "Patient C: neither value suppresses, which is what an autonomous adrenal tumor must show for both hormones",
      "Patient B: ACTH is suppressed only because an adrenal tumor secretes a factor that inhibits the corticotrophs directly",
      "Patient A: both values suppress, which is the expected pattern for an adrenal adenoma on a high dose"
    ],
    answer: 0,
    explanation: "These tests work by negative feedback on the hypothalamic–pituitary–adrenal axis. The low-dose test separates normal people, in whom cortisol is suppressed, from anyone with hypercortisolism, in whom it is not. The high-dose test then locates the source, and reading cortisol together with ACTH gives three distinct patterns. Patient A suppresses both: a pituitary adenoma retains some feedback sensitivity and responds to a high dose, which is Cushing disease. Patient B fails to suppress cortisol but has a suppressed ACTH: the cortisol is coming from the adrenal gland itself, which does not answer to ACTH, while the high circulating cortisol feeds back normally on the pituitary and shuts ACTH off — a cortisol-secreting adrenal adenoma. Patient C suppresses neither: an ectopic source, such as a small-cell lung carcinoma, makes ACTH outside the pituitary and outside feedback control, so both the ACTH and the cortisol it drives remain high. The remaining options misread the table or invent an inhibitory factor; a suppressed ACTH beside an unsuppressed cortisol is simply feedback working on a normal pituitary.",
    ref: "Endo-3 · LO5 · High-dose DXM: pituitary adenoma suppresses both; adrenal adenoma suppresses ACTH only; ectopic ACTH suppresses neither"
  },
  {
    id: "N3-08", lec: "N3", lo: "LO5", topic: "ACTH stimulation test in hypocortisolism", figure: "n3ACTH", priority: "must", difficulty: "hard",
    stem: "Three people with a low morning cortisol undergo an ACTH stimulation test. Serum cortisol is measured before and after ACTH, with the results shown. Which interpretation is correct?",
    options: [
      "X has a primary adrenal defect: the cortex cannot respond. Y has pituitary or hypothalamic failure — an understimulated cortex still responds, but less",
      "X has pituitary failure, because the pituitary itself cannot make the ACTH that would be needed to raise the serum cortisol during a test like this one",
      "Y has the primary adrenal defect, because any rise in cortisol at all would exclude a problem arising above the level of the adrenal gland itself",
      "Both X and Y have primary adrenal disease, and the difference between their responses reflects only how much functioning cortex each one has left",
      "Neither result can distinguish the levels, because exogenous ACTH bypasses the pituitary in every case"
    ],
    answer: 0,
    explanation: "The ACTH stimulation test asks whether a low cortisol comes from the adrenal cortex itself or from insufficient stimulation above it. Giving ACTH to a normal person produces a large rise in serum cortisol. In adrenal hypofunction — a defect in the cortex, as in Addison disease — there is no rise, because the tissue that would respond has been destroyed. In hypopituitarism or hypothalamic dysfunction the cortex is intact but has been chronically understimulated, so it does respond to exogenous ACTH, just less than a normal gland does. That is precisely the pattern here: X does not move, which places the defect in the adrenal gland, while Y rises but to a lower peak than the normal subject, which places the defect in the pituitary or hypothalamus. The second and third options invert the logic: exogenous ACTH is supplied by the test, so an inability to make ACTH is exactly the situation in which cortisol still rises. The partial response in Y is the signature of secondary or tertiary insufficiency, not of a small amount of surviving cortex, and the test does distinguish the levels, which is why it is used.",
    ref: "Endo-3 · LO5 · ACTH stimulation test: no rise in adrenal hypofunction; smaller-than-normal rise in hypopituitarism or hypothalamic dysfunction"
  },
  {
    id: "N3-09", lec: "N3", lo: "LO6", topic: "What the adrenal medulla actually contributes", priority: "should", difficulty: "hard",
    stem: "A woman has both adrenal glands removed and is maintained on glucocorticoid and mineralocorticoid replacement. Follow-up studies show that her plasma epinephrine has fallen to very low levels, while her plasma norepinephrine is essentially unchanged. She tolerates exercise and cold exposure normally. Which statement best explains these findings?",
    options: [
      "Most circulating norepinephrine comes from postganglionic sympathetic neurons, so only epinephrine falls — hence the medulla is not essential for life",
      "The medulla is the main source of circulating norepinephrine, and her level is being maintained only by the glucocorticoid replacement that she is taking",
      "Chromaffin cells are postganglionic sympathetic neurons with long axons, so the ones lying outside the gland carry on releasing epinephrine into the blood",
      "Epinephrine fell because her mineralocorticoid replacement suppresses phenylethanolamine N-methyltransferase in the sympathetic ganglia that remain",
      "Norepinephrine is unchanged because it is converted back from circulating epinephrine as fast as the medulla would have produced it"
    ],
    answer: 0,
    explanation: "About 80% of the chromaffin cells of the adrenal medulla express phenylethanolamine N-methyltransferase, which adds a methyl group to norepinephrine and converts it to epinephrine; the other 20% release norepinephrine. The medulla is therefore the main source of circulating epinephrine, and removing it drops plasma epinephrine sharply. Circulating norepinephrine is a different matter: most of it comes from postganglionic sympathetic neurons throughout the body, so losing the medulla leaves it essentially unchanged. Since norepinephrine is the major stress hormone and rises rapidly with exercise, cold exposure, emergencies and hypoglycemia, those responses survive, and the adrenal medulla is not essential for life — unlike the cortex, where glucocorticoids must be replaced or death results. Chromaffin cells are modified postganglionic sympathetic neurons, but they have no axons or dendrites and sit within the gland, so none remain after adrenalectomy. The methyltransferase acts in the medulla and is stimulated by cortisol, not suppressed by mineralocorticoid, and epinephrine is not reconverted to norepinephrine; its metabolic end product is vanillylmandelic acid.",
    ref: "Endo-3 · LO6 · Adrenal medulla: PNMT in chromaffin cells makes epinephrine; medullectomy lowers plasma EP but not NE; medulla not essential for life"
  },
  {
    id: "N3-10", lec: "N3", lo: "LO6 / LO3", topic: "Why the cortex controls medullary epinephrine", priority: "should", difficulty: "hard",
    stem: "A 34-year-old woman with long-standing autoimmune Addison disease is studied. Imaging shows that her adrenal medulla is structurally preserved even though the cortex is destroyed. Her plasma norepinephrine is normal, but her plasma epinephrine is persistently low, and it does not normalize on her usual oral glucocorticoid replacement. Which mechanism best explains the low epinephrine?",
    options: [
      "Cortisol from the surrounding cortex normally diffuses into the medulla and stimulates PNMT, so with the cortex destroyed less norepinephrine is methylated",
      "ACTH is the direct stimulus to phenylethanolamine N-methyltransferase, and in Addison disease ACTH is low",
      "Epinephrine is made in the cortex rather than the medulla, so destroying the cortex removes the site of synthesis",
      "Aldosterone deficiency prevents the chromaffin cells from depolarizing, so stored epinephrine cannot be released",
      "The high ACTH of Addison disease accelerates the conversion of epinephrine into vanillylmandelic acid, so plasma epinephrine is cleared faster than it can be made"
    ],
    answer: 0,
    explanation: "Epinephrine is made in the medulla, where phenylethanolamine N-methyltransferase adds a methyl group to norepinephrine, and the expression of that enzyme depends on cortisol. Cortisol made in the surrounding cortex diffuses into the medulla and stimulates the enzyme, so chromaffin cells normally sit in a far higher cortisol concentration than anything the systemic circulation delivers. When autoimmune destruction removes the cortex, that local signal is lost even though the chromaffin cells themselves are intact, so less norepinephrine is converted and plasma epinephrine stays low; ordinary oral replacement restores systemic cortisol but not the local concentration the medulla is accustomed to. Norepinephrine is unaffected because most of the circulating hormone comes from postganglionic sympathetic neurons. ACTH stimulates the cortex, not the methyltransferase, and in Addison disease ACTH is high rather than low — which is what causes the hyperpigmentation. Epinephrine is a medullary product, aldosterone has no role in chromaffin cell depolarization, and vanillylmandelic acid is the normal metabolic end product measured in plasma and urine, not an ACTH-driven clearance pathway.",
    ref: "Endo-3 · LO6/LO3 · Cortisol from the cortex diffuses into the medulla and increases PNMT expression (NE → EP)"
  }
);

/* ---------------- Figures for Endo 3 ---------------- */
(() => {
  // Steroid synthesis pathway with labeled enzyme steps
  const C1 = 14, C2 = 215, C3 = 430, W = 130, H = 24;
  const R = { r0: 6, r1: 58, r2: 110, r3: 162, r4: 214, r5: 262 };
  const box = (x, y, t, fill) => `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="7" style="fill:${fill || "var(--panel)"};stroke:var(--line);stroke-width:1.2"/><text x="${x + W / 2}" y="${y + 16}" text-anchor="middle" font-size="10.5" style="fill:var(--ink)">${t}</text>`;
  const vArrow = (x, y1, y2, letter) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 6}" style="stroke:var(--muted);stroke-width:2" marker-end="url(#n3a)"/><text x="${x + 7}" y="${(y1 + y2) / 2 + 4}" font-size="12" font-weight="800" style="fill:var(--accent)">${letter}</text>`;
  const hArrow = (x1, x2, y, letter) => `<line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}" style="stroke:var(--muted);stroke-width:2" marker-end="url(#n3a)"/><text x="${(x1 + x2) / 2}" y="${y - 7}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--accent)">${letter}</text>`;
  const path = `<svg viewBox="0 0 620 322" font-family="inherit">
    <defs><marker id="n3a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" style="fill:var(--muted)"/></marker></defs>
    <text x="${C1 + W / 2}" y="${R.r0 - 0}" text-anchor="middle" font-size="9" style="fill:var(--muted)"></text>
    ${box(C1, R.r0, "Cholesterol", "color-mix(in srgb,var(--n3) 16%,var(--panel))")}
    ${box(C1, R.r1, "Pregnenolone")}${box(C2, R.r1, "17-OH-pregnenolone")}${box(C3, R.r1, "DHEA", "color-mix(in srgb,var(--r1) 14%,var(--panel))")}
    ${box(C1, R.r2, "Progesterone")}${box(C2, R.r2, "17-OH-progesterone")}${box(C3, R.r2, "Androstenedione", "color-mix(in srgb,var(--r1) 14%,var(--panel))")}
    ${box(C1, R.r3, "DOC")}${box(C2, R.r3, "11-deoxycortisol")}
    ${box(C1, R.r4, "Corticosterone")}${box(C2, R.r4, "Cortisol", "color-mix(in srgb,var(--n2) 16%,var(--panel))")}
    ${box(C1, R.r5, "Aldosterone", "color-mix(in srgb,var(--n1) 16%,var(--panel))")}
    ${vArrow(C1 + 55, R.r0 + H, R.r1, "")}<text x="${C1 + 64}" y="${R.r0 + H + 16}" font-size="9" style="fill:var(--muted)">desmolase (ACTH)</text>
    ${[C1, C2, C3].map(c => vArrow(c + 55, R.r1 + H, R.r2, "A")).join("")}
    ${[C1, C2].map(c => vArrow(c + 55, R.r2 + H, R.r3, "B")).join("")}
    ${[C1, C2].map(c => vArrow(c + 55, R.r3 + H, R.r4, "C")).join("")}
    ${vArrow(C1 + 55, R.r4 + H, R.r5, "F")}
    ${hArrow(C1 + W, C2, R.r1 + 12, "D")}${hArrow(C1 + W, C2, R.r2 + 12, "D")}
    ${hArrow(C2 + W, C3, R.r1 + 12, "E")}${hArrow(C2 + W, C3, R.r2 + 12, "E")}
    <text x="${C1 + W / 2}" y="${R.r5 + H + 16}" text-anchor="middle" font-size="9" style="fill:var(--n1)">mineralocorticoid</text>
    <text x="${C2 + W / 2}" y="${R.r4 + H + 16}" text-anchor="middle" font-size="9" style="fill:var(--n2)">glucocorticoid</text>
    <text x="${C3 + W / 2}" y="${R.r2 + H + 16}" text-anchor="middle" font-size="9" style="fill:var(--r1)">androgens</text>
    <text x="14" y="312" font-size="10" style="fill:var(--muted)"><tspan font-weight="800" style="fill:var(--accent)">A</tspan> 3β-HSD   <tspan font-weight="800" style="fill:var(--accent)">B</tspan> 21-hydroxylase   <tspan font-weight="800" style="fill:var(--accent)">C</tspan> 11β-hydroxylase   <tspan font-weight="800" style="fill:var(--accent)">D</tspan> 17α-hydroxylase   <tspan font-weight="800" style="fill:var(--accent)">E</tspan> 17,20-lyase   <tspan font-weight="800" style="fill:var(--accent)">F</tspan> aldosterone synthase</text>
  </svg>`;
  Object.assign(FIGS, {
    n3Path: path,
    n3Enzymes: FTABLE(["Congenital block", "Cortisol", "Mineralocorticoid activity", "Adrenal androgens", "Blood pressure", "Serum K⁺"], [
      ["Deficiency 1", "↓", "↓ (salt wasting)", "↑", "↓", "↑"],
      ["Deficiency 2", "↓", "↑ (DOC)", "↑", "↑", "↓"],
      ["Deficiency 3", "↓", "↑ (DOC)", "↓", "↑", "↓"]
    ]),
    n3PrimSec: FTABLE(["", "Patient 1", "Patient 2"], [
      ["Plasma ACTH", "Markedly elevated", "Low"],
      ["Serum cortisol", "Low", "Low"],
      ["Plasma aldosterone", "Low", "Normal"],
      ["Serum K⁺ (3.5–5.0 mEq/L)", "5.9", "4.2"],
      ["Serum HCO₃⁻ (22–28 mEq/L)", "18", "24"],
      ["Skin", "Darkening of elbows, knuckles, nipples and recent scars", "Normal"]
    ]),
    n3DXM: FTABLE(["High-dose dexamethasone", "Serum cortisol", "Plasma ACTH"], [
      ["Patient A", "Suppressed", "Suppressed"],
      ["Patient B", "Not suppressed", "Suppressed"],
      ["Patient C", "Not suppressed", "Not suppressed"]
    ]),
    n3ACTH: GROUPBARS({
      groups: ["Normal subject", "Patient X", "Patient Y"], yMax: 30, yTicks: [0, 10, 20, 30], yLabel: "Serum cortisol (µg/dL)",
      series: [
        { label: "Baseline", color: "color-mix(in srgb,var(--muted) 70%,transparent)", values: [8, 2.5, 3] },
        { label: "After ACTH", color: "var(--n3)", values: [26, 3, 12] }
      ]
    })
  });
})();
