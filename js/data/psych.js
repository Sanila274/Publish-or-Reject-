/* Psychology & Neuroscience desk. Every study, author and number is fictional. */
PAPERS.push(
{
  id: 'psy-1', cat: 'psych', verdict: 'reject',
  title: 'Two minutes of "power posing" transforms confidence',
  authors: 'A. Sterling, J. Barros',
  keywords: 'embodied cognition; confidence; social psychology',
  abstract: 'Participants who held an expansive "power pose" for two minutes reported feeling significantly more powerful than those holding a contractive pose (p = 0.049). Simple changes in posture can transform how people feel and perform in high-stakes situations such as job interviews.',
  methods: '42 students, 21 per group. Fourteen outcome measures collected (listed in the table). No preregistration.',
  figures: [
    { type: 'table', title: 'All outcomes measured', head: ['Outcome', 'p-value'],
      rows: [['Self-reported feeling of power', '0.049'], ['Testosterone', '0.41'], ['Cortisol', '0.66'], ['Risk-taking (gambling task)', '0.27'], ['Interview performance (rated)', '0.58'], ['Persistence on puzzle', '0.73'], ['Pain tolerance', '0.35'], ['Mood (positive)', '0.19'], ['Mood (negative)', '0.88'], ['Self-esteem', '0.52'], ['Assertiveness', '0.31'], ['Heart rate', '0.94'], ['Grip strength', '0.62'], ['Abstract thinking', '0.24']] },
    { type: 'bar', title: 'Self-reported feeling of power', labels: ['Contractive pose', 'Power pose'],
      series: [{ name: 'Score (1–7)', values: [3.9, 4.6], err: [0.5, 0.5] }], yMin: 0, yMax: 7, yLabel: 'Feeling powerful (1–7)' }
  ],
  results: 'Power posers felt significantly more powerful.',
  conclusion: 'Power posing transforms confidence and performance.',
  flaw: 'Multiple outcomes, one barely significant (p-hacking)',
  explain: 'Fourteen outcomes were tested and only one crossed p < 0.05, by the slimmest margin (0.049). With 14 tests you would expect a false positive with roughly a 50% chance even if posing does nothing. All the objective measures (hormones, risk, performance) showed nothing, yet the conclusion claims "performance" changes. With 21 people per group and no preregistration, this is a classic false-positive recipe.'
},
{
  id: 'psy-2', cat: 'psych', verdict: 'reject',
  title: 'One week of gratitude journaling increases happiness',
  authors: 'M. Lindgren, F. Osei',
  keywords: 'positive psychology; wellbeing; intervention',
  abstract: 'We randomized 24 adults to a week of gratitude journaling or a neutral diary. Happiness, measured with a single 1–7 item, was 5.19 in the gratitude group versus 4.37 in controls (p = 0.02). Gratitude journaling is a powerful, low-cost happiness intervention.',
  methods: '12 participants per group, all completed the study. Happiness rated once on a single item with whole-number answers from 1 to 7.',
  figures: [
    { type: 'table', title: 'Results', head: ['Group', 'n', 'Mean happiness (1–7)', 'SD'],
      rows: [['Neutral diary', '12', '4.37', '1.02'], ['Gratitude journal', '12', '5.19', '0.88']] },
    { type: 'bar', title: 'Mean happiness', labels: ['Neutral diary', 'Gratitude'],
      series: [{ name: 'Mean', values: [4.37, 5.19] }], yMin: 0, yMax: 7, yLabel: 'Happiness (1–7)', valueLabels: true }
  ],
  results: 'The gratitude group was significantly happier.',
  conclusion: 'Gratitude journaling powerfully increases happiness.',
  flaw: 'Mathematically impossible means (GRIM test)',
  explain: 'With 12 people each giving a whole number, the total must be a whole number, so the mean must be a multiple of 1/12 (… 4.33, 4.42 … 5.17, 5.25 …). 4.37 × 12 = 52.44 and 5.19 × 12 = 62.28, neither of which is a whole number. Both reported means are impossible. Either the data were misreported, participants were dropped without saying so, or the numbers were made up. This simple check (the "GRIM test") has exposed real problems in published research.'
},
{
  id: 'psy-3', cat: 'psych', verdict: 'publish',
  title: 'A 12-lab preregistered replication finds little or no "warm cup, warm heart" effect',
  authors: 'Many Labs Collaboration (fictional): R. Ito, S. Dubois, K. Mensah, and 41 others',
  keywords: 'replication; social priming; meta-analysis',
  abstract: 'An earlier study (n = 60) reported that holding a warm drink made people judge a stranger as friendlier (effect size d = 0.62). We repeated the study in 12 laboratories with 2,400 participants using a preregistered protocol approved by the original authors. The pooled effect was d = 0.08 (95% CI 0.00 to 0.16). The original effect was likely overestimated; any true effect is small.',
  methods: 'Identical materials across labs; analysis plan registered before data collection; all labs\' results reported regardless of outcome.',
  figures: [
    { type: 'forest', title: 'Effect size (d) by laboratory', ref: 0, xMin: -0.6, xMax: 1.4, ticks: [-0.5, 0, 0.5, 1], estLabel: 'd [95% CI]',
      rows: [
        { label: 'Original study (n=60)', est: 0.62, lo: 0.10, hi: 1.14 },
        { label: 'Lab 1', est: 0.15, lo: -0.13, hi: 0.43 }, { label: 'Lab 2', est: -0.04, lo: -0.32, hi: 0.24 }, { label: 'Lab 3', est: 0.11, lo: -0.17, hi: 0.39 },
        { label: 'Lab 4', est: 0.02, lo: -0.26, hi: 0.30 }, { label: 'Lab 5', est: 0.21, lo: -0.07, hi: 0.49 }, { label: 'Lab 6', est: 0.06, lo: -0.22, hi: 0.34 },
        { label: 'Lab 7', est: -0.10, lo: -0.38, hi: 0.18 }, { label: 'Lab 8', est: 0.13, lo: -0.15, hi: 0.41 }, { label: 'Lab 9', est: 0.09, lo: -0.19, hi: 0.37 },
        { label: 'Lab 10', est: 0.04, lo: -0.24, hi: 0.32 }, { label: 'Lab 11', est: 0.18, lo: -0.10, hi: 0.46 }, { label: 'Lab 12', est: 0.11, lo: -0.17, hi: 0.39 },
        { label: 'Pooled replication', est: 0.08, lo: 0.00, hi: 0.16, overall: true }
      ] }
  ],
  results: 'Labs varied no more than expected by chance (low heterogeneity).',
  conclusion: 'The effect is much smaller than originally reported, and may be zero.',
  flaw: 'Sound paper',
  explain: 'Null and "smaller than we thought" results are some of the most important papers in science. This one is preregistered, very large, uses the original materials, reports every lab, and concludes cautiously. Notice how the original small study\'s estimate sits far to the right with a wide interval: small studies that get published tend to overestimate effects. Publish.'
},
{
  id: 'psy-4', cat: 'psych', verdict: 'reject',
  title: 'Humans show a neural signature of empathy toward robots',
  authors: 'T. Brandvold, C. Mirza',
  keywords: 'fMRI; social neuroscience; human–robot interaction',
  abstract: 'Eight participants viewed images of robots being damaged while undergoing brain scanning (fMRI). We identified 84 brain locations (voxels) with significant activation (p < 0.001). This reveals a dedicated neural circuit for empathy toward machines.',
  methods: 'Whole-brain analysis of 130,000 voxels, each tested separately at p < 0.001. No correction for multiple comparisons. No control condition (e.g. damaged furniture).',
  figures: [
    { type: 'bar', title: 'Significant voxels: observed vs expected by chance alone', labels: ['Expected false positives (130,000 × 0.001)', 'Observed "active" voxels'],
      series: [{ name: 'Voxels', values: [130, 84] }], yMin: 0, yMax: 150, yLabel: 'Voxels', valueLabels: true },
    { type: 'table', title: 'Analysis', head: ['Item', 'Value'],
      rows: [['Participants', '8'], ['Voxels tested', '130,000'], ['Threshold per voxel', 'p < 0.001 (uncorrected)'], ['Significant voxels found', '84'], ['Surviving correction for multiple comparisons', '0']] }
  ],
  results: 'Activations were scattered across frontal and parietal regions.',
  conclusion: 'There is a brain circuit for empathy toward robots.',
  flaw: 'Uncorrected multiple comparisons: fewer hits than chance',
  explain: 'Testing 130,000 voxels at p < 0.001 produces about 130 false positives by chance alone. The study found 84, which is fewer than pure noise would give, and none survive proper correction. Scattered activations are what noise looks like. A famous real-world demonstration of this problem found "activity" in a dead fish\'s brain using uncorrected statistics. With 8 participants and no control condition, there is no evidence of any circuit.'
},
{
  id: 'psy-5', cat: 'psych', verdict: 'reject',
  title: 'Six weeks of the NeuroPlay brain-training game raises IQ by 12 points',
  authors: 'NeuroPlay Labs: D. Hargreave, S. Pinto',
  keywords: 'cognitive training; intelligence; games',
  abstract: 'Adults who played NeuroPlay for 20 minutes a day for six weeks improved their scores by 12 points on our reasoning test, compared with 1 point in a control group. NeuroPlay boosts general intelligence.',
  methods: '80 adults randomized. Control group did nothing (no-contact). The outcome "reasoning test" uses puzzle types also used in the game. Standard IQ and memory tests also given (appendix).',
  figures: [
    { type: 'bar', title: 'Score change after 6 weeks', labels: ['Trained-style reasoning test', 'Standard IQ test', 'Working-memory test', 'Reading comprehension'],
      series: [{ name: 'No-contact control', values: [1, 0.8, 0.3, 0.5] }, { name: 'NeuroPlay', values: [12, 1.1, 0.6, 0.2] }], yMin: 0, yMax: 14, yLabel: 'Point change' },
    { type: 'table', title: 'Design details', head: ['Item', 'Detail'],
      rows: [['Control condition', 'None (no-contact)'], ['Outcome test overlaps with game puzzles?', 'Yes'], ['Funding', 'NeuroPlay Labs']] }
  ],
  results: 'Gains on the reasoning test were large and significant.',
  conclusion: 'NeuroPlay raises intelligence.',
  flaw: 'Practice effect on a near-identical test; passive control',
  explain: 'People got better at the kind of puzzles they practised for six weeks, which is not surprising. On tests that were not practised (a standard IQ test, working memory, reading), the two groups were the same. That means no "transfer" to general intelligence. The no-contact control also cannot rule out expectation effects; an active control (e.g. playing a different game) is needed. And the company that sells the game funded and ran the study.'
},
{
  id: 'psy-6', cat: 'psych', verdict: 'publish',
  title: 'One night without sleep slows reaction time by 35 ms: a randomized crossover study',
  authors: 'H. Nakagawa, E. Moreau, P. Adeyemi',
  keywords: 'sleep deprivation; attention; psychomotor vigilance',
  abstract: 'Forty healthy adults completed a 10-minute reaction-time test after a normal night\'s sleep and after a night of total sleep deprivation, in random order, one week apart. Mean reaction time was 312 ms after deprivation versus 277 ms after sleep (difference 35 ms, 95% CI 27–43). Attention lapses tripled. Effects in older adults and after partial sleep loss remain to be studied.',
  methods: 'Crossover design: each person is their own control. Order counterbalanced at random. Sleep verified by wrist actigraphy. Reaction times recorded automatically by software.',
  figures: [
    { type: 'bar', title: 'Mean reaction time', labels: ['After normal sleep', 'After no sleep'],
      series: [{ name: 'ms', values: [277, 312], err: [9, 12] }], yMin: 0, yMax: 350, yLabel: 'Reaction time (ms)' },
    { type: 'table', title: 'Outcomes', head: ['Measure', 'Normal sleep', 'No sleep', 'Difference (95% CI)'],
      rows: [['Mean reaction time (ms)', '277', '312', '35 (27–43)'], ['Lapses (> 500 ms) per test', '1.8', '5.9', '4.1 (3.0–5.2)'], ['Order effect (first vs second session)', '', '', '3 ms (−5 to 11)']] }
  ],
  results: 'Thirty-seven of forty participants were slower after sleep deprivation. No order effect was found.',
  conclusion: 'Total sleep deprivation substantially slows reaction time in healthy young adults.',
  flaw: 'Sound paper',
  explain: 'A crossover design with random order controls for individual differences, sleep was objectively verified, the outcome was measured automatically, and order effects were checked. The effect is consistent across almost everyone, plausibly sized, and the conclusion is restricted to the population studied. Publish.'
},
{
  id: 'psy-7', cat: 'psych', verdict: 'reject',
  title: 'Background music in a major key improves memory for word lists',
  authors: 'R. Delgado, N. Hoffmann',
  keywords: 'memory; music cognition; mood',
  abstract: 'Participants who studied word lists while listening to major-key music recalled more words than those listening to minor-key music (p = 0.048, n = 60 per group). Cheerful music enhances memory.',
  methods: 'We collected data in batches of 10 participants per group and tested after each batch, stopping as soon as p < 0.05. The stopping rule was not decided in advance.',
  figures: [
    { type: 'line', title: 'p-value after each batch of participants', x: ['20', '30', '40', '50', '60'],
      series: [{ name: 'p-value', values: [0.21, 0.15, 0.33, 0.09, 0.048] }, { name: 'p = 0.05', values: [0.05, 0.05, 0.05, 0.05, 0.05], dashed: true, noDots: true }],
      xLabel: 'Participants per group', yLabel: 'p-value', yMin: 0, yMax: 0.4 },
    { type: 'table', title: 'Final result', head: ['Group', 'Words recalled (of 30)'], rows: [['Minor key', '14.1'], ['Major key', '15.3']] }
  ],
  results: 'Data collection stopped at 60 per group when significance was reached.',
  conclusion: 'Major-key music enhances memory.',
  flaw: 'Optional stopping ("peeking" until p < 0.05)',
  explain: 'The authors checked the p-value after every batch and stopped the moment it dipped under 0.05. p-values wander up and down randomly when there is no effect, and peeking repeatedly greatly increases the chance of a false positive (with five looks, from 5% to roughly 14%). The trajectory (0.21, 0.15, 0.33, 0.09, 0.048) looks just like noise. Sequential testing is fine if planned with adjusted thresholds, but not like this.'
},
{
  id: 'psy-8', cat: 'psych', verdict: 'reject',
  title: 'The CalmMind meditation app cuts smartphone use by 40%',
  authors: 'CalmMind Inc.: T. Reyes, A. Kowalczyk',
  keywords: 'mindfulness; digital wellbeing; habits',
  abstract: 'After four weeks using CalmMind, 200 participants reported reducing their daily smartphone use from 5.0 to 3.0 hours, a 40% reduction. CalmMind is an effective tool against phone overuse.',
  methods: 'Single-group before/after design. Main outcome: self-reported phone hours. Participants also allowed automatic screen-time logging (appendix).',
  figures: [
    { type: 'bar', title: 'Daily phone use, before vs after', labels: ['Self-reported', 'Automatically logged'],
      series: [{ name: 'Before', values: [5.0, 4.6] }, { name: 'After 4 weeks', values: [3.0, 4.5] }], yMin: 0, yMax: 6, yLabel: 'Hours per day' },
    { type: 'table', title: 'Design', head: ['Item', 'Detail'], rows: [['Control group', 'None'], ['Main outcome', 'Self-report'], ['Objective log result', '4.6 → 4.5 hours (not significant)']] }
  ],
  results: 'Participants reported large reductions.',
  conclusion: 'CalmMind substantially reduces phone use.',
  flaw: 'Self-report contradicted by objective data',
  explain: 'People said they used their phones much less, but the automatic logs, which do not depend on memory or wanting to please the researchers, show virtually no change (4.6 → 4.5 hours). The abstract chose the subjective measure and buried the objective one. There was also no control group, and the company that makes the app ran the study.'
},
{
  id: 'psy-9', cat: 'psych', verdict: 'publish',
  title: 'Spaced practice improves one-week retention of vocabulary: a randomized classroom experiment',
  authors: 'J. Kimura, L. Fontaine, D. Asante',
  keywords: 'learning; education; spacing effect',
  abstract: 'We randomly assigned 320 secondary-school students to study 40 foreign words either in one 30-minute session (massed) or in three 10-minute sessions on different days (spaced). One week later, spaced learners recalled 64% of words versus 48% for massed learners (difference 16 points, 95% CI 11–21). The result agrees with a large body of prior research on spacing.',
  methods: 'Randomization by student within classes. Total study time identical. Recall test scored by software. Preregistered.',
  figures: [
    { type: 'bar', title: 'Words recalled after one week', labels: ['Massed (1 × 30 min)', 'Spaced (3 × 10 min)'],
      series: [{ name: '%', values: [48, 64], err: [3, 3] }], yMin: 0, yMax: 80, yLabel: 'Recalled (%)' }
  ],
  results: 'The benefit was similar across schools and ability levels.',
  conclusion: 'Spreading the same study time over several days improves one-week vocabulary retention.',
  flaw: 'Sound paper',
  explain: 'Fair comparison (same total study time), randomization within classes, automatic scoring, preregistration, a large sample, and a result consistent with prior evidence. The conclusion is specific to what was tested. Publish.'
},
{
  id: 'psy-10', cat: 'psych', verdict: 'reject',
  title: 'A single sentence before a test fully explains group differences in maths scores',
  authors: 'B. Carrington, Y. Haddad',
  keywords: 'stereotype threat; education; achievement gaps',
  abstract: 'Twenty students took a maths test; half first read a sentence reminding them of a negative stereotype about their group. Those reminded scored dramatically lower (d = 1.6, p = 0.002). This enormous effect shows that stereotype reminders fully explain group differences in maths achievement.',
  methods: '10 students per group. One school, one test session.',
  figures: [
    { type: 'forest', title: 'Effect size: this study vs prior larger studies', ref: 0, xMin: -0.5, xMax: 3, ticks: [0, 1, 2, 3], estLabel: 'd [95% CI]',
      rows: [{ label: 'This study (n = 20)', est: 1.6, lo: 0.6, hi: 2.6 }, { label: 'Prior study A (n = 900)', est: 0.21, lo: 0.08, hi: 0.34 }, { label: 'Prior study B (n = 1,400)', est: 0.12, lo: 0.01, hi: 0.23 }] }
  ],
  results: 'The reminded group scored about 1.6 standard deviations lower.',
  conclusion: 'Stereotype reminders fully explain group differences in mathematics.',
  flaw: 'Tiny sample, implausibly large effect, overgeneralised',
  explain: 'With 10 students per group the confidence interval spans from 0.6 to 2.6, so the true size is very uncertain. Larger previous studies found effects around 0.1 to 0.2. When a small study reaches significance, the estimate is usually inflated (the "winner\'s curse"). And one session in one school cannot show that this "fully explains" achievement gaps that have many causes.'
}
);
