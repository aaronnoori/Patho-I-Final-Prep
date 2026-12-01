/* =====================================================================
   Repro 3 — BATCH 2 (lec "R3")  ids R3-11 … R3-20
   Dr. Maiyon Park · Pathophysiology 5160 · Reproduction 3
   Batch 1 took: 46,XX male (no uterus), gonadotropin panel, CAIS breasts,
   5α-reductase at puberty, aromatase deficiency, Klinefelter, XYY vs
   Klinefelter, Turner associations, Kallmann + descent, cryptorchidism
   management. TBL10 Q9–14 then asked the same syndromes as "name the
   diagnosis". Endo-3 batch 1 Q02 already owns the three-way CAH enzyme
   table, so this batch does not repeat it.
   What was left, and is used here:
   LO1  Swyer's intact uterus and donor-egg fertility; SRY-negative
        46,XX male; why the 46,XX male presents in adolescence  → 11, 12, 17
   LO2  origin of the nondisjunction (paternal MI vs MII);
        Klinefelter vs 46,XX male; Turner vs Swyer streak gonads → 14, 19, 20
   LO3  Kallmann in the female, against Turner                  → 15
   LO4  why a virilized 46,XX CAH infant still has a uterus;
        fetal virilization in aromatase deficiency              → 13, 18
   LO5  why the testes are undescended in CAIS                  → 16
   Figures: 14 nondisjunction table · 15 hormone panel ·
            17 gonadotropin bars · 19 comparison table
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R3-11", lec: "R3", lo: "LO1 / LO2c", topic: "Swyer syndrome vs Turner", type: "recall", priority: "must", difficulty: "medium",
    stem: "Swyer syndrome: karyotype, defect, gonads, internal ducts, external genitalia, hormones at puberty, and fertility option. Then name the features that distinguish Turner syndrome.",
    recall: "Swyer: 46,XY, SRY mutation/deletion → no testis → streak gonads → no AMH → uterus and tubes present; no testosterone → female external genitalia; estrogen ↓, FSH/LH ↑ → no puberty, primary amenorrhea; normal stature; pregnancy possible with a donor oocyte\nTurner: 45,X; streak ovaries with the same hormones, but short stature, webbed neck, low hairline, cubitus valgus, shield chest; bicuspid aortic valve, coarctation, horseshoe kidney",
    answer: 0,
    explanation: "Both conditions give streak gonads with low estrogen and high gonadotropins and a uterus, so the gonad picture alone cannot separate them; the karyotype and Turner's somatic features can. Because Swyer patients have a uterus, they can carry a pregnancy, unlike CAIS. Common slip: expecting Müllerian regression in Swyer, which requires Sertoli-cell AMH that never forms.",
    ref: "Repro-3 · LO1/LO2c · Swyer 46,XY: no SRY → streak gonads, no AMH (uterus present), ↓estrogen ↑FSH/LH. Turner 45,X: same hormones plus short stature and cardiac/renal anomalies"
  },
  {
    id: "R3-12", lec: "R3", lo: "LO1", topic: "46,XX male", type: "recall", priority: "must", difficulty: "medium",
    stem: "46,XX testicular DSD (46,XX male): mechanism, gonads, Müllerian structures, external genitalia, hormone arrows, typical age at diagnosis, and how it differs from Klinefelter.",
    recall: "Yp → X translocation in paternal meiosis carrying SRY (~80%); SRY-negative cases activate the pathway below SRY (SOX9)\nTestes form → Sertoli AMH → no uterus or tubes; male external genitalia\nSmall firm testes, azoospermia, gynecomastia; testosterone ↓, FSH/LH ↑\nDiagnosed in adolescence or at an infertility work-up\nvs Klinefelter: same hormone picture, but typically shorter; karyotype 46,XX decides",
    answer: 0,
    explanation: "Any route to SOX9 activation builds a testis, and once Sertoli cells exist their AMH removes the Müllerian ducts exactly as in a 46,XY male. Without the rest of the Y chromosome, spermatogenesis fails, so the endocrine picture mimics Klinefelter. Common slip: predicting a uterus because the karyotype is XX.",
    ref: "Repro-3 · LO1 · 46,XX male: SRY on X (or SOX9 activated) → testes, AMH, no uterus; small testes, azoospermia, ↓T ↑FSH/LH — Klinefelter-like but 46,XX and shorter"
  },
  {
    id: "R3-13", lec: "R3", lo: "LO4b / LO5", topic: "Complete androgen insensitivity (CAIS)", type: "recall", priority: "must", difficulty: "medium",
    stem: "CAIS: karyotype, defect, gonads and their position, internal ducts, external genitalia, breasts, sexual hair, and hormone arrows (testosterone, LH, estrogen).",
    recall: "46,XY, androgen receptor mutation (X-linked)\nTestes present but undescended (intra-abdominal/inguinal) — descent is androgen-dependent\nAMH intact → no uterus or tubes; no Wolffian derivatives (no androgen action)\nFemale external genitalia, short blind-ending vagina\nBreasts develop (testosterone aromatized to estrogen); sparse pubic/axillary hair\nTestosterone ↑ or high-normal, LH ↑ (no feedback), estrogen normal-female range",
    answer: 0,
    explanation: "The testes work: Sertoli AMH removes the Müllerian ducts and Leydig cells make plenty of testosterone, but nothing can respond to it. Without androgen feedback LH stays high, driving more testosterone, which aromatase turns into enough estrogen for breasts. Sexual hair needs androgen action and stays sparse. Common slip: predicting a uterus (that is Swyer).",
    ref: "Repro-3 · LO4b · CAIS 46,XY: AR mutation → female phenotype, breasts (aromatized T), sparse hair, no uterus (AMH), undescended testes, ↑LH and T"
  },
  {
    id: "R3-14", lec: "R3", lo: "LO2a / LO2b", topic: "Where the extra chromosome came from", figure: "r3Nondis", priority: "should", difficulty: "hard",
    stem: "Two unrelated men are karyotyped. Man 1 is 47,XXY with small firm testes, gynecomastia and infertility. Man 2 is 47,XYY with normal testes, normal testosterone and three children. Which account of the meiotic error is most consistent with these two karyotypes?",
    options: [
      "Man 2's extra Y can only come from paternal nondisjunction at meiosis II or a postzygotic error, whereas Man 1's extra X may come from either parent",
      "Both karyotypes require paternal nondisjunction at meiosis I, since only the first division separates the X from the Y in a developing spermatocyte",
      "Both karyotypes require maternal nondisjunction, because the prolonged prophase I arrest of the oocyte is the only setting in which chromosomes mis-segregate",
      "Man 1's extra X can only be paternal, whereas Man 2's extra Y must be maternal, since each parent contributes the chromosome the other cannot supply",
      "Neither karyotype arises from nondisjunction; both result from translocation of chromosomal material during paternal meiosis, as in the 46,XX male"
    ],
    answer: 0,
    explanation: "Work out which division could have produced each gamete. A YY sperm requires two identical Y chromatids in one cell, and sister chromatids separate only at meiosis II — so an extra Y in 47,XYY must come from paternal nondisjunction at meiosis II, or else from a postzygotic mitotic error in the early embryo. An extra X in 47,XXY has two possible routes: paternal nondisjunction at meiosis I, which keeps the X and the Y together and yields an XY sperm, or maternal nondisjunction at meiosis I or II, which yields an XX egg. So Klinefelter syndrome can be maternal or paternal in origin, while XYY cannot be maternal at all, since a mother has no Y to contribute. Option (b) is wrong for the XYY case, where an error at meiosis I could only produce XY. Option (c) ignores that a mother cannot supply a Y. Option (d) reverses both. Option (e) borrows the mechanism of the 46,XX male, where an X–Y translocation rather than nondisjunction is responsible, and the karyotype has the normal chromosome number.",
    ref: "Repro-3 · LO2a/LO2b · 47,XXY from paternal nondisjunction at MI (XY sperm) or maternal at MI/MII (XX egg); 47,XYY from paternal MII (YY sperm) or a postzygotic mitotic error"
  },
  {
    id: "R3-15", lec: "R3", lo: "LO3 / LO2c", topic: "Two girls with primary amenorrhea", figure: "r3KalTur", priority: "must", difficulty: "hard",
    caption: "Two 16-year-olds presenting with primary amenorrhea and absent breast development.",
    stem: "Two 16-year-old girls present with primary amenorrhea and absent breast development. Their hormone results are shown. Patient 1 has a normal height and reports that she has never been able to smell anything; Patient 2 is 146 cm tall with a webbed neck. Which pair of diagnoses fits, and what single measurement separated them?",
    options: [
      "Patient 1 has Kallmann syndrome and Patient 2 has Turner syndrome; the gonadotropins separate them, being low in Patient 1 and high in Patient 2",
      "Patient 1 has Turner syndrome and Patient 2 has Kallmann syndrome; the estradiol separates them, being undetectable only in Turner syndrome",
      "Both have Turner syndrome with differing mosaicism; the gonadotropins cannot separate them because streak gonads raise FSH and LH in every case",
      "Patient 1 has Kallmann syndrome and Patient 2 has Swyer syndrome; the karyotype separates them, since only Swyer syndrome carries a 46,XY complement",
      "Both have Kallmann syndrome; the anosmia in Patient 1 is incidental, since Kallmann syndrome is a recognised cause of short stature with a webbed neck"
    ],
    answer: 0,
    explanation: "Both girls have the same presenting complaint, and the gonadotropins tell you at once where the lesion lies. Kallmann syndrome affects 46,XX individuals as well as 46,XY: the GnRH-producing neurons fail to migrate from the olfactory placode to the hypothalamus at around 6 to 8 weeks of gestation, so GnRH is deficient and FSH and LH are low, and the olfactory bulbs develop abnormally, which is why anosmia accompanies the failure of puberty. Low gonadotropins with low estradiol is hypogonadotropic hypogonadism — the problem is above the gonad. Turner syndrome is the opposite pattern: the gonad itself is a streak, so estradiol is low and FSH and LH rise, and the somatic features of short stature and a webbed neck point to 45,X. The anosmia and the normal height in Patient 1, and the short stature and webbing in Patient 2, each corroborate the hormonal split. Option (b) reverses the two, and estradiol is low in both, so it cannot be the discriminator. Streak gonads do raise gonadotropins, but Patient 1's are low, which excludes them. Swyer syndrome would also give high gonadotropins.",
    ref: "Repro-3 · LO3/LO2c · Kallmann (either sex): GnRH neurons fail to migrate → ↓LH/FSH with anosmia. Turner: streak gonads → ↑LH/FSH. Low vs high gonadotropins places the lesion"
  },
  {
    id: "R3-16", lec: "R3", lo: "LO4c", topic: "5α-reductase deficiency", type: "recall", priority: "must", difficulty: "medium",
    stem: "5α-reductase deficiency: inheritance and gene, the lab signature, what is normal vs abnormal at birth (internal vs external), and what happens at puberty.",
    recall: "Autosomal recessive SRD5A2 (5α-reductase type II) → ↓DHT\nLabs: testosterone normal/↑, DHT ↓, ↑T:DHT ratio\nBirth: testes and Wolffian structures normal (testosterone), no uterus (AMH); external genitalia female-appearing (DHT-dependent), prostate small\nPuberty: testosterone surge → voice deepens, muscle ↑, phallus grows, testes may descend — partial virilization; little facial/body hair, no male-pattern baldness; fertility reduced",
    answer: 0,
    explanation: "Anything testosterone does directly is intact, so internal male structures form and pubertal virilization occurs; anything that needs DHT (external genitalia, prostate, male-pattern hair) is deficient. That is why a child raised as a girl may virilize at puberty. Common slip: expecting a uterus or Wolffian failure.",
    ref: "Repro-3 · LO4c · 5α-reductase II deficiency: ↑T:DHT; female-appearing external genitalia at birth, normal internal male ducts, no uterus; virilizes at puberty from testosterone"
  },
  {
    id: "R3-17", lec: "R3", lo: "LO1 / LO2a", topic: "Why this man was not diagnosed as a child", figure: "r3XXmale", priority: "should", difficulty: "medium",
    caption: "Reproductive hormones in three adult men, each shown as a percentage of the upper limit of the adult male reference range.",
    stem: "A 46,XX male and a 47,XXY male are compared with a healthy control. Both patients were phenotypically unremarkable boys and neither was diagnosed before adolescence. Which explanation best accounts for the normal male appearance at birth in both, and for the timing of their presentation?",
    options: [
      "Testes formed and secreted anti-Müllerian hormone and testosterone in fetal life, so genital development was normal; it is the later tubular failure that produces the adolescent and adult complaints",
      "Both conditions suppress androgen production only after birth, so the fetus is exposed to normal androgen while the neonate and child are exposed to none at all, which is why neither boy was examined again until adolescence",
      "Both conditions cause ambiguous genitalia at birth that is usually overlooked, and the adolescent presentation reflects the first careful examination rather than any change in physiology",
      "Maternal estrogen crossing the placenta masculinizes the fetus in both conditions, and its withdrawal after delivery is what eventually produces the small testes",
      "Both conditions leave the Müllerian ducts intact in fetal life, and the internal female structures are what cause the gynecomastia and infertility detected in adolescence"
    ],
    answer: 0,
    explanation: "In both conditions a testis forms, and that is what decides the newborn examination. The 46,XX male has a testis because Yp material carrying SRY, or the pathway downstream of it, was translocated onto an X; the 47,XXY male has a testis because a Y chromosome with SRY is present. In each case Sertoli cells made AMH, so there are no Müllerian structures, and Leydig cells made testosterone, so the Wolffian derivatives and external genitalia are male — hence a normal-looking boy. What fails later is the seminiferous tubule: in Klinefelter syndrome the tubules undergo hyalinization and fibrosis, and in the 46,XX male the testes are small, firm and atrophic with impaired spermatogenesis. So both present in adolescence or adulthood with small firm testes, azoospermia and infertility, gynecomastia, a low testosterone and raised FSH and LH. The distractors propose mechanisms the lecture excludes: neither condition presents with ambiguous genitalia, maternal estrogen does not masculinize a fetus, and Müllerian structures are absent in both because AMH was secreted normally.",
    ref: "Repro-3 · LO1/LO2a · 46,XX male and Klinefelter both form testes (AMH + testosterone in fetal life → normal male genitalia); tubular failure appears later → small firm testes, azoospermia, gynecomastia, ↓T with ↑FSH/LH"
  },
  {
    id: "R3-18", lec: "R3", lo: "LO4d / LO4a", topic: "Aromatase deficiency vs 46,XX CAH", type: "recall", priority: "must", difficulty: "medium",
    stem: "Aromatase deficiency: the gene and reaction, findings in a 46,XX patient at birth and at puberty, findings shared by both sexes, and the single lab that separates it from 21-hydroxylase CAH in a virilized 46,XX newborn.",
    recall: "CYP19A1; androgens (testosterone, androstenedione) → estrogens blocked\n46,XX at birth: ambiguous/virilized external genitalia, but ovaries + uterus present (no AMH)\nPuberty (46,XX): no breast development, primary amenorrhea, acne, hirsutism, ovarian cysts\nBoth sexes: tall with delayed epiphyseal closure, ↓bone density, insulin resistance, fatty liver\nSeparator: 17-hydroxyprogesterone normal (↑↑ in 21-OH CAH), adrenals normal",
    answer: 0,
    explanation: "Unaromatized androgen virilizes the female fetus, but duct fate is untouched because there is no testis and no AMH — the same reason a virilized CAH girl keeps her uterus. Estrogen is needed in both sexes for epiphyseal closure, bone mineralization and metabolic health, which is why affected men are also tall with open growth plates. Common slip: diagnosing CAH from ambiguous genitalia without checking 17-OHP.",
    ref: "Repro-3 · LO4d · Aromatase (CYP19A1) deficiency: virilized 46,XX with uterus, no breasts at puberty, tall with open epiphyses in both sexes; 17-OHP normal (unlike CAH)"
  },
  {
    id: "R3-19", lec: "R3", lo: "LO1 / LO2a", topic: "Same presentation, different karyotype", figure: "r3XXvsXXY", priority: "must", difficulty: "hard",
    caption: "Two infertile men with small firm testes and gynecomastia.",
    stem: "Two men present with infertility. Both have small firm testes, gynecomastia, a low testosterone with raised FSH and LH, azoospermia and no Müllerian structures. Patient 1 is 171 cm tall; Patient 2 is 193 cm with notably long extremities. Which statement best explains the difference in stature between two otherwise indistinguishable presentations?",
    options: [
      "Both lack the testosterone needed to close the epiphyseal plates on time, but Patient 2's additional X chromosome carries extra copies of growth-related genes that Patient 1 does not have",
      "Patient 2 is taller because his testosterone deficiency began in fetal life, whereas Patient 1's testosterone was normal until the seminiferous tubules failed in adulthood, long after his own growth plates had closed",
      "Patient 1 is shorter because his gynecomastia reflects a higher estrogen level, and that estrogen closed his epiphyseal plates earlier than normal",
      "The difference is unrelated to either karyotype, since stature in these conditions is determined entirely by mid-parental height",
      "Patient 2 is taller because the extra Y chromosome in his karyotype increases linear growth, a feature shared with 47,XYY syndrome"
    ],
    answer: 0,
    explanation: "This pair is the discrimination the two lectures set up. Patient 2 has Klinefelter syndrome, 47,XXY, where tall stature with long extremities is characteristic; Patient 1 has a 46,XX testicular disorder of sex development, where the clinical picture is otherwise strikingly similar — small firm atrophic testes, impaired spermatogenesis and azoospermia, gynecomastia, low testosterone with raised FSH and LH, and no Müllerian derivatives — but the men are typically of shorter stature. Both share the androgen deficiency that delays epiphyseal closure, so the mechanism given in the lecture for Klinefelter tallness operates in both; what differs is the extra X chromosome, which contributes additional growth-gene dosage that a 46,XX male does not have. So height is the feature that most readily separates two presentations that the hormones alone will not, and the karyotype is what settles it. Option (b) misstates the time course, since tubular failure in both becomes apparent around adolescence. Option (c) reverses the effect of estrogen relative to the stem. Option (e) is self-contradictory, as Patient 2 has an extra X, not an extra Y.",
    ref: "Repro-3 · LO1/LO2a · 46,XX male vs Klinefelter: near-identical hormonal picture (small firm testes, azoospermia, gynecomastia, ↓T, ↑FSH/LH); Klinefelter is tall with long extremities, the 46,XX male is shorter — karyotype decides"
  },
  {
    id: "R3-20", lec: "R3", lo: "LO1 / LO2c", topic: "Two streak gonads, two diagnoses", priority: "must", difficulty: "medium",
    stem: "Two adolescents present with primary amenorrhea, absent breast development, a low estradiol with raised FSH and LH, streak gonads and a uterus present on ultrasound. Patient A is 145 cm tall with a webbed neck, widely spaced nipples and a murmur consistent with a bicuspid aortic valve. Patient B is 173 cm tall with no dysmorphic features and a normal cardiac examination. Which investigation will distinguish them, and what will it show?",
    options: [
      "A karyotype: Patient A will be 45,X and Patient B will be 46,XY, since both conditions give streak gonads with a uterus but differ in chromosomal complement",
      "A serum anti-Müllerian hormone: it will be absent in Patient A and present in Patient B, which is why only Patient B has retained a uterus",
      "A pelvic MRI: it will show intra-abdominal testes in Patient A and ovarian tissue in Patient B, distinguishing gonadal dysgenesis from ovarian failure",
      "A serum testosterone: it will be in the male range in Patient A and undetectable in Patient B, reflecting the functioning Leydig cells in gonadal dysgenesis",
      "A GnRH stimulation test: Patient A will show a brisk rise in LH and Patient B will show none, locating the lesion above the pituitary in Patient B"
    ],
    answer: 0,
    explanation: "These two conditions converge on an identical endocrine picture and an identical pelvic ultrasound, so the karyotype is what separates them. Patient A has Turner syndrome, 45,X: the ovaries are streaks, so estradiol is low and FSH and LH are high, and the somatic features — short stature, a short webbed neck, a broad shield-shaped chest with widely spaced nipples, and the association with a bicuspid aortic valve and coarctation — identify it. Patient B has Swyer syndrome, 46,XY gonadal dysgenesis: the gonads also failed, giving the same hypergonadotropic hypogonadism, but the individual is of normal or tall stature with normal prepubertal growth and no dysmorphic features. A uterus is present in both, for different reasons — Turner patients have no testis to begin with, and Swyer patients have no functional Sertoli cells, so in neither case was AMH ever secreted. That shared absence of AMH is exactly why option (b) fails as a discriminator. There are no testes in Turner syndrome and no functioning Leydig cells in Swyer syndrome, so options (c) and (d) misstate both. Both have high gonadotropins already, so the lesion is at the gonad in each.",
    ref: "Repro-3 · LO1/LO2c · Turner (45,X) and Swyer (46,XY) both give streak gonads, ↓estradiol with ↑FSH/LH and a uterus (no AMH in either). Short stature and dysmorphism vs normal/tall and non-dysmorphic; karyotype confirms"
  }
);

(() => {
  Object.assign(FIGS, {
    r3Nondis: FTABLE(["Division", "What is being separated", "If nondisjunction occurs, the gamete retains"], [
      ["Meiosis I", "Homologous chromosomes — in the male, the X from the Y", "Both homologues: one X <b>and</b> one Y"],
      ["Meiosis II", "Sister chromatids — two identical copies of one chromosome", "Two identical chromatids: X and X, <b>or</b> Y and Y"],
      ["Mitosis (postzygotic)", "Sister chromatids, after fertilization", "An extra copy in one cell line only — mosaicism"]
    ]),
    r3KalTur: FTABLE(["", "Patient 1", "Patient 2", "Reference range"], [
      ["FSH (mIU/mL)", "0.9", "74", "2–10"],
      ["LH (mIU/mL)", "0.6", "48", "2–12"],
      ["Estradiol (pg/mL)", "&lt;10", "&lt;10", "30–120"]
    ]),
    r3XXmale: GROUPBARS({
      groups: ["Testosterone", "FSH", "LH"], yMax: 100, yTicks: [0, 25, 50, 75, 100],
      yLabel: "% of the upper reference limit",
      series: [
        { label: "Healthy control", color: "color-mix(in srgb,var(--muted) 70%,transparent)", values: [72, 38, 41] },
        { label: "46,XX male", color: "var(--r3)", values: [24, 93, 88] },
        { label: "47,XXY male", color: "var(--r2)", values: [21, 97, 90] }
      ]
    }),
    r3XXvsXXY: FTABLE(["", "Patient 1", "Patient 2"], [
      ["Testes", "Small and firm", "Small and firm"],
      ["Semen analysis", "Azoospermia", "Azoospermia"],
      ["Testosterone", "Low", "Low"],
      ["FSH / LH", "High / high", "High / high"],
      ["Gynecomastia", "Present", "Present"],
      ["Müllerian structures", "Absent", "Absent"],
      ["Height", "171 cm", "<b>193 cm, long extremities</b>"]
    ])
  });
})();


/* =====================================================================
   Repro 3 — BATCH 3 (lec "R3")  ids R3-21 … R3-26
   Memory-recall MCQs (short stems, 5 options), added on request.
   Explanation = core reason, then "The other options fail:" rule-outs; ref ends with
   the High-Yield Takeaway. Correct option sits at a balanced index (answer
   is not always 0 in this block); the quiz still shuffles display order.
   R3-21  LO1 / LO4          Defective gene by DSD
   R3-22  LO2a / LO2b / LO2c Karyotype by syndrome
   R3-23  LO3                Origin and timing of GnRH-neuron migration
   R3-24  LO2c               Turner hallmark finding
   R3-25  LO5                Hormone profile in cryptorchidism
   R3-26  LO4a               Internal organs in a virilized 46,XX CAH infant
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R3-21", lec: "R3", lo: "LO1 / LO4", topic: "Defective gene by DSD", priority: "must", difficulty: "easy",
    stem: "Which pairing of defective gene and disorder of sex development is correct?",
    options: [
      "Androgen receptor gene — complete androgen insensitivity",
      "SRD5A2 — aromatase deficiency",
      "CYP19A1 — 5α-reductase deficiency",
      "SRY — Kallmann syndrome",
      "CYP21 (21-hydroxylase) — Swyer syndrome with streak gonads and a uterus"
    ],
    answer: 0,
    explanation: "CAIS is caused by mutations in the androgen receptor gene, so testosterone and DHT are made but cannot act. The other options fail: SRD5A2 encodes 5α-reductase type 2 and CYP19A1 encodes aromatase (the two are swapped); SRY mutation causes Swyer syndrome (46,XY female), not Kallmann; Kallmann is failed GnRH-neuron migration; CYP21 deficiency is CAH.",
    ref: "Repro-3 · LO1/LO4 · Gene map: SRY → Swyer (loss) / 46,XX male (gain) · AR → CAIS · SRD5A2 → 5α-reductase deficiency · CYP19A1 → aromatase deficiency · CYP21 → classic CAH."
  },
  {
    id: "R3-22", lec: "R3", lo: "LO2a / LO2b / LO2c", topic: "Karyotype by syndrome", priority: "must", difficulty: "easy",
    stem: "Which pairing of karyotype and syndrome is correct?",
    options: [
      "47,XXY — Jacobs syndrome",
      "45,X — Swyer syndrome",
      "46,XY — Turner syndrome",
      "47,XYY — Jacobs syndrome",
      "46,XX — complete androgen insensitivity"
    ],
    answer: 3,
    explanation: "Jacobs syndrome is 47,XYY, from paternal meiosis II nondisjunction (YY sperm) or post-zygotic mitotic error; affected males are tall with normal testosterone and normal fertility. The other options fail: 47,XXY is Klinefelter; 45,X is Turner; 46,XY with streak gonads is Swyer; CAIS is 46,XY, not 46,XX.",
    ref: "Repro-3 · LO2a/LO2b/LO2c · 45,X Turner · 47,XXY Klinefelter · 47,XYY Jacobs · 46,XY female = Swyer or CAIS · 46,XX male = SRY translocation."
  },
  {
    id: "R3-23", lec: "R3", lo: "LO3", topic: "Origin and timing of GnRH-neuron migration", priority: "should", difficulty: "easy",
    stem: "In Kallmann syndrome, GnRH-producing neurons fail to migrate. From where to where, and when, does this migration normally happen?",
    options: [
      "From the olfactory placode to the hypothalamus, at about 6–8 weeks of gestation",
      "From the hypothalamus to the anterior pituitary, at about 20 weeks of gestation",
      "From the neural crest to the posterior pituitary, at about 4 weeks of gestation",
      "From the olfactory placode to the anterior pituitary, at puberty",
      "From the gonadal ridge to the hypothalamus, at about 10–12 weeks of gestational age"
    ],
    answer: 0,
    explanation: "GnRH neurons arise in the olfactory placode and migrate along the developing olfactory tract into the hypothalamus at about 6–8 wGA, which is why their failure travels with anosmia or hyposmia. The other options fail: GnRH neurons end in the hypothalamus and reach the pituitary only by the portal system; the posterior pituitary holds ADH/oxytocin terminals; migration is fetal, not pubertal; the gonadal ridge makes gonads.",
    ref: "Repro-3 · LO3 · Kallmann = GnRH neurons stuck in the olfactory placode (6–8 wGA) → ↓ GnRH, ↓ FSH/LH, ↓ sex steroids + anosmia; 46,XX or 46,XY."
  },
  {
    id: "R3-24", lec: "R3", lo: "LO2c", topic: "Turner hallmark finding", priority: "must", difficulty: "easy",
    stem: "Which physical finding is a hallmark of Turner syndrome (45,X)?",
    options: [
      "Tall stature with long extremities",
      "Clitoromegaly at birth",
      "Cubitus valgus with short stature",
      "A short, blind-ending vagina",
      "Anosmia with absent puberty"
    ],
    answer: 2,
    explanation: "Turner syndrome shows short stature, a short webbed neck, low-set ears and hairline, a shield chest with widely spaced nipples and cubitus valgus (outward-angled forearm), with streak ovaries, bicuspid aortic valve, coarctation and horseshoe kidney. The other options fail: tall stature with long limbs fits Klinefelter, XYY or aromatase deficiency; clitoromegaly fits 46,XX CAH; a blind-ending vagina fits CAIS; anosmia fits Kallmann.",
    ref: "Repro-3 · LO2c · Turner (45,X): short, webbed neck, cubitus valgus, shield chest · streak ovaries (↓E, ↑FSH/LH) · bicuspid aortic valve, coarctation, horseshoe kidney."
  },
  {
    id: "R3-25", lec: "R3", lo: "LO5", topic: "Hormone profile in cryptorchidism", priority: "should", difficulty: "easy",
    stem: "In bilateral cryptorchidism, which laboratory pattern is typical?",
    options: [
      "Low FSH and LH, because cryptorchidism itself causes GnRH deficiency",
      "High inhibin with low FSH, because the warm undescended testis overproduces Sertoli-cell products",
      "Low testosterone with low LH, matching hypogonadotropic hypogonadism",
      "Low sperm count and low inhibin with high FSH, from the testes' higher temperature",
      "High DHT with low testosterone, from excess 5α-reductase in the abdomen"
    ],
    answer: 3,
    explanation: "An undescended testis sits at body temperature instead of 35–36°C, impairing spermatogenesis and Sertoli function: sperm count and inhibin fall, so FSH rises from lost feedback. The other options fail: low gonadotropins describe Kallmann, which can cause cryptorchidism but is not caused by it; inhibin falls rather than rises; low T with low LH is a central defect; 5α-reductase is not increased.",
    ref: "Repro-3 · LO5 · Cryptorchidism: ↑ temperature → ↓ sperm, ↓ inhibin, ↑ FSH; orchiopexy by 6–18 mo (ideally 12) reduces but does not remove cancer risk."
  },
  {
    id: "R3-26", lec: "R3", lo: "LO4a", topic: "Internal organs in a virilized 46,XX CAH infant", priority: "must", difficulty: "easy",
    stem: "A 46,XX infant with 21-hydroxylase deficiency has virilized external genitalia. What are her internal reproductive organs?",
    options: [
      "Testes are present, because high adrenal androgens convert the bipotential gonad into a testis",
      "The uterus is absent, because adrenal androgens regress the Müllerian ducts",
      "Ovaries, uterus and fallopian tubes are present; only the external genitalia are virilized",
      "Streak gonads with a uterus are present, as in Swyer syndrome",
      "Full SEED structures persist and the Müllerian ducts are completely absent"
    ],
    answer: 2,
    explanation: "Excess adrenal androgens virilize the external genitalia (clitoromegaly, labial fusion), but a 46,XX fetus has ovaries and no Sertoli cells, so there is no AMH and the Müllerian ducts form a normal uterus and tubes. The other options fail: gonadal sex follows SRY, not androgens; Müllerian regression needs AMH, not androgen; streak gonads belong to Swyer and Turner; adrenal androgen does not create a male internal tract with Müllerian loss.",
    ref: "Repro-3 · LO4a · 46,XX CAH: ovaries + uterus + tubes intact (no AMH); ambiguous external genitalia; ↑ 17-OHP is the 21-OH marker (salt wasting if severe)."
  }
);
