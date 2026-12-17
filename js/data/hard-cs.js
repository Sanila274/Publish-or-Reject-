/* Computer Science & AI desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'cs-h1', cat: 'cs', verdict: 'reject', level: 'hard',
  title: 'CodeSage-7 reaches expert-level programming: 89% on a competitive coding benchmark',
  authors: 'V. Albrecht, Q. Lin, D. Mwangi',
  keywords: 'large language models; code generation; benchmarks; data contamination; evaluation',
  abstract: 'We present CodeSage-7, a language model for program synthesis trained on 1.2 trillion tokens of public code and text. On a benchmark of 1,000 problems collected from a popular competitive programming website, CodeSage-7 solves 89% on the first attempt, compared with 52% for the previous best system and an estimated 60–70% for strong human contestants. These results indicate that CodeSage-7 has achieved expert-level algorithmic reasoning, and that automated programming of complex software may be closer than widely believed. We release the evaluation code to support reproducibility.',
  methods: 'Training data: public code repositories and web pages crawled up to March 2024. Benchmark: 1,000 problems published on the website between 2015 and 2025, with their official test cases. No filtering of benchmark problems from the training data was performed. Supplementary analysis splits accuracy by problem publication date.',
  figures: [
    { type: 'line', title: 'Solve rate by problem publication date', x: ['2015–16', '2017–18', '2019–20', '2021–22', '2023', 'Jan–Mar 2024', 'Apr–Dec 2024', '2025'],
      series: [{ name: 'CodeSage-7', values: [94, 93, 92, 91, 90, 86, 31, 27] }, { name: 'Previous best system', values: [55, 54, 53, 52, 51, 50, 46, 44], dashed: true }],
      vline: { at: 5.5, label: 'Training data cut-off' }, yLabel: 'Solved (%)', yMin: 0, yMax: 100 },
    { type: 'heatmap', title: 'Solve rate (%) by difficulty and whether the problem existed before the training cut-off', rows: ['Easy', 'Medium', 'Hard', 'Very hard'], cols: ['Before cut-off (n=870)', 'After cut-off (n=130)'],
      values: [[97, 62], [93, 33], [88, 14], [81, 3]], min: 0, max: 100, showValues: true, digits: 0, scaleLabel: 'Solved (%)' },
    { type: 'table', title: 'Supplementary: verbatim overlap with training data', head: ['Check', 'Result'],
      rows: [['Problems whose statement appears in training crawl', '812 of 870 pre-cut-off problems'], ['Problems with an accepted solution in training crawl', '779 of 870'], ['Generated solutions with ≥ 80% token overlap with a public solution', '64% (pre-cut-off), 2% (post-cut-off)']] }
  ],
  results: 'Performance was high across all difficulty levels.',
  conclusion: 'CodeSage-7 demonstrates expert-level algorithmic reasoning.',
  flaw: 'Test problems leaked into training data',
  explain: 'Most benchmark problems, and their published solutions, were in the training data. The model\'s accuracy is about 90% on problems it could have seen and collapses to about 30% on problems published after its training cut-off, roughly the level of the previous system. On "very hard" new problems it solves 3%. Two-thirds of its old-problem answers closely copy public solutions. The 89% therefore mostly measures memorisation. A fair evaluation uses problems created after the training cut-off or checks and removes overlaps.'
},
{
  id: 'cs-h2', cat: 'cs', verdict: 'publish', level: 'hard',
  title: 'External validation of a sepsis early-warning model in three hospitals: good discrimination, imperfect calibration',
  authors: 'A. Osei, M. Rinaldi, J. Park, S. Haddad',
  keywords: 'clinical machine learning; external validation; calibration; sepsis; dataset shift',
  abstract: 'Many clinical prediction models perform well in the hospital where they were built and worse elsewhere. We validated a previously published sepsis early-warning model, without retraining, in three external hospitals (41,200 admissions). Discrimination was lower than in the development hospital but still useful (AUC 0.79–0.83 vs 0.88). Calibration varied: the model overestimated risk at the hospital with the lowest sepsis prevalence. After a simple recalibration using six months of local data, predicted and observed risks agreed closely. At a threshold that flagged 10% of patients, the model would have identified about half of sepsis cases a median of 5 hours before clinical recognition, at the cost of about 8 false alerts per true case. Whether this trade-off is worthwhile depends on local resources and should be tested prospectively.',
  methods: 'Model frozen before data access; analysis plan registered. Outcome defined by a standard consensus definition, adjudicated blind to model scores. Calibration assessed with calibration plots and slope; recalibration of intercept and slope on the first 6 months of each site, evaluated on the remaining months.',
  figures: [
    { type: 'scatter', title: 'ROC curves', groups: [],
      lines: [{ name: 'Development hospital (AUC 0.88)', color: 'var(--s1)', points: [[0, 0], [0.02, 0.32], [0.05, 0.52], [0.1, 0.68], [0.2, 0.83], [0.3, 0.9], [0.5, 0.96], [0.7, 0.985], [1, 1]] },
        { name: 'Hospital A (AUC 0.83)', color: 'var(--s2)', points: [[0, 0], [0.02, 0.24], [0.05, 0.41], [0.1, 0.56], [0.2, 0.74], [0.3, 0.84], [0.5, 0.93], [0.7, 0.975], [1, 1]] },
        { name: 'Hospital B (AUC 0.81)', color: 'var(--s3)', points: [[0, 0], [0.02, 0.2], [0.05, 0.37], [0.1, 0.53], [0.2, 0.71], [0.3, 0.81], [0.5, 0.92], [0.7, 0.97], [1, 1]] },
        { name: 'Hospital C (AUC 0.79)', color: 'var(--s4)', points: [[0, 0], [0.02, 0.18], [0.05, 0.34], [0.1, 0.5], [0.2, 0.68], [0.3, 0.79], [0.5, 0.9], [0.7, 0.965], [1, 1]] }],
      diag: true, xLabel: 'False-positive rate', yLabel: 'Sensitivity', xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    { type: 'scatter', title: 'Calibration at Hospital C (deciles of predicted risk)', groups: [{ name: 'Before recalibration', points: [[0.5, 0.2], [1, 0.4], [1.6, 0.6], [2.4, 0.9], [3.4, 1.3], [4.8, 1.8], [6.7, 2.6], [9.5, 3.8], [14, 5.9], [24, 11.2]] }, { name: 'After recalibration', points: [[0.2, 0.2], [0.4, 0.4], [0.7, 0.6], [1.0, 0.9], [1.4, 1.3], [2.0, 1.9], [2.8, 2.6], [4.0, 3.9], [6.2, 6.0], [11.5, 11.0]] }],
      diag: true, xLabel: 'Predicted risk (%)', yLabel: 'Observed risk (%)', xMin: 0, xMax: 25, yMin: 0, yMax: 25 },
    { type: 'table', title: 'At a threshold flagging 10% of admissions (pooled external sites)', head: ['Measure', 'Value (95% CI)'],
      rows: [['Sensitivity', '51% (48–54)'], ['Positive predictive value', '11% (10–12)'], ['False alerts per true case', '≈ 8'], ['Median lead time before clinical recognition', '5.1 h (IQR 2.2–9.8)']] }
  ],
  results: 'Calibration slope before recalibration ranged from 0.71 to 0.94 across sites; after recalibration, 0.95 to 1.03.',
  conclusion: 'The sepsis model transfers to new hospitals with somewhat reduced but still useful discrimination. Local recalibration is necessary before use, and its clinical benefit remains to be shown in a prospective trial.',
  flaw: 'Sound paper',
  explain: 'This is a sound paper. The model was frozen before seeing external data, outcomes were adjudicated blind, and both discrimination (ROC) and calibration were reported. Calibration is often ignored, yet a model that says "24% risk" when the true risk is 11% can mislead clinicians; the authors show this and fix it with local recalibration evaluated on later data. They report the practical cost (8 false alerts per case) and avoid claiming patient benefit without a trial.'
},
{
  id: 'cs-h3', cat: 'cs', verdict: 'reject', level: 'hard',
  title: 'Seeing what the model sees: gradient saliency maps reveal that our skin-lesion classifier attends to clinically meaningful borders',
  authors: 'R. Ferreira, K. Nyström, H. Bae',
  keywords: 'explainable AI; saliency maps; medical imaging; interpretability; sanity checks',
  abstract: 'Trust in medical AI depends on understanding how it decides. We trained a convolutional network to classify skin lesions as benign or malignant (AUC 0.91 on a held-out test set) and generated gradient-based saliency maps to explain its predictions. Across 500 test images, saliency was concentrated on lesion borders, which dermatologists also use to judge malignancy. Dermatologists rated 84% of saliency maps as "clinically plausible". We conclude that the classifier has learned clinically meaningful features and that saliency maps provide a reliable window into its reasoning, supporting deployment in clinical settings.',
  methods: 'Vanilla gradient saliency, smoothed. Plausibility rated by three dermatologists who saw the image and its map. A sanity check requested by reviewers compared maps from the trained network with maps from the same architecture with randomly re-initialised weights (accuracy at chance).',
  figures: [
    { type: 'heatmap', title: 'Average saliency, trained classifier (12×12 grid over lesion image)', rows: ["", "", "", "", "", "", "", "", "", "", "", ""], cols: ["", "", "", "", "", "", "", "", "", "", "", ""], values: [[0.17, 0.18, 0.09, 0.03, 0.03, 0.14, 0.07, 0.02, 0.11, 0.09, 0.12, 0.02], [0.08, 0.08, 0, 0.23, 0.38, 0.68, 0.57, 0.45, 0.37, 0.15, 0.15, 0.05], [0.1, 0.17, 0.28, 0.58, 0.79, 0.96, 0.93, 0.97, 0.79, 0.49, 0.15, 0.1], [0.13, 0.09, 0.5, 0.88, 0.92, 0.5, 0.49, 0.64, 0.87, 0.7, 0.41, 0.08], [0.14, 0.19, 0.77, 0.92, 0.46, 0.05, 0.02, 0.19, 0.58, 0.94, 0.6, 0.09], [0.15, 0.45, 0.87, 0.54, 0.13, 0.14, 0, 0.09, 0.24, 0.85, 0.7, 0.21], [0.21, 0.4, 0.99, 0.64, 0.15, 0.11, 0, 0.1, 0.33, 0.77, 0.75, 0.17], [0, 0.26, 0.73, 0.79, 0.34, 0.23, 0.13, 0.19, 0.56, 0.8, 0.67, 0.09], [0.12, 0.08, 0.46, 0.89, 0.91, 0.56, 0.4, 0.58, 0.81, 0.81, 0.3, 0.16], [0, 0.07, 0.17, 0.52, 0.91, 0.94, 0.97, 1, 0.85, 0.32, 0.19, 0], [0.08, 0.22, 0.09, 0.16, 0.37, 0.51, 0.56, 0.41, 0.36, 0.2, 0.07, 0.1], [0.13, 0.15, 0.11, 0.14, 0.09, 0.06, 0.11, 0.2, 0.17, 0.09, 0.04, 0.1]], min: 0, max: 1, digits: 2, scaleLabel: 'Saliency' },
    { type: 'heatmap', title: 'Average saliency, same network with RANDOM weights (accuracy 50%)', rows: ["", "", "", "", "", "", "", "", "", "", "", ""], cols: ["", "", "", "", "", "", "", "", "", "", "", ""], values: [[0.31, 0.01, 0.12, 0.1, 0.19, 0, 0.1, 0.05, 0, 0, 0.03, 0.05], [0, 0.12, 0.05, 0, 0.48, 0.47, 0.48, 0.49, 0.31, 0.15, 0.0, 0.1], [0, 0.24, 0.1, 0.55, 0.87, 0.95, 0.9, 0.97, 0.41, 0.39, 0.12, 0.03], [0.22, 0.05, 0.51, 0.7, 0.8, 0.33, 0.27, 0.83, 0.94, 0.8, 0.34, 0], [0, 0.31, 0.57, 0.84, 0.17, 0.14, 0, 0.36, 0.62, 0.86, 0.38, 0.07], [0.09, 0.26, 0.91, 0.73, 0.16, 0.03, 0.15, 0.06, 0.39, 0.81, 0.87, 0.17], [0, 0.37, 0.82, 0.54, 0.15, 0.15, 0, 0.08, 0.29, 0.83, 0.79, 0.06], [0.15, 0.24, 0.8, 0.79, 0.31, 0.08, 0.15, 0.4, 0.63, 1, 0.63, 0.1], [0.14, 0.36, 0.39, 0.99, 0.87, 0.53, 0.51, 0.73, 1, 0.93, 0.5, 0.14], [0.16, 0.11, 0.25, 0.51, 0.93, 1, 0.9, 0.94, 0.83, 0.41, 0.24, 0.11], [0, 0, 0.17, 0.25, 0.47, 0.53, 0.57, 0.3, 0.42, 0.04, 0.19, 0], [0.01, 0.09, 0.03, 0.01, 0.2, 0.2, 0.18, 0.09, 0.01, 0.03, 0.02, 0.07]], min: 0, max: 1, digits: 2, scaleLabel: 'Saliency' },
    { type: 'table', title: 'Reviewer-requested sanity check', head: ['Comparison', 'Rank correlation of maps (mean)'],
      rows: [['Trained vs random-weight network', '0.87'], ['Trained network vs simple edge detector on the image', '0.90'], ['Maps for "benign" vs "malignant" output (same image)', '0.95']] }
  ],
  results: 'Saliency maps were rated plausible by all three dermatologists in 84% of cases.',
  conclusion: 'Saliency maps show the classifier reasons like a dermatologist.',
  flaw: 'Explanations do not depend on the model',
  explain: 'The sanity check shows the saliency maps are almost the same for a network with random weights, which cannot classify anything (rank correlation 0.87), and nearly identical to a simple edge detector applied to the image (0.90). They also barely change between "benign" and "malignant" outputs. So the maps mainly highlight edges in the input, not what the model learned. Plausible-looking pictures are not evidence of clinical reasoning, and dermatologists rating "plausibility" will naturally like maps that outline the lesion. The classifier\'s accuracy may be fine, but the interpretability claim, and the deployment argument built on it, fails.'
},
{
  id: 'cs-h4', cat: 'cs', verdict: 'reject', level: 'hard',
  title: 'FlashKV: a key-value store with 35% lower latency than the industry standard',
  authors: 'T. Okafor, L. Brenner, S. Iyer',
  keywords: 'databases; key-value stores; latency; performance evaluation; tail latency',
  abstract: 'Low latency is critical for interactive web services. We present FlashKV, a key-value store that defers background compaction to idle periods. In a benchmark of 10 million requests on identical hardware, FlashKV achieved a mean request latency of 0.52 ms compared with 0.80 ms for the widely used baseline store, a 35% improvement. FlashKV also used 18% less CPU. These results demonstrate that FlashKV can substantially improve responsiveness for latency-sensitive applications such as online shopping carts and messaging, and we recommend it as a drop-in replacement.',
  methods: 'Single client, uniform random keys, 90% reads and 10% writes, 10 million requests per system, 3 runs. Mean latency reported. Full latency percentiles are given in the supplementary figure.',
  figures: [
    { type: 'bar', title: 'Mean latency (ms)', labels: ['Baseline store', 'FlashKV'], series: [{ name: 'Mean latency', values: [0.8, 0.52] }], yLabel: 'ms', yMin: 0, yMax: 1 },
    { type: 'line', title: 'Supplement: latency percentiles', x: ['p50', 'p90', 'p99', 'p99.9', 'p99.99'],
      series: [{ name: 'Baseline store', values: [0.61, 1.1, 2.9, 6.8, 14] }, { name: 'FlashKV', values: [0.21, 0.4, 9.6, 61, 240] }], yLabel: 'Latency (ms)', yMin: 0, yMax: 250 },
    { type: 'table', title: 'Supplement: what users experience', head: ['Scenario', 'Baseline store', 'FlashKV'],
      rows: [['Page needing 100 lookups: chance at least one exceeds 9 ms', '≈ 3%', '≈ 63%'], ['Longest pause observed', '22 ms', '1.9 s (during deferred compaction)'], ['Throughput at saturation', '410k req/s', '395k req/s']] }
  ],
  results: 'FlashKV was faster in all three runs.',
  conclusion: 'FlashKV substantially improves responsiveness and is a drop-in replacement for the baseline.',
  flaw: 'Mean hides much worse tail latency',
  explain: 'The mean is lower because most requests are faster, but the percentile chart shows FlashKV\'s slowest 1% are about 3 times slower and its slowest 0.01% about 17 times slower, with occasional pauses near 2 seconds when deferred compaction catches up. Real pages make many lookups, so tail latency dominates what users feel: with 100 lookups per page, most pages would hit a slow request. A single-client, uniform-key benchmark also hides contention. The responsiveness claim is the opposite of what the full data show.'
},
{
  id: 'cs-h5', cat: 'cs', verdict: 'publish', level: 'hard',
  title: 'How far does data-parallel training scale? Measurements from 8 to 512 GPUs',
  authors: 'C. Lindgren, P. Adeleke, M. Sato, E. Novak',
  keywords: 'distributed systems; deep learning; scalability; communication overhead; benchmarking',
  abstract: 'Training large neural networks across many accelerators promises shorter training times, but communication costs grow with scale. We measured end-to-end training throughput of a 1.3-billion-parameter language model on 8 to 512 GPUs using data parallelism with gradient compression, on a shared cluster. Throughput rose almost linearly up to 64 GPUs (scaling efficiency 92%) and continued to rise, more slowly, up to 512 GPUs (efficiency 61%). Profiling attributes most of the loss to gradient synchronisation and to waiting for the slowest worker. Final model quality was the same at all scales when learning rates were adjusted. Our results suggest that, for models of this size, scaling beyond a few hundred GPUs is possible but increasingly inefficient, and that the right number depends on whether time or cost matters more.',
  methods: 'Same code, model and data at every scale; global batch size scaled with GPU count and learning rate tuned per scale. Five repeated runs per configuration on different days; medians and ranges shown. Time breakdown from built-in profiler.',
  figures: [
    { type: 'line', title: 'Speed-up relative to 8 GPUs (median of 5 runs, bars show range)', x: ['8', '16', '32', '64', '128', '256', '512'],
      series: [{ name: 'Ideal linear scaling', values: [1, 2, 4, 8, 16, 32, 64], dashed: true, noDots: true }, { name: 'Measured', values: [1, 1.97, 3.8, 7.4, 13.6, 23.5, 39.0], err: [0, 0.03, 0.08, 0.2, 0.5, 1.1, 2.4] }],
      xLabel: 'Number of GPUs', yLabel: 'Speed-up', yMin: 0, yMax: 66 },
    { type: 'bar', title: 'Where time goes in each training step (%)', labels: ['8', '32', '64', '128', '256', '512'], stacked: true,
      series: [{ name: 'Computation', values: [91, 88, 85, 78, 67, 55] }, { name: 'Gradient synchronisation', values: [7, 9, 11, 15, 22, 29] }, { name: 'Waiting for slowest worker', values: [2, 3, 4, 7, 11, 16] }], xLabel: 'Number of GPUs', yLabel: 'Share of step time (%)', yMin: 0, yMax: 100 },
    { type: 'table', title: 'Model quality and cost', head: ['GPUs', 'Validation loss', 'Wall-clock time', 'GPU-hours'],
      rows: [['8', '2.41', '19.5 days', '3,744'], ['64', '2.41', '2.6 days', '4,050'], ['512', '2.42', '11.8 hours', '6,140']] }
  ],
  results: 'Run-to-run variability grew with scale because of shared network traffic.',
  conclusion: 'Data-parallel training of a 1.3B-parameter model scales well to about 64 GPUs and usefully but less efficiently beyond. Going from 64 to 512 GPUs cuts training time about 5-fold but raises total cost by about half.',
  flaw: 'Sound paper',
  explain: 'This is a sound paper. It reports end-to-end speed (not just ideal kernel speed), compares against the ideal line so losses are visible, repeats runs and shows variability, explains where the inefficiency comes from, and checks that model quality is unchanged. The conclusion is nuanced: scaling "works" but with a clear cost trade-off, which the table quantifies. It does not overclaim beyond the model size tested.'
}
);
