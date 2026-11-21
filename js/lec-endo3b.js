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
    id: "N3-16", lec: "N3", lo: "LO4", topic: "The molecule behind the skin darkening", priority: "must", difficulty: "hard",
    stem: "A 38-year-old woman with autoimmune Addison disease has darkening of the skin over her elbows and knuckles, her nipples and areolae, and a surgical scar from two years ago. A second patient with equally severe hypocortisolism from a non-functioning anterior pituitary has no pigmentary change at all. Which explanation best accounts for the difference?",
    options: [
      "In primary adrenal failure the loss of cortisol feedback drives ACTH very high, and the melanocyte-stimulating peptides derived from the same precursor rise with it",
      "In primary adrenal failure the adrenal cortex releases melanin precursors directly into the circulation as the gland is destroyed by the autoimmune process",
      "In primary adrenal failure the accompanying aldosterone deficiency raises serum potassium, and hyperkalemia stimulates melanocytes in sun-exposed and traumatized skin",
      "In pituitary failure the low cortisol is compensated by adrenal androgens, and those androgens suppress the melanocyte response that would otherwise darken the skin",
      "In pituitary failure the hypothalamus continues to release CRH, and circulating CRH inhibits melanocytes directly at sites of previous skin injury"
    ],
    answer: 0,
    explanation: "Hyperpigmentation is the single clinical sign that separates primary from secondary adrenal insufficiency at the bedside, and the reason is a shared precursor. Addison disease destroys the cortex, cortisol falls, feedback on the hypothalamus and pituitary is lost and ACTH rises markedly. ACTH is cleaved from pro-opiomelanocortin, and the same processing yields α-melanocyte-stimulating hormone, with β-MSH arising from lipotropin; these peptides stimulate melanocytes, so the skin darkens in a characteristic distribution over elbows, knees, knuckles, nail beds, nipples, areolae and recent scars. In secondary insufficiency the lesion is the pituitary itself, so ACTH is low rather than high and there is no pigmentary stimulus at all — which is why the second patient looks normal despite being equally cortisol-deficient. The other distinguishing feature follows the same logic: aldosterone is preserved in secondary insufficiency, so there is no hyperkalemia, no metabolic acidosis and no volume contraction. The distractors invent sources of melanin, misattribute the pigmentation to potassium, or give CRH an action it does not have.",
    ref: "Endo-3 · LO4 · Addison: ↑↑ACTH from lost cortisol feedback, and α-MSH (from POMC) with β-MSH (from lipotropin) darken skin. Secondary insufficiency has low ACTH — no pigmentation, and aldosterone preserved"
  },
  {
    id: "N3-17", lec: "N3", lo: "LO1 / LO3", topic: "Why only one zone makes aldosterone", priority: "should", difficulty: "hard",
    stem: "A patient with an ACTH-secreting pituitary adenoma has a markedly raised cortisol, but her plasma aldosterone is normal and her renin is normal. Which feature of adrenal cortical organization best explains why a very high ACTH does not produce a correspondingly high aldosterone?",
    options: [
      "Aldosterone synthase is expressed only in the zona glomerulosa, whose output is governed mainly by angiotensin II and serum potassium rather than by ACTH",
      "The zona glomerulosa lacks cholesterol desmolase, so it cannot make any steroid at all unless angiotensin II supplies it with pregnenolone from the zona fasciculata",
      "Aldosterone is not made in the adrenal cortex but in the adrenal medulla, which has no ACTH receptors and responds only to sympathetic preganglionic stimulation",
      "ACTH actively inhibits the zona glomerulosa while stimulating the other two zones, which is why mineralocorticoid output falls whenever glucocorticoid output rises",
      "Aldosterone has a much longer half-life than cortisol, so its plasma concentration cannot change detectably over the time course of an ACTH-driven rise in cortisol"
    ],
    answer: 0,
    explanation: "The cortex is organized so that each zone makes a different class of steroid because each expresses a different terminal enzyme, and the control of each zone matches what its product does. The glomerulosa is the only zone expressing aldosterone synthase, CYP11B2, which catalyzes the terminal steps of aldosterone synthesis, and it is activated by angiotensin II; serum potassium is the other key stimulus, depolarizing the glomerulosa cell, opening voltage-sensitive calcium channels and raising intracellular calcium to trigger secretion. Since aldosterone's job is volume and potassium balance, it answers to the renin–angiotensin system and to potassium rather than to the stress axis. ACTH is required only tonically and at a low level, which is also why aldosterone is preserved in secondary adrenal insufficiency. The glomerulosa does express cholesterol desmolase like the rest of the cortex, so option (b) is wrong; the medulla makes catecholamines, not steroids; ACTH does not inhibit the glomerulosa; and aldosterone's half-life is short rather than long.",
    ref: "Endo-3 · LO1/LO3 · Zone-specific enzymes: aldosterone synthase (CYP11B2) only in glomerulosa, which answers to angiotensin II and serum K⁺. ACTH is needed only tonically — hence preserved aldosterone in secondary insufficiency"
  },
  {
    id: "N3-18", lec: "N3", lo: "LO4", topic: "Why the limbs are thin and the trunk is not", priority: "must", difficulty: "medium",
    stem: "A 46-year-old man on long-term high-dose glucocorticoid therapy has gained 14 kg, but the weight is centred on his abdomen and he has a rounded face, a prominent interscapular fat pad and supraclavicular fullness. His arms and legs look thin, he cannot rise from a low chair without using his hands, and a recent abdominal wound healed slowly leaving a wide purple stretch mark. Which combination of cortisol's actions best explains this pattern?",
    options: [
      "Increased proteolysis with decreased protein synthesis wastes the proximal muscle and weakens dermal collagen, while lipolysis with redistribution deposits fat centrally",
      "Increased protein synthesis thickens the trunk while unopposed lipolysis strips fat from the limbs, so the two tissues change in the same direction at different sites",
      "Decreased proteolysis allows protein to accumulate in the trunk, while increased intestinal calcium absorption accounts for both the striae and the delayed wound healing",
      "Increased insulin sensitivity of adipose tissue drives the central deposition, while the proximal weakness reflects potassium loss through the mineralocorticoid action of cortisol",
      "Decreased lipolysis spares central fat stores, while increased type I collagen synthesis produces the wide striae as the expanding abdominal wall stretches the dermis"
    ],
    answer: 0,
    explanation: "Each physical sign in Cushing syndrome traces back to cortisol's catabolic action on protein combined with its effects on fat. Cortisol increases protein catabolism and decreases new protein synthesis, which wastes muscle — most obviously the proximal muscle of the limbs, producing thin extremities and the inability to rise from a chair without using the arms. The same loss of protein affects the dermis, where decreased type I collagen synthesis thins the skin, so it bruises easily, heals poorly and tears into the wide purple striae that are characteristic. Fat behaves differently: lipolysis is increased, yet the fat is redistributed centrally, giving central obesity with a moon face, supraclavicular fat and a buffalo hump. The accompanying hyperglycemia and hypertension complete the picture. The distractors reverse the key directions — protein synthesis is decreased rather than increased, adipose insulin sensitivity is decreased rather than increased, and type I collagen production falls rather than rises, which is the very reason the striae form.",
    ref: "Endo-3 · LO4 · Cushing: ↑proteolysis and ↓protein synthesis → proximal myopathy, thin skin, poor healing, striae (↓type I collagen); lipolysis with central redistribution → moon face, buffalo hump, central obesity"
  },
  {
    id: "N3-19", lec: "N3", lo: "LO3", topic: "The cost of the anti-inflammatory effect", priority: "should", difficulty: "medium",
    stem: "A 62-year-old woman has been taking high-dose glucocorticoids for eight months. She develops a deep soft-tissue infection, but her temperature is 37.2 °C, the overlying skin is barely red and she reports little pain, so the infection is extensive by the time it is recognised. Which property of glucocorticoids best explains this presentation?",
    options: [
      "Their anti-inflammatory and immunosuppressive actions blunt the local and systemic signs by which an infection would ordinarily announce itself",
      "They are bactericidal at high concentration, so the organism is partly cleared and produces a smaller inflammatory response than it otherwise would",
      "They raise the pain threshold by sensitising peripheral nociceptors, which is why pain is reported late while the inflammatory response itself is unaffected",
      "They cause a neutrophil leukopenia so severe that no inflammatory infiltrate can form, and the infection therefore remains confined to the soft tissue",
      "They increase capillary permeability at the site of infection, so inflammatory mediators are cleared into the circulation before local signs can develop"
    ],
    answer: 0,
    explanation: "Two of cortisol's listed actions — the anti-inflammatory effect and the suppression of the immune response — are therapeutically valuable and clinically treacherous for the same reason. They are what make glucocorticoids useful in inflammatory disease, and they are why a patient taking them can harbour a serious infection while looking almost well: the redness, swelling, fever and pain that would normally prompt early attention are all suppressed, so infections present late and are more severe when they do. The lecture notes the related point that glucocorticoids open airways and decrease the pain threshold, which contributes to the deceptive comfort. The distractors misstate the pharmacology or the direction of effect. Glucocorticoids have no bactericidal action; decreasing a pain threshold is not the same as sensitising nociceptors, and the stem's absent redness and fever require an explanation beyond pain perception; the characteristic haematological change is a neutrophilia from demargination rather than a leukopenia; and glucocorticoids decrease rather than increase capillary permeability.",
    ref: "Endo-3 · LO3 · Glucocorticoids are anti-inflammatory and immunosuppressive — infections present late and look mild; they also open airways and lower the pain threshold"
  },
  {
    id: "N3-20", lec: "N3", lo: "LO6", topic: "Why the metabolite is measured", priority: "should", difficulty: "medium",
    stem: "A 41-year-old man has episodes of headache, palpitations and drenching sweats two or three times a week, with severe hypertension during an episode and a normal blood pressure between them. A plasma catecholamine concentration drawn in clinic on a symptom-free afternoon is normal. Which approach to the biochemical diagnosis is best supported by the physiology, and why?",
    options: [
      "Measure the catecholamine metabolite vanillylmandelic acid in urine, because it accumulates from the episodic bursts of secretion that a single timed plasma sample is likely to miss",
      "Repeat the plasma catecholamine measurement on several symptom-free afternoons, because a tumour secretes at a constant rate and a single assay failure is the likeliest explanation for the normal result",
      "Measure plasma cortisol instead, because cortisol drives the conversion of norepinephrine to epinephrine and so reflects tumour activity more stably than catecholamines do",
      "Measure urinary 17-ketosteroids, because they are the metabolic end products of adrenal medullary secretion and are excreted continuously regardless of the timing of episodes",
      "Proceed directly to adrenal imaging without biochemical testing, because a normal plasma catecholamine concentration excludes a catecholamine-secreting tumour"
    ],
    answer: 0,
    explanation: "The clinical picture is the classical triad of pheochromocytoma — headache, palpitations and episodic sweating, with hypertension — and the word that governs the investigation is episodic. A catecholamine-secreting tumour releases in bursts, so plasma catecholamines drawn between episodes can be entirely normal and a normal value excludes nothing. The metabolic end products of the adrenalins are vanillylmandelic acid, which can be measured in plasma and urine, and raised urinary VMA is the diagnostic marker given in the lecture: because it accumulates in urine over the collection period, it integrates secretion across episodes instead of sampling one instant. Option (b) contradicts the episodic nature the stem has carefully established. Cortisol does drive PNMT and therefore epinephrine synthesis, but measuring it says nothing about tumour activity. 17-ketosteroids are urinary androgen metabolites, relevant to congenital adrenal hyperplasia and the cortex, not to the medulla. And imaging without biochemical confirmation inverts the diagnostic sequence.",
    ref: "Endo-3 · LO6 · Pheochromocytoma secretes episodically, so a between-episode plasma catecholamine can be normal; urinary VMA, the catecholamine end product, is the diagnostic marker"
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
