/* =====================================================================
   TBL10 practice questions — imported verbatim (lec codes R1/R2/R3/N3)
   2026 Fall MBS TBL10 Practice Questions (CANVAS handout)
   Ids T10-01 … T10-17 keep the handout's own question numbers in `ref`.
   Classified to the lecture each item draws on most:
     R1 (Repro 1) → Q1, Q2, Q3      (sex hormone synthesis, duct fate)
     R2 (Repro 2) → Q4, Q5, Q6, Q7, Q8   (oogenesis and meiosis timing)
     R3 (Repro 3) → Q9, Q10, Q11, Q12, Q13, Q14  (named DSDs)
     N3 (Endo 3) → Q15, Q16, Q17    (CAH enzyme blocks: the mechanism is
       adrenal steroidogenesis from Endo 3, although these three appear on
       the reproductive TBL because of their DSD presentation)
   Handout Q13 still carried the professor's own * answer mark, which
   agrees with the answer derived here. No answer key was used.
   ===================================================================== */
QUESTIONS.push(
  {
    id: "T10-01", lec: "R1", lo: "LO3", topic: "Testosterone synthesis and 17β-HSD", priority: "must", difficulty: "easy",
    stem: "Testosterone, the primary male sex hormone, is synthesized primarily in which structure (first), and which enzyme (second) catalyzes the conversion of androstenedione to testosterone?",
    options: [
      "Testis; 17-beta HSD",
      "Testis; 5-alpha reductase",
      "Penis; 5-alpha reductase",
      "Prostate; 17-beta HSD",
      "Prostate; Prostaglandin"
    ],
    answer: 0,
    explanation: "Testosterone is made by the Leydig cells of the testis, which supply the overwhelming majority of circulating androgen in the male; the adrenal zona reticularis contributes weaker androgens such as DHEA and androstenedione. The final step of the synthetic pathway is the reduction of androstenedione to testosterone by 17β-hydroxysteroid dehydrogenase. The enzyme to keep separate from it is 5α-reductase, which does not make testosterone at all — it converts testosterone to the more potent dihydrotestosterone in peripheral target tissues such as the genital skin and the prostate, and its deficiency produces undervirilized external genitalia with normal internal male structures. Note the same 17β-HSD step appears in the ovary, where theca cells convert androstenedione to testosterone before granulosa aromatase makes estradiol. The prostate and penis are androgen target tissues rather than sites of testosterone synthesis, and prostaglandins are not steroidogenic enzymes.",
    ref: "TBL10 Q1 · Repro-1 · LO3 · Leydig cells make testosterone; 17β-HSD converts androstenedione → testosterone; 5α-reductase converts testosterone → DHT in target tissue"
  },
  {
    id: "T10-02", lec: "R1", lo: "LO1a / LO1c", topic: "Non-functional SRY: what persists", priority: "must", difficulty: "medium",
    stem: "Select the answer that would best describe the condition in a person with an XY genotype with an SRY mutation that renders it non-functional. The patient will present which of the following?",
    options: [
      "Mullerian ducts",
      "Wolffian ducts",
      "Testis",
      "High levels of testosterone",
      "Prostate"
    ],
    answer: 0,
    explanation: "Work down the cascade from the broken gene. Without functional SRY the indifferent gonad cannot be directed to a testis, so there are no Sertoli cells and no Leydig cells — only streak gonads. No Sertoli cells means no anti-Müllerian hormone; since the Müllerian duct regresses only when actively suppressed, it instead persists and gives fallopian tubes, uterus and upper vagina. That is the finding the question wants. The same lesion eliminates every option that depends on testicular hormones: no Leydig cells means no testosterone, so testosterone is low rather than high and the Wolffian duct degenerates instead of forming epididymis and vas; and with no testosterone there is no DHT, so the prostate and male external genitalia do not form and the phenotype is female. A testis is excluded by definition, since SRY is the gene that would have made one. The clinical name for this picture in a 46,XY individual is Swyer syndrome.",
    ref: "TBL10 Q2 · Repro-1 · LO1a/LO1c · No SRY → no Sertoli or Leydig cells → no AMH, so Müllerian ducts persist; no testosterone, so Wolffian ducts regress (Swyer syndrome)"
  },
  {
    id: "T10-03", lec: "R1", lo: "LO1c", topic: "Leydig failure with intact Sertoli function", priority: "must", difficulty: "medium",
    stem: "A person with an XY genotype has a mutation that prevents Leydig cells from producing testosterone, while Sertoli cell function remains normal. Which of the following findings would most likely be observed?",
    options: [
      "Failure of Wolffian duct development",
      "Normal development of the epididymis, vas deferens, and seminal vesicles",
      "Development of the uterus, fallopian tubes, and upper vagina",
      "Normal development of the prostate, penis, and scrotum",
      "Normal development of the epididymis, prostate, and seminal vesicles"
    ],
    answer: 0,
    explanation: "This is the mirror image of the Sertoli-failure question, and the same two-cell logic resolves it. Sertoli function is normal, so AMH is secreted and the Müllerian duct regresses as it should — which eliminates option (c), since there will be no uterus, tubes or upper vagina. Testosterone is absent, and testosterone is what maintains the Wolffian duct, so that duct degenerates and the epididymis, vas deferens and seminal vesicles fail to form. That makes option (a) correct and options (b) and (e) wrong. Options (d) and (e) also fail for a second reason: the prostate, penis and scrotum require dihydrotestosterone, and DHT is made from testosterone by 5α-reductase, so no testosterone means no DHT and the external genitalia remain female in appearance. The net result is a 46,XY individual with testes but neither Müllerian nor Wolffian internal structures and unvirilized external genitalia — the characteristic outcome when the androgen limb fails while the AMH limb is preserved.",
    ref: "TBL10 Q3 · Repro-1 · LO1c · No Leydig testosterone → Wolffian regression and no DHT (so no prostate/penis/scrotum), while intact Sertoli AMH still removes Müllerian structures"
  },
  {
    id: "T10-04", lec: "R2", lo: "LO2b", topic: "Where the primary oocyte arrests", priority: "must", difficulty: "easy",
    stem: "During fetal development, oogonia undergo mitosis and differentiate into primary oocytes. At which stage of meiosis do primary oocytes become arrested until puberty?",
    options: [
      "Prophase I",
      "Metaphase I",
      "Anaphase I",
      "Metaphase II",
      "Telophase II"
    ],
    answer: 0,
    explanation: "Oogenesis has two arrests, and knowing which is which is the point of this question. Oogonia proliferate by mitosis in fetal life and enter meiosis I, then stop in prophase I before birth; every primary oocyte a woman will ever have is held in that state from before she is born until the cycle in which her follicle is recruited, which may be decades later. This first arrest is what makes the long exposure to accumulated damage possible and underlies the rise in aneuploidy with maternal age. The second arrest comes later: the LH surge lets the dominant follicle complete meiosis I just before ovulation, producing a secondary oocyte and the first polar body, and that secondary oocyte then halts in metaphase II. Only fertilization releases it to finish meiosis II. So metaphase II in option (d) is the correct stage for the wrong arrest, and anaphase I and telophase II are transit stages at which no physiological arrest occurs.",
    ref: "TBL10 Q4 · Repro-2 · LO2b · Primary oocyte arrests in prophase I from fetal life; the LH surge completes meiosis I, then the secondary oocyte arrests in metaphase II until fertilization"
  },
  {
    id: "T10-05", lec: "R2", lo: "LO2b", topic: "Products of oogenesis", priority: "must", difficulty: "easy",
    stem: "Oogenesis differs from spermatogenesis in the way the cytoplasm is distributed during meiotic divisions. Which of the following best describes the functional products of meiosis from one primary oocyte following fertilization?",
    options: [
      "One functional ovum and polar bodies",
      "Four secondary oocytes",
      "Four functional ova of equal size",
      "Two functional ova and two polar bodies",
      "Three functional ova and one polar body"
    ],
    answer: 0,
    explanation: "Meiosis in the female divides the chromosomes evenly but the cytoplasm very unevenly, and that asymmetry is the whole difference from the male. One primary oocyte completing meiosis I yields a secondary oocyte that keeps almost all the cytoplasm plus a small first polar body; after fertilization triggers meiosis II, the result is a single functional ovum and a second polar body. So one primary oocyte yields one gamete and two or three polar bodies, which degenerate. The purpose is to conserve the stockpile of cytoplasm, organelles and maternal mRNA that the zygote will depend on before its own genome is activated. Spermatogenesis does the opposite: cytoplasm is shed rather than hoarded, and one primary spermatocyte produces four spermatozoa of equal size. Options (b), (c), (d) and (e) all distribute functional gametes as though oogenesis were symmetrical, and option (b) also stops at the secondary oocyte, which is an intermediate rather than a product.",
    ref: "TBL10 Q5 · Repro-2 · LO2b · One primary oocyte → one ovum + polar bodies (asymmetric cytoplasm); one primary spermatocyte → four equal spermatozoa"
  },
  {
    id: "T10-06", lec: "R2", lo: "LO2b", topic: "What completes meiosis II", priority: "must", difficulty: "easy",
    stem: "A secondary oocyte is released into the uterine tube following ovulation. Which of the following events normally triggers the completion of meiosis II?",
    options: [
      "Fertilization by a sperm cell",
      "The surge in follicle-stimulating hormone (FSH)",
      "The surge in luteinizing hormone (LH)",
      "Increased progesterone secretion",
      "Implantation of the blastocyst"
    ],
    answer: 0,
    explanation: "The ovulated cell is a secondary oocyte arrested in metaphase II, and it stays arrested unless a sperm penetrates it. Fertilization raises intracellular calcium, which releases the arrest, so meiosis II completes and the second polar body is extruded — meaning the egg that is ovulated has not yet finished meiosis, and an unfertilized one never will. The LH surge in option (c) is the trigger for the earlier event: it drives completion of meiosis I, converting the primary oocyte to the secondary oocyte and the first polar body, and then causes ovulation itself some 36 hours later. Mixing up these two triggers — LH for meiosis I, fertilization for meiosis II — is the commonest error in this topic. FSH recruits and matures the follicle and raises granulosa aromatase but does not resume meiosis. Progesterone from the corpus luteum prepares the endometrium after ovulation, and implantation occurs about a week after fertilization, long after meiosis is finished.",
    ref: "TBL10 Q6 · Repro-2 · LO2b · LH surge completes meiosis I; fertilization completes meiosis II. The ovulated secondary oocyte is arrested in metaphase II"
  },
  {
    id: "T10-07", lec: "R2", lo: "LO2c", topic: "Oocyte numbers at puberty", priority: "should", difficulty: "medium",
    stem: "At the onset of puberty, the number of primary oocytes has decreased substantially due to continuous follicular atresia. Approximately how many primary oocytes remain in both ovaries combined?",
    options: [
      "300,000–400,000",
      "1,000–2,000",
      "10,000–20,000",
      "1–2 million",
      "6–7 million"
    ],
    answer: 0,
    explanation: "The four landmark numbers in oocyte attrition are worth memorizing as a set, because the lecture builds its contrast with the male on them. The peak is reached in mid-gestation at about 6 to 7 million primary oocytes; roughly 1 to 2 million remain at birth; about 300,000 to 400,000 remain at puberty; and only around 400 to 500 are actually ovulated across a reproductive lifetime, with the rest lost to atresia until the supply is exhausted at menopause. So options (d) and (e) name the counts at birth and at the mid-gestation peak respectively, and the smaller figures in (b) and (c) describe the perimenopausal years. The whole curve is the mirror image of the male pattern: a female is born with a fixed, non-renewable stock that declines continuously from before birth, while spermatogonia divide mitotically throughout adult life and produce gametes continuously from puberty onward. That difference is what makes maternal age, but not paternal age, the dominant factor in aneuploidy.",
    ref: "TBL10 Q7 · Repro-2 · LO2c · ~6–7 million at mid-gestation → 1–2 million at birth → 300,000–400,000 at puberty → ~400–500 ovulated; the male stock is renewed instead"
  },
  {
    id: "T10-08", lec: "R2", lo: "LO1a / LO2b", topic: "Meiosis timing: the false statement", priority: "must", difficulty: "hard",
    stem: "Which of the following statements regarding the timing and completion of meiosis during oogenesis and spermatogenesis is NOT true?",
    options: [
      "Both secondary oocytes and secondary spermatocytes must undergo fertilization before completing meiosis II.",
      "Primary oocytes enter meiosis I during fetal development and remain arrested in prophase I until meiotic resumption.",
      "Primary spermatocytes undergo meiosis I after puberty, producing two haploid secondary spermatocytes.",
      "Secondary oocytes remain arrested in metaphase II until fertilization triggers completion of meiosis.",
      "Secondary spermatocytes complete meiosis II to produce haploid spermatids without requiring fertilization."
    ],
    answer: 0,
    explanation: "The false statement is the one that extends the oocyte's dependence on fertilization to the male germ cell. Only the female gamete arrests in metaphase II and waits for a sperm; the secondary spermatocyte proceeds directly through meiosis II to produce haploid spermatids, which then mature into spermatozoa during spermiogenesis — a process of maturation, not further division. Nothing about male meiosis requires fertilization, so option (a) cannot be true, and option (e) states the correct version of the same fact. The remaining options are all accurate and together form the comparison the lecture wants: the primary oocyte enters meiosis I in fetal life and arrests in prophase I, sometimes for forty years; the primary spermatocyte enters meiosis I only after puberty and completes it promptly, yielding two haploid secondary spermatocytes; and the secondary oocyte arrests again in metaphase II until fertilization. The underlying asymmetry is that female meiosis is interrupted twice and male meiosis runs to completion once started.",
    ref: "TBL10 Q8 · Repro-2 · LO1a/LO2b · Only the oocyte waits for fertilization to finish meiosis II; secondary spermatocytes complete meiosis II unaided, then mature by spermiogenesis"
  },
  {
    id: "T10-09", lec: "R3", lo: "LO1", topic: "46,XX testicular DSD", priority: "must", difficulty: "medium",
    stem: "A 46,XX infant develops testes despite having no Y chromosome. Which gene is primarily responsible for initiating testicular differentiation?",
    options: [
      "SRY",
      "SOX7",
      "WT1",
      "DAX1 (NR0B1)",
      "WNT4"
    ],
    answer: 0,
    explanation: "Gonadal sex follows the presence of SRY, not the presence of a Y chromosome as a whole. In 46,XX testicular DSD the SRY gene has been translocated onto an X chromosome — usually during paternal meiosis, by unequal crossing over between the X and Y — so the karyotype counts as XX while the critical gene is nonetheless expressed in the gonadal ridge. SRY therefore switches on SOX9, the gonad becomes a testis with Sertoli and Leydig cells, AMH removes the Müllerian duct and testosterone and DHT masculinize the ducts and external genitalia. The individual is a phenotypic male, typically of shorter stature than a 46,XY male and infertile, because the azoospermia factor regions of the Y needed for spermatogenesis were not carried across with SRY. SOX7 is not the testis-determining partner — SOX9 is. WT1 acts earlier, in formation of the urogenital ridge. DAX1 and WNT4 both favour the ovarian pathway and antagonize testis determination, so their action would oppose rather than initiate it.",
    ref: "TBL10 Q9 · Repro-3 · LO1 · 46,XX testicular DSD: SRY translocated to an X → SOX9 → testis; phenotypic male, infertile because Y azoospermia factor regions are absent"
  },
  {
    id: "T10-10", lec: "R3", lo: "LO1", topic: "Swyer syndrome", priority: "must", difficulty: "medium",
    stem: "A 16-year-old girl presents with primary amenorrhea and poor breast development. Examination reveals normal female external genitalia. Ultrasound shows a uterus and streak gonads. Karyotyping reveals 46,XY. What is the most likely diagnosis?",
    options: [
      "Swyer syndrome",
      "Turner syndrome",
      "Complete androgen insensitivity syndrome",
      "46,XX testicular DSD",
      "Klinefelter syndrome"
    ],
    answer: 0,
    explanation: "Two findings fix this diagnosis: a 46,XY karyotype and the presence of a uterus. Swyer syndrome is pure gonadal dysgenesis in a 46,XY individual, usually from loss of SRY function, so no testis forms and only streak gonads remain. Because there are no Sertoli cells there is no AMH, so the Müllerian duct persists and a uterus develops; because there are no Leydig cells there is no testosterone or DHT, so the external genitalia are female. At puberty the streak gonads produce no estrogen, which explains the absent breast development and the primary amenorrhea despite a uterus being present. The key discriminator is the uterus. Complete androgen insensitivity is also 46,XY and phenotypically female, but AMH is intact so there is no uterus and the vagina ends blindly, and breasts do develop normally through aromatization of the high testosterone. Turner syndrome is 45,X with streak gonads but a female karyotype. Klinefelter is 47,XXY and phenotypically male, and 46,XX testicular DSD gives a male phenotype.",
    ref: "TBL10 Q10 · Repro-3 · LO1 · Swyer: 46,XY gonadal dysgenesis → streak gonads, no AMH so a uterus is present, no estrogen so no breast development. CAIS has no uterus but does develop breasts"
  },
  {
    id: "T10-11", lec: "R3", lo: "LO4", topic: "Complete androgen insensitivity", priority: "must", difficulty: "medium",
    stem: "A 17-year-old phenotypic female presents with primary amenorrhea. Examination reveals normal breast development, absent pubic and axillary hair, and a blind-ending vagina. What is the most likely diagnosis?",
    options: [
      "Complete androgen insensitivity syndrome",
      "Congenital adrenal hyperplasia",
      "Turner syndrome",
      "Müllerian agenesis",
      "Swyer syndrome"
    ],
    answer: 0,
    explanation: "The combination that identifies CAIS is normal breasts with absent sexual hair. The androgen receptor is non-functional, so a 46,XY individual with normal testes making normal or high testosterone cannot respond to it: the external genitalia develop along female lines and pubic and axillary hair, which are androgen-dependent, fail to appear. Breasts nonetheless develop at puberty because the abundant testosterone is aromatized to estradiol in adipose tissue and the estrogen receptor is intact. Sertoli cells are present and functional, so AMH regressed the Müllerian duct — hence no uterus, no menses and a blind-ending vagina. Müllerian agenesis also gives primary amenorrhea with a blind vagina, but the karyotype is 46,XX with functioning ovaries, so pubic and axillary hair are normal, which is the distinguishing feature. CAH virilizes rather than undervirilizes. Turner syndrome has a 45,X karyotype with a uterus and poor breast development. Swyer syndrome has a uterus and no breast development.",
    ref: "TBL10 Q11 · Repro-3 · LO4 · CAIS: 46,XY, non-functional androgen receptor → female phenotype, no sexual hair, breasts via aromatization, no uterus (AMH intact). Absent hair separates it from Müllerian agenesis"
  },
  {
    id: "T10-12", lec: "R3", lo: "LO2c", topic: "Turner syndrome", priority: "must", difficulty: "easy",
    stem: "A 14-year-old girl presents with short stature and delayed puberty. On examination, she has a webbed neck, broad chest, and widely spaced nipples. She has not attained menarche. What is the most likely diagnosis?",
    options: [
      "Turner syndrome",
      "Down syndrome",
      "Klinefelter syndrome",
      "Noonan syndrome",
      "Marfan syndrome"
    ],
    answer: 0,
    explanation: "Short stature with a webbed neck, a broad or shield chest and widely spaced nipples in a girl who has not menstruated is Turner syndrome, 45,X. Loss of one X leaves streak gonads that produce no estrogen, so puberty does not proceed and primary amenorrhea follows, while haploinsufficiency of the SHOX gene accounts for the short stature. The associations the lecture emphasizes are the ones to carry into an exam: cardiac, especially bicuspid aortic valve and coarctation of the aorta, and renal, especially a horseshoe kidney, along with lymphedema and the neck webbing that follows fetal nuchal lymphatic obstruction. Hormonally these patients show high FSH and LH with low estradiol, because the dysgenetic gonads cannot feed back. Noonan syndrome is the most reasonable distractor, since it shares short stature and a webbed neck, but it affects both sexes, carries a normal karyotype and is typically associated with pulmonary stenosis. Klinefelter is 47,XXY and phenotypically male and tall. Down syndrome and Marfan syndrome do not present this way, and Marfan patients are tall.",
    ref: "TBL10 Q12 · Repro-3 · LO2c · Turner 45,X: short stature (SHOX), webbed neck, shield chest, streak gonads with ↑FSH/LH and ↓estradiol; bicuspid valve, coarctation, horseshoe kidney"
  },
  {
    id: "T10-13", lec: "R3", lo: "LO2a", topic: "Klinefelter syndrome", priority: "must", difficulty: "easy",
    stem: "17-year-old boy presents with tall stature, small testes, and poor development of facial hair. On examination, he has gynecomastia and sparse body hair. What is the most likely diagnosis?",
    options: [
      "Klinefelter syndrome",
      "Turner syndrome",
      "Down syndrome",
      "XYY syndrome",
      "Marfan syndrome"
    ],
    answer: 0,
    explanation: "Tall stature with small firm testes, gynecomastia and poor virilization is Klinefelter syndrome, 47,XXY. The extra X causes progressive degeneration of the seminiferous tubules, so the testes are small and firm and the patient is infertile; Sertoli cell loss lowers inhibin, which removes the selective brake on FSH, and Leydig dysfunction lowers testosterone, which lifts feedback on LH — hence the characteristic high FSH and high LH with a low testosterone. The low testosterone-to-estrogen ratio accounts for the gynecomastia and the sparse facial and body hair, and the tall stature with long extremities reflects delayed epiphyseal closure from the androgen deficiency, which is why height and raised FSH both arise from the same underlying cause. XYY syndrome is the instructive contrast: those individuals are also tall but have normal testes, normal testosterone, normal gonadotropins and preserved fertility, so the hormonal findings here exclude it. Turner syndrome is a 45,X female phenotype, and neither Down nor Marfan syndrome produces this endocrine picture.",
    ref: "TBL10 Q13 · Repro-3 · LO2a · Klinefelter 47,XXY: small firm testes, ↑↑FSH (low inhibin) and ↑LH with ↓testosterone, gynecomastia, tall from delayed epiphyseal closure. XYY is tall but endocrinologically normal"
  },
  {
    id: "T10-14", lec: "R3", lo: "LO3", topic: "Kallmann syndrome", priority: "must", difficulty: "easy",
    stem: "A 15-year-old boy is evaluated for delayed puberty and inability to detect odors. Investigations reveal hypogonadotropic hypogonadism, and Kallmann syndrome is diagnosed. Which developmental abnormality is responsible for this condition?",
    options: [
      "Failure of migration of GnRH-producing neurons",
      "Failure of testicular descent",
      "Destruction of the anterior pituitary gland",
      "Failure of testosterone synthesis in the testes",
      "Increased secretion of prolactin"
    ],
    answer: 0,
    explanation: "Kallmann syndrome explains two apparently unrelated findings with one embryological event. GnRH-secreting neurons originate in the olfactory placode and must migrate along the olfactory tracts into the hypothalamus; when that migration fails, the hypothalamus has no GnRH and the olfactory bulbs are hypoplastic, giving anosmia together with hypogonadotropic hypogonadism. Without GnRH pulses the pituitary does not release LH or FSH, so the gonads are never stimulated and puberty does not begin — the defining pattern being low LH and FSH with low testosterone, which places the lesion above the pituitary rather than at the gonad. Failure of testicular descent is a consequence in these patients rather than the cause, since the low gonadotropins impair descent, so cryptorchidism accompanies the syndrome. Destruction of the anterior pituitary would also lower gonadotropins but would not cause anosmia and would typically affect other pituitary hormones. A primary testicular failure to make testosterone would raise LH and FSH, not lower them. Hyperprolactinemia can suppress GnRH but does not cause anosmia.",
    ref: "TBL10 Q14 · Repro-3 · LO3 · Kallmann: GnRH neurons fail to migrate from the olfactory placode → anosmia + ↓GnRH → ↓LH/FSH → ↓testosterone; impaired descent follows"
  },
  {
    id: "T10-15", lec: "N3", lo: "LO1 / LO2", topic: "Salt-wasting CAH in a virilized newborn", priority: "must", difficulty: "medium",
    stem: "A 12-day-old female newborn is brought to the emergency department with persistent vomiting, poor feeding, and lethargy. Examination reveals dehydration, hypotension, and clitoromegaly with labioscrotal fusion. Laboratory investigations show serum sodium 122 mEq/L, potassium 6.8 mEq/L, and blood glucose 48 mg/dL. Serum 17-hydroxyprogesterone is markedly elevated. Which of the following is the most likely diagnosis?",
    options: [
      "Classic salt-wasting 21-hydroxylase deficiency",
      "11β-hydroxylase deficiency",
      "17α-hydroxylase deficiency",
      "Congenital adrenal hypoplasia",
      "Non-classic 21-hydroxylase deficiency"
    ],
    answer: 0,
    explanation: "Three features together are specific: the markedly raised 17-hydroxyprogesterone, the salt-wasting electrolytes, and the virilization. 21-hydroxylase is required on both the mineralocorticoid and glucocorticoid limbs, so its loss removes aldosterone and cortisol while leaving the androgen limb open. Absent aldosterone gives hyponatremia, hyperkalemia, volume depletion and hypotension in the first weeks of life; absent cortisol gives hypoglycemia; the loss of cortisol feedback raises ACTH, which drives accumulated 17-hydroxyprogesterone into the androgen pathway and virilizes a 46,XX fetus, producing the clitoromegaly and labioscrotal fusion. The two other enzyme blocks fail on the electrolytes: both 11β- and 17α-hydroxylase deficiency accumulate DOC, a mineralocorticoid, so those patients are hypertensive and hypokalemic. 17α-hydroxylase deficiency also blocks sex steroid synthesis, so a 46,XX infant would not be virilized. Non-classic 21-hydroxylase deficiency retains enough enzyme activity to avoid salt wasting and presents later with mild androgen excess. Adrenal hypoplasia impairs all steroids and would not raise 17-OHP.",
    ref: "TBL10 Q15 · Endo-3 · LO1/LO2 · Classic salt-wasting 21-OH deficiency: ↑17-OHP, ↓Na⁺/↑K⁺, hypoglycemia, and virilization of a 46,XX fetus. DOC-accumulating blocks are hypertensive instead"
  },
  {
    id: "T10-16", lec: "N3", lo: "LO1 / LO2", topic: "Which steroid causes the hypertension", priority: "must", difficulty: "hard",
    stem: "A 7-year-old girl presents with progressive virilization, deepening of the voice, clitoromegaly, and accelerated skeletal maturation. Her blood pressure is elevated. Laboratory studies demonstrate low cortisol, low renin, and increased adrenal androgen levels. Which steroid is primarily responsible for the patient's hypertension?",
    options: [
      "11-deoxycorticosterone",
      "Aldosterone",
      "Cortisol",
      "17-hydroxyprogesterone",
      "Dehydroepiandrosterone"
    ],
    answer: 0,
    explanation: "Virilization with hypertension and a low cortisol is 11β-hydroxylase deficiency, and the question asks which accumulated steroid raises the pressure. 11β-hydroxylase performs the last step on both limbs, so the block piles up 11-deoxycortisol on the glucocorticoid side and 11-deoxycorticosterone on the mineralocorticoid side. DOC is itself a weak mineralocorticoid: it activates the mineralocorticoid receptor, causing sodium and water retention, volume expansion, hypertension and hypokalemia. Aldosterone is tempting but wrong, and the low renin shows why — aldosterone lies downstream of the same blocked enzyme so it cannot be made, and the volume expansion caused by DOC suppresses renin and with it any residual aldosterone drive. This is the trap the item is built around: the hypertension is mineralocorticoid in character but the mineralocorticoid is not aldosterone. Cortisol is low by definition here and so cannot be the cause. 17-hydroxyprogesterone and DHEA do accumulate and DHEA drives the virilization and advanced bone age, but neither has mineralocorticoid activity.",
    ref: "TBL10 Q16 · Endo-3 · LO1/LO2 · 11β-hydroxylase deficiency: accumulated DOC acts on the mineralocorticoid receptor → hypertension with hypokalemia and suppressed renin; aldosterone itself is low"
  },
  {
    id: "T10-17", lec: "N3", lo: "LO1 / LO2", topic: "The 17α-hydroxylase step", priority: "must", difficulty: "hard",
    stem: "A 15-year-old adolescent with a 46,XX karyotype presents with primary amenorrhea, no breast development, hypertension, and hypokalemia. Serum cortisol and sex steroids are low, while DOC is elevated. Which biochemical conversion is directly impaired by the deficient 17α-hydroxylase activity?",
    options: [
      "Pregnenolone to 17-hydroxypregnenolone",
      "Progesterone to 11-deoxycorticosterone",
      "11-deoxycorticosterone to corticosterone",
      "11-deoxycortisol to cortisol",
      "Testosterone to dihydrotestosterone"
    ],
    answer: 0,
    explanation: "17α-hydroxylase catalyzes the horizontal step that moves a steroid out of the mineralocorticoid column and into the glucocorticoid and sex steroid columns, hydroxylating pregnenolone to 17-hydroxypregnenolone and progesterone to 17-hydroxyprogesterone. Blocking it explains the entire presentation at once: cortisol cannot be made, so ACTH rises and pushes everything down the one open route, the mineralocorticoid limb, accumulating DOC and producing hypertension with hypokalemia and suppressed renin; and sex steroid synthesis is blocked, so a 46,XX adolescent has no estrogen, giving absent breast development and primary amenorrhea. The remaining options name the adjacent enzymes whose identities must be kept separate: progesterone to DOC and 17-hydroxyprogesterone to 11-deoxycortisol are both 21-hydroxylase, DOC to corticosterone and 11-deoxycortisol to cortisol are both 11β-hydroxylase, and testosterone to DHT is 5α-reductase acting in peripheral target tissue rather than in the adrenal pathway at all.",
    ref: "TBL10 Q17 · Endo-3 · LO1/LO2 · 17α-hydroxylase makes the horizontal step (pregnenolone → 17-OH-pregnenolone); its loss blocks cortisol and sex steroids while DOC accumulates → hypertension, hypokalemia, sexual infantilism"
  }
);
