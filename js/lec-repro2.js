/* =====================================================================
   Repro 2 — Male and female reproductive systems (lec "R2")
   Dr. Maiyon Park · Pathophysiology 5160 · Reproduction 2
   Batch 1: R2-01 … R2-10
   LO1a testes & spermatogenesis            → 01, 02, 03
   LO1b storage, ejaculation, capacitation  → 04, 05
   LO1c male accessory glands               → 06
   LO1d testicular descent, cryptorchidism  → 01
   LO2a female reproductive physiology      → 07
   LO2b oogenesis & follicle development    → 08
   LO2c attrition of oocytes                → 09
   LO2d estrogen & progesterone synthesis   → 10
   Figures: 02 ploidy table · 05 sperm route · 06 gland table ·
            08 follicle stages · 09 attrition curve
   Avoids TBL10 Q4–8 (prophase I arrest, oogenesis products, meiosis II at
   fertilization, oocyte numbers at puberty, meiosis timing comparisons).
   ===================================================================== */
QUESTIONS.push(
  {
    id: "R2-01", lec: "R2", lo: "LO1a / LO1d", topic: "Why the testis sits outside the body", priority: "must", difficulty: "hard",
    stem: "A 2-year-old boy has a right testis that has never been palpable in the scrotum; imaging locates it in the inguinal canal. His left testis is normally descended. His parents are told that leaving it where it is carries consequences for fertility and for cancer risk. Which mechanism best explains the threat to fertility?",
    options: [
      "Spermatogenesis needs the 35–36 °C the scrotum keeps by counter-current heat exchange; an undescended testis sits at core temperature",
      "An undescended testis receives no blood supply through the inguinal canal, so the germ cells are lost to ischemia rather than to temperature",
      "The inguinal canal exposes the testis to the systemic circulation, destroying the blood–testis barrier that would otherwise exclude antibodies",
      "Testosterone cannot reach an undescended testis, because Leydig cells only function once the testis has entered the scrotum",
      "Spermatogenesis requires a temperature above core body temperature, and the inguinal canal is cooler than the scrotum"
    ],
    answer: 0,
    explanation: "The testes occupy the scrotum, lying outside the body cavity, and that position maintains them at 35–36 °C — a few degrees below body temperature, which is essential for spermatogenesis. The mechanism is a counter-current layout of the testicular arteries and veins that exchanges heat before blood reaches the gland. The testicles originally develop inside the fetal abdomen near the kidneys at about 7 weeks after conception and pass through the inguinal canal, entering at the deep ring and leaving at the superficial ring; most descend before birth, and an undescended testis at birth usually descends spontaneously within the first 3–6 months, with later descent uncommon. Failure of descent is cryptorchidism, present in about 2–4% of prepubertal boys and common in premature infants; the testis is found somewhere along the normal path — abdomen, inguinal canal or prescrotal. Because it sits at core temperature rather than scrotal temperature, spermatogenesis is impaired, and the condition also carries a risk of testicular cancer and is associated with a malformed, elongated or abnormally attached epididymis. The last option reverses the temperature requirement, and the other mechanisms are not what is at work.",
    ref: "Repro-2 · LO1a/LO1d · Scrotal temperature 35–36 °C by counter-current heat exchange; cryptorchidism — infertility and testicular cancer risk"
  },
  {
    id: "R2-02", lec: "R2", lo: "LO1a", topic: "Spermiogenesis is maturation, not division", figure: "r2Ploidy", priority: "must", difficulty: "hard",
    stem: "A researcher follows a single labeled spermatogonium through spermatogenesis and counts the cells and their chromosome content at each stage, as shown. Which statement about the final step is correct?",
    options: [
      "Spermiogenesis involves no further division: each spermatid becomes one spermatozoon with a flagellum, so four give four",
      "Spermiogenesis is a final mitotic division, so the four spermatids give rise to eight spermatozoa",
      "Spermiogenesis is the completion of meiosis II, which is what reduces the spermatid from diploid to haploid",
      "Spermiogenesis occurs only once the sperm has reached the epididymis, where the flagellum is assembled during storage",
      "Spermiogenesis discards two of the four spermatids as polar bodies, so each primary spermatocyte yields two usable sperm"
    ],
    answer: 0,
    explanation: "Spermatogenesis runs in three phases. In the multiplication phase, spermatogonia — undifferentiated diploid stem cells at the basal lamina — proliferate by mitosis. In the growth phase, one daughter cell enlarges and enters meiosis I as a primary spermatocyte, arrested in prophase; completing meiosis I gives two haploid secondary spermatocytes, and meiosis II gives four haploid spermatids from each primary spermatocyte. The maturation phase is spermiogenesis, the final stage: spermatids differentiate into spermatozoa with a flagellum to swim. No division occurs — it is a change of shape and equipment, so four spermatids become four sperm. That is a real contrast with oogenesis, where unequal cytokinesis means one usable cell and polar bodies. Meiosis II has already finished before spermiogenesis starts, so it is not what makes the cell haploid, and spermiogenesis takes place in the seminiferous tubule, not the epididymis — the epididymis is where sperm mature further and are stored.",
    ref: "Repro-2 · LO1a · Spermatogenesis: multiplication (mitosis) → growth (meiosis I and II) → spermiogenesis (spermatid → spermatozoon, no division)"
  },
  {
    id: "R2-03", lec: "R2", lo: "LO1a", topic: "The blood–testis barrier", priority: "must", difficulty: "hard",
    stem: "An investigator injects a labeled water-soluble toxin into the circulation of a laboratory animal and finds it throughout the interstitium of the testis but almost absent from the fluid inside the seminiferous tubules. Labeled testosterone injected the same way reaches the tubular lumen readily. Which structure accounts for both findings?",
    options: [
      "Tight junctions between Sertoli cells, which form a selectively permeable blood–testis barrier around the developing germ cells",
      "The basal lamina of the seminiferous tubule, which excludes every molecule above the size of a small ion regardless of its solubility",
      "The counter-current arrangement of testicular vessels, which diverts water-soluble molecules away before they reach the tubules",
      "The acrosomal membrane of the developing spermatids, which binds and neutralizes toxins as they arrive from the interstitium",
      "The Leydig cells, which sit between the tubules and metabolize circulating toxins before they can enter the germinal epithelium"
    ],
    answer: 0,
    explanation: "Sertoli cells line the seminiferous tubules and support spermatogenesis in three ways. They provide nutrients to the differentiating sperm, which are isolated from the bloodstream. They form tight junctions that create the blood–testis barrier, and that barrier is selectively permeable — it lets through the substances spermatogenesis needs, testosterone among them, while keeping out noxious substances that would damage sperm. And they secrete an aqueous fluid into the lumen that helps transport sperm through the tubules into the epididymis. The experiment separates exactly these two behaviors: a toxin is excluded while testosterone crosses, which is selective permeability rather than a simple size filter, so the basal lamina option fails. The counter-current vascular arrangement controls temperature, not molecular access; the acrosome is a cap of hydrolytic enzymes used to penetrate the oocyte's coverings, not a detoxifying organelle; and Leydig cells make testosterone under LH rather than metabolizing toxins.",
    ref: "Repro-2 · LO1a · Sertoli cells: nutrition, tight junctions forming the selectively permeable blood–testis barrier, fluid secretion into the lumen"
  },
  {
    id: "R2-04", lec: "R2", lo: "LO1b", topic: "Capacitation", priority: "must", difficulty: "hard",
    stem: "Freshly ejaculated human sperm are mixed with a mature oocyte in a dish and fail to fertilize it. Sperm from the same sample that have first spent several hours in the female reproductive tract fertilize it readily. Which set of changes best accounts for the difference?",
    options: [
      "Seminal plasma proteins are shed and the membrane reorganizes with cholesterol removed, alongside Ca²⁺ influx and rising cAMP and pH",
      "The sperm completes its second meiotic division in the female tract, which it cannot do in a dish, and only then becomes competent to fertilize",
      "The acrosome is assembled during the hours in the female tract, since spermatids leave the testis without one",
      "Seminal plasma proteins are added to the sperm surface in the female tract, and those added proteins are what bind the zona pellucida",
      "The flagellum is replaced by a longer one adapted to the viscosity of cervical mucus, which is what allows the sperm to reach the oocyte"
    ],
    answer: 0,
    explanation: "Ejaculated sperm cannot immediately fertilize an ovum. As they travel through the female reproductive tract toward the fallopian tubes, where fertilization occurs, they spend roughly 5–7 hours undergoing capacitation — the process that gives them the ability to fertilize an egg. During it, sperm lose adherent seminal plasma proteins and their plasma membrane proteins and lipids reorganize, including removal of cholesterol; calcium influx, increased cAMP signaling and increased intracellular pH all contribute; and the motion of the tail changes to a whip-like pattern. Capacitation is preparation for the acrosome reaction — the fusion of the outer acrosomal membrane with the overlying plasma membrane, which creates vesicles and openings so that hydrolytic and proteolytic enzymes escape from the acrosome and clear a path through the oocyte's protective coverings. Sperm complete meiosis before leaving the testis, the acrosome is already present, proteins are shed rather than acquired, and the flagellum is not rebuilt.",
    ref: "Repro-2 · LO1b · Capacitation: 5–7 h in the female tract; loss of seminal plasma proteins, membrane reorganization and cholesterol removal, Ca²⁺ influx, ↑cAMP, ↑pH, whip-like motility"
  },
  {
    id: "R2-05", lec: "R2", lo: "LO1b", topic: "The route sperm take", figure: "r2Route", priority: "should", difficulty: "hard",
    stem: "A man is found to have an obstruction at the structure labeled 3 in the diagram. Sperm production in the testis is normal on biopsy. Which consequence follows, and why?",
    options: [
      "Sperm are produced and stored but cannot reach the ejaculate, since everything beyond the obstruction is cut off",
      "Sperm cannot mature, because maturation takes place distal to the obstruction and the cells never reach that site",
      "Semen volume falls to almost nothing, because the structures that contribute most of its liquid lie proximal to the obstruction",
      "Spermatogenesis stops within days, because back pressure raises the temperature of the seminiferous tubules",
      "Sperm are present in the ejaculate but cannot be capacitated, since capacitation normally begins at the obstructed site"
    ],
    answer: 0,
    explanation: "Follow the route: during ejaculation, sperm travel from the testis to the epididymis, then the vas deferens, the ampulla, the ejaculatory duct, the prostatic urethra, the membranous urethra, the spongy or penile urethra, and out through the penis. Sperm leave the testis via the epididymis, the primary site of maturation and storage, where they remain viable for several months; during sexual arousal, sympathetic stimulation causes smooth muscle contractions in the epididymal duct that propel them into the vas deferens, and the ampulla of the vas deferens secretes a fluid rich in citrate and fructose and serves as a further storage and nourishing area. An obstruction at the vas deferens therefore leaves production and maturation intact — biopsy is normal and the epididymis still stores sperm — while nothing can pass beyond it. Semen volume is largely unaffected, because the accessory glands that contribute about 90% of the liquid join the tract distal to that point. Maturation happens in the epididymis, proximal to the block; temperature is unrelated; and capacitation occurs in the female reproductive tract.",
    ref: "Repro-2 · LO1b · Epididymis (maturation and storage) → vas deferens → ampulla → ejaculatory duct → urethra; sympathetic stimulation drives emission"
  },
  {
    id: "R2-06", lec: "R2", lo: "LO1c", topic: "What the accessory glands contribute", figure: "r2Glands", priority: "must", difficulty: "hard",
    stem: "A man has a congenital absence of the seminal vesicles. His semen analysis shows a markedly reduced volume, and fructose is undetectable. Which additional consequence follows most directly from the missing gland, given the composition of semen?",
    options: [
      "The largest single contribution to semen volume and the fructose are lost, while prostatic fluid still buffers vaginal acidity",
      "A loss of the alkaline buffering that neutralizes vaginal acidity, so sperm motility fails despite a normal prostate",
      "A complete absence of prostaglandins from the ejaculate, since the seminal vesicles are the only source of them",
      "An inability to store sperm before ejaculation, since the seminal vesicles are the principal storage site between ejaculations",
      "A loss of the enzymes and calcium that make up most of the liquid portion of semen, with fructose being a minor accompaniment"
    ],
    answer: 0,
    explanation: "The male accessory glands secrete about 90% of the liquid portion of semen, with sperm making up the rest, and the two glands differ in what they add. The seminal vesicles secrete an alkaline, viscous fluid that makes up about 60% of semen and contains fructose and citrate, providing nutrition to sperm, plus prostaglandins that help sperm transport. The prostate secretes a milky aqueous fluid containing citrate, calcium, prostaglandins and enzymes; its slightly alkaline secretion increases sperm motility and aids fertilization by neutralizing the acidic secretions from the vas deferens and the acidity of the vagina, and its prostaglandins react with cervical mucus to allow sperm penetration and induce peristaltic contractions that propel sperm into the uterus and fallopian tubes. Losing the seminal vesicles therefore removes the largest volume contribution and the fructose, while the prostate continues to supply alkaline buffering and prostaglandins — so the buffering and prostaglandin options are wrong. Sperm are stored in the epididymis and the ampulla of the vas deferens, not the seminal vesicles.",
    ref: "Repro-2 · LO1c · Accessory glands make ~90% of semen volume: seminal vesicles (~60%, alkaline, fructose, citrate, prostaglandins) and prostate (citrate, calcium, prostaglandins, enzymes; alkaline, ↑motility)"
  },
  {
    id: "R2-07", lec: "R2", lo: "LO2a", topic: "What each part of the female tract does", priority: "should", difficulty: "hard",
    stem: "A woman has scarring that has destroyed the ciliated epithelium and impaired the smooth muscle of both fallopian tubes, while her ovaries, uterus, cervix and vagina are normal. She ovulates regularly. Which consequence follows most directly?",
    options: [
      "The oocyte may not be captured or transported, and fertilization is threatened because it normally happens in the tube",
      "Ovulation will cease, because the fallopian tube provides the signal that releases the oocyte from the ovary",
      "Implantation will fail even if fertilization occurs, because the tube rather than the uterus is the site of implantation",
      "The endometrium will not proliferate, because the fallopian tube is the source of the estrogen that drives proliferation",
      "Sperm will be unable to undergo capacitation, which normally takes place in the cervix before sperm reach the tube"
    ],
    answer: 0,
    explanation: "Each part of the female reproductive system has a defined job. The ovary produces ova and the female hormones estrogen and progesterone. The fallopian tube, or oviduct, is the site of fertilization, and it catches the egg from the ovary and transports it to the uterus using cilia and smooth muscle contraction — both of which this patient has lost. The uterus is the site of implantation, and its inner lining, the endometrium, is rich in blood vessels to hold and support the developing embryo, later contributing the maternal portion of the placenta. The cervix connects the uterus to the vagina and produces mucus for sperm movement, and the vagina allows entry of sperm and exit of the baby at birth. Damage confined to the tubes therefore threatens capture, transport and fertilization while leaving ovulation, hormone production and the uterus untouched. Ovulation is driven by the LH surge, not by the tube; implantation is uterine; estrogen comes from the ovary; and capacitation occurs as sperm travel through the female tract rather than in the cervix alone.",
    ref: "Repro-2 · LO2a · Ovary, fallopian tube (site of fertilization; cilia and smooth muscle), uterus (implantation, endometrium → maternal placenta), cervix, vagina"
  },
  {
    id: "R2-08", lec: "R2", lo: "LO2b", topic: "Follicle stages and when meiosis I finishes", figure: "r2Follicle", priority: "must", difficulty: "hard",
    stem: "An ovarian biopsy taken on day 10 of a 28-day cycle shows follicles at several stages. The investigator wants to identify the latest stage at which the enclosed oocyte is still a primary oocyte. Using the table, which answer is correct, and what finally changes that status?",
    options: [
      "The mature Graafian follicle, and the LH surge triggers completion of meiosis I shortly before ovulation",
      "The primary follicle, because the appearance of cuboidal granulosa cells and a zona pellucida marks the completion of meiosis I",
      "The secondary follicle, because the formation of an antrum is what releases the oocyte from prophase I arrest",
      "The primordial follicle, since any follicle that has begun to grow already contains a secondary oocyte",
      "The corpus luteum, because the oocyte completes meiosis I only after the follicle has ruptured and reorganized"
    ],
    answer: 0,
    explanation: "The oocyte's status lags behind the follicle's. A primordial follicle, formed during fetal life, is a primary oocyte enclosed by a single layer of flattened follicular cells, and those oocytes stay arrested in prophase I for roughly 13–50 years. The transition to a primary follicle is marked by the flattened cells becoming cuboidal granulosa cells; the granulosa cells then proliferate and the zona pellucida forms, giving a secondary follicle, which goes on to develop an antrum. Through all of that the enclosed cell remains a primary oocyte arrested in prophase I — growth of the follicle is not what releases it. Only in the mature preovulatory, or Graafian, follicle does the LH surge trigger completion of meiosis I, producing a secondary oocyte and the first polar body; that secondary oocyte begins meiosis II and arrests in metaphase II, and it is released in that state at ovulation around day 14. Meiosis II completes only if fertilization occurs. The corpus luteum is what remains of the ruptured follicle and contains no oocyte at all.",
    ref: "Repro-2 · LO2b · Primordial → primary → secondary/antral → Graafian; oocyte stays in prophase I until the LH surge completes meiosis I shortly before ovulation"
  },
  {
    id: "R2-09", lec: "R2", lo: "LO2c", topic: "Attrition of oocytes, and the male contrast", figure: "r2Attrition", priority: "must", difficulty: "hard",
    stem: "The number of female germ cells is plotted across the lifespan. A student asks why a man of 60 can still father a child while a woman of 60 cannot. Which explanation is best supported?",
    options: [
      "Males keep producing new spermatogonia from spermatogonial stem cells after puberty, while females form no new oogonia after birth and draw on a pool made in fetal life",
      "Males and females both retain germline stem cells, but the male pool divides faster, so the female pool is simply exhausted earlier",
      "Females lose oocytes only through ovulation, so the reserve is used up by the roughly 400–500 ovulations of a reproductive lifetime",
      "Females continue to make new oogonia throughout life, but after menopause those new cells can no longer complete meiosis I",
      "Male germ cells are protected from atresia by the blood–testis barrier, whereas female germ cells have no equivalent barrier and are destroyed by circulating antibodies"
    ],
    answer: 0,
    explanation: "The two sexes handle their germ cells quite differently. By 20–24 weeks of gestation about 6–7 million germ cells are present, and most degenerate over the following two months through atresia; roughly 1–2 million primary oocytes remain at birth, about 300,000–400,000 by puberty, and only about 400–500 secondary oocytes are ever ovulated, with most of the rest lost to atresia. By menopause the ovarian follicle reserve is nearly depleted, which marks the end of reproductive function. The decisive point is that no major new primary oocytes form after birth: the female relies on a declining pool produced during fetal life. Males, by contrast, non-stop produce new spermatogonia and spermatocytes from spermatogonial stem cells after puberty. Atresia, not ovulation, accounts for the overwhelming majority of the loss — only a few hundred cells are ever ovulated out of millions — which is why the third option fails, and the curve falls steeply long before puberty.",
    ref: "Repro-2 · LO2c · ~6–7 million germ cells at 20–24 wGA → 1–2 million at birth → 300,000–400,000 at puberty → ~400–500 ovulated; males retain spermatogonial stem cells"
  },
  {
    id: "R2-10", lec: "R2", lo: "LO2d", topic: "The corpus luteum and the handover to the placenta", priority: "must", difficulty: "hard",
    stem: "A woman conceives, and the structure left behind after ovulation continues to secrete rather than regressing. Which statement best describes what that structure does and for how long?",
    options: [
      "It secretes progesterone and estrogen to support implantation and maintain the endometrium until the placenta takes over at about 8–12 weeks",
      "It secretes progesterone only until implantation is complete, after which the endometrium becomes self-sustaining and needs no hormonal support",
      "It is replaced immediately by the corpus albicans, and from conception onward the placenta is the sole source of progesterone",
      "It secretes mainly estrogen, and it is that estrogen which maintains the secretory endometrium throughout pregnancy",
      "It continues to secrete for the full duration of pregnancy, since the placenta produces no steroid hormones of its own"
    ],
    answer: 0,
    explanation: "After ovulation, the residual elements of the ruptured dominant follicle form the corpus luteum, made up of granulosa and theca lutein cells with capillaries and fibroblasts, and it secretes mainly progesterone with some estrogen. Its fate depends on what happens next. If fertilization and implantation occur, it keeps secreting progesterone and estrogen to support implantation and maintain the endometrium during early pregnancy, until the placenta takes over hormone production at roughly 8–12 weeks. If fertilization does not occur, it regresses during the luteal phase — the second half of the cycle, about 14 days — and is replaced by a fibrous scar, the corpus albicans. The division of labor among ovarian structures is worth keeping straight: primary follicles make minimal estrogen, secondary and mature Graafian follicles make mainly estrogen, and the corpus luteum makes mainly progesterone. The endometrium does not become self-sustaining, the placenta does produce hormones, and progesterone rather than estrogen is the luteal mainstay.",
    ref: "Repro-2 · LO2d · Corpus luteum → progesterone (mainly) and estrogen; supports endometrium until the placenta takes over at ~8–12 weeks; otherwise becomes corpus albicans"
  }
);

