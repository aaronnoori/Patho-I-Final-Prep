/* =====================================================================
   Repro 1 — BATCH 2 (lec "R1")  ids R1-11 … R1-20
   Dr. Maiyon Park · Pathophysiology 5160 · Reproduction I
   Batch 1 took: SRY → SOX9 → Sertoli, the ovary's origin, why GnRH must
   be pulsatile, the HPG axis across a lifetime, the two-cell model,
   testosterone vs DHT, selective FSH elevation, the corpus luteum, the
   order of pubertal events, primary vs secondary sexual characteristics.
   TBL9 Q8, 9, 15, 16, 18 and TBL10 Q1–3 took Leydig testosterone and the
   Wolffian duct, Sertoli AMH, SRY, Sertoli failure, DHT and the genital
   tubercle, 17β-HSD, loss of SRY, and isolated Leydig failure.
   Left open, and used here:
   LO1a/b timing of gonadal differentiation                     → 11
   LO1c   the vagina's two origins                              → 14
   LO3    progesterone's four actions; estrogen's actions;
          androgens in the female; DHT and 5α-reductase
          inhibition; testosterone's feedback on the pituitary  → 12, 13, 15, 16, 20
   LO4    testosterone opens and then closes the growth plate;
          female and male pubertal timing                       → 17, 18, 19
   Figures: 11 differentiation timeline · 14 derivative table ·
            18 puberty timing table · 20 athlete hormone panel
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R1-11", lec: "R1", lo: "LO1a / LO1b", topic: "When the gonad stops being bipotential", figure: "r1Timeline", priority: "should", difficulty: "medium",
    caption: "Events in gonadal differentiation, by week of gestational age.",
    stem: "An embryology researcher examines human embryos at 4 weeks of gestational age and finds that the gonads of genetically male and genetically female embryos are indistinguishable. Which statement best explains this observation and what follows it?",
    options: [
      "Gonads are bipotential for about the first five weeks; SRY then directs the male gonad, with the testis appearing at 6–7 weeks and the ovary later, at about 9 weeks",
      "Gonads are bipotential for about the first five weeks, after which the ovary differentiates first at 6–7 weeks and the testis follows at about 9 weeks in male embryos",
      "The gonads are already committed at fertilization, so indistinguishable appearance at 4 weeks reflects the limits of light microscopy rather than any true bipotentiality",
      "The gonads remain bipotential until about 12 weeks, when the external genitalia have already formed, so phenotypic sex is established before gonadal sex is determined",
      "Gonads are bipotential until the first surge of fetal gonadotropins at about 10–12 weeks, and it is FSH and LH rather than SRY that commit the gonad to one pathway"
    ],
    answer: 0,
    explanation: "The sequence here is fixed and worth knowing by week. The gonads are bipotential during roughly the first five weeks of gestational age, which is why a 4-week embryo looks the same whatever its karyotype. Genetic sex, set at fertilization by XX or XY, then determines gonadal sex: in the presence of a Y chromosome, SRY initiates the testis-determining pathway by activating SOX9 and promoting Sertoli cell differentiation. Male gonads appear slightly before female ones — the testis begins to develop at 6 to 7 weeks in genetic males, the ovary at about 9 weeks in genetic females. Option (b) reverses which gonad appears first. Option (c) denies the bipotential stage that the whole account of sexual differentiation rests on. Option (d) inverts the order of gonadal and phenotypic sex, when in fact gonadal sex determines phenotypic sex through AMH and testosterone. Option (e) misassigns the trigger: fetal FSH and LH do begin at 10 to 12 weeks, but gonadal commitment is SRY's doing and happens earlier.",
    ref: "Repro-1 · LO1a/LO1b · Gonads bipotential for ~5 wGA; SRY → SOX9 → Sertoli. Testis at 6–7 wGA, ovary at ~9 wGA — the male gonad appears slightly first"
  },
  {
    id: "R1-12", lec: "R1", lo: "LO1c", topic: "Duct derivatives: Müllerian vs Wolffian", type: "recall", priority: "must", difficulty: "medium",
    stem: "List what the Müllerian (paramesonephric) ducts and the Wolffian (mesonephric) ducts each become, and what decides whether each duct persists. Where does the gonad come from?",
    recall: "Müllerian → fallopian tubes, uterus, cervix, upper vagina; persist by default unless AMH is present\nWolffian → epididymis, vas deferens, seminal vesicles, ejaculatory duct; persist only with local testosterone\nGonad comes from the urogenital ridge, not from either duct (so ovaries are normal when Müllerian structures are absent)",
    answer: 0,
    explanation: "The two duct fates are set by two different testicular products: AMH removes the female ducts, testosterone keeps the male ducts. With no testis, the Müllerian ducts develop and the Wolffian ducts regress by default. Because the ovary has a separate origin, a girl with Müllerian agenesis has normal ovaries, normal breasts and normal hair, but no uterus or upper vagina. Common slip: assuming absent Müllerian structures means absent ovaries.",
    ref: "Repro-1 · LO1c · Müllerian → tubes, uterus, cervix, upper vagina (default; AMH removes). Wolffian → epididymis, vas, seminal vesicle, ejaculatory duct (needs testosterone)"
  },
  {
    id: "R1-13", lec: "R1", lo: "LO2 / LO3", topic: "HPG axis arrow chain with feedback", type: "recall", priority: "must", difficulty: "medium",
    stem: "Write the HPG axis as an arrow chain in the male and in the female, naming the target cell of LH and of FSH, the hormone each cell makes, and the negative and positive feedback signals.",
    recall: "Pulsatile GnRH → LH + FSH\nMale: LH → Leydig → testosterone ⊣ GnRH and LH; FSH → Sertoli → spermatogenesis + inhibin B ⊣ FSH\nFemale: LH → theca → androgens; FSH → granulosa → aromatase → estradiol ⊣ GnRH/LH/FSH; inhibin ⊣ FSH\nPositive feedback: sustained high estradiol → LH surge → ovulation",
    answer: 0,
    explanation: "Inhibin from the Sertoli or granulosa cell is the selective FSH brake, so tubular damage raises FSH alone (as in Klinefelter or after chemotherapy). GnRH must pulse; continuous GnRH down-regulates the gonadotroph. Estradiol switches from negative to positive feedback at high, sustained levels to trigger the LH surge. Common slip: putting the LH receptor on Sertoli cells.",
    ref: "Repro-1 · LO2/LO3 · Pulsatile GnRH → LH (Leydig/theca) and FSH (Sertoli/granulosa). Testosterone/estradiol ⊣ GnRH/LH; inhibin ⊣ FSH; high estradiol → LH surge"
  },
  {
    id: "R1-14", lec: "R1", lo: "LO1c", topic: "The vagina has two different origins", figure: "r1Ducts", priority: "should", difficulty: "hard",
    stem: "A 46,XX newborn is found on imaging to have fallopian tubes, a uterus and a cervix, but the vagina ends blindly a short distance from the perineum with no connection to the cervix. Which embryological explanation best fits?",
    options: [
      "The Müllerian ducts formed the tubes, uterus, cervix and upper vagina normally, but the lower portion of the vagina, which has a separate origin, failed to canalise and join them",
      "The Müllerian ducts formed the entire vagina, so a blind-ending lower segment can only mean that the ducts themselves regressed abnormally late in gestation",
      "The Wolffian ducts normally form the lower vagina in a female fetus, so their persistence rather than their regression explains the failure of the two segments to join",
      "The whole vagina derives from the external genitalia, so the presence of a uterus and cervix indicates a separate anomaly unrelated to the vaginal finding",
      "The upper vagina derives from the external genitalia and the lower two-thirds from the Müllerian ducts, so the defect in this newborn lies in the external genital tract rather than in the internal one"
    ],
    answer: 0,
    explanation: "The vagina is unusual in being built from two sources, and keeping the division straight explains a defect like this one. The paramesonephric (Müllerian) ducts form the female internal genital tract: the upper ends become the fallopian tubes, and the lower ends fuse to form the uterus, cervix and upper third of the vagina. The remaining lower two-thirds of the vagina belongs with the external genitalia, alongside the clitoris, labia minora and labia majora. A blind-ending lower vagina with normal Müllerian derivatives above therefore reflects a failure at the junction of the two, with the internal tract intact. Option (b) assigns the whole vagina to the Müllerian ducts, and option (e) reverses the two portions. The Wolffian ducts regress in the absence of testosterone and form no female structure, so option (c) is wrong. Option (d) ignores the fact that the upper third is Müllerian, which is why the uterus and cervix are relevant rather than incidental.",
    ref: "Repro-1 · LO1c · Müllerian ducts → fallopian tubes, uterus, cervix and upper 1/3 of vagina; external genitalia → clitoris, labia and lower 2/3 of vagina"
  },
  {
    id: "R1-15", lec: "R1", lo: "LO3", topic: "Two-cell model of estradiol synthesis", type: "recall", priority: "must", difficulty: "medium",
    stem: "Describe the two-cell, two-gonadotropin model of ovarian estradiol production: which cell responds to which gonadotropin, what each cell makes, and the enzyme that finishes the job.",
    recall: "Theca cell: LH → cholesterol → androstenedione/testosterone (no aromatase) → diffuses to granulosa\nGranulosa cell: FSH → ↑aromatase (CYP19A1) → androgen → estradiol",
    answer: 0,
    explanation: "Neither cell can make estradiol alone: the theca has the androgen-producing enzymes but no aromatase, and the granulosa has aromatase but depends on the theca's androgen as substrate. That is why cultured theca alone releases androgen and granulosa alone makes almost no estrogen. Common slip: putting the LH receptor on the aromatizing cell during the follicular phase.",
    ref: "Repro-1 · LO3 · Theca: LH → androgen. Granulosa: FSH → aromatase → estradiol. Each cell needs the other"
  },
  {
    id: "R1-16", lec: "R1", lo: "LO3", topic: "Testosterone vs DHT: who does what", type: "recall", priority: "must", difficulty: "medium",
    stem: "Sort these targets by the androgen that drives them — testosterone itself or DHT: Wolffian ducts, external genitalia, prostate, muscle mass, voice, spermatogenesis, libido, male-pattern hair and baldness, sebaceous glands, growth spurt, negative feedback. What does a 5α-reductase inhibitor spare?",
    recall: "Testosterone: Wolffian ducts (internal genitalia), muscle mass, voice, spermatogenesis, libido, growth spurt and epiphyseal closure, negative feedback on LH\nDHT: external genitalia, prostate, male-pattern hair, baldness, sebaceous glands\n5α-reductase inhibitor: shrinks prostate, slows baldness; spares muscle, voice, libido, spermatogenesis",
    answer: 0,
    explanation: "DHT is the more potent ligand at the same androgen receptor, made locally by 5α-reductase in tissues that need it. Anything built or maintained by testosterone directly survives a 5α-reductase inhibitor or 5α-reductase deficiency, which is why those patients virilize at puberty. Common slip: assigning external genitalia to testosterone itself.",
    ref: "Repro-1 · LO3 · Testosterone: internal ducts, muscle, voice, spermatogenesis, libido, feedback. DHT: external genitalia, prostate, hair pattern, baldness, sebaceous glands"
  },
  {
    id: "R1-17", lec: "R1", lo: "LO4", topic: "The hormone that starts and ends the growth spurt", priority: "must", difficulty: "hard",
    stem: "A boy with untreated hypogonadotropic hypogonadism reaches the age of 19 without entering puberty. He is noted to be unusually tall for his family, with long arms and legs, and his bone age is markedly delayed. Which explanation best accounts for his stature?",
    options: [
      "Testosterone produces the pubertal growth spurt and also brings it to an end by closing the epiphyses, so without it the plates stay open and growth continues abnormally long",
      "Testosterone restrains linear growth throughout childhood, so its absence releases that restraint and produces accelerated linear growth while leaving the rate of epiphyseal closure entirely normal",
      "His tall stature reflects growth hormone excess, since the absent negative feedback from testosterone on the somatotroph removes the restraint on GH secretion",
      "His tall stature is unrelated to his hypogonadism, since epiphyseal closure is determined by chronological age rather than by any hormonal signal",
      "Testosterone is required for epiphyseal opening rather than closure, so in its absence the plates never open and his height must be constitutional"
    ],
    answer: 0,
    explanation: "Testosterone appears twice on the list of androgen actions, and the two entries work in opposite directions at different times: it produces the pubertal growth spurt, and it produces the cessation of that growth spurt through epiphyseal closure. Without testosterone a boy gets neither — no spurt, but also no closure, so the growth plates remain open and slow linear growth continues well past the age at which it would normally have stopped. The result is the eunuchoid pattern described, with tall stature, disproportionately long limbs and a delayed bone age. The same mechanism explains the tall stature of Klinefelter syndrome, where low testosterone delays epiphyseal closure, and the tall stature of aromatase deficiency, where estrogen is the missing closure signal. Option (b) reverses testosterone's role in childhood. Option (c) invents a feedback relationship between testosterone and the somatotroph. Option (d) denies hormonal control of closure. Option (e) reverses opening and closure.",
    ref: "Repro-1 · LO4 · Testosterone both produces the pubertal growth spurt and ends it by closing the epiphyses; without it the plates stay open → tall stature with long limbs and delayed bone age"
  },
  {
    id: "R1-18", lec: "R1", lo: "LO4", topic: "Why girls finish growing first", figure: "r1Puberty", priority: "should", difficulty: "medium",
    stem: "A 13-year-old girl and her 13-year-old male twin are compared. She is taller than he is and has almost completed her growth spurt; he has barely begun his. By age 18 he is considerably taller than she is. Which statement best explains this sequence?",
    options: [
      "The growth spurt begins and ends earlier in girls than in boys, so she gains height sooner but stops sooner, while he grows for longer before his epiphyses close",
      "Girls and boys begin the growth spurt at the same age, but girls grow faster, so the final difference in height reflects the rate of growth rather than its duration",
      "The growth spurt begins earlier in boys than in girls, so her temporary height advantage must reflect an abnormally early puberty requiring investigation",
      "Girls do not have a true growth spurt, and her height at 13 reflects steady childhood growth, while his later gain reflects the only genuine pubertal spurt of the two",
      "The difference reflects growth hormone rather than sex steroids, since GH surges two years earlier in girls and is the sole determinant of adult height"
    ],
    answer: 0,
    explanation: "The lecture states the timing rule directly: the growth spurt and closure of the epiphyses both begin and end earlier in girls than in boys. That single fact explains the whole observation. At 13 she is well into her spurt while he has barely started, so she is temporarily the taller twin; but her epiphyses also close earlier, ending her growth, while he continues to grow for several more years before his close. The result is the typical adult pattern. The rest of female pubertal sequence fits alongside it — breast budding is the first sign, with menarche following about two years later, and pubic and axillary hair preceding menarche under adrenal androgen control. Option (b) attributes the difference to rate rather than timing. Option (c) reverses which sex starts first and then misreads a normal finding as pathology. Option (d) denies the female growth spurt. Option (e) replaces the sex steroids with growth hormone, when it is estrogen and testosterone that drive the pubertal GH surge and then close the plates.",
    ref: "Repro-1 · LO4 · The growth spurt and epiphyseal closure begin and end earlier in girls than boys; breast budding is the first female sign, menarche ~2 years later"
  },
  {
    id: "R1-19", lec: "R1", lo: "LO3 / LO4", topic: "Order of pubertal events in girls and boys", type: "recall", priority: "must", difficulty: "medium",
    stem: "Give the order of pubertal events in girls and in boys, naming the hormone responsible for the first estrogen-dependent sign in girls and for pubic/axillary hair in girls. What is the first change in boys and why?",
    recall: "Girls: breast budding (first estrogen sign) → pubic/axillary hair (adrenal androgens; may come first) → growth spurt → menarche ≈2 years after budding\nBoys: testicular enlargement (Leydig proliferation + more seminiferous tubules) → accessory organs → growth spurt, pubic/axillary hair → penile growth → voice → spermatogenesis\nGirls finish growing earlier because their spurt starts earlier and estrogen closes the epiphyses",
    answer: 0,
    explanation: "Puberty begins with pulsatile GnRH raising LH and FSH. In girls, estrogen gives breast budding, while sexual hair depends on adrenal androgens and can appear even with non-functioning ovaries (Turner). In boys, the gonadotropin rise first enlarges the testes. Estrogen closes the growth plates in both sexes. Common slip: naming pubic hair as an ovarian estrogen effect.",
    ref: "Repro-1 · LO4 · Girls: breast budding (estrogen) → hair (adrenal androgens) → menarche ~2 y later. Boys: testes enlarge first. Estrogen closes epiphyses"
  },
  {
    id: "R1-20", lec: "R1", lo: "LO2 / LO3", topic: "Why adding testosterone shrinks the testis", figure: "r1Exo", priority: "must", difficulty: "hard",
    caption: "Reproductive hormones and semen analysis in two men of the same age.",
    stem: "A 26-year-old man taking high-dose testosterone for muscle building is found to have a raised serum testosterone with suppressed LH and FSH, small soft testes and a very low sperm count. Which mechanism best explains why an androgen excess reduces testicular size and sperm production?",
    options: [
      "Testosterone exerts negative feedback on the anterior pituitary, so exogenous androgen suppresses LH and FSH, withdrawing the intratesticular support that spermatogenesis requires",
      "Testosterone is directly toxic to the germinal epithelium at high concentration, so the exogenous hormone destroys the seminiferous tubules directly and independently of anything the pituitary does",
      "Exogenous testosterone cannot be converted to dihydrotestosterone, and it is DHT rather than FSH that maintains spermatogenesis within the seminiferous tubules",
      "Exogenous testosterone raises inhibin from the Sertoli cells, and it is that rise in inhibin rather than the fall in gonadotropins that arrests spermatogenesis",
      "The suppressed LH and FSH are incidental, since spermatogenesis depends on the systemic testosterone concentration, which in this man is higher than normal"
    ],
    answer: 0,
    explanation: "Negative feedback on the anterior pituitary is one of the listed actions of testosterone, and this is its clinical consequence. Exogenous androgen is read by the hypothalamus and pituitary as the gonad's own output, so GnRH, LH and FSH are suppressed. Both limbs of testicular function then fail for want of their trophic signals: LH no longer stimulates the Leydig cells, and FSH no longer stimulates the Sertoli cells that support spermatogenesis. The crucial point, which option (e) misses, is that spermatogenesis depends on the very high testosterone concentration generated locally within the testis by Leydig cells under LH, not on the systemic level — so a high blood testosterone with no LH leaves the tubule deprived, and the testis shrinks and sperm production collapses. Option (b) invents direct toxicity. Option (c) misassigns the maintenance of spermatogenesis to DHT. Option (d) reverses inhibin, which falls as Sertoli activity falls and which in any case acts to suppress FSH rather than to arrest the tubule.",
    ref: "Repro-1 · LO2/LO3 · Testosterone feeds back on the anterior pituitary; exogenous androgen suppresses LH and FSH → loss of Leydig and Sertoli support → small testes and low sperm count"
  }
);

(() => {
  Object.assign(FIGS, {
    r1Timeline: FTABLE(["Week of gestation", "Event"], [
      ["Fertilization", "Genetic sex set by XX or XY"],
      ["Up to ~5 wGA", "<b>Gonads bipotential — male and female embryos indistinguishable</b>"],
      ["6–7 wGA", "Testis begins to develop in genetic males"],
      ["~9 wGA", "Ovary begins to develop in genetic females"],
      ["10–12 wGA", "Fetal FSH and LH secretion begins"]
    ]),
    r1Ducts: FTABLE(["Structure", "Derived from"], [
      ["Fallopian tubes (oviducts)", "Upper ends of the Müllerian ducts"],
      ["Uterus and cervix", "Fused lower ends of the Müllerian ducts"],
      ["Upper 1/3 of vagina", "<b>Fused lower ends of the Müllerian ducts</b>"],
      ["Lower 2/3 of vagina", "<b>External genitalia</b>"],
      ["Clitoris, labia minora, labia majora", "External genitalia"],
      ["Epididymis, vas deferens, seminal vesicles, ejaculatory duct", "Wolffian (mesonephric) ducts"]
    ]),
    r1Puberty: FTABLE(["", "Girls", "Boys"], [
      ["First sign", "Budding of the breasts", "Growth of the testes"],
      ["Pubic and axillary hair", "Precedes menarche; driven by adrenal androgens", "With rising plasma testosterone"],
      ["Menarche", "About 2 years after breast budding", "—"],
      ["Growth spurt", "<b>Begins and ends earlier</b>", "<b>Begins and ends later</b>"],
      ["Epiphyseal closure", "Earlier", "Later, when adult height is attained"]
    ]),
    r1Exo: FTABLE(["", "Patient", "Healthy control", "Reference"], [
      ["Serum testosterone", "<b>Markedly raised</b>", "Normal", "300–1000 ng/dL"],
      ["LH", "<b>&lt;0.2</b>", "4.1", "2–12 mIU/mL"],
      ["FSH", "<b>&lt;0.2</b>", "3.6", "2–10 mIU/mL"],
      ["Testes", "Small and soft", "Normal", "—"],
      ["Sperm concentration", "<b>0.4 million/mL</b>", "62 million/mL", "≥15 million/mL"]
    ])
  });
})();


/* =====================================================================
   Repro 1 — BATCH 3 (lec "R1")  ids R1-21 … R1-26
   Memory-recall MCQs (short stems, 5 options), added on request.
   Explanation = core reason, then "The other options fail:" rule-outs; ref ends with
   the High-Yield Takeaway. Correct option sits at a balanced index (answer
   is not always 0 in this block); the quiz still shuffles display order.
   R1-21  LO1c               A Wolffian (SEED) derivative
   R1-22  LO1b / LO2         Sertoli-cell hormones
   R1-23  LO1a               SRY location and product
   R1-24  LO2                Fetal onset of GnRH and gonadotropins
   R1-25  LO1                The three levels of sex
   R1-26  LO1c               Why the Wolffian duct regresses in females
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R1-21", lec: "R1", lo: "LO1c", topic: "A Wolffian (SEED) derivative", priority: "must", difficulty: "easy",
    stem: "Which structure develops from the Wolffian (mesonephric) duct?",
    options: [
      "The prostate gland",
      "The fallopian tube",
      "The upper third of the vagina",
      "The ovary",
      "The ejaculatory duct"
    ],
    answer: 4,
    explanation: "Under testosterone, the Wolffian duct forms the male internal tract — seminal vesicles, epididymis, ejaculatory duct and ductus (vas) deferens: SEED. The other options fail: prostate growth and differentiation depend on DHT and it is not a SEED structure; fallopian tubes and upper vagina are Müllerian; the ovary arises from the gonadal ridge.",
    ref: "Repro-1 · LO1c · Wolffian + testosterone → SEED (Seminal vesicle, Epididymis, Ejaculatory duct, Ductus deferens). Müllerian → tubes, uterus, cervix, upper ⅓ vagina."
  },
  {
    id: "R1-22", lec: "R1", lo: "LO1b / LO2", topic: "Sertoli-cell hormones", priority: "must", difficulty: "easy",
    stem: "Which two hormones are both secreted by Sertoli cells?",
    options: [
      "Anti-Müllerian hormone and testosterone",
      "Testosterone and inhibin",
      "Inhibin and follicle-stimulating hormone",
      "Testosterone and dihydrotestosterone",
      "Anti-Müllerian hormone and inhibin"
    ],
    answer: 4,
    explanation: "Sertoli cells (FSH target) make AMH in the fetus to regress the Müllerian ducts, support spermatogenesis, and secrete inhibin, which feeds back to suppress pituitary FSH. The other options fail: testosterone comes from Leydig cells under LH; FSH is a pituitary gonadotropin; DHT is made from testosterone by 5α-reductase in target tissues.",
    ref: "Repro-1 · LO1b/LO2 · Sertoli (FSH) → AMH + inhibin + spermatogenesis support. Leydig (LH) → testosterone."
  },
  {
    id: "R1-23", lec: "R1", lo: "LO1a", topic: "SRY location and product", priority: "must", difficulty: "easy",
    stem: "Where is the SRY gene located, and what does it encode?",
    options: [
      "On the long (q) arm of the Y chromosome; it encodes anti-Müllerian hormone (AMH)",
      "On the X chromosome; it encodes the androgen receptor",
      "On the short arm of the Y chromosome; it encodes 5α-reductase",
      "On the short (p) arm of the Y chromosome; it encodes testis-determining factor",
      "On an autosome; it encodes the SOX9 transcription factor itself"
    ],
    answer: 3,
    explanation: "SRY (sex-determining region Y) sits on Yp and encodes testis-determining factor, which activates SOX9 to drive Sertoli-cell differentiation and hence AMH production. The other options fail: AMH is a downstream Sertoli product, not SRY's product; the androgen receptor gene is X-linked but unrelated to SRY; 5α-reductase is SRD5A2; SRY activates SOX9 rather than being it.",
    ref: "Repro-1 · LO1a · SRY (Yp) → testis-determining factor → SOX9 → Sertoli cells → AMH. Yp translocated to X → 46,XX male."
  },
  {
    id: "R1-24", lec: "R1", lo: "LO2", topic: "Fetal onset of GnRH and gonadotropins", priority: "nice", difficulty: "easy",
    stem: "When do GnRH and the gonadotropins FSH and LH first appear in fetal life?",
    options: [
      "GnRH at about 4 weeks; FSH and LH at about 10–12 weeks of gestation",
      "GnRH and FSH/LH both appear only at the onset of puberty",
      "FSH and LH at about 4 weeks; GnRH at about 10–12 weeks of gestation",
      "GnRH at about 9 weeks, with the ovary; FSH and LH only after birth",
      "GnRH at about 6–7 weeks, with the testis; FSH and LH at about 20 weeks"
    ],
    answer: 0,
    explanation: "GnRH secretion begins at about 4 weeks' gestation and FSH/LH at 10–12 weeks; both stay high through pregnancy and infancy, then fall until pubertal pulsatile GnRH secretion restarts the axis. The other options fail: the axis is active in fetal life, not only at puberty; GnRH precedes FSH/LH; 9 weeks is ovarian and 6–7 weeks testicular development, not the onset of GnRH.",
    ref: "Repro-1 · LO2 · GnRH ≈ 4 wGA → FSH/LH ≈ 10–12 wGA → high in pregnancy and infancy → low in childhood → pulsatile GnRH ↑ at puberty."
  },
  {
    id: "R1-25", lec: "R1", lo: "LO1", topic: "The three levels of sex", priority: "should", difficulty: "easy",
    stem: "Sex is defined at three levels. What defines phenotypic (genital) sex?",
    options: [
      "The internal genital tract and the external genitalia",
      "The XX or XY sex chromosome complement",
      "Whether the gonad is an ovary or a testis",
      "The pattern of pubertal gonadotropin pulses",
      "The presence or absence of a functional SRY gene on the Y chromosome"
    ],
    answer: 0,
    explanation: "Genetic sex is the XX or XY complement, gonadal sex is ovary versus testis, and phenotypic sex is the internal genital tract plus the external genitalia. The other options fail: chromosome complement and SRY define genetic sex; ovary versus testis is gonadal sex; gonadotropin pulsatility governs puberty, not sex classification.",
    ref: "Repro-1 · LO1 · Genetic (XX/XY) → gonadal (ovary/testis) → phenotypic (internal tract + external genitalia); each level can diverge in a DSD."
  },
  {
    id: "R1-26", lec: "R1", lo: "LO1c", topic: "Why the Wolffian duct regresses in females", priority: "should", difficulty: "easy",
    stem: "Why does the Wolffian duct regress in a normal 46,XX fetus?",
    options: [
      "AMH from granulosa cells actively destroys it",
      "There is no testosterone to sustain it",
      "Estrogen from the fetal ovary induces its regression",
      "It fuses with the Müllerian duct to form the uterus",
      "Inhibin from theca cells blocks its development"
    ],
    answer: 1,
    explanation: "The Wolffian duct persists only if testosterone from fetal Leydig cells maintains it. Without a testis there is no testosterone, so it regresses by default, while the Müllerian duct develops because there is no AMH. The other options fail: AMH is a Sertoli-cell product that regresses the Müllerian (not Wolffian) duct; estrogen does not drive Wolffian regression; the uterus forms from the fused lower Müllerian ducts alone; inhibin comes from Sertoli/granulosa cells and controls FSH.",
    ref: "Repro-1 · LO1c · Default female: no testosterone → Wolffian regresses; no AMH → Müllerian persists. Male: AMH regresses Müllerian; testosterone keeps Wolffian."
  }
);
