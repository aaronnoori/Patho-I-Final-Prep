/* =====================================================================
   Repro 1 — Gonads, sexual differentiation, HPG axis, sex hormones,
   puberty (lec "R1")
   Dr. Maiyon Park · Pathophysiology 5160 · Reproduction I
   Batch 1: R1-01 … R1-10
   LO1a/b genetic & gonadal sex, SRY → SOX9, AMH      → 01
   LO1c  phenotypic sex, Wolffian vs Müllerian        → 02
   LO2   HPG axis, pulsatile secretion at puberty     → 03, 04
   LO3   male and female sex hormones and control     → 05, 06, 07, 08
   LO4   characteristics of puberty                   → 09, 10
   Figures: 04 life-stage timeline · 05 two-cell diagram · 06 androgen table ·
            07 lab table · 09 puberty sequence table
   Deliberately avoids TBL9 Q8–10, 15–18 and all of TBL10 (SRY presence/absence,
   Leydig/Wolffian, AMH/Sertoli, DHT/genital tubercle, inhibin as the FSH signal,
   17β-HSD, oogenesis timing, Turner/Klinefelter/Swyer/CAIS/Kallmann).
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R1-01", lec: "R1", lo: "LO1a / LO1b", topic: "Downstream of SRY: SOX9 and Sertoli cells", priority: "must", difficulty: "hard",
    stem: "A 46,XY fetus is studied because a sibling had a disorder of sex development. Sequencing shows an intact, normally expressed SRY gene, but the protein it encodes cannot activate its downstream target. At 16 weeks the gonads contain no Sertoli cells, the Müllerian ducts are present and the external genitalia appear female. Which step has failed, and why does it produce this picture?",
    options: [
      "SOX9 activation, so Sertoli cells never differentiate and neither AMH nor the testis itself develops",
      "Conversion of testosterone to dihydrotestosterone by 5α-reductase in the target tissues of the external genitalia",
      "Migration of the germ cells into the gonadal ridge, without which the bipotential gonad cannot form at all",
      "Aromatase activity in the granulosa cells, which in a 46,XY fetus would otherwise suppress the Müllerian ducts",
      "Secretion of gonadotropins by the fetal anterior pituitary, which is what drives the bipotential gonad toward a testis"
    ],
    answer: 0,
    explanation: "The gonads are bipotential for the first five weeks of gestation. Genetic sex — XX or XY — then determines gonadal sex. In a genetic male, the sex-determining region Y gene initiates the testis-determining pathway by activating SOX9, which promotes Sertoli cell differentiation; the testis begins to develop at 6–7 weeks, slightly ahead of the ovary at 9 weeks. If SRY is present but cannot activate SOX9, the pathway stops at exactly the same place as if SRY were absent: no Sertoli cells, so no anti-Müllerian hormone to regress the Müllerian ducts, and no functioning testis to supply testosterone for the Wolffian ducts or for virilization. Phenotypic development then follows its default course — Müllerian structures persist and the external genitalia appear female — which is why the fetus looks this way despite a Y chromosome. A 5α-reductase defect would leave AMH intact, so the Müllerian ducts would still regress. Germ cells are not what determine gonadal sex, aromatase belongs to the granulosa cell's estrogen synthesis, and the fetal pituitary does not drive this decision.",
    ref: "Repro-1 · LO1a/LO1b · Bipotential gonad; SRY → SOX9 → Sertoli cell differentiation; testis 6–7 wGA vs ovary 9 wGA"
  },
  {
    id: "R1-02", lec: "R1", lo: "LO1c", topic: "The ovary does not come from the Müllerian duct", priority: "must", difficulty: "hard",
    stem: "A 16-year-old with a 46,XX karyotype has never menstruated. She has normal breast development and normal pubic and axillary hair. Imaging shows no uterus and no upper vagina, but two normal-appearing ovaries. Her estrogen level is normal for her age. Which statement best explains how she can have normal ovaries and normal puberty with no uterus?",
    options: [
      "The ovary arises from the gonadal ridge, independently of the Müllerian ducts, so a duct failure leaves it untouched",
      "The ovary develops from the upper portion of the Müllerian duct, and enough of that duct formed to produce ovaries but not a uterus",
      "Her ovaries are producing estrogen only because the absent uterus removes a negative feedback signal that would otherwise suppress them",
      "Anti-Müllerian hormone from her ovaries regressed the ducts, and the same hormone is what drives her breast development at puberty",
      "The Wolffian ducts developed in place of the Müllerian ducts, and the ovaries formed from the Wolffian remnants"
    ],
    answer: 0,
    explanation: "Two separate lineages are involved, and the lecture makes the point explicitly: ovarian development is independent of the Müllerian ducts and originates from the gonadal ridge. The Müllerian (paramesonephric) ducts form the internal genital tract — the upper ends become the fallopian tubes, and the lower ends fuse to form the uterus, cervix and upper third of the vagina. A failure confined to those ducts therefore removes the uterus and upper vagina while leaving the gonad, and everything the gonad does, entirely normal. Her ovaries make estrogen, so breast development proceeds; her pubic and axillary hair depends on adrenal androgens, which are also unaffected. The absence of menstruation reflects the missing uterus, not a hormonal failure. The ovary does not derive from either duct system, no feedback signal comes from the uterus, anti-Müllerian hormone comes from Sertoli cells of a testis rather than from ovaries, and the Wolffian ducts regress in the absence of testosterone.",
    ref: "Repro-1 · LO1c · Müllerian ducts → fallopian tubes, uterus, cervix, upper vagina; ovary arises from the gonadal ridge, independent of the ducts"
  },
  {
    id: "R1-03", lec: "R1", lo: "LO2", topic: "Why GnRH has to be given in pulses", priority: "must", difficulty: "hard",
    stem: "A 17-year-old boy has not entered puberty. Testosterone, LH and FSH are all low, and the defect is isolated GnRH deficiency. He is started on a long-acting GnRH analogue that maintains a continuous blood level. Six months later LH, FSH and testosterone remain low and no pubertal changes have occurred. Which explanation is best?",
    options: [
      "Normal reproductive function requires pulsatile stimulation, and a continuous level does not reproduce that pattern",
      "The analogue cannot reach the anterior pituitary, because GnRH normally travels there in a portal system that bypasses the systemic circulation",
      "Long-acting analogues are inactive at the receptor, so the drug would need to be replaced by an identical compound given by a different route",
      "GnRH acts on the testis rather than on the pituitary, so it cannot raise LH or FSH no matter how it is administered",
      "Six months is too short an interval; a continuous level will initiate puberty once the gonadotrophs have accumulated enough stored hormone"
    ],
    answer: 0,
    explanation: "The primary event at puberty is an increase in the <i>pulsatile</i> secretion of GnRH, which drives pulsatile secretion of FSH and LH and in turn the rise in sex hormones. Pulsatility of the hypothalamic–pituitary axis is required for normal reproductive function, so how GnRH arrives matters as much as how much of it arrives. A GnRH analogue given to treat delayed puberty from a GnRH deficit has to be administered in a pulsatile fashion to replicate the normal secretory pattern; a long-acting analogue producing a continuous level does not initiate puberty. The timeline behind this is worth holding on to: GnRH secretion begins around 4 weeks of gestation and stays high through infancy, then falls and remains low until puberty, when pulsatile secretion resumes. The portal system carries hypothalamic hormones to the anterior pituitary, but an analogue given systemically still reaches the gonadotrophs; the drug is active at the receptor, which is precisely why continuous exposure fails; and GnRH acts on the pituitary, not the testis.",
    ref: "Repro-1 · LO2 · Pulsatile GnRH is the primary event at puberty; pulsatile GnRH analogue initiates puberty, long-acting analogue does not"
  },
  {
    id: "R1-04", lec: "R1", lo: "LO2", topic: "The HPG axis across a lifetime", figure: "r1Timeline", priority: "must", difficulty: "hard",
    caption: "Hypothalamic GnRH and pituitary FSH and LH from mid-gestation through puberty, as % of the adult pubertal level.",
    stem: "The hormones of the hypothalamic–pituitary–gonadal axis are plotted across development. A 7-year-old has low FSH, LH and sex hormones on testing, and is otherwise well. Using the figure, which statement is correct?",
    options: [
      "These values are normal for her age: the axis is active in fetal life and infancy, then quiet until puberty restarts it",
      "These values indicate hypogonadotropic hypogonadism, because the axis is continuously active from mid-gestation onward and should not be low at any age",
      "These values indicate primary gonadal failure, since low sex hormones in childhood can only reflect a gonad that cannot respond",
      "The axis does not begin to function until puberty, so FSH and LH should be undetectable before that and her levels are therefore inappropriately high",
      "The low values reflect negative feedback from adrenal androgens, which suppress the axis throughout childhood and are released at puberty"
    ],
    answer: 0,
    explanation: "The axis is not simply switched on at puberty — it runs, quiets down and restarts. GnRH secretion begins at about 4 weeks of gestation and remains high during infancy; FSH and LH begin to be secreted at 10–12 weeks of gestation and are likewise high during pregnancy and infancy. After infancy all three fall and stay low through childhood, which is exactly the trough the figure shows and exactly where this 7-year-old sits: her values are appropriate for her age and require no explanation beyond it. At puberty, increased pulsatile secretion of GnRH drives increased pulsatile secretion of FSH and LH, and the gonads respond by secreting their sex hormones. Reading a childhood trough as hypogonadotropic hypogonadism is the trap, and primary gonadal failure would show high rather than low gonadotropins because feedback would be lost. Adrenal androgens rise with adrenarche and contribute to pubic and axillary hair; they do not hold the axis down.",
    ref: "Repro-1 · LO2 · GnRH from 4 wGA, FSH/LH from 10–12 wGA; high in fetal life and infancy, low through childhood, pulsatile rise at puberty"
  },
  {
    id: "R1-05", lec: "R1", lo: "LO3", topic: "The two-cell model of ovarian steroidogenesis", figure: "r1TwoCell", priority: "must", difficulty: "hard",
    stem: "An investigator studies estrogen production by cultured ovarian follicles. Theca cells alone, given LH, release androstenedione and testosterone into the medium but almost no estrogen. Granulosa cells alone, given FSH, release almost nothing. Cultured together with both hormones, they produce abundant estrogen. Which explanation fits?",
    options: [
      "LH drives theca cells to make androgens from cholesterol; FSH raises granulosa aromatase, which converts them to estrogen",
      "FSH drives theca cells to make androgens, and LH supplies the granulosa cells with the cholesterol they need to synthesize estrogen directly",
      "Granulosa cells make estrogen from cholesterol on their own, and the theca cells simply supply the LH receptor that the granulosa cells lack",
      "Theca cells convert estrogen back to androgens, so estrogen only accumulates once granulosa cells are present to protect it from them",
      "Both cell types make estrogen independently, and the combined culture simply produces more of it because there are more cells present"
    ],
    answer: 0,
    explanation: "Ovarian estrogen takes two cells and two gonadotropins, which is why neither cell type manages it alone. LH stimulates the theca cells to produce androstenedione from cholesterol, and testosterone from it through 17β-hydroxysteroid dehydrogenase — so theca cells given LH release androgens, as the first culture shows. FSH increases aromatase activity in the granulosa cells, and aromatase is the enzyme that converts androstenedione and testosterone to estrogen. Granulosa cells given FSH therefore have the enzyme but no substrate, which is why they release almost nothing on their own; put the two together and the androgens made next door are aromatized into estrogen. The same division of labor explains the rest of the lecture's female endocrinology: FSH stimulates development of the follicle cells that secrete estrogens, while LH stimulates ovulation and the formation and maintenance of the corpus luteum. The remaining options reverse which gonadotropin acts on which cell, or assume a single cell can do both halves.",
    ref: "Repro-1 · LO3 · LH → theca → androstenedione/testosterone (17β-HSD); FSH → granulosa aromatase → estrogen"
  },
  {
    id: "R1-06", lec: "R1", lo: "LO3", topic: "Testosterone vs dihydrotestosterone", figure: "r1Andro", priority: "must", difficulty: "hard",
    stem: "A 62-year-old man takes a 5α-reductase inhibitor for benign prostatic hypertrophy. His prostate shrinks and his scalp hair thickens. Which set of findings would you expect on the rest of his androgen-dependent functions?",
    options: [
      "Muscle mass, libido, voice and spermatogenesis are preserved, because testosterone itself mediates those actions",
      "Muscle mass, libido and spermatogenesis all decline, because every androgenic action in an adult requires conversion to dihydrotestosterone first",
      "His voice rises in pitch and his epiphyses reopen, since both depend on continuous dihydrotestosterone exposure throughout adult life",
      "Sebaceous gland activity increases, because blocking the enzyme diverts testosterone toward the skin instead of the prostate",
      "Serum testosterone falls to castrate levels, because 5α-reductase is the enzyme that produces testosterone from androstenedione"
    ],
    answer: 0,
    explanation: "Androgen actions split into two lists, and the enzyme decides which one is affected. Testosterone itself mediates differentiation of the epididymis, vas deferens and seminal vesicles, increased muscle mass, the pubertal growth spurt and its cessation through epiphyseal closure, growth of the penis and seminal vesicles, deepening of the voice, spermatogenesis, negative feedback on the anterior pituitary, and libido. Dihydrotestosterone — made from testosterone by 5α-reductase in target tissues — mediates differentiation of the penis and scrotum, male hair pattern and male pattern baldness, sebaceous gland activity, and both differentiation and growth of the prostate. A 5α-reductase inhibitor therefore removes the DHT-dependent column while leaving the testosterone-dependent column intact: the prostate shrinks and scalp hair improves, which is why the drug treats benign prostatic hypertrophy and male hair loss, while muscle, libido, voice and spermatogenesis continue. Sebaceous activity is DHT-dependent and falls rather than rises; testosterone is made from androstenedione by 17β-HSD, not by 5α-reductase, so serum testosterone is not reduced; and epiphyses do not reopen.",
    ref: "Repro-1 · LO3 · Actions of androgens: testosterone vs DHT (5α-reductase); 5α-reductase inhibitor for BPH and male hair loss"
  },
  {
    id: "R1-07", lec: "R1", lo: "LO3", topic: "Selective elevation of FSH", figure: "r1Inhibin", priority: "must", difficulty: "hard",
    stem: "Three men are evaluated for infertility; their hormone results are shown. Which conclusion about patient 2 is best supported?",
    options: [
      "Sertoli cell function is impaired, so less inhibin restrains the pituitary and FSH rises on its own",
      "Leydig cell function is impaired, which is why FSH has risen while LH and testosterone remain within their reference ranges",
      "The pituitary is secreting FSH autonomously, since a gonadal problem would raise LH and FSH together in every case",
      "Inhibin is high, and the high inhibin is what has driven the pituitary to increase FSH secretion by positive feedback",
      "Testosterone is being converted to estrogen too rapidly, and the resulting estrogen is what selectively stimulates FSH release"
    ],
    answer: 0,
    explanation: "The two gonadotropins answer to different cells, so they can move independently. LH promotes testosterone production from the Leydig cells, and testosterone feeds back negatively on the anterior pituitary — patient 2's normal LH and normal testosterone say that this limb is intact. FSH stimulates spermatogenesis in the Sertoli cells, and the Sertoli cells produce inhibin, which inhibits FSH secretion from the pituitary (and inhibits spermatogenesis). When the Sertoli cell compartment is damaged, inhibin falls, the brake on FSH is released, and FSH rises on its own — the pattern here, with the low inhibin and low sperm count confirming where the problem sits. Patient 1's results are normal and patient 3 has every gonadotropin high with a low testosterone, which is loss of feedback from the whole gonad. Leydig failure would lower testosterone and raise LH. Inhibin acts as a negative signal, not a positive one, and estrogen is not what drives FSH here.",
    ref: "Repro-1 · LO3 · FSH → spermatogenesis in Sertoli cells; inhibin from Sertoli cells inhibits FSH; LH → testosterone from Leydig cells"
  },
  {
    id: "R1-08", lec: "R1", lo: "LO3", topic: "What the corpus luteum contributes", priority: "should", difficulty: "hard",
    stem: "After ovulation, the structure that remains in the ovary secretes a hormone whose actions include firming the cervix, suppressing uterine contraction, preparing the endometrium and preventing a further ovulation in that cycle. Which pairing of the structure, its gonadotropin and that hormone is correct?",
    options: [
      "The corpus luteum, maintained by LH, secreting progesterone as its major product along with estrogens",
      "The corpus luteum, maintained by FSH, secreting estrogen as its major product along with small amounts of progesterone",
      "The developing follicle, maintained by LH, secreting progesterone before ovulation and estrogen afterward",
      "The theca cell layer, maintained by FSH, secreting androstenedione that is converted peripherally to progesterone",
      "The corpus luteum, maintained by GnRH acting directly on the ovary, secreting inhibin as its major product"
    ],
    answer: 0,
    explanation: "LH does two things after the follicle has matured: it stimulates ovulation, and it drives the formation and maintenance of the corpus luteum, which secretes progesterone as its major product along with estrogens. Progesterone's listed actions match the description exactly — it inhibits ovulation, inhibits uterine contraction, firms the cervix and stimulates the endometrium — and together they prepare and protect a potential pregnancy while preventing another ovulation in the same cycle. The contrast with estrogen is worth keeping straight: estrogens stimulate endometrial proliferation, initiate the secondary sexual characteristics and inhibit the growth of facial hair, and it is FSH that stimulates the development of the follicle cells that secrete them. The mnemonic in the lecture is that LH drives ovuLation and the corpus Luteum, while FSH drives the Follicle cells that make EStrogen. GnRH acts on the anterior pituitary rather than on the ovary, and inhibin is not a luteal product in this account.",
    ref: "Repro-1 · LO3 · LH → ovulation and corpus luteum → progesterone (major) and estrogens; actions of progesterone vs estrogen"
  },
  {
    id: "R1-09", lec: "R1", lo: "LO4", topic: "The order of pubertal events", figure: "r1Puberty", priority: "must", difficulty: "hard",
    stem: "A 13-year-old girl has had pubic and axillary hair for a year but no breast development and no menarche. A 13-year-old boy has enlarging testes and a rising plasma testosterone. Using the sequences shown, which statement is best supported?",
    options: [
      "Her pubic and axillary hair depends on adrenal androgens, not ovarian estrogen, so it can appear before the ovary is active",
      "Her pubic and axillary hair is itself evidence that ovarian estrogen secretion has begun, so her breast development must simply be delayed",
      "Menarche is normally the first sign of puberty in girls, so the absence of breast development is the expected finding at this stage",
      "His testicular enlargement reflects Leydig cell proliferation alone, since the seminiferous tubules do not change in number during puberty",
      "Growth spurt and epiphyseal closure begin and end later in girls than in boys, which is why she has not yet grown"
    ],
    answer: 0,
    explanation: "The sequences differ between the sexes, and in girls two separate hormone sources drive them. The first sign of puberty in girls is budding of the breasts, followed about two years later by menarche; pubic and axillary hair precedes menarche and is dependent on increased secretion of <b>adrenal</b> androgens. Because that source is adrenal rather than ovarian, hair can appear before the ovarian axis has produced enough estrogen for breast development — which is exactly this girl's pattern and the reason her hair says nothing about her ovaries. In boys, puberty involves Leydig cell proliferation raising testosterone synthesis and an increase in the number of seminiferous tubules, and it is both together that enlarge the testis; growth of accessory organs such as the prostate, a linear growth spurt ending in epiphyseal closure, rising plasma testosterone with pubic and axillary hair, growth of the penis, deepening of the voice and the initiation of spermatogenesis follow. Breast budding rather than menarche is the first sign in girls, and the growth spurt and epiphyseal closure begin and end <i>earlier</i> in girls than in boys.",
    ref: "Repro-1 · LO4 · Puberty: breast budding first in girls, menarche ~2 years later; pubic/axillary hair from adrenal androgens; growth spurt earlier in girls"
  },
  {
    id: "R1-10", lec: "R1", lo: "LO4 / LO3", topic: "Primary vs secondary sexual characteristics", priority: "should", difficulty: "hard",
    stem: "A pediatric endocrinologist describes a boy's examination findings as showing normal primary sexual characteristics but absent secondary sexual characteristics at age 15. Which interpretation of that description is correct?",
    options: [
      "His internal and external sex organs formed normally before birth, but the pubertal changes that distinguish the sexes have not developed",
      "His internal sex organs are normal but his external genitalia are abnormal, since that is the distinction the two terms draw",
      "He has normal testosterone but absent dihydrotestosterone, since primary characteristics are testosterone-dependent and secondary ones are DHT-dependent",
      "His sex organs are present but non-functional, and secondary characteristics refers specifically to his ability to produce sperm",
      "He has completed puberty normally, since secondary sexual characteristics are those present at birth and primary ones develop later"
    ],
    answer: 0,
    explanation: "The two terms divide development by timing and purpose. Primary sexual characteristics are the internal and external sex organs present at the time of birth, and they are involved directly in the process of reproduction — so describing them as normal says that fetal sexual differentiation went correctly: the gonad formed, and in a male the Wolffian ducts gave the seminal vesicles, epididymis, ejaculatory duct and vas deferens while anti-Müllerian hormone regressed the Müllerian ducts and dihydrotestosterone masculinized the external genitalia. Secondary sexual characteristics are the physical features that develop at puberty and distinguish males from females, and their absence at 15 points to the pubertal axis rather than to fetal development. Biologic events at puberty are initiated by the onset of pulsatile activity of the hypothalamic–anterior pituitary axis, which causes the testes and ovaries to secrete their sex hormones — so this is where to look next. The distinction is not internal versus external, not testosterone versus DHT, and the two categories are not reversed.",
    ref: "Repro-1 · LO4 · Primary (sex organs present at birth) vs secondary (develop at puberty) sexual characteristics; puberty begins with pulsatile hypothalamic–pituitary activity"
  }
);

/* ---------------- Figures for Repro 1 ---------------- */
(() => {
  const smooth = (knots, step = 1) => {
    const out = [];
    for (let x = knots[0][0]; x <= knots[knots.length - 1][0] + 1e-9; x += step) {
      let i = 0; while (i < knots.length - 2 && x > knots[i + 1][0]) i++;
      const [x0, y0] = knots[i], [x1, y1] = knots[i + 1];
      const u = (x - x0) / (x1 - x0), w = (1 - Math.cos(Math.PI * u)) / 2;
      out.push([+x.toFixed(1), +(y0 + (y1 - y0) * w).toFixed(1)]);
    }
    return out;
  };
  const twoCell = `<svg viewBox="0 0 580 230" font-family="inherit">
    <defs><marker id="r1a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" style="fill:var(--muted)"/></marker></defs>
    <circle cx="150" cy="118" r="96" style="fill:color-mix(in srgb,var(--r1) 13%,var(--panel));stroke:var(--r1);stroke-width:2"/>
    <text x="150" y="44" text-anchor="middle" font-size="13" font-weight="800" style="fill:var(--ink)">Theca cell</text>
    <circle cx="420" cy="118" r="96" style="fill:color-mix(in srgb,var(--n4) 13%,var(--panel));stroke:var(--n4);stroke-width:2"/>
    <text x="420" y="44" text-anchor="middle" font-size="13" font-weight="800" style="fill:var(--ink)">Granulosa cell</text>
    <rect x="86" y="58" width="42" height="22" rx="7" style="fill:var(--n3)"/><text x="107" y="73" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bg)">LH</text>
    <rect x="356" y="58" width="48" height="22" rx="7" style="fill:var(--n1)"/><text x="380" y="73" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bg)">FSH</text>
    <text x="150" y="96" text-anchor="middle" font-size="11" style="fill:var(--ink)">Cholesterol</text>
    <line x1="150" y1="102" x2="150" y2="118" style="stroke:var(--muted);stroke-width:2" marker-end="url(#r1a)"/>
    <text x="150" y="136" text-anchor="middle" font-size="11" style="fill:var(--ink)">Androstenedione</text>
    <line x1="150" y1="142" x2="150" y2="158" style="stroke:var(--muted);stroke-width:2" marker-end="url(#r1a)"/>
    <text x="196" y="155" font-size="9" style="fill:var(--muted)">17β-HSD</text>
    <text x="150" y="176" text-anchor="middle" font-size="11" style="fill:var(--ink)">Testosterone</text>
    <path d="M248 150 q36 -16 74 -14" style="fill:none;stroke:var(--ok);stroke-width:2.5" marker-end="url(#r1a)"/>
    <path d="M248 122 q36 -8 74 -6" style="fill:none;stroke:var(--ok);stroke-width:2.5" marker-end="url(#r1a)"/>
    <text x="286" y="182" text-anchor="middle" font-size="9.5" style="fill:var(--ok)">androgens diffuse across</text>
    <text x="420" y="104" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ink)">Aromatase</text>
    <line x1="420" y1="112" x2="420" y2="134" style="stroke:var(--muted);stroke-width:2" marker-end="url(#r1a)"/>
    <text x="420" y="154" text-anchor="middle" font-size="13" font-weight="800" style="fill:var(--n4)">ESTROGEN</text>
    <text x="420" y="176" text-anchor="middle" font-size="9.5" style="fill:var(--muted)">FSH raises aromatase activity</text>
  </svg>`;
  Object.assign(FIGS, {
    r1Timeline: LINECHART({
      xMin: 0, xMax: 100, yMin: 0, yMax: 110, xLabel: "Development", yLabel: "% of the adult pubertal level",
      xTicks: [[4, "10 wGA"], [22, "birth"], [34, "infancy"], [55, "childhood"], [92, "puberty"]],
      yTicks: [[0, "0"], [50, "50"], [100, "100"]],
      bands: [{ x1: 0, x2: 20, color: "var(--n4)", label: "fetal" }, { x1: 38, x2: 72, color: "var(--muted)", label: "childhood" }],
      series: [
        { pts: smooth([[0, 72], [12, 80], [26, 82], [38, 30], [46, 10], [72, 10], [86, 60], [100, 96]]), color: "var(--n1)", label: "GnRH (hypothalamus)" },
        { pts: smooth([[0, 22], [12, 64], [26, 70], [38, 24], [46, 8], [72, 8], [86, 52], [100, 92]]), color: "var(--n3)", label: "FSH" },
        { pts: smooth([[0, 18], [12, 58], [26, 64], [38, 20], [46, 7], [72, 7], [86, 56], [100, 94]]), color: "var(--r1)", label: "LH", dash: "6 4" }
      ]
    }),
    r1TwoCell: twoCell,
    r1Andro: FTABLE(["Mediated by <b>testosterone</b>", "Mediated by <b>dihydrotestosterone</b>"], [
      ["Differentiation of epididymis, vas deferens, seminal vesicles (internal genitalia)", "Differentiation of penis and scrotum (external genitalia)"],
      ["Increased muscle mass", "Male hair pattern"],
      ["Pubertal growth spurt", "Male pattern baldness"],
      ["Cessation of the growth spurt (epiphyseal closure)", "Sebaceous gland activity"],
      ["Growth of penis and seminal vesicles", "Differentiation and growth of the prostate"],
      ["Deepening of the voice; spermatogenesis; libido; negative feedback on the anterior pituitary", "— (made from testosterone by 5α-reductase in target tissues)"]
    ]),
    r1Inhibin: FTABLE(["", "FSH", "LH", "Testosterone", "Inhibin B", "Sperm count"], [
      ["Patient 1", "Normal", "Normal", "Normal", "Normal", "Normal"],
      ["Patient 2", "<b>High</b>", "Normal", "Normal", "<b>Low</b>", "Very low"],
      ["Patient 3", "High", "High", "<b>Low</b>", "Low", "Very low"]
    ]),
    r1Puberty: FTABLE(["Girls, in order", "Boys, in order"], [
      ["Breast budding — the first sign", "Leydig cell proliferation → testosterone synthesis rises"],
      ["Pubic and axillary hair (adrenal androgens), before menarche", "Seminiferous tubule number increases → testis grows"],
      ["Menarche, about 2 years after breast budding", "Growth of accessory organs such as the prostate"],
      ["Growth spurt and epiphyseal closure — begin and end <b>earlier</b> than in boys", "Plasma testosterone rises; pubic and axillary hair appears"],
      ["", "Penis grows, voice deepens, spermatogenesis begins"],
      ["", "Linear growth spurt, then epiphyseal closure at adult height"]
    ])
  });
})();
