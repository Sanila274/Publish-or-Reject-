/* Basic Sciences desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'basic-h1', cat: 'basic', verdict: 'reject', level: 'hard',
  title: 'Kinase KX-4 is required for AKT activation in breast cancer cells',
  authors: 'M. Haddad, S. Okonkwo, X. Li',
  keywords: 'cell signalling; western blot; siRNA; AKT pathway',
  abstract: 'The AKT pathway drives growth in many cancers, but its upstream regulators are incompletely understood. Here we show that silencing the kinase KX-4 with two independent siRNAs abolishes AKT phosphorylation in breast cancer cells. Total AKT and the loading control β-actin were unchanged, confirming specificity. Quantification across three biological replicates showed an 85% reduction in phospho-AKT (p < 0.001). KX-4 is therefore an essential activator of AKT and a promising therapeutic target.',
  methods: 'Cells transfected with control siRNA or two KX-4 siRNAs, lysed at 72 h, and analysed by western blot. Lanes 1–3 and 4–6 are from two separate gels run on different days. Figure shows a representative blot of three independent experiments; band intensities quantified by densitometry and normalised to β-actin.',
  figures: [
    { type: 'blot', title: 'Representative western blot (lanes 1–3: gel 1; lanes 4–6: gel 2)', lanes: ['1 siControl', '2 siKX-4 #1', '3 siKX-4 #2', '4 siControl', '5 siKX-4 #1', '6 siKX-4 #2'],
      rows: [
        { name: 'KX-4', kDa: 58, v: [0.85, 0.15, 0.2, 0.8, 0.12, 0.18] },
        { name: 'p-AKT (S473)', kDa: 60, v: [0.9, 0.12, 0.1, 0.85, 0.14, 0.11] },
        { name: 'Total AKT', kDa: 60, v: [0.8, 0.78, 0.82, 0.79, 0.81, 0.8] },
        { name: 'β-actin', kDa: 42, v: [0.88, 0.86, 0.9, 0.88, 0.86, 0.9], seed: [501, 502, 503, 501, 502, 503] }
      ],
      caption: 'Hover a band to see its densitometry value.' },
    { type: 'bar', title: 'p-AKT / β-actin, mean of three experiments', labels: ['siControl', 'siKX-4 #1', 'siKX-4 #2'],
      series: [{ name: 'Relative p-AKT', values: [1.0, 0.15, 0.13], err: [0.04, 0.02, 0.02] }], yMin: 0, yMax: 1.2, yLabel: 'Relative p-AKT (control = 1)' }
  ],
  results: 'Both siRNAs reduced KX-4 protein by more than 75% and p-AKT by about 85%, with no change in total AKT or β-actin.',
  conclusion: 'KX-4 is an essential activator of AKT.',
  flaw: 'Duplicated loading-control image across two gels',
  explain: 'Zoom into the β-actin row: lanes 4–6 are pixel-for-pixel identical to lanes 1–3 (same speckles, same band shapes, same tiny offsets), even though the methods say they come from two different gels run on different days. Two real gels never produce identical bands. A reused loading control means the normalisation, and possibly other panels, cannot be trusted; journals treat this as a potential image-integrity problem and ask for the original uncropped scans. The very small error bars for "three independent experiments" also deserve scrutiny. Even if the data were genuine, "essential" and "therapeutic target" overreach a knockdown study in one cell line.'
},
{
  id: 'basic-h2', cat: 'basic', verdict: 'reject', level: 'hard',
  title: 'Transcriptome-wide response to heat stress in zebrafish fins reveals 1,050 temperature-responsive genes',
  authors: 'A. Lindqvist, R. Adebayo, J. Kimura',
  keywords: 'RNA sequencing; differential expression; heat stress; zebrafish',
  abstract: 'How tissues respond to moderate heat is poorly understood. We sequenced RNA from fin tissue of zebrafish kept at 28 °C or 32 °C for 48 hours (three fish per group). Of 20,000 expressed genes, 1,050 were significantly differentially expressed (p < 0.05, |log₂ fold change| > 0.5), including the chaperone hsp-x and the ion transporter slc-q. These genes define a broad thermal-response program in fin tissue, which we characterise by pathway enrichment.',
  methods: 'Three fish per condition. Differential expression by gene-wise t-tests on normalised counts. Genes declared significant at unadjusted p < 0.05. False discovery rate (Benjamini–Hochberg) values are given in the supplementary table.',
  figures: [
    { type: 'volcano', title: 'Volcano plot: 32 °C vs 28 °C (20,000 genes)', n: 20000, seed: 64, sdFc: 0.35, xMax: 3, yMax: 6, fcLine: 0.5, pLine: 1.3, pLineLabel: 'p = 0.05 (unadjusted)',
      hits: [[1.4, 3.1, 'hsp-x'], [-1.1, 2.6, 'slc-q'], [0.9, 2.9, 'cldn-7'], [-0.8, 2.4, 'myl-3']] },
    { type: 'table', title: 'Supplementary: multiple-testing summary', head: ['Threshold', 'Genes passing'],
      rows: [['Unadjusted p < 0.05', '1,050'], ['Expected by chance alone if no gene changed (5% of 20,000)', '≈ 1,000'], ['Benjamini–Hochberg FDR < 0.05', '0'], ['Smallest adjusted p-value (hsp-x)', '0.41']] }
  ],
  results: 'Significant genes were enriched for protein folding and ion transport pathways.',
  conclusion: 'Heat stress triggers a broad program of 1,050 genes in fin tissue.',
  flaw: 'No multiple-testing correction; hits are what chance predicts',
  explain: 'Testing 20,000 genes at p < 0.05 produces about 1,000 "significant" genes even if nothing changes, and the paper found 1,050. The volcano plot looks like noise: a symmetric cloud with no genes standing far above the rest. After the standard false-discovery-rate correction, which the authors computed but only put in the supplement, not a single gene survives. With three fish per group, the study simply lacks power. Pathway enrichment on a list of mostly false positives is also unreliable. The honest statement is "no genes reached significance after correction".'
},
{
  id: 'basic-h3', cat: 'basic', verdict: 'publish', level: 'hard',
  title: 'Compound VR-12 induces dose-dependent apoptosis in leukaemia cells but spares normal blood cells at therapeutic concentrations',
  authors: 'P. Raman, J. Moreau, H. Svensson, B. Fournier',
  keywords: 'apoptosis; flow cytometry; Annexin V; leukaemia; selectivity',
  abstract: 'Selective killing of cancer cells over healthy cells is key for any anticancer compound. We measured apoptosis by Annexin V / propidium iodide (PI) flow cytometry in a leukaemia cell line, in primary leukaemia samples from six patients, and in healthy donor blood cells. VR-12 increased early plus late apoptosis in a dose-dependent manner in leukaemia cells (EC₅₀ ≈ 1.2 µM) with substantially less effect on healthy cells below 3 µM. At 10 µM, healthy cells were also affected. These results support further preclinical testing within a narrow concentration window.',
  methods: 'Each condition in three independent experiments. Gates set on unstained and single-stained controls and kept identical across all samples. Staurosporine used as a positive control. Analysts blinded to treatment.',
  figures: [
    { type: 'flow', title: 'Leukaemia cells, vehicle (48 h)', seed: 301, xLabel: 'Annexin V (FITC)', yLabel: 'Propidium iodide', quadrant: { x: 2.5, y: 2.5, names: ['Necrotic', 'Late apoptotic', 'Early apoptotic', 'Live'] },
      populations: [{ n: 2600, x: 1.4, y: 1.3, sx: 0.3, sy: 0.3 }, { n: 140, x: 3.2, y: 1.6, sx: 0.25, sy: 0.3 }, { n: 110, x: 3.4, y: 3.3, sx: 0.25, sy: 0.25 }] },
    { type: 'flow', title: 'Leukaemia cells, VR-12 1 µM (48 h)', seed: 302, xLabel: 'Annexin V (FITC)', yLabel: 'Propidium iodide', quadrant: { x: 2.5, y: 2.5, names: ['Necrotic', 'Late apoptotic', 'Early apoptotic', 'Live'] },
      populations: [{ n: 1500, x: 1.4, y: 1.3, sx: 0.3, sy: 0.3 }, { n: 780, x: 3.2, y: 1.6, sx: 0.25, sy: 0.3 }, { n: 560, x: 3.4, y: 3.3, sx: 0.25, sy: 0.25 }] },
    { type: 'line', title: 'Total apoptosis (early + late) vs dose, mean ± SD of 3 experiments', x: ['0', '0.1', '0.3', '1', '3', '10'],
      series: [{ name: 'Leukaemia cell line', values: [8, 11, 21, 46, 78, 91], err: [2, 2, 4, 5, 5, 3] }, { name: 'Patient leukaemia samples (n=6)', values: [10, 12, 19, 40, 69, 86], err: [3, 4, 6, 9, 10, 6] }, { name: 'Healthy donor cells', values: [6, 6, 7, 9, 17, 52], err: [2, 2, 2, 3, 4, 8] }],
      xLabel: 'VR-12 (µM)', yLabel: 'Apoptotic cells (%)', yMin: 0, yMax: 100 }
  ],
  results: 'Staurosporine produced >85% apoptosis in all cell types, confirming that healthy cells were capable of apoptosis. Patient samples responded more variably than the cell line.',
  conclusion: 'VR-12 selectively induces apoptosis in leukaemia cells at low micromolar concentrations, with a limited therapeutic window that must be evaluated in animal models.',
  flaw: 'Sound paper',
  explain: 'Unlike the "Taxolin-B" paper, this one compares cancer cells with healthy cells and is honest that the window is narrow (healthy cells die at 10 µM). Gates were set on proper single-stain controls and kept identical, analysts were blinded, a positive control shows healthy cells can die, primary patient samples were included, and the conclusion goes no further than "further preclinical testing". Publish.'
},
{
  id: 'basic-h4', cat: 'basic', verdict: 'reject', level: 'hard',
  title: 'Strong synergy between Drug A and Drug B in resistant ovarian cancer cells',
  authors: 'C. Arnaud, D. Ibrahim, T. O\'Donnell',
  keywords: 'drug combinations; synergy; dose matrix; ovarian cancer',
  abstract: 'Drug combinations may overcome resistance. We tested a 5 × 5 dose matrix of Drug A and Drug B in resistant ovarian cancer cells. At every dose pair, the combination inhibited growth more than either drug alone, reaching 84% inhibition at the highest doses versus 63% and 55% for the single agents. We define synergy as combination effect exceeding the best single agent; by this criterion all 16 combination doses were synergistic. These data strongly support clinical testing of the A + B combination.',
  methods: 'Growth inhibition measured after 72 h, mean of four replicates. Expected additive effects under Bliss independence, E = a + b − ab, were computed and are shown as excess over Bliss in the second heatmap (supplement).',
  figures: [
    { type: 'heatmap', title: 'Observed growth inhibition (%)', rows: ['A 0', 'A 0.1 µM', 'A 0.3 µM', 'A 1 µM', 'A 3 µM'], cols: ['B 0', 'B 0.1', 'B 0.3', 'B 1', 'B 3 µM'],
      values: [[0, 10, 14, 34, 55], [10, 10, 21, 37, 56], [19, 24, 32, 45, 65], [41, 38, 53, 60, 72], [64, 65, 69, 73, 84]], min: 0, max: 100, showValues: true, digits: 0, scaleLabel: 'Inhibition (%)' },
    { type: 'heatmap', title: 'Supplement: excess over Bliss independence (observed − expected, percentage points)', rows: ['A 0', 'A 0.1 µM', 'A 0.3 µM', 'A 1 µM', 'A 3 µM'], cols: ['B 0', 'B 0.1', 'B 0.3', 'B 1', 'B 3 µM'],
      values: [[0, 5, -1, 1, 0], [2, -2.6, -0.8, -1.4, -2.6], [-2, -1, -0.9, -2.1, 0.5], [-1, -6.9, 2.3, -1.1, -1.9], [1, 0.1, 0.5, -2.2, 0.6]], min: -20, max: 20, diverging: true, showValues: true, digits: 1, scaleLabel: '< 0 antagonism · > 0 synergy' }
  ],
  results: 'Combination effects exceeded each single agent at all doses. Replicate SD was about 3 percentage points.',
  conclusion: 'Drugs A and B act strongly synergistically.',
  flaw: 'Wrong definition of synergy; effects are merely additive',
  explain: 'Two drugs that act independently will always beat either one alone; that is additivity, not synergy. The standard reference models (such as Bliss independence) ask whether the combination beats what independent action predicts. The authors computed this and put it in the supplement: the excess over Bliss is close to zero everywhere (between −7 and +5 points, within replicate noise of about 3 points). The second heatmap is almost uniformly neutral grey. The combination may still be useful, but "strong synergy" is not supported, and clinical claims need far more than one cell line.'
},
{
  id: 'basic-h5', cat: 'basic', verdict: 'publish', level: 'hard',
  title: 'Potency of the antifungal candidate FZ-9 against Candida isolates: a dose–response study with clinical isolates',
  authors: 'K. Tshabalala, M. Tanaka, A. Mendes',
  keywords: 'antifungal; dose–response; IC50; Hill equation',
  abstract: 'We measured growth of a reference Candida strain across eight concentrations of FZ-9 (three biological replicates) and fitted a four-parameter Hill model. The IC₅₀ was 0.80 µM (95% CI 0.66–0.97) with a Hill slope of 1.2. In 24 clinical isolates, IC₅₀ values ranged from 0.4 to 3.1 µM; four fluconazole-resistant isolates were inhibited in the same range. Growth was measured in vitro only; whether achievable drug levels in patients reach these concentrations is unknown.',
  methods: 'Broth microdilution following a standard reference protocol, optical density at 24 h, normalised to untreated growth. Non-linear least squares; confidence intervals by bootstrap over replicates. Values above 100% or below 0% reflect measurement noise and were not truncated.',
  figures: [
    { type: 'scatter', title: 'Dose–response, reference strain (3 replicates per dose, log scale)', xLog: true, xMin: 0.01, xMax: 100,
      groups: [{ name: 'Replicate measurements', points: [[0.01, 101.0], [0.01, 109.6], [0.01, 103.9], [0.03, 102.5], [0.03, 100.7], [0.03, 99.6], [0.1, 95.1], [0.1, 92.4], [0.1, 89.6], [0.3, 73.0], [0.3, 72.0], [0.3, 77.8], [1, 46.0], [1, 50.4], [1, 45.8], [3, 18.6], [3, 20.1], [3, 17.4], [10, -2.6], [10, 9.3], [10, 3.2], [30, 2.6], [30, 0.6], [30, 13.6]] }],
      lines: [{ name: 'Hill fit (IC₅₀ 0.80 µM)', points: [[0.01, 99.5], [0.0158, 99.1], [0.0251, 98.5], [0.0398, 97.3], [0.0631, 95.5], [0.1, 92.4], [0.1585, 87.5], [0.2512, 80.1], [0.3981, 69.8], [0.631, 57.1], [1.0, 43.3], [1.5849, 30.6], [2.5119, 20.2], [3.9811, 12.7], [6.3096, 7.7], [10.0, 4.6], [15.8489, 2.7], [25.1189, 1.6], [31.6228, 1.2], [100, 0.3]] }],
      hline: 50, xLabel: 'FZ-9 concentration (µM)', yLabel: 'Growth (% of untreated)', yMin: -10, yMax: 115 },
    { type: 'box', title: 'IC₅₀ across 24 clinical isolates', yLabel: 'IC₅₀ (µM)',
      groups: [{ name: 'Fluconazole-sensitive (n=20)', points: [0.4, 0.5, 0.6, 0.6, 0.7, 0.7, 0.8, 0.8, 0.9, 0.9, 1.0, 1.0, 1.1, 1.2, 1.3, 1.5, 1.7, 2.0, 2.4, 3.1] }, { name: 'Fluconazole-resistant (n=4)', points: [0.7, 1.0, 1.4, 1.9] }], yMin: 0, yMax: 3.5 }
  ],
  results: 'Replicates scattered by about ±5 percentage points around the fit, with no systematic deviation.',
  conclusion: 'FZ-9 inhibits Candida in vitro at sub- to low-micromolar concentrations, including fluconazole-resistant isolates.',
  flaw: 'Sound paper',
  explain: 'The individual replicates are shown with realistic noise (even a few values above 100% and below 0%, which the authors explain rather than "tidy"), the curve fits without systematic misfit, the IC₅₀ has an honest confidence interval, and clinical isolates are tested. The resistant group is small (n = 4) and the conclusion is limited to "in vitro". Publish.'
}
);
