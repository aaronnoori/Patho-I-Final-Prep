/* =====================================================================
   Repro 2 — BATCH 2 (lec "R2")  ids R2-11 … R2-20
   Dr. Maiyon Park · Pathophysiology 5160 · Reproduction 2
   Batch 1 took: why the testis sits outside the body, spermiogenesis as
   maturation, the blood–testis barrier, capacitation, the sperm route,
   the accessory glands, the parts of the female tract, follicle stages
   and when meiosis I finishes, oocyte attrition, corpus luteum → placenta.
   TBL9 Q10 and TBL10 Q4–8 took inhibin, prophase I arrest, the products
   of oogenesis, meiosis II at fertilization, oocyte numbers at puberty
   and the meiosis timing comparison.
   Left open, and used here:
   LO1b  the acrosome reaction as the step after capacitation   → 12
   LO1c  benign prostatic hyperplasia and DHT                   → 11
   LO1d  the anatomical path of descent                         → 18
   LO2a  the zones of the ovary                                 → 17
   LO2b  primordial germ cells migrate in from outside;
        dominant follicle selection; what each follicle
        secretes; the corpus albicans; female ploidy            → 13, 14, 15, 16, 19
   LO2a  where fertilization happens and how the egg gets there → 20
   Figures: 11 BPH prevalence · 14 follicle cohort curves ·
            15 secretion table · 19 ploidy table
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R2-11", lec: "R2", lo: "LO1c", topic: "The androgen behind prostatic hyperplasia", figure: "r2BPH", priority: "must", difficulty: "medium",
    caption: "Prevalence of benign prostatic hyperplasia by age.",
    stem: "A 68-year-old man has a weak urinary stream, hesitancy and incomplete emptying, and his prostate is diffusely enlarged. Which statement best describes the hormonal basis of this condition?",
    options: [
      "Dihydrotestosterone drives growth of the prostate, with hyperplasia of both glands and stroma; the condition does not occur in men castrated before puberty",
      "Testosterone acts directly on the prostate without conversion, which is why the condition tracks the serum testosterone concentration and declines with age",
      "Estrogen produced by aromatization in the prostate is the sole driver, which is why the condition becomes more common as testosterone falls with age",
      "The enlargement is purely stromal and is driven by prostaglandins secreted by the seminal vesicles rather than by any androgen acting on the gland",
      "The condition is caused by loss of 5α-reductase activity with age, so that testosterone accumulates in the gland and stimulates growth unopposed"
    ],
    answer: 0,
    explanation: "The prostate is a dihydrotestosterone-dependent tissue: DHT, formed from testosterone by 5α-reductase within the target tissue, drives both the differentiation and the growth of the prostate. Benign prostatic hyperplasia involves hyperplasia of both the glands and the stroma, and the lecture makes the androgen dependence explicit by noting that BPH does not occur in castration — without testicular testosterone there is no DHT and no hyperplasia. That is also why a 5α-reductase inhibitor is a rational treatment. The condition is common and strongly age-related, affecting about 20% of men over 40, up to 70% by 60 and 90% by 70, and once the gland is significantly enlarged it compresses the urethral canal, producing urinary obstruction and incontinence — the symptoms described. Option (b) assigns the prostate to testosterone directly, when DHT is the active androgen there. Option (c) makes estrogen the driver. Option (d) removes androgen from the picture altogether, and option (e) reverses the role of 5α-reductase.",
    ref: "Repro-2 · LO1c · BPH: DHT (from testosterone via 5α-reductase) drives prostate growth; hyperplasia of glands and stroma; none after castration; compresses the urethra → obstruction"
  },
  {
    id: "R2-12", lec: "R2", lo: "LO1b", topic: "Capacitation prepares, the acrosome penetrates", priority: "must", difficulty: "hard",
    stem: "Sperm recovered from the female reproductive tract several hours after intercourse show whip-like tail movement and altered membrane composition, but have not yet released their acrosomal enzymes. Which statement correctly describes the relationship between the two processes involved?",
    options: [
      "Capacitation has occurred and prepares the sperm to undergo the acrosome reaction, in which the outer acrosomal membrane fuses with the sperm plasma membrane to release enzymes",
      "The acrosome reaction has occurred and prepares the sperm for capacitation, which then follows once the sperm has penetrated the protective coverings of the oocyte",
      "Capacitation and the acrosome reaction are two names for the same process, so sperm that already show whip-like motility must by definition have released their acrosomal enzymes as well",
      "Capacitation occurs within the epididymis before ejaculation, so sperm recovered from the female tract must already have completed both processes before arriving there",
      "Capacitation is the fusion of sperm and oocyte membranes, and the acrosome reaction is the subsequent completion of the oocyte's second meiotic division"
    ],
    answer: 0,
    explanation: "Ejaculated sperm cannot fertilise an ovum immediately; they must spend 5 to 7 hours in the female reproductive tract undergoing capacitation. During capacitation the sperm lose adherent seminal plasma proteins, their plasma membrane proteins and lipids reorganise with removal of cholesterol, calcium influx and increased cAMP signalling occur, intracellular pH rises, and motility changes to the whip-like tail movement described. Capacitation prepares the sperm to undergo the acrosome reaction, which is a distinct and later event: the outer acrosomal membrane fuses with the overlying sperm plasma membrane, creating vesicles and openings that let hydrolytic and proteolytic enzymes escape, carving a path through the protective coverings of the oocyte, including the zona pellucida. Option (b) reverses the order. Option (c) collapses two separate processes. Option (d) places capacitation in the epididymis, which is the site of maturation and storage rather than capacitation. Option (e) redefines both terms as events of fertilization itself.",
    ref: "Repro-2 · LO1b · Capacitation (5–7 h in the female tract): loss of seminal proteins, membrane reorganisation and cholesterol removal, Ca²⁺ influx, ↑cAMP, whip-like motility → then the acrosome reaction releases enzymes to penetrate the oocyte"
  },
  {
    id: "R2-13", lec: "R2", lo: "LO2b", topic: "The germ cells are immigrants", priority: "should", difficulty: "hard",
    stem: "An experiment in which cells are labelled early in embryogenesis shows that the cells which will become oogonia are not initially located within the developing ovary. Which statement best describes the origin of the female germ cell line?",
    options: [
      "Primordial germ cells originate outside the developing ovaries and migrate into them, where they differentiate into oogonia and multiply by mitosis",
      "Primordial germ cells arise from the granulosa cells of the ovarian cortex, so the labelled cells must have been granulosa precursors rather than germ cells",
      "Primordial germ cells arise in the ovarian medulla and migrate outward to the cortex, so they are within the ovary throughout and never outside it",
      "Primordial germ cells arise from the Müllerian duct epithelium, which is why Müllerian agenesis is always accompanied by an absence of oocytes",
      "Primordial germ cells arise from the adrenal cortex, which is why congenital adrenal hyperplasia is associated with a reduced oocyte reserve at birth"
    ],
    answer: 0,
    explanation: "The germ cells do not arise where they end up. Primordial germ cells originate outside the developing ovaries and migrate to them, and once there they differentiate into oogonia, which are diploid and multiply by mitosis. From about the third month of fetal development those oogonia begin developing into primary oocytes, which enter meiosis I and arrest in prophase I, becoming surrounded by follicular cells to form primordial follicles. The same migratory origin applies in the male, and it is worth linking to Kallmann syndrome from the Repro 3 lecture, where a different migrating cell population — the GnRH neurons travelling from the olfactory placode — fails to reach its destination. Option (b) confuses germ cells with the somatic follicular cells that surround them, which have a separate origin. Option (c) relocates the migration within the ovary. Option (d) is excluded because the ovary develops independently of the Müllerian ducts, from the gonadal ridge. Option (e) invents an adrenal origin.",
    ref: "Repro-2 · LO2b · Primordial germ cells originate outside the ovary and migrate in → oogonia (2n, mitosis) → from ~3rd fetal month, primary oocytes arrested in prophase I within primordial follicles"
  },
  {
    id: "R2-14", lec: "R2", lo: "LO2b", topic: "Why only one follicle ovulates", figure: "r2Cohort", priority: "must", difficulty: "hard",
    caption: "Diameter of ten antral follicles recruited at the start of one menstrual cycle.",
    stem: "At the start of a menstrual cycle a cohort of ten antral follicles is recruited and all begin to grow. By day 8 one is substantially larger than the rest, and by day 12 the others have stopped growing and are regressing. Which statement best describes this process?",
    options: [
      "A cohort of roughly 10 to 20 antral follicles is recruited each cycle; a single dominant follicle is selected at about day 5 to 7 and grows rapidly while the rest undergo atresia",
      "All recruited follicles ovulate in a normal cycle, and the regression seen here indicates an abnormality of follicular development that would present as infertility",
      "The dominant follicle is selected at the moment of the LH surge on about day 14, so the divergence already seen at day 8 must instead reflect differences in the age of the recruited follicles",
      "Follicles are recruited one at a time rather than as a cohort, so the nine regressing follicles were left over from the previous cycle rather than recruited in this one",
      "The follicles that regress are those that failed to complete meiosis I, since only an oocyte that has extruded its first polar body can continue to grow within its follicle"
    ],
    answer: 0,
    explanation: "Follicular development is a process of massive recruitment followed by severe selection. During each menstrual cycle a cohort of approximately 10 to 20 antral follicles may be recruited for further growth, but usually only one dominant follicle develops into a mature Graafian follicle while the others undergo atresia. Dominant follicle selection occurs at about day 5 to 7 of the cycle counted from the first day of menstruation, and the selected follicle then undergoes rapid growth until ovulation at about day 14 of a 28-day cycle. It is worth noting the longer timescale underneath this: development from an early growing follicle to a mature Graafian follicle takes around 70 to 85 days or longer, and only the final hormone-dependent growth phase occurs within the menstrual cycle itself. Option (b) treats a normal process as pathological; atresia is the rule, not the exception, and is the same process that consumes the oocyte pool across a lifetime. Options (c), (d) and (e) misplace the timing, the recruitment pattern and the criterion for selection.",
    ref: "Repro-2 · LO2b · ~10–20 antral follicles recruited per cycle; dominant follicle selected ~day 5–7, the rest undergo atresia; ovulation ~day 14. Early follicle → Graafian takes ~70–85 days"
  },
  {
    id: "R2-15", lec: "R2", lo: "LO2d", topic: "Which structure secretes which steroid", figure: "r2Secrete", priority: "must", difficulty: "medium",
    stem: "A woman's ovarian steroid output is sampled at two points in one cycle: on day 12, when a mature preovulatory follicle is present, and on day 22, when a corpus luteum has formed. Which pattern is expected?",
    options: [
      "Mainly estrogen on day 12 from the Graafian follicle, and mainly progesterone with some estrogen on day 22 from the corpus luteum",
      "Mainly progesterone on day 12 from the Graafian follicle, and mainly estrogen on day 22 from the corpus luteum once ovulation has emptied the follicle",
      "Mainly estrogen at both points, since the corpus luteum is formed from the same granulosa cells and therefore continues to secrete the same steroid",
      "Mainly progesterone at both points, since progesterone is the precursor of estrogen and must therefore predominate wherever estrogen is being produced",
      "Neither steroid on day 12, since the preovulatory follicle is hormonally quiescent, and mainly androgens on day 22 from the theca lutein cells of the corpus luteum"
    ],
    answer: 0,
    explanation: "Steroid output tracks the structure present. Primary follicles contain a primary oocyte and produce a minimal amount of estrogen; secondary follicles produce mainly estrogen; and the mature Graafian follicle produces mainly estrogen — so day 12, with a preovulatory follicle, is an estrogen-dominant point. After ovulation the residual elements of the ruptured dominant follicle form the corpus luteum, containing granulosa and theca lutein cells with capillaries and fibroblasts, and the corpus luteum produces mainly progesterone with some estrogen — so day 22 is progesterone-dominant. That switch is what converts a proliferative endometrium into a secretory one ready for implantation. The underlying synthesis is unchanged throughout: LH stimulates cholesterol desmolase in theca cells to make androstenedione, which diffuses to the granulosa cells where 17β-HSD converts it to testosterone and FSH-stimulated aromatase converts that to 17β-estradiol. Options (b) and (c) misassign the structures, and options (d) and (e) misstate both the precursor relationship and the follicle's activity.",
    ref: "Repro-2 · LO2d · Primary follicle minimal estrogen; secondary and Graafian follicles mainly estrogen; corpus luteum mainly progesterone with some estrogen. LH → theca androgens; FSH → granulosa aromatase → estradiol"
  },
  {
    id: "R2-16", lec: "R2", lo: "LO2b", topic: "What the corpus luteum becomes", priority: "must", difficulty: "medium",
    stem: "A woman does not conceive in a given cycle. About fourteen days after ovulation her progesterone falls sharply and menstruation begins. Which statement best describes the fate of the corpus luteum and the significance of that interval?",
    options: [
      "Without fertilization the corpus luteum regresses during the roughly 14-day luteal phase and is replaced by a fibrous scar, the corpus albicans, so progesterone falls",
      "Without fertilization the corpus luteum persists and continues to secrete progesterone, so the fall must reflect a separate ovarian or pituitary abnormality",
      "Without fertilization the corpus luteum converts into a new dominant follicle for the following cycle, and the fall in progesterone is what marks the beginning of that conversion",
      "Without fertilization the corpus luteum is reabsorbed within 48 hours, so a luteal phase lasting fourteen days indicates that implantation has in fact occurred",
      "The corpus luteum regresses only once the placenta has formed, so in a non-conception cycle it persists for several months before being replaced by scar tissue"
    ],
    answer: 0,
    explanation: "The corpus luteum has a fixed lifespan unless it is rescued. If fertilization and implantation occur, it secretes progesterone and estrogen to support implantation and maintain the endometrium during early pregnancy, until the placenta takes over hormone production at around 8 to 12 weeks. If fertilization does not occur, it regresses during the luteal phase — the second half of the menstrual cycle, lasting about 14 days — and is replaced by a fibrous scar called the corpus albicans. Progesterone and estrogen therefore fall, the secretory endometrium can no longer be maintained, and menstruation follows. The constancy of that 14-day interval is clinically useful, because variation in cycle length comes almost entirely from the follicular phase before ovulation rather than from the luteal phase after it. Option (b) denies the regression, option (c) invents a conversion to a follicle, option (d) shortens the interval to 48 hours, and option (e) confuses the non-conception cycle with the handover to the placenta in pregnancy.",
    ref: "Repro-2 · LO2b · No fertilization → corpus luteum regresses over the ~14-day luteal phase → corpus albicans, progesterone falls, menstruation. With pregnancy it persists until the placenta takes over at 8–12 weeks"
  },
  {
    id: "R2-17", lec: "R2", lo: "LO2a", topic: "The three zones of the ovary", priority: "should", difficulty: "medium",
    stem: "A pathologist examines a sectioned ovary and describes follicles at several stages of development concentrated in one region, loose connective tissue with blood and lymphatic vessels and nerves in another, and a region where those vessels enter and leave the organ. Which assignment of zones is correct?",
    options: [
      "Follicles in the cortex, connective tissue with vessels and nerves in the medulla, and vessels entering and leaving at the hilum",
      "Follicles in the medulla, connective tissue with vessels and nerves in the cortex, and vessels entering and leaving at the hilum",
      "Follicles in the hilum, where their proximity to the blood supply permits the rapid growth of the dominant follicle, with the cortex and medulla both purely supportive",
      "Follicles are distributed evenly throughout the ovary, so the regional description given must reflect an artefact of the plane of section rather than true zonation",
      "Follicles in the cortex, vessels entering and leaving at the medulla, and the hilum forming the outer germinal epithelium that covers the organ"
    ],
    answer: 0,
    explanation: "The ovary has a simple and consistent organisation. The cortex is the outer and largest zone, covered by a germinal simple cuboidal epithelium, and it contains the ovarian follicles enclosing oocytes at their various stages of development — so the follicles are peripheral, which is also why a mature Graafian follicle bulges from the ovarian surface before rupturing at ovulation. The medulla is the inner, central zone, containing connective tissue together with blood and lymphatic vessels and nerves. The hilum is the region where those vessels and nerves enter and leave the ovary, running through the ligaments that attach each ovary to the uterus. Option (b) inverts cortex and medulla. Option (c) places the follicles at the hilum. Option (d) denies a zonation that is consistent and well described. Option (e) keeps the follicles correctly in the cortex but confuses the hilum with the germinal epithelium that covers the cortical surface.",
    ref: "Repro-2 · LO2a · Ovary: cortex (outer, largest, germinal cuboidal epithelium, holds the follicles), medulla (inner, connective tissue with vessels and nerves), hilum (where vessels and nerves enter and leave)"
  },
  {
    id: "R2-18", lec: "R2", lo: "LO1d", topic: "The route the testis travels", priority: "should", difficulty: "medium",
    stem: "A 4-month-old boy has a right testis that cannot be felt in the scrotum but is palpable in the groin. Which statement best describes the normal anatomy of descent and the likely outcome here?",
    options: [
      "The testis develops in the fetal abdomen near the kidney and passes through the inguinal canal, entering at the deep ring and leaving at the superficial ring; descent may still occur spontaneously up to about 6 months",
      "The testis develops within the scrotum and ascends into the abdomen if the inguinal canal fails to close, so the finding here represents an ascent rather than a failure of descent",
      "The testis develops in the fetal pelvis beside the bladder and descends directly through the abdominal wall without traversing the inguinal canal, so a groin position is always abnormal",
      "The testis develops near the kidney and descends through the femoral canal alongside the femoral vessels, which is why an undescended testis is typically found in the upper thigh, below the inguinal ligament rather than above it",
      "The testis develops near the kidney but descent is complete by the end of the first trimester, so a testis still in the groin at 4 months can never descend and requires immediate surgery"
    ],
    answer: 0,
    explanation: "The testicles originally develop inside the fetal abdomen, near the kidneys, at about 7 weeks after conception, and must travel a considerable distance. They pass through the inguinal canal, entering through the deep ring and exiting through the superficial inguinal ring to reach the scrotum. Most descend before birth; if a testis is undescended at birth, spontaneous descent may still occur within the first 3 to 6 months, and descent after 6 months is uncommon — so at 4 months the reasonable course is continued observation rather than immediate surgery, which makes option (e) wrong on both the timing of descent and the urgency. A cryptorchid testis is found along that normal path of descent, in the abdomen, the inguinal canal or a prescrotal position, which is exactly where this one is. Unilateral or bilateral cryptorchidism is present in about 2 to 4% of prepubertal boys and is common in premature infants. Options (b), (c) and (d) misstate the origin or the route.",
    ref: "Repro-2 · LO1d · Testes form near the kidneys ~7 weeks and pass through the inguinal canal (deep ring → superficial ring); spontaneous descent possible to 3–6 months, uncommon after 6; cryptorchidism in ~2–4% of prepubertal boys"
  },
  {
    id: "R2-19", lec: "R2", lo: "LO2b / LO2c", topic: "Counting chromosomes and chromatids", figure: "r2Ploidy", priority: "must", difficulty: "hard",
    stem: "A cell biologist samples a woman's germ cells at three points: a cell within a primordial follicle, a cell released at ovulation, and a cell immediately after fertilization has triggered the final division. Which sequence of ploidy and chromatid content is correct?",
    options: [
      "Primary oocyte 2n 4C, then secondary oocyte n 2C, then ovum n 1C",
      "Primary oocyte n 2C, then secondary oocyte 2n 4C, then ovum 2n 2C",
      "Primary oocyte 2n 2C, then secondary oocyte 2n 4C, then ovum n 2C",
      "Primary oocyte 2n 4C, then secondary oocyte 2n 2C, then ovum 2n 1C",
      "All three are 2n, since the oocyte only becomes haploid after the male and female pronuclei have fused to form the zygote"
    ],
    answer: 0,
    explanation: "Track the two numbers separately: n counts chromosome sets and C counts chromatids. The cell in a primordial follicle is a primary oocyte that entered meiosis I in fetal life and arrested in prophase I; its DNA has been replicated, so it is 2n 4C. The LH surge lets it complete meiosis I shortly before ovulation, producing a secondary oocyte at n 2C along with a first polar body, also n 2C, which may or may not divide again. That secondary oocyte begins meiosis II and arrests in metaphase II, and it is this cell that is released at ovulation. Only when a sperm penetrates does meiosis II resume and complete, yielding a haploid ovum at n 1C and a second polar body. The male and female chromosomes then combine to form a diploid zygote at 2n 46. Options (b), (c) and (d) scramble the sequence, and option (e) is excluded because the oocyte becomes haploid at the completion of meiosis I, well before fusion of the pronuclei.",
    ref: "Repro-2 · LO2b/LO2c · Primary oocyte 2n 4C (prophase I arrest) → LH surge → secondary oocyte n 2C (metaphase II arrest, ovulated) → fertilization → ovum n 1C + second polar body → zygote 2n"
  },
  {
    id: "R2-20", lec: "R2", lo: "LO2a", topic: "How the egg gets where it is fertilized", priority: "should", difficulty: "medium",
    stem: "A woman has had both fallopian tubes removed but retains both ovaries and her uterus. She is told that she can no longer conceive naturally but remains a candidate for in vitro fertilization with embryo transfer. Which account of normal transport best explains both statements?",
    options: [
      "The ruptured follicle releases the oocyte into the peritoneal cavity, where the tube captures it and carries it by cilia and smooth muscle to the site of fertilization in the tube itself",
      "The ovary is directly continuous with the fallopian tube, so removing the tube also removes the only route by which the uterus could ever receive an embryo",
      "Fertilization normally occurs within the ovary, and the tube serves only to transport the already formed zygote, so the loss of both tubes prevents transport of the zygote to the uterus but does not prevent fertilization itself",
      "Fertilization normally occurs within the uterus, so the loss of the tubes should not prevent natural conception and the advice given to her is mistaken",
      "The oocyte passes directly from the ovary into the uterus through the ovarian ligament, so natural conception fails only because sperm cannot reach the ovary"
    ],
    answer: 0,
    explanation: "There is a genuine discontinuity in the female tract, and it explains both halves of the advice. At ovulation the mature Graafian follicle ruptures and releases its secondary oocyte, which briefly enters the peritoneal cavity before being captured by the fallopian tube. The tube then catches the egg from the ovary and transports it toward the uterus by ciliary action and smooth muscle contraction, and it is the site of fertilization — specifically the ampulla. Without tubes there is nothing to capture the ovulated oocyte and nowhere for fertilization to occur, so natural conception is impossible; but the uterus remains the site of implantation, with its endometrium rich in blood vessels to hold and support a developing embryo and contributing the maternal portion of the placenta, so an embryo created outside the body can still be transferred into it. Options (b) and (e) invent a direct connection between ovary and tube or uterus. Options (c) and (d) relocate fertilization to the ovary or the uterus.",
    ref: "Repro-2 · LO2a · Ovulated oocyte briefly enters the peritoneal cavity, is captured by the fallopian tube and moved by cilia and smooth muscle; fertilization occurs in the ampulla; the uterus is the site of implantation"
  }
);

(() => {
  const grow = (peak, stop) => { const p=[]; for (let d=1; d<=14; d++) { p.push([d, d<=stop ? 4+(peak-4)*(d-1)/(stop-1) : null]); } return p.filter(x=>x[1]!==null); };
  const ATRETIC = [];
  for (let i = 0; i < 9; i++) {
    const k = 0.86 + i * 0.035;                       // slight spread between follicles
    const peak = 6.6 * k, start = 3.7 * k;
    ATRETIC.push({
      pts: [[1, start], [3, start + (peak - start) * 0.55], [5, peak * 0.96], [7, peak],
            [9, peak * 0.92], [11, peak * 0.78], [14, start * 0.95]],
      color: "var(--muted)", width: 1.6,
      label: i === 0 ? "The other nine, undergoing atresia" : undefined
    });
  }
  Object.assign(FIGS, {
    r2BPH: GROUPBARS({
      groups: ["Over 40", "By 60", "By 70"], yMax: 100, yTicks: [0, 25, 50, 75, 100],
      yLabel: "Men affected (%)",
      series: [{ label: "Benign prostatic hyperplasia", color: "var(--r2)", values: [20, 70, 90] }]
    }),
    r2Cohort: LINECHART({
      xMin: 1, xMax: 14, yMin: 0, yMax: 24, xLabel: "Day of the menstrual cycle", yLabel: "Follicle diameter (mm)",
      xTicks: [[1, "1"], [5, "5"], [7, "7"], [10, "10"], [14, "14"]],
      yTicks: [[0, "0"], [6, "6"], [12, "12"], [18, "18"], [24, "24"]],
      bands: [{ x1: 5, x2: 7, color: "var(--accent2)", label: "selection" }],
      series: [
        { pts: [[1, 4], [3, 6], [5, 8.5], [7, 11.5], [9, 15], [11, 18.5], [14, 22]], color: "var(--r1)", label: "The dominant follicle", width: 3 }
      ].concat(ATRETIC)
    }),
    r2Secrete: FTABLE(["Ovarian structure", "Steroid produced"], [
      ["Primary follicle", "A minimal amount of estrogen"],
      ["Secondary follicle", "Mainly estrogen"],
      ["Mature Graafian follicle", "Mainly estrogen"],
      ["Corpus luteum", "<b>Mainly progesterone, some estrogen</b>"]
    ]),
    r2Ploidy: FTABLE(["Cell", "When", "Ploidy and chromatid content"], [
      ["Oogonium", "Fetal life, multiplying by mitosis", "2n"],
      ["Primary oocyte", "Arrested in prophase I, from fetal life", "<b>2n 4C</b>"],
      ["Secondary oocyte", "After the LH surge; released at ovulation, arrested in metaphase II", "<b>n 2C</b>"],
      ["First polar body", "Formed with the secondary oocyte; may or may not divide again", "n 2C"],
      ["Ovum", "After fertilization completes meiosis II", "<b>n 1C</b>"],
      ["Zygote", "After the pronuclei combine", "2n (46)"]
    ])
  });
})();
