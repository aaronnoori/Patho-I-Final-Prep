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
    id: "R2-12", lec: "R2", lo: "LO1a", topic: "Spermatogenesis sequence and ploidy", type: "recall", priority: "must", difficulty: "medium",
    stem: "List the stages of spermatogenesis from spermatogonium to spermatozoon, with the ploidy at each stage and the division (mitosis, meiosis I, meiosis II, or none) that produces the next. Where does it happen and which cell supports it?",
    recall: "Spermatogonium (2n) — mitosis → primary spermatocyte (2n) — meiosis I → secondary spermatocyte (n) — meiosis II → spermatid (n) — spermiogenesis (maturation, no division) → spermatozoon (n)\nIn the seminiferous tubules, supported by Sertoli cells (blood–testis barrier); final maturation in the epididymis",
    answer: 0,
    explanation: "Meiosis I halves the chromosome number, so the secondary spermatocyte is already haploid; meiosis II separates sister chromatids. Spermiogenesis is remodelling (acrosome, flagellum, condensed nucleus), not a division. The Sertoli tight junctions form the blood–testis barrier that shields the meiotic cells. Common slip: calling spermiogenesis a division or the secondary spermatocyte diploid.",
    ref: "Repro-2 · LO1a · Spermatogonium (2n, mitosis) → primary (2n, MI) → secondary (n, MII) → spermatid (n) → spermiogenesis → sperm; Sertoli support"
  },
  {
    id: "R2-13", lec: "R2", lo: "LO2b / LO2c", topic: "Oogenesis: arrests and when they end", type: "recall", priority: "must", difficulty: "medium",
    stem: "Trace oogenesis from primordial germ cell to fertilized egg, naming the two meiotic arrests, when each begins, and what releases each.",
    recall: "Primordial germ cells migrate into the ovary → oogonia (2n, mitosis) → primary oocytes (from ≈3rd fetal month) arrested in prophase I within primordial follicles\nLH surge → meiosis I completes just before ovulation → secondary oocyte + first polar body → arrests in metaphase II\nOvulated in metaphase II; meiosis II completes only at fertilization (second polar body)",
    answer: 0,
    explanation: "All oogonia become primary oocytes before birth and then only decline (attrition), which is why the female germ line runs out while spermatogonia keep dividing for life. Each arrest needs a trigger: the LH surge ends the first, sperm entry ends the second. Common slip: saying the ovulated egg has finished meiosis.",
    ref: "Repro-2 · LO2b · Oocyte arrest 1: prophase I (fetal → LH surge). Arrest 2: metaphase II (ovulation → fertilization)"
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
    id: "R2-16", lec: "R2", lo: "LO2b / LO2d", topic: "Follicle stages to corpus albicans", type: "recall", priority: "must", difficulty: "medium",
    stem: "List the follicle stages in order from primordial follicle to the scar that remains, naming the hormone each post-ovulatory structure makes and what happens to it with and without pregnancy.",
    recall: "Primordial → primary → secondary/antral → Graafian (preovulatory) → ovulation (LH surge) → corpus luteum (progesterone + estrogen) → no fertilization: regresses over the ≈14-day luteal phase → corpus albicans; progesterone falls → menstruation\nPregnancy: hCG keeps the corpus luteum secreting until the placenta takes over at ≈8–12 weeks",
    answer: 0,
    explanation: "The luteal phase is fixed at about 14 days because the corpus luteum has a built-in lifespan unless rescued. The follicular phase is the variable one. The dominant follicle survives the cycle's falling FSH because it has more FSH receptors and aromatase. Common slip: placing the corpus albicans before the corpus luteum.",
    ref: "Repro-2 · LO2b · Primordial → primary → antral → Graafian → corpus luteum (progesterone) → corpus albicans (~14 d) unless hCG rescues it until the placenta takes over"
  },
  {
    id: "R2-17", lec: "R2", lo: "LO2a", topic: "Ovary zones and the oocyte's path", type: "recall", priority: "should", difficulty: "medium",
    stem: "Name the three zones of the ovary and what each contains. Then trace the oocyte from ovulation to fertilization and implantation, naming where each happens and what moves the oocyte.",
    recall: "Cortex (outer, largest; germinal epithelium; follicles) · Medulla (connective tissue, vessels, nerves) · Hilum (vessels and nerves enter/leave)\nOvulation → oocyte briefly in the peritoneal cavity → captured by the fallopian tube → moved by cilia + smooth muscle → fertilization in the ampulla → implantation in the uterus",
    answer: 0,
    explanation: "The ovary is not continuous with the tube, so the oocyte is released into the peritoneal cavity and must be captured. Tubal damage to cilia or smooth muscle prevents transport (infertility, ectopic risk), while IVF bypasses the tube entirely. Common slip: locating fertilization in the uterus.",
    ref: "Repro-2 · LO2a · Ovary: cortex (follicles), medulla (vessels, nerves), hilum. Oocyte → peritoneal cavity → tube (cilia, smooth muscle) → fertilized in ampulla → implants in uterus"
  },
  {
    id: "R2-18", lec: "R2", lo: "LO1b", topic: "Sperm route from testis to urethra", type: "recall", priority: "must", difficulty: "medium",
    stem: "Trace sperm from the testis to the outside, naming each structure in order and where maturation, storage and nourishment happen. What drives emission?",
    recall: "Testis (seminiferous tubules) → epididymis (maturation + storage, months) → vas deferens → ampulla (storage; citrate + fructose) → ejaculatory duct (joined by seminal vesicle) → prostatic urethra → membranous urethra → spongy (penile) urethra\nEmission: sympathetic stimulation → smooth muscle contraction of epididymis and vas",
    answer: 0,
    explanation: "An obstruction anywhere along this route stops sperm reaching the ejaculate while production stays normal on biopsy. The accessory glands join distally and supply about 90% of semen volume (seminal vesicles ≈60%, fructose; prostate, alkaline buffer), so a vas obstruction barely changes volume. Capacitation happens later, in the female tract. Common slip: putting the seminal vesicles before the vas deferens.",
    ref: "Repro-2 · LO1b · Testis → epididymis (mature, store) → vas → ampulla → ejaculatory duct → prostatic, membranous, spongy urethra; sympathetic emission"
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
    id: "R2-20", lec: "R2", lo: "LO1b / LO1c", topic: "Capacitation → acrosome reaction; accessory glands", type: "recall", priority: "must", difficulty: "medium",
    stem: "State where and how long capacitation takes and list its changes, then what the acrosome reaction is. Finally name the two main accessory glands and their key contributions to semen.",
    recall: "Capacitation: female tract, ≈5–7 h; loss of seminal proteins, cholesterol removal and membrane reorganization, Ca²⁺ influx, ↑cAMP, whip-like (hyperactivated) motility\nAcrosome reaction: outer acrosomal membrane fuses with the sperm plasma membrane → enzymes released to penetrate the oocyte coverings\nSeminal vesicles: ≈60% of volume, alkaline, fructose, prostaglandins · Prostate: alkaline buffer (citrate, Ca²⁺, enzymes), ↑motility",
    answer: 0,
    explanation: "Capacitation prepares the sperm; only a capacitated sperm can undergo the acrosome reaction, which is why freshly ejaculated sperm cannot fertilize in a dish. The accessory glands provide nutrition (fructose) and neutralize vaginal acidity. Common slip: placing capacitation in the epididymis, where maturation, not capacitation, occurs.",
    ref: "Repro-2 · LO1b/LO1c · Capacitation (female tract, 5–7 h) → acrosome reaction (enzyme release). Seminal vesicles ~60%, fructose; prostate alkaline buffer"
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


/* =====================================================================
   Repro 2 — BATCH 3 (lec "R2")  ids R2-21 … R2-26
   Memory-recall MCQs (short stems, 5 options), added on request.
   Explanation = core reason, then "The other options fail:" rule-outs; ref ends with
   the High-Yield Takeaway. Correct option sits at a balanced index (answer
   is not always 0 in this block); the quiz still shuffles display order.
   R2-21  LO1a               Germ cells on the basal lamina
   R2-22  LO2b / LO2c        How long the prophase I arrest lasts
   R2-23  LO2d               LH's enzyme target in theca cells
   R2-24  LO2d               Granulosa-cell enzymes for estradiol
   R2-25  LO2b               Primordial → primary follicle marker
   R2-26  LO2d               Steroid output by follicle stage
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R2-21", lec: "R2", lo: "LO1a", topic: "Germ cells on the basal lamina", priority: "should", difficulty: "easy",
    stem: "Which spermatogenic cells sit on the basal lamina of the seminiferous tubule and renew themselves by mitosis?",
    options: [
      "Primary spermatocytes (2n)",
      "Secondary spermatocytes (n)",
      "Spermatids (n)",
      "Spermatozoa (n), before release",
      "Spermatogonia (2n)"
    ],
    answer: 4,
    explanation: "Spermatogonia are the undifferentiated diploid stem cells at the basal lamina; they multiply by mitosis (multiplication phase) and some enter meiosis I as primary spermatocytes. The other options fail: primary spermatocytes have left the stem pool and are in meiosis I; secondary spermatocytes and spermatids are haploid products of meiosis lying toward the lumen; spermatozoa are released into the lumen.",
    ref: "Repro-2 · LO1a · Spermatogonia (2n, basal, mitosis) → 1° spermatocyte (2n, meiosis I) → 2° spermatocyte (n) → spermatids (n) → spermiogenesis → spermatozoa."
  },
  {
    id: "R2-22", lec: "R2", lo: "LO2b / LO2c", topic: "How long the prophase I arrest lasts", priority: "should", difficulty: "easy",
    stem: "Primary oocytes in primordial follicles are arrested in prophase I. Roughly how long can this arrest last?",
    options: [
      "About 70 to 85 days, the time a follicle needs to grow to the Graafian stage",
      "About 13 to 50 years, ending just before that oocyte's ovulation",
      "About 14 days, the length of the luteal phase",
      "Until birth, when meiosis I resumes in all oocytes",
      "Until fertilization, when meiosis I resumes and finishes"
    ],
    answer: 1,
    explanation: "Primary oocytes enter meiosis I in fetal life and stay arrested in prophase I until the LH surge before their own ovulation — roughly 13 to 50 years, shortest for those ovulated first and longest for those near menopause. The other options fail: 70–85 days is the growth time from early follicle to Graafian follicle; 14 days is the luteal phase; meiosis I does not resume at birth; fertilization completes meiosis II, not I.",
    ref: "Repro-2 · LO2b/LO2c · Prophase I arrest: fetal life → LH surge before that oocyte's ovulation (≈13–50 y). Metaphase II arrest: ovulation → fertilization."
  },
  {
    id: "R2-23", lec: "R2", lo: "LO2d", topic: "LH's enzyme target in theca cells", priority: "must", difficulty: "easy",
    stem: "LH drives androgen production by ovarian theca cells mainly by stimulating which enzyme?",
    options: [
      "Aromatase (CYP19A1)",
      "5α-Reductase",
      "21-Hydroxylase",
      "Cholesterol desmolase (CYP11A1)",
      "Phenylethanolamine N-methyltransferase"
    ],
    answer: 3,
    explanation: "LH stimulates cholesterol desmolase (CYP11A1) in theca cells, the first step from cholesterol, so they produce progesterone, androstenedione and testosterone. Theca cells lack aromatase and pass the androgens to granulosa cells. The other options fail: aromatase is the FSH-driven granulosa enzyme; 5α-reductase makes DHT in male target tissues; 21-hydroxylase is an adrenal glucocorticoid/mineralocorticoid enzyme; PNMT makes epinephrine in the adrenal medulla.",
    ref: "Repro-2 · LO2d · Two-cell model: LH → theca CYP11A1 → androgens; FSH → granulosa aromatase → estradiol."
  },
  {
    id: "R2-24", lec: "R2", lo: "LO2d", topic: "Granulosa-cell enzymes for estradiol", priority: "should", difficulty: "easy",
    stem: "Androstenedione diffuses from theca to granulosa cells. Which two granulosa-cell enzymes, in order, convert it to 17β-estradiol?",
    options: [
      "Aromatase (to estrone), then 5α-reductase (to estradiol)",
      "17β-HSD (to testosterone), then aromatase (to estradiol)",
      "5α-Reductase (to DHT), then aromatase (to estradiol)",
      "3β-HSD (to progesterone), then 21-hydroxylase (to estradiol)",
      "Cholesterol desmolase (to pregnenolone), then aromatase"
    ],
    answer: 1,
    explanation: "In granulosa cells 17β-HSD converts androstenedione to testosterone, and FSH-stimulated aromatase then converts testosterone to 17β-estradiol. The other options fail: 5α-reductase makes DHT, which cannot be aromatized to estradiol; 3β-HSD and 21-hydroxylase are not the estradiol route; desmolase acts on cholesterol, upstream of androstenedione.",
    ref: "Repro-2 · LO2d · Granulosa: androstenedione —17β-HSD→ testosterone —aromatase (↑ FSH)→ 17β-estradiol."
  },
  {
    id: "R2-25", lec: "R2", lo: "LO2b", topic: "Primordial → primary follicle marker", priority: "should", difficulty: "easy",
    stem: "Which histologic change marks the transition from a primordial to a primary follicle?",
    options: [
      "The primary oocyte completes meiosis I and forms a polar body",
      "A fluid-filled antrum appears among the granulosa cells",
      "The follicle ruptures and the remnant becomes luteinized",
      "Flattened follicular cells become cuboidal granulosa cells",
      "Theca lutein cells replace the granulosa cell layer"
    ],
    answer: 3,
    explanation: "A primordial follicle is a primary oocyte wrapped in a single layer of flattened follicular cells. Those cells turning cuboidal (granulosa) marks the primary follicle; proliferation and the zona pellucida then form the secondary follicle. The other options fail: meiosis I is completed only just before ovulation; an antrum defines the antral (secondary) stage; rupture and luteinization follow ovulation; theca lutein cells belong to the corpus luteum.",
    ref: "Repro-2 · LO2b · Primordial (flat cells) → primary (cuboidal granulosa) → secondary (proliferation, zona pellucida) → antral → Graafian; ≈70–85 days."
  },
  {
    id: "R2-26", lec: "R2", lo: "LO2d", topic: "Steroid output by follicle stage", priority: "should", difficulty: "easy",
    stem: "Which ovarian structure produces only a minimal amount of estrogen?",
    options: [
      "The secondary follicle",
      "The mature Graafian follicle",
      "The corpus luteum",
      "The dominant antral follicle",
      "The primary follicle"
    ],
    answer: 4,
    explanation: "Primary follicles contain a primary oocyte and make minimal estrogen. Secondary and mature Graafian follicles produce mainly estrogen, and the corpus luteum produces mainly progesterone with some estrogen. The other options fail: secondary, antral and Graafian follicles are the main estrogen sources of the follicular phase; the corpus luteum makes substantial progesterone and estrogen.",
    ref: "Repro-2 · LO2d · Follicular phase: growing follicles → estrogen (peaks from the Graafian follicle before the LH surge). Luteal phase: corpus luteum → progesterone (+ estrogen)."
  }
);