/* ---------------- Figures for Repro 2 ---------------- */
(() => {
  const route = `<svg viewBox="0 0 580 150" font-family="inherit">
    <defs><marker id="r2a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" style="fill:var(--muted)"/></marker></defs>
    ${[["Testis", 6, "var(--n1)"], ["Epididymis", 104, "var(--n2)"], ["Vas deferens", 212, "var(--n3)"], ["Ampulla", 320, "var(--n4)"], ["Ejaculatory duct", 410, "var(--r1)"], ["Urethra", 512, "var(--r3)"]].map(([t, x, c], i) =>
    `<rect x="${x}" y="46" width="${i === 4 ? 92 : i === 5 ? 62 : 92}" height="38" rx="9" style="fill:color-mix(in srgb,${c} 16%,var(--panel));stroke:${c};stroke-width:1.8"/>
     <text x="${x + (i === 5 ? 31 : 46)}" y="70" text-anchor="middle" font-size="${i === 4 ? 9.5 : 10.5}" style="fill:var(--ink)">${t}</text>
     <text x="${x + (i === 5 ? 31 : 46)}" y="34" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--accent)">${i + 1}</text>`).join("")}
    ${[98, 206, 314, 404, 506].map(x => `<line x1="${x}" y1="65" x2="${x + 5}" y2="65" style="stroke:var(--muted);stroke-width:2" marker-end="url(#r2a)"/>`).join("")}
    <text x="52" y="110" text-anchor="middle" font-size="9" style="fill:var(--muted)">sperm made</text>
    <text x="150" y="110" text-anchor="middle" font-size="9" style="fill:var(--muted)">maturation &amp; storage</text>
    <text x="366" y="110" text-anchor="middle" font-size="9" style="fill:var(--muted)">citrate &amp; fructose; storage</text>
    <text x="290" y="134" text-anchor="middle" font-size="9" style="fill:var(--muted)">accessory glands add ~90% of the liquid at the ejaculatory duct and prostatic urethra</text>
  </svg>`;
  const smooth = (knots, step = 1) => {
    const out = [];
    for (let x = knots[0][0]; x <= knots[knots.length - 1][0] + 1e-9; x += step) {
      let i = 0; while (i < knots.length - 2 && x > knots[i + 1][0]) i++;
      const [x0, y0] = knots[i], [x1, y1] = knots[i + 1];
      const u = (x - x0) / (x1 - x0), w = (1 - Math.cos(Math.PI * u)) / 2;
      out.push([+x.toFixed(1), +(y0 + (y1 - y0) * w).toFixed(2)]);
    }
    return out;
  };
  // log10 of germ-cell number against a developmental x axis
  const pts = smooth([[0, 6.85], [14, 6.8], [26, 6.1], [40, 5.9], [58, 5.55], [76, 5.0], [92, 3.4], [100, 2.6]], 0.5);
  Object.assign(FIGS, {
    r2Ploidy: FTABLE(["Stage", "Cells from one spermatogonium", "Ploidy", "Process that produced it"], [
      ["Spermatogonium", "1", "2n2C (46)", "Mitosis at the basal lamina"],
      ["Primary spermatocyte", "1", "2n2C (46)", "Growth; enters meiosis I, arrested in prophase"],
      ["Secondary spermatocyte", "2", "1n1C (23)", "Completion of meiosis I"],
      ["Spermatid", "4", "1n1C (23)", "Meiosis II"],
      ["Spermatozoon", "<b>?</b>", "1n1C (23)", "<b>Spermiogenesis</b>"]
    ]),
    r2Route: route,
    r2Glands: FTABLE(["", "Seminal vesicles", "Prostate"], [
      ["Share of semen", "~60% — the largest contribution", "Part of the remaining accessory secretion"],
      ["Fluid", "Alkaline, viscous", "Milky, aqueous, slightly alkaline"],
      ["Contains", "Fructose, citrate, prostaglandins", "Citrate, calcium, prostaglandins, enzymes"],
      ["Function", "Nutrition for sperm; prostaglandins help sperm transport", "Increases motility; neutralizes acid from the vas deferens and the vagina; prostaglandins act on cervical mucus and induce peristalsis"]
    ]),
    r2Follicle: FTABLE(["Follicle stage", "Follicular cells", "Enclosed oocyte"], [
      ["Primordial", "A single layer of flattened cells", "Primary oocyte, prophase I"],
      ["Primary", "Cuboidal granulosa cells; zona pellucida forms", "Primary oocyte, prophase I"],
      ["Secondary / antral", "Granulosa and theca proliferate; antrum forms", "Primary oocyte, prophase I"],
      ["Mature (Graafian)", "Fully developed, preovulatory", "<b>LH surge → meiosis I completes</b> → secondary oocyte + first polar body"],
      ["At ovulation (~day 14)", "Follicle ruptures", "Secondary oocyte, arrested in metaphase II"]
    ]),
    r2Attrition: LINECHART({
      xMin: 0, xMax: 100, yMin: 2, yMax: 7.2, xLabel: "Life stage", yLabel: "Germ cells (log₁₀)",
      xTicks: [[8, "20 wGA"], [34, "birth"], [76, "puberty"], [95, "menopause"]],
      yTicks: [[7, "10M"], [6, "1M"], [5, "100k"], [4, "10k"], [3, "1k"]],
      bands: [{ x1: 0, x2: 34, color: "var(--n4)", label: "fetal" }, { x1: 76, x2: 100, color: "var(--r1)", label: "reproductive years" }],
      series: [{ pts, color: "var(--r1)", label: "Primary oocytes remaining" }],
      points: [{ x: 8, y: 6.82, label: "6–7 million", dx: 12, dy: 12 }, { x: 34, y: 6.0, label: "1–2 million", dx: 12, dy: 12 }, { x: 76, y: 5.0, label: "300–400k", dx: 12, dy: -16 }]
    })
  });
})();
