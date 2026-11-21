/* =====================================================================
   Repro 3 — Disorders of sexual development (lec "R3")
   Dr. Maiyon Park · Pathophysiology 5160 · Reproduction 3
   Batch 1: R3-01 … R3-10
   LO1  46,XX male and Swyer syndrome          → 01, 02
   LO2a Klinefelter · LO2b XYY · LO2c Turner   → 06, 07, 08
   LO3  Kallmann syndrome                      → 09
   LO4  CAH, CAIS, 5α-reductase, aromatase     → 03, 04, 05
   LO5  cryptorchidism                         → 09, 10
   Figures: 02 hormone panel · 04 androgen ratio · 05 aromatase features ·
            07 XYY vs Klinefelter · 10 cryptorchidism management
   TBL10 Q9–17 already ask these syndromes as "name the diagnosis", and
   Endo-3 and Repro-1 covered the CAH enzyme blocks and the T/DHT split,
   so this batch works the mechanisms instead.
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R3-01", lec: "R3", lo: "LO1", topic: "46,XX male: why there is no uterus", priority: "must", difficulty: "hard",
    stem: "A 26-year-old man is evaluated for infertility. He has small, firm testes and gynecomastia; semen analysis shows azoospermia. Testosterone is low and FSH and LH are high. Karyotype is 46,XX, and imaging shows no uterus or fallopian tubes. Which mechanism best explains the absence of Müllerian structures in a person with no Y chromosome?",
    options: [
      "SRY was translocated onto an X chromosome, so Sertoli cells differentiated and their anti-Müllerian hormone regressed the ducts",
      "Two X chromosomes together suppress Müllerian development, which is why the ducts regress whenever a second X is present",
      "His low testosterone allowed the Wolffian ducts to regress, and the Müllerian ducts regressed alongside them for the same reason",
      "The high FSH and LH drove regression of the Müllerian ducts directly, independently of any hormone made by the gonad",
      "Müllerian structures only form when a functioning ovary is present, and streak gonads cannot support their development"
    ],
    answer: 0,
    explanation: "A 46,XX male most often arises from abnormal crossing-over between the short arms of the X and Y chromosomes during paternal meiosis, inserting Yp material — including SRY in about 80% of cases — onto an X chromosome. SRY is the testis-determining factor: it activates SOX9, which promotes differentiation of Sertoli cells, and Sertoli cells produce anti-Müllerian hormone. So the Müllerian-derived organs — fallopian tubes, uterus and upper vagina — are absent for exactly the same reason as in any male, even though the karyotype reads 46,XX. The rest of his picture follows from testes that cannot function properly: small firm atrophic testes with impaired spermatogenesis, azoospermia and infertility, gynecomastia, low testosterone, and raised FSH and LH from the lost negative feedback. Symptoms typically become apparent in adolescence or adulthood. A second X does not itself suppress the ducts, Müllerian regression depends on AMH rather than on testosterone or on gonadotropins, and the Müllerian ducts develop by default in the absence of AMH rather than requiring a functioning ovary.",
    ref: "Repro-3 · LO1 · 46,XX male: SRY translocated to X during paternal meiosis (SRY-positive ~80%); AMH from Sertoli cells regresses the Müllerian ducts"
  },
  {
    id: "R3-02", lec: "R3", lo: "LO1 / LO2 / LO4b", topic: "Reading the gonadotropins", figure: "r3Panel", priority: "must", difficulty: "hard",
    stem: "Five patients presenting with delayed puberty or primary amenorrhea have the results shown. In which patient are the raised gonadotropins explained by a failure of negative feedback at the receptor, rather than by absent or inadequate sex hormone?",
    options: [
      "Patient A, whose testosterone is normal or high but cannot act on the pituitary receptor",
      "Patient B, whose streak gonads produce too little hormone to restrain the pituitary",
      "Patient C, whose missing X chromosome has left gonads unable to make estrogen",
      "Patient D, in whom the hypothalamus itself has failed and the pituitary is therefore released from all restraint",
      "Patient E, whose seminiferous tubules have become fibrotic and whose inhibin B is correspondingly low"
    ],
    answer: 0,
    explanation: "Gonadotropins can be high for two quite different reasons, and this panel separates them. In complete androgen insensitivity syndrome — patient A — mutations in the androgen receptor gene mean testosterone and DHT cannot exert their effects anywhere, including on the receptors in the hypothalamus and pituitary. Hormone is present, often at normal or elevated levels, but the feedback signal is never received, so LH is elevated and FSH is mildly elevated. That is a receptor problem, not a production problem. Everyone else on the panel is hypergonadotropic for the ordinary reason, too little hormone: patient B has Swyer syndrome with streak gonads that make almost no testosterone; patient C has Turner syndrome, where gonadal dysgenesis gives streak ovaries with low estrogen and high FSH and LH; and patient E has Klinefelter syndrome, where hyalinization and fibrosis of the seminiferous tubules give primary hypergonadotropic hypogonadism with a low testosterone and a low inhibin B. Patient D is the opposite pattern altogether — Kallmann syndrome, where reduced GnRH gives <i>low</i> FSH and LH, which is hypogonadotropic hypogonadism.",
    ref: "Repro-3 · LO1/LO2/LO4b · Hypergonadotropic (Turner, Klinefelter, Swyer) vs hypogonadotropic (Kallmann); CAIS — receptor failure with normal or high testosterone"
  },
  {
    id: "R3-03", lec: "R3", lo: "LO4b", topic: "Why breasts develop in androgen insensitivity", priority: "must", difficulty: "hard",
    stem: "A 17-year-old with a 46,XY karyotype has normal female external genitalia, well-developed breasts, sparse pubic and axillary hair, a short blind-ending vagina and no uterus. Testosterone is at the upper end of the male range. Which mechanism best explains the breast development?",
    options: [
      "Aromatase in adipose tissue converts the abundant testosterone to estradiol, and that pathway does not need the androgen receptor",
      "The undescended testes secrete estradiol directly once androgen receptor signaling fails, which is the source of the estrogen",
      "The absent uterus removes a source of inhibition on the breast, allowing it to develop despite the absence of circulating estrogen",
      "Anti-Müllerian hormone from the Sertoli cells stimulates breast tissue in the absence of any androgen effect",
      "The sparse pubic hair and the breast development both reflect an ovary that formed alongside the testis and is secreting estrogen"
    ],
    answer: 0,
    explanation: "Androgen insensitivity syndrome comes from mutations in the androgen receptor gene, so testosterone and DHT cannot exert their normal effects anywhere — including on the hypothalamus and pituitary, which is why LH is elevated and testosterone is normal or high. Three features of this patient follow directly from that. The external genitalia appear female and pubic and axillary hair is sparse or absent, because those depend on androgen action. The uterus and fallopian tubes are absent, because Sertoli cells in the testes produced anti-Müllerian hormone normally — AMH signaling has nothing to do with the androgen receptor — leaving a short, blind-ending vagina and primary amenorrhea. And the breasts develop because estradiol is made in adipose tissue from testosterone by aromatase, acting through the estrogen receptor, which is intact. The testes are typically undescended, since the external phenotype is female, and the diagnosis is often made when menarche fails to arrive. The testis does not switch to secreting estradiol, the uterus exerts no inhibition on breast tissue, and AMH is not a breast stimulant.",
    ref: "Repro-3 · LO4b · CAIS: androgen receptor mutation; normal/high testosterone, ↑LH; AMH still regresses the Müllerian ducts; estradiol from adipose aromatase drives breast development"
  },
  {
    id: "R3-04", lec: "R3", lo: "LO4c", topic: "5α-reductase deficiency: virilization at puberty", figure: "r3Ratio", priority: "must", difficulty: "hard",
    stem: "A child with a 46,XY karyotype was raised as a girl after female-appearing external genitalia at birth. At 13 the voice deepens, muscle mass increases, the phallus grows and the testes descend. Hormone values are shown. Given that the enzyme defect has not changed, which explanation is best?",
    options: [
      "The pubertal rise in testosterone acts directly on the tissues testosterone itself serves: voice, muscle and phallic growth",
      "5α-reductase activity recovers at puberty under the influence of LH, so DHT is produced normally from that point onward",
      "The adrenal cortex begins to secrete DHT at puberty, which supplies what the deficient testicular enzyme cannot",
      "Rising estrogen from the aromatization of testosterone is what drives the deepening voice and the growth of muscle and phallus",
      "The androgen receptor changes its ligand preference at puberty, so testosterone is able to act where previously only DHT could"
    ],
    answer: 0,
    explanation: "5α-reductase deficiency is an autosomal recessive mutation in SRD5A2, which encodes 5α-reductase type II, so the conversion of testosterone to dihydrotestosterone is impaired. Testosterone itself is produced, so the internal male genitalia form normally and the testes are present, though they may be undescended; the laboratory signature is a normal or increased testosterone with a decreased DHT and therefore an increased testosterone-to-DHT ratio, exactly as shown. Because DHT is what differentiates and develops the external genitalia — penis and scrotum — and the prostate, the external genitalia appear female at birth, and the child is a phenotypically female-appearing male until puberty. At puberty, testosterone rises sharply, and the actions testosterone mediates in its own right occur: deepening of the voice, increased muscle mass and phallic growth, with the testes descending and the body becoming more masculine. Fertility is reduced or absent. Nothing about the enzyme changes; what changes is how much substrate is present for the actions that never needed the enzyme.",
    ref: "Repro-3 · LO4c · 5α-reductase (SRD5A2) deficiency: ↑T:DHT ratio, female-appearing external genitalia at birth, partial virilization at puberty from testosterone itself"
  },
  {
    id: "R3-05", lec: "R3", lo: "LO4d", topic: "Aromatase deficiency in both sexes", figure: "r3Aromatase", priority: "must", difficulty: "hard",
    stem: "A 19-year-old man and a 19-year-old woman, unrelated, each have a mutation in CYP19A1. Both are unusually tall with open epiphyses on radiographs, both have reduced bone mineral density, insulin resistance and hepatic steatosis. Which statement best explains why the two share these findings despite their different sexes?",
    options: [
      "Estrogen is needed for bone maturation and for lipid and glucose handling in both sexes, and neither can make it",
      "The shared findings come from the excess testosterone both accumulate, since testosterone is what normally closes the epiphyseal plates",
      "Both lack androgen receptors as well, so neither androgens nor estrogens can act on bone or on metabolic tissues",
      "The findings reflect growth hormone excess, which always accompanies a block in the conversion of androgens to estrogens",
      "Tall stature in both arises because estrogen normally stimulates the growth spurt, and without it growth continues at a steady low rate"
    ],
    answer: 0,
    explanation: "Aromatase, encoded by CYP19A1, converts androgens — testosterone and androstenedione — into estrogens, so a mutation reduces estrogen in both sexes while leaving androgens high in females and potentially high in males too. The shared consequences follow from what estrogen does beyond reproduction: it is required for lipid and glucose metabolism, insulin sensitivity and bone maturation. That gives insulin resistance, which may progress to hyperglycemia and type 2 diabetes, fatty liver, delayed bone maturation with reduced bone mineral density, and tall stature through delayed closure of the epiphyseal growth plates — the finding that explains the open epiphyses at 19. The sex-specific features differ: females have ambiguous genitalia at birth from excess androgen exposure before birth, primary amenorrhea, absent breast development, acne and hirsutism, and ovarian cysts with possible infertility; males usually virilize normally at puberty because testosterone production is preserved, but may have abnormal sperm production. The deficiency is of estrogen, not of androgen receptors or growth hormone, and it delays rather than abolishes closure.",
    ref: "Repro-3 · LO4d · Aromatase (CYP19A1) deficiency: ↓estrogen in both sexes → tall stature from delayed epiphyseal closure, ↓bone density, insulin resistance, hepatic steatosis"
  },
  {
    id: "R3-06", lec: "R3", lo: "LO2a", topic: "Klinefelter: two findings, one cause", priority: "must", difficulty: "hard",
    stem: "A 19-year-old man with a 47,XXY karyotype is tall with disproportionately long extremities, has small firm testes and gynecomastia, and is infertile. FSH is markedly elevated, LH is elevated, testosterone is low and inhibin B is low. Which pairing of mechanisms best explains his tall stature and his markedly raised FSH?",
    options: [
      "Too little testosterone to close the epiphyses, and too little inhibin B from damaged tubules to restrain FSH",
      "Excess growth hormone from the extra X chromosome, and a pituitary adenoma secreting FSH autonomously",
      "Excess estrogen delaying epiphyseal closure, and a loss of testosterone feedback that raises FSH while sparing LH",
      "Early epiphyseal closure giving long extremities, and high inhibin B driving FSH upward by positive feedback",
      "Accelerated growth from the extra sex chromosome, and raised FSH caused directly by the gynecomastia"
    ],
    answer: 0,
    explanation: "Klinefelter syndrome is the most common sex chromosome disorder associated with primary testicular failure, and both findings trace back to the testis. The tubules undergo hyalinization and fibrosis, which impairs spermatogenesis and causes infertility; because the Sertoli cell compartment is damaged, inhibin B falls, and since inhibin is what inhibits FSH secretion from the pituitary, FSH rises particularly steeply. Testosterone is low from Leydig dysfunction, so LH rises too — this is primary hypergonadotropic hypogonadism — but the loss of the specific inhibin brake is why FSH is the more striking of the two. The tall stature with long extremities comes from the same testosterone deficiency: testosterone is what brings the pubertal growth spurt to an end by closing the epiphyseal plates, so without it the long bones keep growing. The rest of the picture — small firm testes, female hair distribution, gynecomastia, reduced muscle mass — also follows from the low testosterone. It arises from paternal nondisjunction in meiosis I giving an XY sperm, or maternal nondisjunction giving an XX egg.",
    ref: "Repro-3 · LO2a · Klinefelter (47,XXY): hyalinization and fibrosis of seminiferous tubules → ↓inhibin B → ↑↑FSH; ↓testosterone → ↑LH and delayed epiphyseal closure"
  },
  {
    id: "R3-07", lec: "R3", lo: "LO2a / LO2b", topic: "Two tall men, two karyotypes", figure: "r3Tall", priority: "should", difficulty: "hard",
    stem: "Two tall young men are referred to the same clinic. Their findings are shown. Which statement about the difference between them is correct?",
    options: [
      "Only patient 2 has primary testicular failure; patient 1 has normal testosterone and fertility, so his height is unrelated",
      "Both have primary testicular failure, and the only difference between them lies in the degree of seminiferous tubule damage",
      "Patient 1's extra Y chromosome doubles his testosterone production, which is what accounts for his height and his acne",
      "Patient 2 is tall for the same reason as patient 1, since an extra sex chromosome of any kind accelerates linear growth",
      "Neither is infertile; both karyotypes are associated with normal spermatogenesis and normal gonadotropin levels"
    ],
    answer: 0,
    explanation: "Both karyotypes produce a tall phenotypic male, but for different reasons, and the hormone panel separates them immediately. 47,XYY — Jacobs syndrome — arises from paternal nondisjunction during meiosis II producing a YY sperm, or from postzygotic mitotic nondisjunction, and occurs in about 1 per 1,000 male births. Those affected are phenotypically tall and may have severe acne, but testosterone is normal and fertility is unaffected; the associations are with ADHD and possible learning and behavioral difficulties. 47,XXY — Klinefelter syndrome, 1–2.5 per 1,000 male births — is quite different: testicular dysfunction with hyalinization and fibrosis of the seminiferous tubules gives small firm testes, low testosterone, low inhibin B, high FSH and high LH, with gynecomastia, female hair distribution, reduced muscle mass and infertility. Its tall stature with long extremities comes specifically from the lack of testosterone to close the epiphyseal plates — so the two men are tall for unrelated reasons, and an extra sex chromosome does not in itself accelerate growth.",
    ref: "Repro-3 · LO2a/LO2b · XYY (normal testosterone, fertile, tall, acne, ADHD risk) vs Klinefelter (hypergonadotropic hypogonadism, infertile, tall from delayed epiphyseal closure)"
  },
  {
    id: "R3-08", lec: "R3", lo: "LO2c", topic: "Turner syndrome beyond the gonad", priority: "should", difficulty: "hard",
    stem: "A 14-year-old girl has short stature, a webbed neck, a low hairline, a broad shield-shaped chest with widely spaced nipples and an outward-angled forearm. She has not menstruated. Estrogen is low and FSH and LH are high. Beyond the gonadal findings, which group of associated anomalies should be considered in this condition?",
    options: [
      "A bicuspid aortic valve, coarctation of the aorta and a horseshoe kidney",
      "A ventricular septal defect, pulmonary stenosis and polycystic kidneys",
      "An atrial septal defect, aortic aneurysm and a solitary pelvic kidney",
      "Mitral valve prolapse, patent ductus arteriosus and renal artery stenosis",
      "Tetralogy of Fallot, aortic regurgitation and medullary sponge kidney"
    ],
    answer: 0,
    explanation: "Turner syndrome affects phenotypic females and is characterized by the complete or partial absence of one X chromosome, classically 45,X, in about 1 in 2,000–2,500 live female births. The gonadal consequence is dysgenesis: streak ovaries with low estrogen and high FSH and LH, amenorrhea and infertility — the hypergonadotropic pattern this girl shows. The physical features are the ones described: short stature, a short webbed neck, low-set ears and a low hairline, cubitus valgus with the forearm angled out, and a broad shield-shaped chest with widely spaced nipples; intelligence is normal in most patients. Beyond those, the condition carries specific cardiac and renal associations — a bicuspid aortic valve, where the normal valve is tricuspid, coarctation of the aorta, and a horseshoe kidney, in which the two kidneys fuse at their lower poles into a U shape. Those three are the ones to look for, and the other option sets pair lesions that are not characteristic of this syndrome.",
    ref: "Repro-3 · LO2c · Turner (45,X): streak ovaries, ↓estrogen, ↑FSH/LH; short webbed neck, cubitus valgus, shield chest; bicuspid aortic valve, coarctation, horseshoe kidney"
  },
  {
    id: "R3-09", lec: "R3", lo: "LO3 / LO5", topic: "Kallmann syndrome and testicular descent", priority: "must", difficulty: "hard",
    stem: "A 16-year-old boy has not begun puberty and cannot smell. Both testes are small and one has never descended. LH, FSH and testosterone are all low. Which statement best links his undescended testis to the rest of his presentation?",
    options: [
      "Reduced GnRH lowers LH and FSH, and those low gonadotropins impair testicular descent as well as puberty",
      "The undescended testis is the primary problem, and its abnormal position is what has suppressed GnRH secretion and blunted his sense of smell",
      "His anosmia and his cryptorchidism are unrelated findings, since testicular descent is driven entirely by mechanical factors",
      "High gonadotropins in utero forced the testis to remain in the inguinal canal, and the same excess has since suppressed his sense of smell",
      "The absent sense of smell reflects destruction of the anterior pituitary, which is also why the testis failed to descend"
    ],
    answer: 0,
    explanation: "Kallmann syndrome is congenital hypogonadotropic hypogonadism associated with anosmia or hyposmia, affecting both 46,XY and 46,XX individuals. During fetal brain development, GnRH-producing cells sit in the olfactory placode and migrate to their final position in the hypothalamus at around 6–8 weeks of gestation, and that movement depends on the olfactory tract; when the olfactory bulbs develop abnormally the neurons fail to arrive, so both the sense of smell and GnRH secretion are lost. Decreased GnRH gives low FSH and LH, and therefore decreased testosterone and spermatogenesis in males, and decreased estrogen with impaired follicular maturation and ovulation in females. The clinical consequences are failure to start or complete puberty, poorly defined secondary sexual characteristics, small testes and infertility. Cryptorchidism belongs to the same chain: Kallmann syndrome is listed among the conditions associated with undescended testes precisely because decreased LH and FSH in GnRH deficiency impair testicular descent. The causal arrow runs from the hypothalamus outward, not from the testis back.",
    ref: "Repro-3 · LO3/LO5 · Kallmann: GnRH neurons fail to migrate from the olfactory placode (6–8 wGA) → ↓LH/FSH, anosmia; low gonadotropins impair testicular descent"
  },
  {
    id: "R3-10", lec: "R3", lo: "LO5", topic: "Managing an undescended testis", figure: "r3Crypt", priority: "must", difficulty: "hard",
    stem: "A boy is found at his 6-month visit to have a persistently undescended left testis. Using the summary shown, which statement about his management and risks is correct?",
    options: [
      "Orchiopexy is recommended now, ideally by 12 months, and it reduces some risks without eliminating the cancer risk",
      "Further observation is appropriate, because spontaneous descent remains likely well beyond 12 months of age",
      "Orchiopexy performed before 12 months removes the risk of testicular cancer completely, so no later surveillance is needed",
      "Surgery should be deferred until puberty, when rising testosterone makes spontaneous descent most likely to occur",
      "Because only one testis is affected, neither surgery nor follow-up is indicated, since fertility is only threatened in bilateral cases"
    ],
    answer: 0,
    explanation: "Cryptorchidism — crypt, hidden, and orchis, testicle — is the failure of one or both testes to descend into the scrotum, and the timing of management follows the natural history. Testes may descend spontaneously during the first three months after birth, and spontaneous descent after six months is unlikely; so a testis still undescended at six months is unlikely to correct itself and orchiopexy is recommended, generally performed between 6 and 18 months and ideally by 12 months. The hormonal consequences of leaving a testis at the higher temperature inside the body are a low sperm count, a low inhibin level and a consequently high FSH. The complications are an increased risk of testicular cancer and germ cell tumors, infertility or reduced fertility especially with bilateral cryptorchidism, and an increased risk of testicular torsion with an associated inguinal hernia. Crucially, orchiopexy reduces some of these risks but does not completely eliminate the cancer risk, so surveillance continues. Associated conditions include prematurity, Kallmann syndrome, complete androgen insensitivity and, reportedly, cystic fibrosis.",
    ref: "Repro-3 · LO5 · Cryptorchidism: spontaneous descent unlikely after 6 months; orchiopexy 6–18 months, ideally by 12; ↓sperm, ↓inhibin, ↑FSH; cancer risk reduced but not eliminated"
  }
);

/* ---------------- Figures for Repro 3 ---------------- */
(() => {
  Object.assign(FIGS, {
    r3Panel: FTABLE(["", "Karyotype", "Phenotype", "Sex steroid", "LH", "FSH", "Uterus"], [
      ["Patient A", "46,XY", "Female", "Testosterone normal–high", "<b>High</b>", "Mildly high", "Absent"],
      ["Patient B", "46,XY", "Female", "Testosterone low", "High", "High", "Present"],
      ["Patient C", "45,X", "Female", "Estrogen low", "High", "High", "Present"],
      ["Patient D", "46,XY", "Male, anosmic", "Testosterone low", "<b>Low</b>", "<b>Low</b>", "Absent"],
      ["Patient E", "47,XXY", "Male", "Testosterone low", "High", "High", "Absent"]
    ]),
    r3Ratio: FTABLE(["", "Testosterone", "DHT", "T : DHT ratio"], [
      ["Reference, male", "Normal", "Normal", "Normal"],
      ["This patient, age 2", "Normal", "<b>Low</b>", "<b>Increased</b>"],
      ["This patient, age 13", "<b>Increased</b>", "Low", "<b>Markedly increased</b>"]
    ]),
    r3Aromatase: FTABLE(["Shared by both sexes", "Female only", "Male only"], [
      ["Tall stature — delayed epiphyseal closure", "Ambiguous genitalia at birth (prenatal androgen excess)", "Abnormal sperm production, possible infertility"],
      ["Delayed bone maturation, reduced bone mineral density", "Primary amenorrhea; no breast development", "Pubertal virilization usually normal — testosterone is preserved"],
      ["Insulin resistance → hyperglycemia, type 2 diabetes", "Acne and hirsutism (raised androgens)", "Cryptorchidism reported, but not a consistent finding"],
      ["Hepatic steatosis (fatty liver)", "Ovarian cysts, possible infertility", "—"]
    ]),
    r3Tall: FTABLE(["", "Patient 1", "Patient 2"], [
      ["Karyotype", "47,XYY", "47,XXY"],
      ["Height", "Tall", "Tall, with long extremities"],
      ["Testes", "Normal", "Small and firm"],
      ["Testosterone", "<b>Normal</b>", "<b>Low</b>"],
      ["FSH / LH", "Normal", "High / high"],
      ["Inhibin B", "Normal", "Low"],
      ["Other", "Severe acne; ADHD and learning difficulties reported", "Gynecomastia, female hair distribution, reduced muscle mass"],
      ["Fertility", "<b>Unaffected</b>", "<b>Infertile</b>"]
    ]),
    r3Crypt: FTABLE(["Point", "Detail"], [
      ["Spontaneous descent", "May occur in the first 3 months; <b>unlikely after 6 months</b>"],
      ["Surgery", "If still undescended at 6 months, <b>orchiopexy</b> — generally 6–18 months, <b>ideally by 12 months</b>"],
      ["Hormones", "Low sperm count, <b>low inhibin</b>, <b>high FSH</b> — the testis sits at the higher temperature inside the body"],
      ["Complications", "Testicular cancer and germ cell tumors; infertility, especially if bilateral; torsion and associated inguinal hernia"],
      ["After orchiopexy", "Reduces some risks but <b>does not completely eliminate the cancer risk</b>"],
      ["Associations", "Prematurity; Kallmann syndrome (low LH and FSH impair descent); complete androgen insensitivity; cystic fibrosis reported"]
    ])
  });
})();
