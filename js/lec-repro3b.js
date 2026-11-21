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
    id: "R3-11", lec: "R3", lo: "LO1", topic: "Why a 46,XY woman can carry a pregnancy", priority: "must", difficulty: "hard",
    stem: "A 17-year-old phenotypic female with primary amenorrhea is found to have a 46,XY karyotype, streak gonads, a low estradiol with raised FSH and LH, and a normal uterus on ultrasound. Her physician tells her that although she cannot produce her own eggs, she may be able to carry a pregnancy using donated oocytes. Which embryological fact makes that possible for her but not for a 46,XY woman with complete androgen insensitivity?",
    options: [
      "Her gonads never became testes, so no Sertoli cells formed and no anti-Müllerian hormone was secreted, leaving the Müllerian ducts to develop into a uterus",
      "Her androgen receptors are intact, so the testosterone she produced in fetal life was able to act on the Müllerian ducts and direct them to form a uterus rather than allowing them to regress",
      "Her streak gonads secrete enough estrogen in fetal life to maintain the Müllerian ducts, whereas functioning testes in androgen insensitivity secrete none",
      "Her karyotype carries an intact second sex chromosome, which supplies the dosage of Müllerian-promoting genes that an androgen-insensitive patient lacks",
      "Her uterus developed from the Wolffian ducts after testosterone was withdrawn, a route that remains available whenever the external genitalia are female"
    ],
    answer: 0,
    explanation: "The difference between these two 46,XY women comes down to whether a testis ever formed. In Swyer syndrome the gonad fails to develop — usually from loss of SRY, though only about a fifth of cases have an identified SRY mutation and other genes account for the rest — so there are no functional Sertoli cells and no AMH. The Müllerian ducts are therefore never suppressed and develop into the uterus, fallopian tubes and upper vagina, while the absence of Leydig cells and testosterone leaves the external genitalia female. The uterus is present and structurally normal, so pregnancy with donated oocytes is possible; what she cannot do is produce an egg, because the streak gonads are fibrous tissue, which is also why estrogen is low and FSH and LH are high and why puberty does not proceed without replacement. In complete androgen insensitivity the testes are present and Sertoli function is normal, so AMH did its work and there is no uterus at all. The remaining options reverse the logic: the Müllerian ducts develop by default and need no hormone to form, testosterone does not build them, and they are not Wolffian derivatives.",
    ref: "Repro-3 · LO1 · Swyer: no testis → no Sertoli cells → no AMH, so uterus and tubes develop; streak gonads give ↓estrogen with ↑FSH/LH. Uterus present → donor-oocyte pregnancy possible, unlike CAIS"
  },
  {
    id: "R3-12", lec: "R3", lo: "LO1", topic: "The SRY-negative 46,XX male", priority: "should", difficulty: "hard",
    stem: "A 29-year-old man is investigated for infertility. He has small firm testes, azoospermia, mild gynecomastia, a low testosterone with raised FSH and LH, and no Müllerian structures on imaging. His karyotype is 46,XX. Testing for the SRY gene is negative. Which statement best interprets this combination of findings?",
    options: [
      "He has a 46,XX testicular disorder of sex development in which testis determination was driven by a gene downstream of SRY rather than by SRY itself",
      "The negative SRY test excludes a 46,XX testicular disorder, so his testes must have arisen from a 46,XY cell line that the karyotype failed to detect",
      "The negative SRY test shows the Müllerian ducts regressed without anti-Müllerian hormone, since SRY is the gene that directly suppresses those ducts",
      "His testes developed normally because SRY is required only for Leydig cell function, and his raised LH confirms that those cells are the ones affected",
      "The finding is best explained by Klinefelter syndrome, in which the extra X chromosome silences SRY while leaving the testes able to form"
    ],
    answer: 0,
    explanation: "A 46,XX male arises when Yp material is transferred to the X during abnormal crossing over in paternal meiosis, and in roughly 80% of cases the translocated fragment carries SRY. The remaining cases are SRY-negative, and this patient is one of them: testis determination occurred nonetheless, through activation of the pathway downstream of SRY — SRY normally acts by switching on SOX9 — so Sertoli cells formed, AMH was secreted and the Müllerian ducts regressed, which is why no uterus or tubes are present. The rest of his picture is the typical course: clinical features become apparent in adolescence or adulthood, with small firm atrophic testes, impaired spermatogenesis and azoospermia, gynecomastia, low testosterone and raised FSH and LH. Option (b) mistakes a negative SRY for a negative diagnosis when SRY-negative cases are an established subset. Option (c) misassigns duct regression to SRY, which acts on gonadal determination rather than on the ducts directly. SRY governs Sertoli differentiation rather than Leydig function alone, and Klinefelter syndrome is 47,XXY, not 46,XX.",
    ref: "Repro-3 · LO1 · 46,XX male: Yp→X translocation in paternal meiosis; SRY-positive ~80%, SRY-negative cases activate the pathway below SRY (SOX9). Either way Sertoli AMH removes Müllerian structures"
  },
  {
    id: "R3-13", lec: "R3", lo: "LO4a", topic: "Why the virilized girl still has a uterus", priority: "must", difficulty: "medium",
    stem: "A newborn with a 46,XX karyotype has clitoromegaly and partial fusion of the labioscrotal folds. Serum 17-hydroxyprogesterone is markedly elevated and she is diagnosed with congenital adrenal hyperplasia. Pelvic ultrasound shows a normal uterus, fallopian tubes and ovaries. Why are the internal female structures normal despite the degree of external virilization?",
    options: [
      "She has no testes, so no anti-Müllerian hormone was produced, and the Müllerian ducts are unaffected by the adrenal androgens that virilized her external genitalia",
      "Adrenal androgens are too weak to regress the Müllerian ducts, although testicular androgens at the same concentration would have removed them completely during the same embryonic window",
      "The excess 17-hydroxyprogesterone has progestational activity that actively protects the Müllerian ducts from regression during the critical embryonic period",
      "Her ovaries secrete anti-Müllerian hormone in the same way testes do, and that hormone maintains the uterus and fallopian tubes rather than regressing them",
      "The adrenal cortex differentiates only after the Müllerian ducts have completed their development, so no androgen is present at any point during duct formation"
    ],
    answer: 0,
    explanation: "This question separates two independent systems that a virilized newborn invites you to confuse. Internal duct fate is decided by AMH, and AMH comes only from Sertoli cells of a testis. A 46,XX fetus with congenital adrenal hyperplasia has ovaries, no Sertoli cells and therefore no AMH, so the Müllerian ducts develop normally into uterus, fallopian tubes and upper vagina. External genitalia are decided separately, by androgen exposure, and here the enzyme block diverts precursor into the androgen limb under the drive of a raised ACTH, so the external genitalia masculinize into a penis-like clitoris and scrotum-like labia. The result is the characteristic combination the lecture describes: normal internal female organs with ambiguous external genitalia, and hirsutism that may develop later in life. Option (b) invents a potency distinction that does not exist, since androgens of either origin do not regress Müllerian ducts at all. 17-hydroxyprogesterone is an accumulated substrate, not a protective hormone; ovaries do not secrete AMH in this role; and the adrenal cortex differentiates by about the eighth week, well within the relevant window.",
    ref: "Repro-3 · LO4a · CAH in 46,XX: no testis → no AMH → uterus, tubes and ovaries normal, while adrenal androgens virilize the external genitalia. Duct fate and external genitalia are controlled separately"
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
    id: "R3-16", lec: "R3", lo: "LO4b / LO5", topic: "Undescended testes in a phenotypic female", priority: "should", difficulty: "medium",
    stem: "A 16-year-old phenotypic female is evaluated for primary amenorrhea. She has normal breast development, sparse pubic and axillary hair and a short blind-ending vagina; her karyotype is 46,XY and testosterone is at the upper end of the male range. Imaging locates bilateral testes in the inguinal canals. Why are her testes undescended?",
    options: [
      "Descent into the scrotum requires androgen action, and her androgen receptors are non-functional, so no scrotum formed and the testes had nowhere to descend into",
      "Her testes secrete no testosterone, so the androgen signal needed for the final phase of descent was never generated during fetal development or in the first months after birth, when descent would normally complete",
      "Anti-Müllerian hormone is the signal that drives testicular descent, and her Sertoli cells failed to secrete it, which is also why she has no uterus",
      "Her gonadotropins are suppressed by the high testosterone, and the resulting low LH and FSH prevented descent in the same way they do in Kallmann syndrome",
      "Descent failed because the inguinal canal closes early in 46,XY individuals who develop female external genitalia, trapping the testes mechanically"
    ],
    answer: 0,
    explanation: "The diagnosis is complete androgen insensitivity, identified by the combination of a 46,XY karyotype, normal breasts, sparse or absent pubic and axillary hair, a blind-ending vagina and testosterone that is normal or elevated. The androgen receptor is mutated, so testosterone and DHT cannot exert their effects anywhere in the body, and the whole phenotype follows: female external genitalia, no sexual hair, and breasts that develop because adipose aromatase converts the abundant testosterone to estradiol while the estrogen receptor is intact. The lecture lists CAIS among the conditions associated with cryptorchidism, and the reason is the same receptor failure — descent is androgen-dependent, and in a body with a female external phenotype there is no scrotum for the testes to occupy, so they remain in the abdomen or inguinal canal. Option (b) is wrong because testosterone is produced normally; the defect is in responding to it. AMH does not drive descent, though her intact Sertoli function does explain the absent uterus. Her LH is in fact raised, not suppressed, because the defective receptor also removes negative feedback at the hypothalamus and pituitary.",
    ref: "Repro-3 · LO4b/LO5 · CAIS: androgen receptor mutation → female external phenotype, sparse sexual hair, breasts via aromatase, no uterus (AMH intact), ↑LH from absent feedback; descent is androgen-dependent, so testes stay undescended"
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
    id: "R3-18", lec: "R3", lo: "LO4d", topic: "Ambiguous genitalia from a missing enzyme", priority: "should", difficulty: "hard",
    stem: "A 46,XX newborn has ambiguous external genitalia. Serum 17-hydroxyprogesterone is normal and the adrenal glands are normal on imaging. At puberty she fails to develop breasts, has primary amenorrhea, and is noted to be tall for her family with delayed bone maturation; she also has acne and hirsutism. Which mechanism best explains both the virilization at birth and the findings at puberty?",
    options: [
      "Aromatase deficiency prevents conversion of androgens to estrogens, so androgen exposure virilized her before birth and absent estrogen later blocks breast development and epiphyseal closure",
      "21-hydroxylase deficiency diverts adrenal precursors into androgens, and the same androgen excess suppresses breast development and accelerates skeletal maturation at puberty in a 46,XX child with an otherwise normal karyotype",
      "Androgen receptor mutation prevents any response to testosterone, so virilization at birth reflects maternal androgen while the pubertal findings reflect her own receptor defect",
      "5α-reductase deficiency prevents conversion of testosterone to dihydrotestosterone, which virilizes the external genitalia in a 46,XX fetus and delays epiphyseal closure at puberty",
      "Turner syndrome with a 45,X karyotype produces streak gonads, and the resulting androgen excess from the adrenal cortex accounts for the hirsutism and the ambiguous genitalia"
    ],
    answer: 0,
    explanation: "Two clues in the stem rule out the commoner cause before the reasoning begins: 17-hydroxyprogesterone is normal and the adrenals are normal, so this is not congenital adrenal hyperplasia. Aromatase, encoded by CYP19A1, converts androgens such as testosterone and androstenedione into estrogens. Without it, androgens are not aromatized, so a 46,XX fetus is exposed to excess androgen before birth and is born with ambiguous genitalia, and later develops acne and hirsutism from the same androgen excess. The estrogen deficiency explains everything else: no breast development and primary amenorrhea, and because estrogen is what closes the epiphyseal growth plates, tall stature with delayed bone maturation and reduced bone mineral density — along with the insulin resistance and hepatic steatosis the lecture attributes to estrogen's role in lipid and glucose metabolism. Option (b) is excluded by the normal 17-OHP and would accelerate rather than delay bone maturation. Androgen receptor mutation would prevent virilization, not cause it. 5α-reductase deficiency causes undervirilization in a 46,XY fetus. Turner syndrome does not virilize.",
    ref: "Repro-3 · LO4d · Aromatase (CYP19A1) deficiency in 46,XX: unaromatized androgen virilizes the fetus; absent estrogen → no breasts, primary amenorrhea, tall with delayed epiphyseal closure, ↓bone density, acne and hirsutism"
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
