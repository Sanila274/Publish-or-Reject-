/* Basic Sciences desk (biology & chemistry). Every compound, gene, author and number is fictional. */
PAPERS.push(
{
  id: 'basic-1', cat: 'basic', verdict: 'reject',
  title: 'A ruthenium–pyrazole catalyst delivers near-perfect yields in cross-coupling reactions',
  authors: 'L. Marchand, Q. Feng',
  keywords: 'catalysis; organic synthesis; cross-coupling',
  abstract: 'We report Ru-Pz7, a new catalyst for carbon–carbon bond formation. In five independent runs, Ru-Pz7 gave a 99.2% yield every time (SD 0.0%), compared with 71.5% (SD 2.1%) for the standard palladium catalyst. Ru-Pz7 delivers unprecedented, perfectly reproducible performance.',
  methods: 'Five independent reactions per catalyst on different days, 1 mmol scale. Yields determined by isolated mass after purification.',
  figures: [
    { type: 'table', title: 'Isolated yields of five independent runs (%)', head: ['Run', 'Standard Pd catalyst', 'Ru-Pz7'],
      rows: [['1', '71.4', '99.2'], ['2', '68.9', '99.2'], ['3', '74.2', '99.2'], ['4', '70.1', '99.2'], ['5', '72.8', '99.2'], { bold: true, cells: ['Mean ± SD', '71.5 ± 2.1', '99.2 ± 0.0'] }] },
    { type: 'bar', title: 'Mean isolated yield', labels: ['Standard Pd', 'Ru-Pz7'],
      series: [{ name: '%', values: [71.5, 99.2], err: [2.1, 0] }], yMin: 0, yMax: 100, yLabel: 'Yield (%)' }
  ],
  results: 'Ru-Pz7 was superior in every run with no variability.',
  conclusion: 'Ru-Pz7 is a breakthrough catalyst with perfectly reproducible near-quantitative yields.',
  flaw: 'Data too perfect to be real',
  explain: 'Isolated yields involve weighing, transfers and purification, and always vary a little from run to run, as the standard catalyst shows (68.9 to 74.2). Five independent reactions on different days giving exactly 99.2% to one decimal place is essentially impossible. Identical replicate values are a classic sign of copied, rounded or fabricated data. An editor would ask for the raw data and lab notebooks before anything else.'
},
{
  id: 'basic-2', cat: 'basic', verdict: 'publish',
  title: 'Kinetic characterisation of LtxA, a lactose-processing enzyme from a cold-adapted soil bacterium',
  authors: 'H. Svensson, R. Adebayo, M. Tanaka',
  keywords: 'enzyme kinetics; Michaelis–Menten; biochemistry',
  abstract: 'We purified LtxA and measured its reaction rate at seven substrate concentrations in triplicate. The data fit Michaelis–Menten kinetics with Km = 0.80 mM (95% CI 0.71–0.90) and Vmax = 12.0 µmol/min/mg (11.5–12.5). Activity at 10 °C was 61% of that at 25 °C, consistent with cold adaptation. These parameters provide a baseline for future engineering.',
  methods: 'Three independent enzyme preparations; each concentration measured once per preparation. Non-linear least-squares fit; residuals inspected.',
  figures: [
    { type: 'scatter', title: 'Reaction rate vs substrate concentration (25 °C)',
      groups: [{ name: 'Measurements (3 replicates)', points: [[0.1, 1.29], [0.1, 1.41], [0.1, 1.25], [0.25, 2.95], [0.25, 2.74], [0.25, 2.88], [0.5, 4.48], [0.5, 4.79], [0.5, 4.62], [1, 6.81], [1, 6.52], [1, 6.71], [2, 8.42], [2, 8.77], [2, 8.55], [4, 10.21], [4, 9.82], [4, 9.97], [8, 10.78], [8, 11.12], [8, 10.85]] }],
      lines: [{ name: 'Michaelis–Menten fit', points: [[0, 0], [0.1, 1.33], [0.25, 2.86], [0.5, 4.62], [0.75, 5.81], [1, 6.67], [1.5, 7.83], [2, 8.57], [3, 9.47], [4, 10.0], [5, 10.34], [6, 10.59], [7, 10.77], [8, 10.91]] }],
      xLabel: 'Substrate (mM)', yLabel: 'Rate (µmol/min/mg)', xMin: 0, yMin: 0 },
    { type: 'table', title: 'Fitted parameters', head: ['Parameter', 'Estimate', '95% CI'],
      rows: [['Km (mM)', '0.80', '0.71–0.90'], ['Vmax (µmol/min/mg)', '12.0', '11.5–12.5'], ['Activity at 10 °C (% of 25 °C)', '61%', '56–66%']] }
  ],
  results: 'Replicates agreed within about 5%, with residuals showing no systematic pattern.',
  conclusion: 'LtxA follows standard Michaelis–Menten kinetics with a moderate substrate affinity and substantial activity at low temperature.',
  flaw: 'Sound paper',
  explain: 'The data show realistic scatter between replicates, the fitted curve passes through them sensibly, parameters come with confidence intervals, and the conclusion stays within what was measured. Note Vmax (12.0) is above the highest measured rate (about 11): that is expected, because Vmax is the plateau approached at infinite substrate. Publish.'
},
{
  id: 'basic-3', cat: 'basic', verdict: 'reject',
  title: 'Taxolin-B eradicates 99% of cancer cells: a potential cure for solid tumours',
  authors: 'R. Castellanos, I. Novak',
  keywords: 'oncology; drug discovery; cytotoxicity',
  abstract: 'Taxolin-B, a compound extracted from a fictional marine sponge, killed 99% of human tumour cells in culture at 500 µM. Its potency exceeds several approved chemotherapy agents. Taxolin-B represents a promising cure for solid tumours and should progress rapidly to human trials.',
  methods: 'Tumour cells and healthy human fibroblasts grown in dishes and exposed to Taxolin-B for 48 hours. Viability measured by a dye assay. Pharmacokinetics measured in mice.',
  figures: [
    { type: 'bar', title: 'Cell viability after 48 h', labels: ['1 µM', '10 µM', '100 µM', '500 µM'],
      series: [{ name: 'Tumour cells', values: [98, 91, 40, 1] }, { name: 'Healthy fibroblasts', values: [99, 93, 45, 3] }],
      yMin: 0, yMax: 100, yLabel: 'Cells alive (%)', xLabel: 'Taxolin-B concentration' },
    { type: 'table', title: 'Pharmacokinetics in mice', head: ['Measure', 'Value'],
      rows: [['Highest tolerated dose', '40 mg/kg'], ['Peak blood concentration at that dose', '2 µM'], ['Concentration needed to kill 99% of tumour cells', '500 µM']] }
  ],
  results: 'Tumour-cell killing increased with concentration, reaching 99% at 500 µM.',
  conclusion: 'Taxolin-B is a promising cure for human cancer.',
  flaw: 'Overreach from a dish; kills healthy cells too',
  explain: 'Three problems. First, the compound kills healthy cells just as well (97% dead at 500 µM), so it is a general poison, not a cancer drug. Second, the effective dose (500 µM) is 250 times higher than the highest concentration the mice could tolerate (2 µM). Third, killing cells in a dish is the very first step; most such compounds fail in animals and people. "Cure for cancer" is not justified.'
},
{
  id: 'basic-4', cat: 'basic', verdict: 'publish',
  title: 'Loss of the gene Fbxl-9 protects mice from diet-induced weight gain',
  authors: 'S. Okonkwo, A. Lindqvist, P. Raman, J. Moreau',
  keywords: 'metabolism; mouse genetics; obesity',
  abstract: 'We studied mice lacking the gene Fbxl-9. On a high-fat diet for 12 weeks, knockout mice gained 8.4 g compared with 13.9 g in littermate controls (difference 5.5 g, 95% CI 4.5–6.5; n = 12 per group). The result replicated in an independent second cohort. Food intake did not differ, suggesting increased energy expenditure. Whether these findings apply to humans is unknown.',
  methods: 'Littermate controls; sex-matched; cage position randomized; investigators weighing mice were blinded to genotype. Sample size set in advance by power analysis. Second cohort raised at a different time by a different technician.',
  figures: [
    { type: 'line', title: 'Body-weight gain on high-fat diet (cohort 1)', x: ['Wk 0', 'Wk 2', 'Wk 4', 'Wk 6', 'Wk 8', 'Wk 10', 'Wk 12'],
      series: [{ name: 'Control', values: [0, 2.6, 5.1, 7.6, 9.9, 12.0, 13.9], err: [0, 0.5, 0.7, 0.9, 1.0, 1.2, 1.3] },
        { name: 'Fbxl-9 knockout', values: [0, 1.7, 3.2, 4.6, 6.0, 7.3, 8.4], err: [0, 0.4, 0.6, 0.8, 0.9, 1.0, 1.1] }],
      yLabel: 'Weight gain (g)', yMin: 0 },
    { type: 'table', title: 'Both cohorts', head: ['', 'Control gain (g)', 'Knockout gain (g)', 'Difference (95% CI)'],
      rows: [['Cohort 1 (n = 12 + 12)', '13.9', '8.4', '5.5 (4.5–6.5)'], ['Cohort 2 (n = 10 + 10)', '13.2', '8.1', '5.1 (3.9–6.3)'], ['Food intake (g/day)', '3.1', '3.0', '0.1 (−0.2 to 0.4)']] }
  ],
  results: 'The effect was similar in males and females and in both cohorts.',
  conclusion: 'Fbxl-9 loss protects mice from diet-induced weight gain, likely through higher energy expenditure. Human relevance requires further study.',
  flaw: 'Sound paper',
  explain: 'Littermate controls, blinding, randomized cage position, a pre-planned sample size and, best of all, an independent replication that gives the same answer. Error bars are shown and realistic. The conclusion explicitly stays "in mice" and calls the mechanism "likely". This is publishable.'
},
{
  id: 'basic-5', cat: 'basic', verdict: 'reject',
  title: 'Water retains a biological "memory" of dissolved substances after extreme dilution',
  authors: 'E. Benvenuto, C. Arnaud',
  keywords: 'immunology; basophils; dilution',
  abstract: 'We diluted an antibody solution by a factor of 10⁶⁰, far past the point where a single molecule is likely to remain. The diluted water still triggered a 38% activation of immune cells, compared with 4% for plain water. Water appears to retain a memory of substances once dissolved in it, opening a new field of biology.',
  methods: 'Cell activation counted by microscope. In the main experiments the counter knew which sample was which. A subset was repeated with coded (blinded) tubes.',
  figures: [
    { type: 'bar', title: 'Immune-cell activation', labels: ['Unblinded experiments', 'Blinded repeat'],
      series: [{ name: 'Plain water', values: [4, 5] }, { name: '"Memory" water', values: [38, 6] }], yMin: 0, yMax: 45, yLabel: 'Cells activated (%)' },
    { type: 'table', title: 'Experiment details', head: ['', 'Unblinded', 'Blinded'],
      rows: [['Number of experiments', '22', '6'], ['Activation, plain water', '4%', '5%'], ['Activation, diluted water', '38%', '6%'], ['Reported in abstract?', 'Yes', 'No']] }
  ],
  results: 'Strong effects were observed across 22 unblinded experiments.',
  conclusion: 'Water has a memory.',
  flaw: 'Effect disappears with blinding; violates basic chemistry',
  explain: 'Diluting by 10⁶⁰ means, on average, no molecule of the antibody remains (Avogadro\'s number is only about 6 × 10²³). When the person counting cells knew which tube was which, they saw a big effect; when the tubes were coded, it vanished (6% vs 5%). That pattern points to observer bias. The abstract reports only the unblinded results. An extraordinary claim with an effect that disappears under blinding should be rejected.'
},
{
  id: 'basic-6', cat: 'basic', verdict: 'reject',
  title: 'Compound NX-14 increases dendritic spine density in the mouse hippocampus (p < 10⁻¹²)',
  authors: 'K. Varga, T. O\'Donnell',
  keywords: 'neuroscience; synaptic plasticity; microscopy',
  abstract: 'We treated mice with NX-14 or vehicle and counted dendritic spines on 400 neurons per group. NX-14 increased spine density by 9% (p < 10⁻¹²). This extremely robust result establishes NX-14 as a potent enhancer of synaptic connectivity.',
  methods: 'Two mice per group. From each mouse, 200 neurons imaged. Each neuron treated as an independent data point (n = 400 per group) in a t-test.',
  figures: [
    { type: 'bar', title: 'Spine density (per neuron, n = 400 per group)', labels: ['Vehicle', 'NX-14'],
      series: [{ name: 'Spines per 10 µm', values: [44.6, 47.0], err: [0.3, 0.3] }], yMin: 42, yMax: 48, yLabel: 'Spines per 10 µm' },
    { type: 'table', title: 'Per-mouse averages (supplement)', head: ['Mouse', 'Group', 'Mean spines per 10 µm'],
      rows: [['V1', 'Vehicle', '41.2'], ['V2', 'Vehicle', '47.9'], ['N1', 'NX-14', '49.8'], ['N2', 'NX-14', '44.1']] }
  ],
  results: 'With 400 neurons per group, the difference was highly significant.',
  conclusion: 'NX-14 potently enhances synaptic connectivity.',
  flaw: 'Pseudoreplication',
  explain: 'The treatment was given to mice, not to individual neurons, so the real sample size is 2 mice per group. Neurons from the same mouse are not independent; treating 400 neurons as 400 samples makes the error bars tiny and the p-value absurdly small. The per-mouse table tells the truth: the vehicle mice range from 41.2 to 47.9 and the NX-14 mice from 44.1 to 49.8, which overlap heavily. With two animals per group, nothing can be concluded. The truncated y-axis makes the gap look bigger too.'
},
{
  id: 'basic-7', cat: 'basic', verdict: 'publish',
  title: 'A three-step route to the key intermediate of an antiviral candidate improves overall yield from 38% to 62%',
  authors: 'M. Haddad, X. Li, B. Fournier',
  keywords: 'organic synthesis; process chemistry; green chemistry',
  abstract: 'The published six-step synthesis of intermediate 7 gives a 38% overall yield. We describe a three-step route using a copper-catalysed coupling. On gram scale, three runs gave 61%, 64% and 60% overall yield (mean 62%), with 99.1% purity by HPLC. The route reduces solvent waste by about half, though the copper ligand is currently expensive.',
  methods: 'Each route run three times by two different chemists at 5 g scale. Purity by HPLC and NMR; full spectra provided. Old route re-run in our lab for a fair comparison.',
  figures: [
    { type: 'bar', title: 'Overall yield, three runs each', labels: ['Run 1', 'Run 2', 'Run 3'],
      series: [{ name: 'Old 6-step route', values: [37, 40, 36] }, { name: 'New 3-step route', values: [61, 64, 60] }], yMin: 0, yMax: 80, yLabel: 'Overall yield (%)' },
    { type: 'table', title: 'Comparison', head: ['', 'Old route', 'New route'],
      rows: [['Steps', '6', '3'], ['Mean overall yield', '38%', '62%'], ['HPLC purity', '98.7%', '99.1%'], ['Solvent used per gram product', '1.9 L', '0.9 L'], ['Ligand cost per gram product', '$4', '$31']] }
  ],
  results: 'The new route was consistently better on yield and waste; its main drawback is ligand cost.',
  conclusion: 'The three-step route is a more efficient laboratory synthesis of intermediate 7; cost must be addressed before industrial use.',
  flaw: 'Sound paper',
  explain: 'Realistic run-to-run variation, both routes tested in the same lab for a fair comparison, two different chemists, full analytical data, and an honest disadvantage (cost) stated in the abstract. Compare this with the "perfect catalyst" paper. Publish.'
},
{
  id: 'basic-8', cat: 'basic', verdict: 'reject',
  title: 'Hormone Q reprograms 2,300 genes in human liver cells',
  authors: 'D. Ibrahim, S. Kowalski',
  keywords: 'genomics; RNA sequencing; endocrinology',
  abstract: 'We treated human liver cells with hormone Q and measured gene activity by RNA sequencing. 2,300 genes changed significantly (false discovery rate < 5%). Hormone Q therefore acts as a master regulator of liver gene expression.',
  methods: 'Six treated and six control samples. Sample processing details are given in the supplementary table.',
  figures: [
    { type: 'table', title: 'Supplementary table: sample processing', head: ['Samples', 'Grown on', 'RNA extracted', 'Sequencing run', 'Reagent lot'],
      rows: [['Treated 1–6', 'Monday', 'Monday', 'Run A', 'Lot 2201'], ['Control 1–6', 'Tuesday', 'Tuesday', 'Run B', 'Lot 2245']] },
    { type: 'bar', title: 'Number of significantly changed genes', labels: ['Up', 'Down'],
      series: [{ name: 'Genes', values: [1240, 1060] }], yMin: 0, yLabel: 'Genes', valueLabels: true }
  ],
  results: 'Changed genes spanned metabolism, stress responses and cell-cycle pathways.',
  conclusion: 'Hormone Q is a master regulator of liver gene expression.',
  flaw: 'Batch effect perfectly confounded with treatment',
  explain: 'Every treated sample was grown, extracted and sequenced on a different day, in a different run and with a different reagent lot than every control. Any of those differences can change thousands of gene readings on its own ("batch effects"). Because batch and treatment line up perfectly, there is no way to tell which caused the 2,300 changes. The fix is to mix treated and control samples within every batch.'
},
{
  id: 'basic-9', cat: 'basic', verdict: 'publish',
  title: 'Biochar soil amendment increases tomato biomass in a randomized greenhouse experiment',
  authors: 'A. Mendes, J. Ferreira, K. Tshabalala',
  keywords: 'agronomy; soil science; biochar',
  abstract: 'We randomly assigned 48 tomato pots across two greenhouses to soil with or without 5% biochar. After 10 weeks, dry biomass was 18% higher with biochar (95% CI 9–27%). The effect was similar in both greenhouses. Results apply to the soil type tested and need field confirmation.',
  methods: 'Pots randomized by computer, positions rotated weekly, biomass weighed by a technician unaware of treatment. 12 pots per treatment per greenhouse.',
  figures: [
    { type: 'bar', title: 'Dry biomass per plant', labels: ['Greenhouse 1', 'Greenhouse 2'],
      series: [{ name: 'Control', values: [41.2, 38.7], err: [2.4, 2.6] }, { name: 'Biochar', values: [48.3, 46.0], err: [2.7, 2.9] }], yMin: 0, yLabel: 'Dry biomass (g)' },
    { type: 'table', title: 'Effect estimates', head: ['', 'Increase', '95% CI'],
      rows: [['Greenhouse 1', '+17%', '5–30%'], ['Greenhouse 2', '+19%', '6–33%'], ['Combined', '+18%', '9–27%']] }
  ],
  results: 'No pots were lost. Fruit counts showed a similar but non-significant trend.',
  conclusion: 'Biochar increased tomato biomass under greenhouse conditions with this soil.',
  flaw: 'Sound paper',
  explain: 'Randomization, blinded measurement, rotation to avoid position effects, replication across two greenhouses, an axis that starts at zero, confidence intervals, and a cautious conclusion. The non-significant fruit result is reported honestly instead of being spun. Publish.'
},
{
  id: 'basic-10', cat: 'basic', verdict: 'reject',
  title: 'Overexpression of gene lng-3 extends lifespan in nematode worms',
  authors: 'P. Achebe, M. Schultz',
  keywords: 'ageing; C. elegans; longevity genes',
  abstract: 'We overexpressed lng-3 in nematode worms and tracked survival. Median lifespan was 21 days versus 20 days in controls, a trend toward significance (log-rank p = 0.08). These data establish lng-3 as a novel longevity gene.',
  methods: 'One experiment, 60 worms per group, scored by an unblinded observer every two days.',
  figures: [
    { type: 'line', title: 'Survival curves', x: [0, 4, 8, 12, 16, 20, 24, 28, 32],
      series: [{ name: 'Control', values: [100, 98, 95, 85, 68, 50, 27, 10, 0] }, { name: 'lng-3 overexpression', values: [100, 98, 96, 88, 72, 55, 33, 12, 2] }],
      xLabel: 'Day', yLabel: 'Alive (%)', yMin: 0, yMax: 100 }
  ],
  results: 'The overexpression curve lies slightly above the control curve from day 8 onward.',
  conclusion: 'lng-3 is a longevity gene.',
  flaw: 'Non-significant result spun as a discovery',
  explain: 'A one-day difference in median lifespan with p = 0.08 from a single, unblinded experiment is not evidence of anything. "Trend toward significance" is spin. Lifespan studies in worms are notoriously variable between experiments, so independent repeats with blinded scoring are standard. "Establish" is far too strong; at most this is a preliminary hint.'
}
);
