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
    id: "R1-12", lec: "R1", lo: "LO3", topic: "What progesterone is for", priority: "must", difficulty: "medium",
    stem: "A woman in the second half of her menstrual cycle has high circulating progesterone from an intact corpus luteum. Which set of effects is attributable to that progesterone?",
    options: [
      "Inhibition of further ovulation, inhibition of uterine contraction, firming of the cervix, and stimulation of the endometrium",
      "Stimulation of further ovulation, stimulation of uterine contraction, softening of the cervix, and suppression of the endometrium",
      "Inhibition of ovulation, stimulation of uterine contraction, firming of the cervix, and inhibition of endometrial growth prior to menstruation",
      "Stimulation of endometrial proliferation, inhibition of facial hair growth, and initiation of the secondary sexual characteristics at puberty",
      "Inhibition of ovulation and stimulation of the endometrium only, since progesterone has no action on either the myometrium or the cervix"
    ],
    answer: 0,
    explanation: "Progesterone's actions in the lecture form a coherent set once you see what they are for: they protect and prepare a potential pregnancy. It inhibits ovulation, so no second egg is released while one is already available; it inhibits uterine contraction, keeping the myometrium quiet so an implanting embryo is not expelled; it firms the cervix, closing the route into the uterus; and it stimulates the endometrium, maintaining the lining that an embryo would implant into. This is why the corpus luteum, which produces mainly progesterone with some estrogen, is what sustains early pregnancy until the placenta takes over. Option (b) reverses every action. Option (c) keeps two correct and reverses the uterine and endometrial effects. Option (d) lists estrogen's actions instead — endometrial proliferation, inhibition of facial hair growth and initiation of secondary sexual characteristics. Option (e) truncates the list and drops the two actions that matter most for maintaining a pregnancy.",
    ref: "Repro-1 · LO3 · Progesterone inhibits ovulation, inhibits uterine contraction, firms the cervix and stimulates the endometrium — the corpus luteum's product, protecting a potential pregnancy"
  },
  {
    id: "R1-13", lec: "R1", lo: "LO3", topic: "What estrogen is for", priority: "must", difficulty: "medium",
    stem: "A 14-year-old girl is in mid-puberty. Which combination of effects is attributable to estrogen rather than to another hormone?",
    options: [
      "Inhibition of facial hair growth, stimulation of endometrial proliferation, and initiation of the secondary sexual characteristics",
      "Stimulation of facial hair growth, inhibition of endometrial proliferation, and initiation of the primary sexual characteristics present at birth",
      "Inhibition of uterine contraction, firming of the cervix, and maintenance of the secretory endometrium in the second half of the cycle",
      "Stimulation of pubic and axillary hair growth, deepening of the voice, and the increase in muscle mass that accompanies the pubertal growth spurt",
      "Formation and maintenance of the corpus luteum, triggering of ovulation, and stimulation of the theca cells to produce androstenedione"
    ],
    answer: 0,
    explanation: "Estrogen's three listed actions are exactly those in option (a): it inhibits the growth of facial hair, stimulates endometrial proliferation, and initiates the secondary sexual characteristics that distinguish males from females at puberty. Each contrasts usefully with another hormone. Progesterone, not estrogen, inhibits uterine contraction, firms the cervix and maintains the secretory endometrium, which rules out option (c). The androgen-dependent features in option (d) — deepening of the voice and increased muscle mass — belong to testosterone, and pubic and axillary hair in girls depends on adrenal androgens rather than on estrogen. Option (e) lists LH's functions: LH triggers ovulation, forms and maintains the corpus luteum, and stimulates theca cells to make androstenedione, while FSH stimulates the follicle cells that secrete estrogens by increasing granulosa aromatase. Option (b) simply reverses the first two actions and confuses primary with secondary characteristics — primary are the sex organs present at birth.",
    ref: "Repro-1 · LO3 · Estrogen inhibits facial hair growth, stimulates endometrial proliferation and initiates secondary sexual characteristics. FSH → follicle/aromatase → estrogen; LH → ovulation and corpus luteum"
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
    id: "R1-15", lec: "R1", lo: "LO3 / LO4", topic: "Where a girl's pubic hair comes from", priority: "must", difficulty: "medium",
    stem: "A 16-year-old girl with Turner syndrome has streak ovaries, an undetectable estradiol and no breast development, yet she has normal pubic and axillary hair. Which explanation best accounts for the presence of sexual hair despite the absent ovarian function?",
    options: [
      "Pubic and axillary hair in girls depends on increased secretion of adrenal androgens rather than on ovarian estrogen, so it can appear with non-functioning ovaries",
      "Pubic and axillary hair in girls depends on ovarian estrogen, so its presence indicates that the streak gonads retain partial estrogen-secreting capacity",
      "Pubic and axillary hair in girls is not hormonally dependent at all and appears at a fixed chronological age regardless of the endocrine state of the individual",
      "Pubic and axillary hair in girls depends on growth hormone and IGF-1, which is why it appears in parallel with the pubertal growth spurt and independently of the gonad",
      "Pubic and axillary hair in girls depends on progesterone from the corpus luteum, so its presence here implies that ovulation has occurred at least once"
    ],
    answer: 0,
    explanation: "Puberty in girls is not driven by a single source, and this question separates the two. The gonadal arm depends on ovarian estrogen: the first sign of puberty is budding of the breasts, followed about two years later by menarche. The adrenal arm is separate — the lecture states that pubic and axillary hair precedes menarche and is dependent on increased secretion of adrenal androgens. So in a girl with non-functioning gonads the estrogen-dependent features fail while the adrenal-dependent ones proceed normally, which is exactly the dissociation described. The same adrenal androgens account for the small amount of testosterone present in females, which contributes to muscle development, libido, red blood cell creation, skin collagen production and bone growth. Option (b) would require functioning ovaries, which streak gonads are not. Options (c), (d) and (e) assign sexual hair to no hormone, to growth hormone, or to progesterone, none of which the lecture supports.",
    ref: "Repro-1 · LO3/LO4 · Female pubic and axillary hair depends on adrenal androgens and precedes menarche; breast budding is the first estrogen-dependent sign, menarche ~2 years later"
  },
  {
    id: "R1-16", lec: "R1", lo: "LO3", topic: "Blocking one enzyme, sparing one hormone", priority: "must", difficulty: "hard",
    stem: "An adult man is treated with an inhibitor of 5α-reductase for benign prostatic hypertrophy. Which combination of outcomes is expected while the drug is taken?",
    options: [
      "Prostate growth and male-pattern scalp hair loss are reduced, while muscle mass, libido, voice and spermatogenesis are preserved because testosterone itself is unaffected",
      "Prostate growth is reduced, but muscle mass falls, the voice rises in pitch and spermatogenesis ceases, since all androgen-dependent functions share the same pathway",
      "Prostate growth is unaffected because the prostate responds to testosterone directly, while muscle mass and libido fall as the testosterone available for them is diverted",
      "Both testosterone and dihydrotestosterone fall, since 5α-reductase catalyses the final step of testosterone synthesis within the Leydig cells of the testis",
      "Prostate growth is reduced and spermatogenesis is enhanced, because the testosterone spared from conversion to dihydrotestosterone is redirected to the seminiferous tubules"
    ],
    answer: 0,
    explanation: "The therapeutic logic depends on which androgen does which job. Testosterone, made from androstenedione by 17β-HSD in the testis, mediates differentiation of the epididymis, vas deferens and seminal vesicles, increased muscle mass, the pubertal growth spurt and its cessation through epiphyseal closure, growth of the penis and seminal vesicles, deepening of the voice, spermatogenesis, negative feedback on the anterior pituitary, and libido. Dihydrotestosterone, made from testosterone by 5α-reductase in target tissues, mediates differentiation and growth of the prostate, the male hair pattern and male-pattern baldness, sebaceous gland activity, and in the fetus the differentiation of the penis and scrotum. Inhibiting 5α-reductase therefore removes the DHT-dependent effects — which is why it treats benign prostatic hypertrophy and male hair loss — while leaving the testosterone-dependent list intact. Option (b) wrongly makes all androgen effects share one pathway. Option (c) misassigns the prostate. Option (d) misplaces the enzyme, which acts in target tissues rather than in synthesis.",
    ref: "Repro-1 · LO3 · Testosterone → internal genitalia, muscle, growth spurt and epiphyseal closure, voice, spermatogenesis, feedback, libido. DHT → prostate, male hair pattern, baldness, sebaceous glands, external genitalia"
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
    id: "R1-19", lec: "R1", lo: "LO4", topic: "The first thing that changes in a boy", priority: "should", difficulty: "medium",
    stem: "A 12-year-old boy is assessed for the onset of puberty. Which change is expected earliest, and what accounts for it?",
    options: [
      "Growth of the testes, because Leydig cell proliferation and an increase in the number of seminiferous tubules together enlarge the gonad as gonadotropin secretion rises",
      "Deepening of the voice, because the laryngeal response to testosterone is the most sensitive of all androgen-dependent tissues and is therefore triggered at the lowest level",
      "The linear growth spurt, because growth hormone rises before gonadotropins at puberty and the skeleton responds before any reproductive tissue does",
      "Closure of the epiphyses, because this marks the start of the pubertal sequence in boys and is followed by growth of the testes and penis",
      "Appearance of pubic and axillary hair, because these are driven by testicular testosterone and therefore precede any structural change in the testis itself"
    ],
    answer: 0,
    explanation: "The primary event at puberty is increased pulsatile secretion of GnRH, which drives pulsatile FSH and LH, which in turn act on the gonad — so the gonad is where the earliest change is seen. In the male, the lecture lists Leydig cell proliferation increasing testosterone synthesis and an increase in the number of seminiferous tubules leading to growth of the testis. Testicular enlargement therefore precedes the testosterone-dependent features that follow it: growth of the sex accessory organs such as the prostate, the linear growth spurt with eventual closure of the epiphyses, rising plasma testosterone with the appearance of pubic and axillary hair, growth of the penis, deepening of the voice and initiation of spermatogenesis. Option (d) puts the last event first, since epiphyseal closure ends the sequence when adult height is attained. Options (b) and (e) place testosterone-dependent features before the gonadal growth that produces the testosterone, and option (c) misorders the pubertal GH surge, which is itself driven by the rising sex steroids.",
    ref: "Repro-1 · LO4 · Male puberty: ↑pulsatile GnRH → FSH/LH → Leydig proliferation and more seminiferous tubules → testicular growth first, then accessory organs, growth spurt, hair, penis, voice, spermatogenesis"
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
