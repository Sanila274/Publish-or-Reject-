/* Computer Science & AI desk. Every model, dataset, company, author and number is fictional. */
PAPERS.push(
{
  id: 'cs-1', cat: 'cs', verdict: 'reject',
  title: 'DermaNet achieves superhuman accuracy (99.8%) in skin-lesion diagnosis',
  authors: 'K. Arora, B. Lindholm',
  keywords: 'medical imaging; deep learning; diagnosis',
  abstract: 'We trained a deep neural network on 50,000 skin-lesion photos. On our held-out test set, DermaNet achieved 99.8% accuracy, exceeding the 87% reported for dermatologists. DermaNet is ready for clinical deployment.',
  methods: 'Photos randomly split 80/20 into training and test sets at the image level. Many patients contributed several photos of the same lesion. Hyperparameters tuned to maximise test-set accuracy. An external dataset from another hospital was evaluated after submission (appendix).',
  figures: [
    { type: 'bar', title: 'Accuracy on different data', labels: ['Training set', 'Test set (paper)', 'External hospital'],
      series: [{ name: '%', values: [99.9, 99.8, 61] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Accuracy (%)' },
    { type: 'table', title: 'Data-splitting audit', head: ['Check', 'Result'],
      rows: [['Test images with a near-duplicate (same lesion) in training', '41%'], ['Patients appearing in both training and test', '68%'], ['Data used to choose hyperparameters', 'Test set']] }
  ],
  results: 'DermaNet outperformed dermatologists by a wide margin.',
  conclusion: 'DermaNet is superhuman and ready for use in clinics.',
  flaw: 'Data leakage between training and test sets',
  explain: 'Because the split was by image, not by patient, 41% of test images had a near-copy of the same lesion in training: the model was partly tested on things it had memorised. Tuning hyperparameters on the test set leaks even more. The honest test, a new hospital the model never saw, gives 61%, much worse than dermatologists. Splits must be by patient, with a separate validation set for tuning.'
},
{
  id: 'cs-2', cat: 'cs', verdict: 'publish',
  title: 'RunMerge: an adaptive sort that is faster on nearly-sorted data and slightly slower on random data',
  authors: 'L. Novak, S. Iyer',
  keywords: 'algorithms; sorting; benchmarking',
  abstract: 'We present RunMerge, a sorting algorithm that detects existing ordered runs. Across 30 repeated runs on each of four input types with 10 million integers, RunMerge was 3.1× faster than a standard library sort on nearly-sorted input, 1.4× faster on input with many duplicates, and 6% slower on uniformly random input. Worst-case complexity remains O(n log n).',
  methods: 'Same machine, same compiler flags, both implementations optimised (release build). 30 repetitions per condition, with medians and interquartile ranges reported. Correctness checked against the library sort on all inputs. Code is open source.',
  figures: [
    { type: 'bar', title: 'Median time to sort 10 million integers', labels: ['Random', 'Nearly sorted', 'Many duplicates', 'Reverse sorted'],
      series: [{ name: 'Library sort', values: [812, 655, 590, 420], err: [11, 9, 8, 7] }, { name: 'RunMerge', values: [861, 211, 421, 96], err: [12, 4, 6, 3] }], yMin: 0, yLabel: 'Milliseconds' }
  ],
  results: 'RunMerge wins on structured inputs and loses slightly on random input.',
  conclusion: 'RunMerge is a good choice when inputs are often partially ordered, but not for purely random data.',
  flaw: 'Sound paper',
  explain: 'A fair benchmark: identical conditions, both versions optimised, many repetitions with spread shown, correctness verified, code available, and, importantly, the authors report the case where their method loses. Honest trade-offs are what readers need. Publish.'
},
{
  id: 'cs-3', cat: 'cs', verdict: 'reject',
  title: 'A 99.5%-accurate deep learning fraud detector for card payments',
  authors: 'FinGuard AI: R. Castell, M. Obi',
  keywords: 'fraud detection; classification; finance',
  abstract: 'Our model classified 1,000,000 card transactions with 99.5% accuracy, outperforming existing rule-based systems (97.8%). Banks can rely on it to stop fraudulent payments.',
  methods: 'Test set: 1,000,000 transactions, of which 5,000 (0.5%) were fraudulent. Accuracy = share of transactions correctly labelled. Confusion matrix in the appendix.',
  figures: [
    { type: 'table', title: 'Appendix: confusion matrix', head: ['', 'Predicted fraud', 'Predicted legitimate'],
      rows: [['Actually fraud (5,000)', '0', '5,000'], ['Actually legitimate (995,000)', '0', '995,000']] },
    { type: 'bar', title: 'Accuracy', labels: ['Rule-based system', 'Our model'],
      series: [{ name: '%', values: [97.8, 99.5] }], yMin: 97, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Accuracy (%)' }
  ],
  results: 'The model achieved state-of-the-art accuracy.',
  conclusion: 'The model is an effective fraud detector.',
  flaw: 'Accuracy paradox with imbalanced classes',
  explain: 'Look at the confusion matrix: the model never predicts fraud. It labels every transaction "legitimate", and because 99.5% of transactions are legitimate, that gives 99.5% accuracy while catching zero fraud. For rare events, accuracy is the wrong measure; you need recall (fraud caught), precision, or similar. The truncated y-axis on the accuracy chart makes things look even more impressive.'
},
{
  id: 'cs-4', cat: 'cs', verdict: 'reject',
  title: 'Orion-7B outperforms all comparable language models',
  authors: 'Orion Labs: J. Whitcombe, A. Ferreira, T. Lin',
  keywords: 'language models; benchmarks; evaluation',
  abstract: 'We introduce Orion-7B, a 7-billion-parameter language model. On a range of standard benchmarks, Orion-7B outperforms all comparable open models, establishing a new state of the art for its size.',
  methods: 'Twelve standard benchmarks were run. The main figure shows three; the full results are in the appendix table.',
  figures: [
    { type: 'bar', title: 'Main figure: selected benchmarks', labels: ['Bench A', 'Bench B', 'Bench C'],
      series: [{ name: 'Best other 7B model', values: [61.2, 55.0, 70.3] }, { name: 'Orion-7B', values: [63.5, 57.1, 71.8] }], yMin: 50, yMax: 75, yLabel: 'Score' },
    { type: 'table', title: 'Appendix: all 12 benchmarks', head: ['Benchmark', 'Best other 7B', 'Orion-7B', 'Winner'],
      rows: [['A', '61.2', '63.5', 'Orion'], ['B', '55.0', '57.1', 'Orion'], ['C', '70.3', '71.8', 'Orion'], ['D', '48.9', '44.2', 'Other'], ['E', '66.0', '61.7', 'Other'], ['F', '39.5', '35.1', 'Other'], ['G', '72.4', '70.0', 'Other'], ['H', '58.8', '53.9', 'Other'], ['I', '44.1', '42.6', 'Other'], ['J', '80.2', '77.5', 'Other'], ['K', '51.7', '49.0', 'Other'], ['L', '63.3', '60.8', 'Other']] }
  ],
  results: 'Orion-7B wins on every benchmark in the main figure.',
  conclusion: 'Orion-7B is the best model of its size.',
  flaw: 'Cherry-picked benchmarks',
  explain: 'The figure shows the three benchmarks Orion won. The appendix shows it lost the other nine. "Outperforms all comparable models" is false by the authors\' own data. Choosing which results to display after seeing them is a common trick in benchmark papers; reviewers should always ask for the complete table, chosen in advance. The y-axis starting at 50 also inflates the small wins.'
},
{
  id: 'cs-5', cat: 'cs', verdict: 'reject',
  title: 'FastJSON-X parses JSON 40× faster than the standard parser',
  authors: 'D. Moreau',
  keywords: 'performance; parsing; systems',
  abstract: 'We present FastJSON-X, a new JSON parser. In benchmarks on a 500 MB file, it parsed 40 times faster than the widely used standard parser. FastJSON-X sets a new performance standard.',
  methods: 'Single run of each parser. Build configurations listed in the table.',
  figures: [
    { type: 'bar', title: 'Time to parse 500 MB', labels: ['Standard parser', 'FastJSON-X'],
      series: [{ name: 'Seconds', values: [48, 1.2] }], yMin: 0, yLabel: 'Seconds', valueLabels: true },
    { type: 'table', title: 'Benchmark configuration', head: ['', 'Standard parser', 'FastJSON-X'],
      rows: [['Build', 'Debug (no optimisation, extra checks)', 'Release (full optimisation)'], ['Repetitions', '1', '1'], ['File cached in memory before run?', 'No (cold disk read)', 'Yes'], ['Standard parser in release mode (author\'s footnote)', '1.9 s', '—']] }
  ],
  results: 'FastJSON-X was dramatically faster.',
  conclusion: 'FastJSON-X is 40× faster.',
  flaw: 'Unfair benchmark comparison',
  explain: 'The baseline was compiled in debug mode (unoptimised, often 10–50× slower) and read the file from a cold disk, while FastJSON-X ran fully optimised on a cached file. The author\'s own footnote shows the standard parser in release mode takes 1.9 s: FastJSON-X is about 1.6× faster, not 40×. A single run with no repetition also gives no idea of variability. Benchmarks must compare like with like.'
},
{
  id: 'cs-6', cat: 'cs', verdict: 'publish',
  title: 'An AI code-completion tool speeds up routine programming tasks but not debugging: a randomized study',
  authors: 'H. Takeda, P. Adewumi, C. Ruiz',
  keywords: 'software engineering; developer productivity; AI assistants; user study',
  abstract: 'We randomly assigned 96 professional developers to complete four programming tasks with or without an AI code-completion tool. With the tool, routine implementation tasks were finished 26% faster (95% CI 15–36%), but debugging tasks showed no significant difference (−4%, CI −18% to +10%). Code correctness, checked by hidden tests, was similar. Results may differ for other tools and less experienced developers.',
  methods: 'Preregistered tasks and outcomes. Developers randomized, stratified by experience. Correctness measured by automated hidden tests. Time measured automatically.',
  figures: [
    { type: 'forest', title: 'Change in completion time with the tool', ref: 0, xMin: -45, xMax: 20, ticks: [-40, -20, 0, 20], estLabel: '% [95% CI]', xLabel: '← faster with tool · % change in time · slower →',
      rows: [{ label: 'Implement a REST endpoint', est: -29, lo: -42, hi: -15 }, { label: 'Write unit tests', est: -23, lo: -37, hi: -8 }, { label: 'Fix a concurrency bug', est: -6, lo: -24, hi: 12 }, { label: 'Fix a parsing bug', est: -2, lo: -20, hi: 16 }] },
    { type: 'table', title: 'Correctness', head: ['', 'Without tool', 'With tool'], rows: [['Hidden tests passed', '87%', '85%']] }
  ],
  results: 'Speed-ups were concentrated in routine tasks.',
  conclusion: 'The tool helps most with routine coding; its benefit for debugging is unclear.',
  flaw: 'Sound paper',
  explain: 'Randomized, preregistered, objective time and correctness measures, results broken down honestly (including where the tool did not help), and limits clearly stated. This is a balanced, publishable study.'
},
{
  id: 'cs-7', cat: 'cs', verdict: 'reject',
  title: 'A new attention variant improves image classification accuracy to 84.6%',
  authors: 'Y. Kim, F. Gallo',
  keywords: 'deep learning; computer vision; architectures',
  abstract: 'We propose SwirlAttention, a modification of standard attention layers. On a standard image benchmark, it improves top-1 accuracy from 84.2% to 84.6% (+0.4 points), a new state of the art for models of this size.',
  methods: 'Each model trained once with random seed 0. Five extra seeds of the baseline are reported in the supplementary table.',
  figures: [
    { type: 'bar', title: 'Top-1 accuracy (seed 0)', labels: ['Baseline', 'SwirlAttention'],
      series: [{ name: '%', values: [84.2, 84.6] }], yMin: 84.0, yMax: 84.8, unit: '%', valueLabels: true, yLabel: 'Top-1 accuracy (%)' },
    { type: 'table', title: 'Supplement: baseline accuracy with other random seeds', head: ['Seed', 'Baseline accuracy (%)'],
      rows: [['0', '84.2'], ['1', '85.1'], ['2', '83.6'], ['3', '84.9'], ['4', '83.9'], ['5', '84.7'], { bold: true, cells: ['Mean ± SD', '84.4 ± 0.6'] }] }
  ],
  results: 'SwirlAttention outperformed the baseline.',
  conclusion: 'SwirlAttention is a reliable improvement.',
  flaw: 'Improvement smaller than random seed noise',
  explain: 'Simply changing the random seed moves the baseline anywhere from 83.6% to 85.1% (SD 0.6). A +0.4 point gain from a single run is well within that noise; with a different seed the baseline might "win". To claim an improvement, both models need several seeds and a comparison of the distributions. The y-axis from 84.0 to 84.8 makes a tiny difference look large.'
},
{
  id: 'cs-8', cat: 'cs', verdict: 'publish',
  title: 'Which components matter? A careful ablation study of a speech-recognition model',
  authors: 'A. Haddad, M. Johansson, K. Owusu',
  keywords: 'speech recognition; ablation; reproducibility',
  abstract: 'We remove each of four components from a speech-recognition model, one at a time, training each variant with five random seeds. Removing data augmentation raised word error rate the most (+2.1 points, 95% CI 1.7–2.5); removing the language-model rescoring added +0.9 (0.6–1.2). The other two components had no detectable effect. We release all trained models.',
  methods: 'Five seeds per variant; mean and 95% CI across seeds. Same compute budget for every variant. Evaluation on a held-out test set never used during development.',
  figures: [
    { type: 'bar', title: 'Word error rate when removing each component (lower is better)', labels: ['Full model', '− augmentation', '− LM rescoring', '− component C', '− component D'],
      series: [{ name: 'WER (%)', values: [7.4, 9.5, 8.3, 7.5, 7.3], err: [0.15, 0.2, 0.18, 0.16, 0.17] }], yMin: 0, yMax: 11, yLabel: 'Word error rate (%)' }
  ],
  results: 'Two components clearly matter; two do not.',
  conclusion: 'Data augmentation and LM rescoring account for most of the model\'s performance; the other components can be simplified away.',
  flaw: 'Sound paper',
  explain: 'Multiple seeds, uncertainty shown, an untouched test set, equal compute for every variant, and honest reporting that two of their components did nothing. Compare it with the single-seed SwirlAttention paper. Publish.'
},
{
  id: 'cs-9', cat: 'cs', verdict: 'reject',
  title: '92% of software developers now use AI coding assistants daily',
  authors: 'CodePilot Insights Team',
  keywords: 'developer survey; AI adoption; software industry',
  abstract: 'In our 2024 survey of 8,400 developers, 92% reported using AI coding assistants every day. AI assistance has become nearly universal in professional software development.',
  methods: 'Survey link sent to subscribers of the CodePilot product newsletter and posted in the CodePilot user forum.',
  figures: [
    { type: 'bar', title: 'Daily use of AI coding assistants', labels: ['This survey', 'Independent random sample of developers (same year)'],
      series: [{ name: '%', values: [92, 38] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Use daily (%)' }
  ],
  results: 'Daily use was high across all regions and seniority levels.',
  conclusion: 'AI coding assistants are near-universal.',
  flaw: 'Sample drawn from the product\'s own users',
  explain: 'Everyone surveyed was a subscriber or forum member of an AI coding product, so of course most use AI tools. That says nothing about developers in general. An independent random sample found 38%. The size of the survey (8,400) does not fix who was asked.'
},
{
  id: 'cs-10', cat: 'cs', verdict: 'reject',
  title: 'Our face-verification system shows no meaningful bias, with 94% accuracy',
  authors: 'S. Varga, P. Lindqvist',
  keywords: 'fairness; computer vision; biometrics',
  abstract: 'We evaluated our face-verification system on 20,000 image pairs and achieved 94% overall accuracy. This high accuracy demonstrates that the system performs well for all users and shows no meaningful bias.',
  methods: 'Test set composition and per-group results in the appendix.',
  figures: [
    { type: 'table', title: 'Appendix: results by group', head: ['Group', 'Image pairs', 'Accuracy'],
      rows: [['Group A', '17,000', '98%'], ['Group B', '2,000', '74%'], ['Group C', '1,000', '68%'], { bold: true, cells: ['Overall', '20,000', '94%'] }] },
    { type: 'bar', title: 'Accuracy by group', labels: ['Group A', 'Group B', 'Group C', 'Overall'],
      series: [{ name: '%', values: [98, 74, 68, 94] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Accuracy (%)' }
  ],
  results: 'Overall accuracy was high.',
  conclusion: 'The system is unbiased.',
  flaw: 'Overall average hides large subgroup failures',
  explain: 'The overall 94% is dominated by Group A (85% of the test set). For Group C the system is wrong almost a third of the time, and for Group B about a quarter. A high average can hide serious failures for smaller groups. "No meaningful bias" is directly contradicted by the appendix. Fairness claims require per-group results.'
}
);
